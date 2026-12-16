import { NextResponse } from "next/server";
import { getFreshGitHubTelemetry } from "@/lib/github";

export const dynamic = "force-dynamic";

const REFRESH_COOLDOWN_MS = 60_000;
let lastRefreshAt = 0;

export async function GET() {
  const now = Date.now();
  const elapsed = now - lastRefreshAt;

  if (lastRefreshAt > 0 && elapsed < REFRESH_COOLDOWN_MS) {
    const retryAfterSec = Math.max(1, Math.ceil((REFRESH_COOLDOWN_MS - elapsed) / 1000));
    return NextResponse.json(
      {
        error: "Rate limit cooldown active for live GitHub refresh.",
        retryAfterSeconds: retryAfterSec,
      },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store, max-age=0",
          "Retry-After": String(retryAfterSec),
        },
      }
    );
  }

  lastRefreshAt = now;
  const telemetry = await getFreshGitHubTelemetry();

  return NextResponse.json(telemetry, {
    status: 200,
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
