import { getGitHubReportedWindowsInstallerSummary } from "@/lib/downloads";
import { hasAdminSession } from "@/lib/admin-session";
import { getAndroidPlayClickCount, getAndroidPlayClickHistory, getWindowsInstallerDownloadSnapshots } from "@/lib/metrics";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!await hasAdminSession()) return new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });

  try {
    const [androidGooglePlayButtonClicks, windowsInstallerSummary, androidByDay, windowsSnapshots] = await Promise.all([
      getAndroidPlayClickCount(),
      getGitHubReportedWindowsInstallerSummary(),
      getAndroidPlayClickHistory(),
      getWindowsInstallerDownloadSnapshots(),
    ]);

    return Response.json({
      androidGooglePlayButtonClicks,
      githubReportedInstallerDownloads: windowsInstallerSummary?.totalDownloads ?? null,
      githubReportedLatestRelease: windowsInstallerSummary?.latestRelease ?? null,
      androidByDay,
      windowsSnapshots,
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return Response.json({ error: "Metrics temporarily unavailable" }, { status: 503, headers: { "Cache-Control": "private, no-store" } });
  }
}
