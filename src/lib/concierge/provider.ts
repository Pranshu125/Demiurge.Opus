import { google } from "@ai-sdk/google";
import type { LanguageModel } from "ai";
import type { ConciergeMode } from "@/lib/concierge/types";

export interface ResolvedConciergeProvider {
  mode: ConciergeMode;
  modelId: string | null;
  model: LanguageModel | null;
}

function hasEnv(key: string): boolean {
  const value = process.env[key];
  return typeof value === "string" && value.trim().length > 0;
}

export function resolveConciergeProvider(): ResolvedConciergeProvider {
  if (hasEnv("AI_GATEWAY_API_KEY") || hasEnv("VERCEL_OIDC_TOKEN")) {
    const modelId = "google/gemini-3.1-flash-lite";
    return {
      mode: "ai-gateway",
      modelId,
      model: modelId,
    };
  }

  if (hasEnv("GOOGLE_GENERATIVE_AI_API_KEY")) {
    const modelId = "gemini-2.5-flash";
    return {
      mode: "google-direct",
      modelId,
      model: google(modelId),
    };
  }

  return {
    mode: "deterministic",
    modelId: null,
    model: null,
  };
}
