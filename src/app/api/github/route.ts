import { NextResponse } from "next/server";
import { getGitHubTelemetry } from "@/lib/github";

export const revalidate = 3600;

export async function GET() {
  const telemetry = await getGitHubTelemetry();

  return NextResponse.json(telemetry, {
    status: 200,
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
