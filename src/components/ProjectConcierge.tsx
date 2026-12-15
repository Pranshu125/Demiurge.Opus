"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, isTextUIPart } from "ai";
import {
  ArrowRight,
  ArrowUpRight,
  Command,
  Cpu,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  Terminal,
  X,
} from "lucide-react";
import type {
  ConciergeMode,
  ConciergeUIMessage,
  ProjectDomain,
  ProjectRecommendation,
} from "@/lib/concierge/types";

const DOMAIN_CHIPS: { label: string; value: ProjectDomain | "all" }[] = [
  { label: "All", value: "all" },
  { label: "AI Agents", value: "ai-agents" },
  { label: "Full-Stack", value: "full-stack" },
  { label: "Backend API", value: "backend-api" },
  { label: "Data & ML", value: "data-ml" },
  { label: "Systems CLI", value: "systems-cli" },
];

const STACK_CHIPS = [
  "Python",
  "FastAPI",
  "React 19",
  "TypeScript",
  "WebGL",
  "PWA",
] as const;

const STARTER_PROMPTS = [
  "Which project uses FastAPI?",
  "Show me live web apps",
  "What is J.A.R.V.I.S built with?",
  "Compare AI agent architectures",
] as const;

export function ConciergeLaunchButton({
  label = "Launch Project Concierge",
  query,
  className = "",
}: {
  label?: string;
  query?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent("demiurge-opus:open-concierge", {
            detail: query ? { query } : undefined,
          }),
        )
      }
      className={
        className ||
        "prism-border-glow focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#0b0c12]/90 px-5 py-2.5 text-sm font-medium text-[#f4f6fb] transition-colors hover:bg-[#141726]"
      }
    >
      <Sparkles className="h-4 w-4 text-[#ff6b2b]" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

export function ProjectConcierge({
  defaultOpen = false,
  initialQuery,
  initialFocusSlug,
}: {
  defaultOpen?: boolean;
  initialQuery?: string;
  initialFocusSlug?: string;
} = {}) {
  const [open, setOpen] = useState(defaultOpen);
  const [input, setInput] = useState("");
  const [liveOnly, setLiveOnly] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState<ProjectDomain | "all">("all");
  const [selectedStack, setSelectedStack] = useState<string | null>(null);
  const [focusSlug, setFocusSlug] = useState<string | undefined>(initialFocusSlug);
  const [serverMeta, setServerMeta] = useState<{
    mode: ConciergeMode;
    modelId?: string;
    totalCatalogCount: number;
  }>({
    mode: "deterministic",
    totalCatalogCount: 11,
  });

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollAnchorRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const initialQueryFiredRef = useRef(false);

  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/concierge" }),
    [],
  );

  const { messages, sendMessage, status, error, stop, setMessages, clearError } =
    useChat<ConciergeUIMessage>({
      transport,
    });

  const isBusy = status === "submitted" || status === "streaming";

  const submitQuery = useCallback(
    async (text: string, overrideFocusSlug?: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      clearError();
      if (isBusy) {
        await stop();
      }
      setInput("");
      const activeFocus = overrideFocusSlug ?? focusSlug;
      await sendMessage(
        { text: trimmed },
        {
          body: {
            domainFilter: selectedDomain,
            stackFilter: selectedStack,
            liveOnly,
            ...(activeFocus ? { focusSlug: activeFocus } : {}),
          },
        }
      );
    },
    [
      clearError,
      focusSlug,
      isBusy,
      liveOnly,
      selectedDomain,
      selectedStack,
      sendMessage,
      stop,
    ],
  );

  const submitQueryRef = useRef(submitQuery);
  useEffect(() => {
    submitQueryRef.current = submitQuery;
  }, [submitQuery]);

  // Run initial query once when mounted via lazy loader
  useEffect(() => {
    if (defaultOpen && initialQuery && !initialQueryFiredRef.current) {
      initialQueryFiredRef.current = true;
      void submitQueryRef.current(initialQuery, initialFocusSlug);
    }
  }, [defaultOpen, initialQuery, initialFocusSlug]);

  // Global keyboard shortcuts (Cmd/Ctrl+K and Escape) + custom open event
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const handleOpenEvent = (event: Event) => {
      const customEvent = event as CustomEvent<{ query?: string; focusSlug?: string }>;
      const query = customEvent.detail?.query?.trim();
      const nextFocusSlug = customEvent.detail?.focusSlug?.trim();
      setFocusSlug(nextFocusSlug);
      setOpen(true);
      if (query) {
        void submitQueryRef.current(query, nextFocusSlug);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("demiurge-opus:open-concierge", handleOpenEvent);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("demiurge-opus:open-concierge", handleOpenEvent);
    };
  }, []);

  // Body scroll lock, focus trap, focus restoration, and mode probe
  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const id = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    const handleTrapKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleTrapKeyDown);

    let cancelled = false;
    fetch("/api/concierge")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        setServerMeta({
          mode: data.mode ?? "deterministic",
          modelId: data.modelId,
          totalCatalogCount:
            typeof data.totalCatalogCount === "number" ? data.totalCatalogCount : 11,
        });
      })
      .catch(() => {
        // Fallback silently to default local index metadata
      });

    return () => {
      cancelled = true;
      window.clearTimeout(id);
      window.removeEventListener("keydown", handleTrapKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open]);

  // Keep transcript scrolled to bottom
  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, status]);

  // Derive latest concierge mode metadata from streamed data parts
  const latestMeta = useMemo(() => {
    let mode: ConciergeMode = serverMeta.mode;
    let modelId: string | undefined = serverMeta.modelId;
    let totalCatalogCount = serverMeta.totalCatalogCount;

    for (const msg of messages) {
      for (const part of msg.parts) {
        if (part.type === "data-concierge-meta") {
          mode = part.data.mode;
          modelId = part.data.modelId;
          totalCatalogCount = part.data.totalCatalogCount;
        }
      }
    }

    return { mode, modelId, totalCatalogCount };
  }, [messages, serverMeta]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim() || isBusy) return;
    void submitQuery(input);
  };

  if (!open) return null;

  const isLiveSynthesis =
    latestMeta.mode === "ai-gateway" || latestMeta.mode === "google-direct";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-4"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Demiurge.Opus Project Concierge"
        className="relative flex h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-white/12 bg-[#07080c]/92 shadow-[0_32px_90px_rgba(0,0,0,0.95)] backdrop-blur-2xl sm:h-[82vh] sm:rounded-2xl"
      >
        {/* Top-edge prismatic hairline */}
        <div
          className="prism-hairline-top h-[2px] w-full shrink-0"
          aria-hidden="true"
        />

        {/* Header */}
        <div className="flex shrink-0 flex-col gap-3 border-b border-white/[0.08] px-4 py-3.5 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05]">
                <Terminal className="h-4 w-4 text-[#ff6b2b]" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold tracking-tight text-[#f4f6fb]">
                    Project Concierge
                  </h2>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                      isLiveSynthesis
                        ? "border-[#2b7fff]/35 bg-[#2b7fff]/12 text-[#86b6ff]"
                        : "border-white/12 bg-white/[0.04] text-[#a1a8bc]"
                    }`}
                    title={
                      latestMeta.modelId
                        ? `Model: ${latestMeta.modelId}`
                        : "Deterministic catalog index"
                    }
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isLiveSynthesis ? "bg-[#2b7fff]" : "bg-[#ff6b2b]"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{isLiveSynthesis ? "Live Synthesis" : "Local Index"}</span>
                  </span>
                </div>
                <p className="font-mono text-[11px] text-[#858da4]">
                  Query {latestMeta.totalCatalogCount} Demiurge.Opus repositories, stacks, and architectures
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    void stop();
                    clearError();
                    setMessages([]);
                  }}
                  className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-[#a1a8bc] transition-colors hover:border-white/20 hover:text-white sm:min-h-[36px]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Project Concierge"
                className="focus-ring inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#a1a8bc] transition-colors hover:border-white/20 hover:text-white sm:h-9 sm:w-9"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Filter Bar: Live Only + Domain + Stack Chips */}
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setLiveOnly((prev) => !prev)}
                aria-pressed={liveOnly}
                className={`focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] transition-colors sm:min-h-[32px] ${
                  liveOnly
                    ? "border-[#4ade80]/40 bg-[#4ade80]/12 text-[#86efac]"
                    : "border-white/10 bg-white/[0.03] text-[#a1a8bc] hover:text-white"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    liveOnly ? "bg-[#4ade80] shadow-[0_0_6px_#4ade80]" : "bg-[#6c7388]"
                  }`}
                  aria-hidden="true"
                />
                <span>Live Only</span>
              </button>

              <span className="mx-0.5 h-3 w-[1px] bg-white/10" aria-hidden="true" />

              {DOMAIN_CHIPS.map((chip) => {
                const active = selectedDomain === chip.value;
                return (
                  <button
                    key={chip.value}
                    type="button"
                    onClick={() => setSelectedDomain(chip.value)}
                    aria-pressed={active}
                    className={`focus-ring min-h-[44px] cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] transition-colors sm:min-h-[32px] ${
                      active
                        ? "border-[#2b7fff]/50 bg-[#2b7fff]/15 text-white"
                        : "border-white/10 bg-white/[0.03] text-[#a1a8bc] hover:text-white"
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#858da4]">
                Stack
              </span>
              {STACK_CHIPS.map((stack) => {
                const active = selectedStack === stack;
                return (
                  <button
                    key={stack}
                    type="button"
                    onClick={() =>
                      setSelectedStack((prev) => (prev === stack ? null : stack))
                    }
                    aria-pressed={active}
                    className={`focus-ring min-h-[44px] cursor-pointer rounded-md border px-2.5 py-0.5 font-mono text-[11px] transition-colors sm:min-h-[28px] ${
                      active
                        ? "border-[#ff6b2b]/50 bg-[#ff6b2b]/15 text-[#ffb596]"
                        : "border-white/[0.08] bg-white/[0.02] text-[#a1a8bc] hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {stack}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scrollable Transcript Area */}
        <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6">
          {messages.length === 0 ? (
            <div className="space-y-5 py-2">
              <div className="rounded-2xl border border-white/[0.08] bg-[#0b0c12]/80 p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ff6b2b]">
                  Architecture &amp; Stack Discovery
                </p>
                <h3 className="mt-1.5 text-lg font-semibold text-[#f4f6fb]">
                  Ask about any system in Pranshu Agarwal&apos;s catalog
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#a1a8bc]">
                  Inspect system data flows, filter live Vercel deployments, or compare
                  frameworks across AI agents, automotive edge CV, WebGL, and serverless PWAs.
                </p>
              </div>

              <div>
                <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6c7388]">
                  Starter Prompts
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void submitQuery(prompt)}
                      className="glass-card focus-ring flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-xl px-4 py-3 text-left text-xs font-medium text-[#d6dce9] transition-colors hover:text-white"
                    >
                      <span>{prompt}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[#6c7388]"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {messages.map((message) => {
                const isUser = message.role === "user";
                return (
                  <div
                    key={message.id}
                    className={`flex flex-col gap-3 ${
                      isUser ? "items-end" : "items-start"
                    }`}
                  >
                    {message.parts.map((part, partIndex) => {
                      if (isTextUIPart(part)) {
                        if (!part.text.trim()) return null;
                        return (
                          <div
                            key={`${message.id}-text-${partIndex}`}
                            className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                              isUser
                                ? "border border-[#2b7fff]/35 bg-[#2b7fff]/18 text-[#f4f6fb]"
                                : "border border-white/10 bg-[#0b0c12]/85 text-[#d6dce9]"
                            }`}
                          >
                            <p className="whitespace-pre-wrap">{part.text}</p>
                          </div>
                        );
                      }

                      if (part.type === "data-recommendations") {
                        const recData = part.data;
                        if (!recData.items || recData.items.length === 0) return null;
                        return (
                          <div
                            key={`${message.id}-recs-${partIndex}`}
                            className="w-full space-y-2.5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[11px] text-[#6c7388]">
                              <span>
                                Matched {recData.items.length}{" "}
                                {recData.items.length === 1 ? "project" : "projects"} &middot;{" "}
                                {recData.intent}
                              </span>
                            </div>

                            <div className="grid gap-3">
                              {recData.items.map((item) => (
                                <RecommendationCard
                                  key={item.slug}
                                  item={item}
                                  onNavigate={() => setOpen(false)}
                                />
                              ))}
                            </div>
                          </div>
                        );
                      }

                      return null;
                    })}
                  </div>
                );
              })}

              {isBusy && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0b0c12]/85 px-4 py-3">
                  <div className="flex items-center gap-2.5 font-mono text-xs text-[#a1a8bc]">
                    <span
                      className="h-2 w-2 animate-pulse rounded-full bg-[#ff6b2b]"
                      aria-hidden="true"
                    />
                    <span>Synthesizing project telemetry...</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => void stop()}
                    className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-[#f4f6fb] hover:bg-white/[0.1] sm:min-h-[32px]"
                  >
                    <Square className="h-3 w-3" aria-hidden="true" />
                    <span>Stop</span>
                  </button>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#ff2e4c]/35 bg-[#ff2e4c]/10 px-4 py-3 text-xs text-[#ffb4be]"
                >
                  <span>Unable to reach Concierge endpoint: {error.message}</span>
                  <button
                    type="button"
                    onClick={clearError}
                    className="focus-ring min-h-[44px] cursor-pointer rounded-md border border-[#ff2e4c]/40 px-3 py-1 font-mono text-[11px] text-white hover:bg-[#ff2e4c]/20 sm:min-h-[32px]"
                  >
                    Dismiss
                  </button>
                </div>
              )}
            </div>
          )}

          <div ref={scrollAnchorRef} />
        </div>

        {/* Sticky Input Bar */}
        <form
          onSubmit={handleSubmit}
          className="shrink-0 border-t border-white/[0.08] bg-[#050507]/95 px-4 py-3.5 sm:px-6"
        >
          <div className="flex items-center gap-2 rounded-xl border border-white/12 bg-[#0b0c12] px-3 py-2 focus-within:border-[#2b7fff]/60">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about stacks, FastAPI, live Vercel apps, or system data flows..."
              aria-label="Ask Demiurge.Opus Project Concierge"
              className="w-full bg-transparent text-sm text-[#f4f6fb] placeholder-[#858da4] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isBusy}
              className="focus-ring inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#f4f6fb] px-3.5 py-1.5 text-xs font-semibold text-[#050507] transition-all hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-[36px]"
            >
              <span>Send</span>
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#858da4]">
            <span className="inline-flex items-center gap-1">
              <Command className="h-2.5 w-2.5" aria-hidden="true" />
              <span>K to toggle &middot; Esc to close</span>
            </span>
            <span>
              Filters:{" "}
              {liveOnly ? "Live only" : "All statuses"} &middot;{" "}
              {selectedDomain === "all" ? "All domains" : selectedDomain}
              {selectedStack ? ` · ${selectedStack}` : ""}
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}

function RecommendationCard({
  item,
  onNavigate,
}: {
  item: ProjectRecommendation;
  onNavigate: () => void;
}) {
  return (
    <div className="glass-card rounded-xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="text-sm font-semibold text-[#f4f6fb]">{item.name}</h4>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] ${
              item.status === "Live"
                ? "border-[#4ade80]/30 bg-[#4ade80]/10 text-[#86efac]"
                : "border-white/10 bg-white/[0.04] text-[#a1a8bc]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                item.status === "Live" ? "bg-[#4ade80]" : "bg-[#a1a8bc]"
              }`}
              aria-hidden="true"
            />
            <span>{item.status}</span>
          </span>
        </div>

        <span className="tabular-nums font-mono text-[11px] text-[#a1a8bc]">
          score <strong className="text-white">{item.score.toFixed(1)}</strong>
        </span>
      </div>

      <p className="mt-1.5 text-xs leading-relaxed text-[#a1a8bc]">{item.tagline}</p>

      <div className="mt-3 rounded-lg border border-white/[0.07] bg-[#050507]/75 p-2.5">
        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6c7388]">
          <Cpu className="h-3 w-3 text-[#2b7fff]" aria-hidden="true" />
          <span>{item.architectureSummary}</span>
        </div>
        <p className="mt-1 font-mono text-[11px] leading-relaxed text-[#c7cddc]">
          {item.dataFlow}
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {item.stack.slice(0, 6).map((tech) => (
          <span
            key={tech}
            className={`rounded border px-2 py-0.5 font-mono text-[10px] ${
              item.matchedTokens.some(
                (t) => t.toLowerCase() === tech.toLowerCase(),
              )
                ? "border-[#ff6b2b]/45 bg-[#ff6b2b]/15 text-[#ffb596]"
                : "border-white/10 bg-white/[0.03] text-[#a1a8bc]"
            }`}
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-3">
        <Link
          href={`/projects/${item.slug}`}
          onClick={onNavigate}
          className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 text-[11px] font-medium text-white transition-colors hover:bg-white/[0.15] sm:min-h-[32px]"
        >
          <span>Inspect</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </Link>

        {item.liveUrl && (
          <a
            href={item.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full border border-[#4ade80]/30 bg-[#4ade80]/10 px-3 py-1 text-[11px] font-medium text-[#86efac] transition-colors hover:bg-[#4ade80]/20 sm:min-h-[32px]"
          >
            <span>Live</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        )}

        <a
          href={item.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-[#a1a8bc] transition-colors hover:text-white sm:min-h-[32px]"
        >
          <span>GitHub</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
