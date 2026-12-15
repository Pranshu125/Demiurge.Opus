import { NextResponse } from "next/server";
import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  generateId,
  streamText,
  toUIMessageStream,
  type ToolSet,
  type UIMessageStreamWriter,
} from "ai";
import { z } from "zod";
import { PROJECTS, STUDIO_PROFILE, getCatalogMetrics } from "@/data/projects";
import {
  buildDeterministicNarrative,
  matchProjects,
  type MatchResult,
} from "@/lib/concierge/matcher";
import { resolveConciergeProvider } from "@/lib/concierge/provider";
import type { ConciergeUIMessage, ProjectRecord } from "@/lib/concierge/types";

export const runtime = "nodejs";
export const maxDuration = 30;

const incomingPartSchema = z
  .object({
    type: z.string().max(64),
    text: z.string().max(4000).optional(),
  })
  .passthrough();

const incomingMessageSchema = z.object({
  id: z.string().max(128).optional(),
  role: z.enum(["user", "assistant"]),
  parts: z.array(incomingPartSchema).max(40).optional(),
  content: z.string().max(4000).optional(),
});

const conciergeRequestSchema = z.object({
  messages: z.array(incomingMessageSchema).min(1).max(20),
  focusSlug: z.string().max(100).optional(),
  domainFilter: z
    .enum(["all", "ai-agents", "full-stack", "backend-api", "systems-cli", "data-ml"])
    .optional(),
  stackFilter: z.string().max(64).nullable().optional(),
  liveOnly: z.boolean().optional(),
});

type IncomingMessage = z.infer<typeof incomingMessageSchema>;

function extractTextFromMessage(message: IncomingMessage): string {
  if (Array.isArray(message.parts) && message.parts.length > 0) {
    const joined = message.parts
      .filter((part) => part.type === "text" && typeof part.text === "string")
      .map((part) => part.text ?? "")
      .join(" ")
      .trim();
    if (joined.length > 0) {
      return joined;
    }
  }
  if (typeof message.content === "string") {
    return message.content.trim();
  }
  return "";
}

function normalizeUiMessages(
  messages: IncomingMessage[]
): Array<Omit<ConciergeUIMessage, "id">> {
  return messages.map((msg) => {
    const text = extractTextFromMessage(msg);
    return {
      role: msg.role,
      parts: [{ type: "text", text }],
    };
  });
}

function buildSystemPrompt(matchResult: MatchResult): string {
  const catalogIndex = PROJECTS.map(
    (p) =>
      `- ${p.displayTitle} (slug: ${p.slug}, tier: ${p.tier}, domain: ${p.domain}, status: ${p.status}, score: ${p.score}, primary: ${p.primaryLanguage}${p.liveUrl ? `, live: ${p.liveUrl}` : ""})`
  ).join("\n");

  const detailedFocus = matchResult.matchedProjects
    .map((p: ProjectRecord) =>
      [
        `Project: ${p.displayTitle} (${p.repoName})`,
        `Category: ${p.category} | Status: ${p.status} | Composite Score: ${p.score}`,
        `Tagline: ${p.tagline}`,
        `Description: ${p.description}`,
        `Architecture Pattern: ${p.architecturePattern}`,
        `Data Flow: ${p.architectureDataFlow}`,
        `Highlights: ${p.architectureHighlights.join(" | ")}`,
        `Tech Stack: ${p.techStack.join(", ")}`,
        `GitHub: ${p.githubUrl}${p.liveUrl ? ` | Live: ${p.liveUrl}` : ""}`,
      ].join("\n")
    )
    .join("\n\n---\n\n");

  return [
    `You are the Demiurge.Opus Architecture Concierge for ${STUDIO_PROFILE.name} (${STUDIO_PROFILE.login}).`,
    `Profile: ${STUDIO_PROFILE.degree} (${STUDIO_PROFILE.academicYears}). Bio: ${STUDIO_PROFILE.bio}`,
    `Rules:`,
    `1. Answer strictly using the verified Demiurge.Opus catalog data below. Never invent metrics, URLs, or repositories.`,
    `2. Use zero emojis anywhere in your response.`,
    `3. Be concise, technical, and architecture-focused (patterns, data flows, stacks, deployment posture).`,
    `4. Mention exact live Vercel URLs or GitHub links when relevant.`,
    ``,
    `Detected Query Intent: ${matchResult.intent}`,
    ``,
    `Matched Project Context:`,
    detailedFocus,
    ``,
    `Full Usable Catalog (${PROJECTS.length} projects):`,
    catalogIndex,
  ].join("\n");
}

function writeDeterministicText(
  writer: UIMessageStreamWriter<ConciergeUIMessage>,
  narrative: string
) {
  const textId = `txt_${generateId()}`;
  writer.write({ type: "text-start", id: textId });
  const segments = narrative.match(/[\s\S]{1,120}(?:\s+|$)/g) ?? [narrative];
  for (const segment of segments) {
    writer.write({ type: "text-delta", id: textId, delta: segment });
  }
  writer.write({ type: "text-end", id: textId });
}

export async function GET() {
  const resolved = resolveConciergeProvider();
  const metrics = getCatalogMetrics(PROJECTS);

  return NextResponse.json({
    status: "ok",
    mode: resolved.mode,
    modelId: resolved.modelId,
    totalCatalogCount: PROJECTS.length,
    metrics,
    projects: PROJECTS.map((project) => ({
      slug: project.slug,
      displayTitle: project.displayTitle,
      tier: project.tier,
      domain: project.domain,
      status: project.status,
      score: project.score,
      liveUrl: project.liveUrl,
    })),
  });
}

export async function POST(req: Request) {
  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = conciergeRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Invalid request schema.",
        issues: parsed.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  const { messages, focusSlug, domainFilter, stackFilter, liveOnly } = parsed.data;
  const lastUserMessage = [...messages]
    .reverse()
    .find((message) => message.role === "user");
  const query = lastUserMessage ? extractTextFromMessage(lastUserMessage) : "";

  const matchResult = matchProjects(query || "overview", PROJECTS, focusSlug, {
    domain: domainFilter,
    stack: stackFilter,
    liveOnly,
  });
  const resolved = resolveConciergeProvider();

  const stream = createUIMessageStream<ConciergeUIMessage>({
    execute: async ({ writer }) => {
      writer.write({ type: "start" });

      writer.write({
        type: "data-concierge-meta",
        id: "concierge-meta",
        data: {
          mode: resolved.mode,
          ...(resolved.modelId ? { modelId: resolved.modelId } : {}),
          totalCatalogCount: PROJECTS.length,
        },
      });

      writer.write({
        type: "data-recommendations",
        id: "rec-main",
        data: {
          query: matchResult.query,
          intent: matchResult.intent,
          items: matchResult.items,
          appliedFilters: matchResult.appliedFilters,
        },
      });

      if (resolved.mode === "deterministic" || !resolved.model) {
        const narrative = buildDeterministicNarrative(query, matchResult);
        writeDeterministicText(writer, narrative);
        writer.write({ type: "finish", finishReason: "stop" });
        return;
      }

      let emittedText = false;
      let openTextId: string | null = null;

      try {
        const normalizedMessages = normalizeUiMessages(messages);
        const modelMessages = await convertToModelMessages(normalizedMessages, {
          convertDataPart: () => undefined,
        });

        const result = streamText({
          model: resolved.model,
          system: buildSystemPrompt(matchResult),
          messages: modelMessages,
          maxOutputTokens: 650,
          temperature: 0.3,
          abortSignal: req.signal,
        });

        const uiStream = toUIMessageStream<ToolSet, ConciergeUIMessage>({
          stream: result.stream,
          sendStart: false,
          sendFinish: false,
        });

        const reader = uiStream.getReader();
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) {
              break;
            }

            if (value.type === "error") {
              if (!emittedText) {
                throw new Error("LLM stream error");
              }
              break;
            }

            if (value.type === "text-start") {
              openTextId = value.id;
            } else if (value.type === "text-delta") {
              emittedText = true;
            } else if (value.type === "text-end") {
              openTextId = null;
            }

            writer.write(value);
          }
        } finally {
          await reader.cancel().catch(() => {});
          reader.releaseLock();
        }

        if (!emittedText && !req.signal.aborted) {
          throw new Error("LLM produced no text output");
        }

        if (openTextId) {
          writer.write({ type: "text-end", id: openTextId });
        }

        writer.write({ type: "finish", finishReason: "stop" });
      } catch (err) {
        if (openTextId) {
          writer.write({ type: "text-end", id: openTextId });
        }

        if (req.signal.aborted) {
          writer.write({ type: "finish", finishReason: "stop" });
          return;
        }

        console.error("[concierge] LLM stream fallback triggered:", err);

        if (!emittedText) {
          writer.write({
            type: "data-concierge-meta",
            id: "concierge-meta",
            data: {
              mode: "deterministic",
              fallbackReason: "LLM provider unavailable",
              totalCatalogCount: PROJECTS.length,
            },
          });
          const narrative = buildDeterministicNarrative(query, matchResult);
          writeDeterministicText(writer, narrative);
        }

        writer.write({ type: "finish", finishReason: "stop" });
      }
    },
  });

  return createUIMessageStreamResponse({ stream });
}
