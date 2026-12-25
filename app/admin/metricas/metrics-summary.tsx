import type { ReactNode } from "react";

import { PlatformIcon } from "@/components/ui/platform-icon";
import type { GitHubWindowsInstallerDownloadSummary } from "@/lib/downloads";
import { addDays, formatDay } from "@/lib/metrics-series.mjs";

function formattedCount(value: number | null) {
  return value === null ? "No disponible" : new Intl.NumberFormat("es-AR").format(value);
}

function Tile({ platform, color, label, value, children }: { platform: "android" | "windows"; color: string; label: string; value: number | null; children: ReactNode }) {
  return (
    <div className="flex flex-col rounded-3xl border border-[var(--outline-variant)] bg-[var(--surface-container)] p-6 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-2xl text-[var(--surface)]" style={{ backgroundColor: color }} aria-hidden="true">
          <PlatformIcon platform={platform} size={19} />
        </span>
        <h2 className="text-sm font-medium text-[var(--on-surface-variant)]">{label}</h2>
      </div>
      <p className={`mt-5 font-semibold tracking-tight text-[var(--on-surface)] ${value === null ? "text-2xl" : "text-5xl"}`}>{formattedCount(value)}</p>
      <div className="mt-auto pt-5 text-sm leading-6 text-[var(--on-surface-variant)]">{children}</div>
    </div>
  );
}

export function MetricsSummary({ androidClicks, androidToday, windows, lastSnapshot, windowsActiveByDay, windowsNewByDay, today, utcToday }: {
  androidClicks: number | null;
  androidToday: number | null;
  windows: GitHubWindowsInstallerDownloadSummary | null;
  lastSnapshot: string | null;
  windowsActiveByDay: Record<string, number> | null;
  windowsNewByDay: Record<string, number> | null;
  today: string;
  utcToday: string;
}) {
  const release = windows?.latestRelease;
  const yesterday = addDays(utcToday, -1);
  const hasActiveHistory = windowsActiveByDay !== null && Object.keys(windowsActiveByDay).length > 0;
  const measuredYesterday = hasActiveHistory && Object.keys(windowsActiveByDay).some((day) => day <= yesterday);

  return (
    <div className="mt-10 grid gap-4 lg:grid-cols-3">
      <Tile platform="android" color="var(--metric-play)" label="Clics en Google Play" value={androidClicks}>
        {androidToday !== null && <p><strong className="font-semibold text-[var(--on-surface)]">{formattedCount(androidToday)}</strong> hoy</p>}
      </Tile>
      <Tile platform="windows" color="var(--metric-downloads)" label="Descargas del instalador" value={windows?.totalDownloads ?? null}>
        {release && (
          <p><strong className="font-semibold text-[var(--on-surface)]">{formattedCount(release.downloads)}</strong> de la versión {release.version}, publicada el {formatDay(release.publishedAt.slice(0, 10))}</p>
        )}
        {lastSnapshot && (
          <p className={lastSnapshot < today ? "font-medium text-[var(--status-preparation)]" : ""}>
            {lastSnapshot < today ? "⚠ Falta el registro de hoy. Último" : "Último registro diario"}: {formatDay(lastSnapshot)}
          </p>
        )}
      </Tile>
      <Tile platform="windows" color="var(--metric-active)" label="Instalaciones de Windows activas hoy" value={windowsActiveByDay && (windowsActiveByDay[utcToday] ?? 0)}>
        {windowsActiveByDay && !hasActiveHistory && <p>Todavía no llegó ningún aviso de la app.</p>}
        {hasActiveHistory && windowsNewByDay && <p><strong className="font-semibold text-[var(--on-surface)]">{formattedCount(windowsNewByDay[utcToday] ?? 0)}</strong> {windowsNewByDay[utcToday] === 1 ? "nueva" : "nuevas"} hoy</p>}
        {measuredYesterday && <p><strong className="font-semibold text-[var(--on-surface)]">{formattedCount(windowsActiveByDay[yesterday] ?? 0)}</strong> {windowsActiveByDay[yesterday] === 1 ? "activa" : "activas"} ayer</p>}
      </Tile>
    </div>
  );
}
