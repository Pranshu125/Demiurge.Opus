import { NextResponse } from "next/server";
import { getFreshGitHubTelemetry } from "@/lib/github";

export const dynamic = "force-dynamic";

export async function GET() {
  const telemetry = await getFreshGitHubTelemetry();

  return NextResponse.json(telemetry, {
    status: 200,
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
