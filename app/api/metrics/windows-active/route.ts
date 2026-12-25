import { allowWindowsAnalyticsRequest, hasMetricsRedisConfiguration, recordWindowsOpening } from "@/lib/metrics";
import { parseWindowsAnalyticsPayload } from "@/lib/windows-analytics.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const responseHeaders = { "Cache-Control": "no-store" };
const bodyLimitBytes = 1024;
const upstreamTimeoutMs = 3000;

function unavailable() {
  return new Response(null, { status: 503, headers: responseHeaders });
}

export async function POST(request: Request) {
  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return new Response(null, { status: 400, headers: responseHeaders });
  }

  if (new TextEncoder().encode(rawBody).byteLength > bodyLimitBytes) {
    return new Response(null, { status: 413, headers: responseHeaders });
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return new Response(null, { status: 400, headers: responseHeaders });
  }

  const payload = parseWindowsAnalyticsPayload(parsedBody);
  if (!payload) return new Response(null, { status: 400, headers: responseHeaders });

  const measurementId = process.env.GA4_MEASUREMENT_ID?.trim();
  const apiSecret = process.env.GA4_API_SECRET?.trim();
  if (
    typeof measurementId !== "string" ||
    !/^G-[A-Z0-9]+$/.test(measurementId) ||
    !apiSecret ||
    apiSecret.length > 256
  ) {
    return unavailable();
  }
  if (!hasMetricsRedisConfiguration()) return unavailable();

  try {
    const rateLimit = await allowWindowsAnalyticsRequest();
    if (rateLimit === "unavailable") return unavailable();
    if (rateLimit === "rate_limited") {
      return new Response(null, { status: 429, headers: responseHeaders });
    }

    const endpoint = new URL("https://www.google-analytics.com/mp/collect");
    endpoint.searchParams.set("measurement_id", measurementId);
    endpoint.searchParams.set("api_secret", apiSecret);

    const sessionId = Math.floor(Date.now() / 1000);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), upstreamTimeoutMs);
    let upstream: Response;
    try {
      upstream = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          client_id: payload.clientId,
          events: payload.events.map((name) => ({
            name,
            params: { session_id: sessionId, engagement_time_msec: 1 },
          })),
        }),
        signal: controller.signal,
        cache: "no-store",
      });
    } finally {
      clearTimeout(timeout);
    }

    if (!upstream.ok) return unavailable();
    // GA4 already accepted the events: failing here would make the app resend them.
    await recordWindowsOpening({
      active: payload.events.includes("app_open"),
      isNew: payload.events.includes("windows_first_open"),
    }).catch(() => undefined);
    return new Response(null, { status: 204, headers: responseHeaders });
  } catch {
    return unavailable();
  }
}
