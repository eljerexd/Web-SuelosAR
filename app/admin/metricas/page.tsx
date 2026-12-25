import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { signOut } from "@/auth";
import { getGitHubReportedWindowsInstallerSummary } from "@/lib/downloads";
import { hasAdminSession } from "@/lib/admin-session";
import { argentinaDateKey, getAndroidPlayClickCount, getAndroidPlayClickHistory, getWindowsActiveInstallationHistory, getWindowsInstallerDownloadSnapshots, getWindowsNewInstallationHistory, utcDateKey } from "@/lib/metrics";

import { MetricsCharts } from "./metrics-charts";
import { MetricsSummary } from "./metrics-summary";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Métricas privadas | SuelosAR",
  robots: { index: false, follow: false, noarchive: true },
};

export default async function PrivateMetricsPage() {
  if (!await hasAdminSession()) notFound();

  const [androidClicks, windowsInstallerSummary, androidByDay, windowsSnapshots, windowsActiveByDay, windowsNewByDay] = await Promise.all([
    getAndroidPlayClickCount().catch(() => null),
    getGitHubReportedWindowsInstallerSummary(),
    getAndroidPlayClickHistory().catch(() => null),
    getWindowsInstallerDownloadSnapshots().catch(() => null),
    getWindowsActiveInstallationHistory().catch(() => null),
    getWindowsNewInstallationHistory().catch(() => null),
  ]);

  const today = argentinaDateKey();
  const utcToday = utcDateKey();
  const lastSnapshot = windowsSnapshots ? Object.keys(windowsSnapshots).sort().at(-1) ?? null : null;

  return (
    <main className="mx-auto min-h-[60vh] w-full max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Administración privada</p>
          <h1 className="mt-3 text-4xl font-bold tracking-[-0.045em] text-[var(--on-surface)] sm:text-5xl">Métricas de SuelosAR</h1>
        </div>
        <form action={async () => {
          "use server";
          await signOut({ redirectTo: "/" });
        }}>
          <button type="submit" className="min-h-11 rounded-full border border-[var(--outline)] px-4 text-sm font-medium text-[var(--on-surface)] transition-colors hover:bg-[var(--surface-container-high)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]">Cerrar sesión</button>
        </form>
      </div>

      <MetricsSummary
        androidClicks={androidClicks}
        androidToday={androidByDay ? androidByDay[today] ?? 0 : null}
        windows={windowsInstallerSummary}
        lastSnapshot={lastSnapshot}
        windowsActiveByDay={windowsActiveByDay}
        windowsNewByDay={windowsNewByDay}
        today={today}
        utcToday={utcToday}
      />
      <MetricsCharts
        androidByDay={androidByDay}
        windowsSnapshots={windowsSnapshots}
        windowsTotal={windowsInstallerSummary?.totalDownloads ?? null}
        windowsActiveByDay={windowsActiveByDay}
        windowsNewByDay={windowsNewByDay}
        today={today}
        utcToday={utcToday}
      />

      <p className="mt-6 max-w-3xl text-xs leading-5 text-[var(--on-surface-variant)]">Solo se guardan totales agregados, con fecha de Argentina, salvo las instalaciones activas, que usan el día UTC (cambia a las 21:00). Cada historial empieza cuando se activó su medición. GitHub no confirma descargas completas ni instalaciones.</p>
    </main>
  );
}
