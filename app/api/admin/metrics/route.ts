import { getGitHubReportedWindowsInstallerSummary } from "@/lib/downloads";
import { hasAdminSession } from "@/lib/admin-session";
import { getAndroidPlayClickCount, getAndroidPlayClickHistory, getWindowsActiveInstallationHistory, getWindowsInstallerDownloadSnapshots, getWindowsNewInstallationHistory } from "@/lib/metrics";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!await hasAdminSession()) return new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });

  try {
    const [androidGooglePlayButtonClicks, windowsInstallerSummary, androidByDay, windowsSnapshots, windowsActiveByUtcDay, windowsNewByUtcDay] = await Promise.all([
      getAndroidPlayClickCount(),
      getGitHubReportedWindowsInstallerSummary(),
      getAndroidPlayClickHistory(),
      getWindowsInstallerDownloadSnapshots(),
      getWindowsActiveInstallationHistory(),
      getWindowsNewInstallationHistory(),
    ]);

    return Response.json({
      androidGooglePlayButtonClicks,
      githubReportedInstallerDownloads: windowsInstallerSummary?.totalDownloads ?? null,
      githubReportedLatestRelease: windowsInstallerSummary?.latestRelease ?? null,
      androidByDay,
      windowsSnapshots,
      windowsActiveByUtcDay,
      windowsNewByUtcDay,
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return Response.json({ error: "Metrics temporarily unavailable" }, { status: 503, headers: { "Cache-Control": "private, no-store" } });
  }
}
