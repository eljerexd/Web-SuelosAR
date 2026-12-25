import type { ReactNode } from "react";

import { PlatformIcon } from "@/components/ui/platform-icon";
import type { GitHubWindowsInstallerDownloadSummary } from "@/lib/downloads";
import { formatDay } from "@/lib/metrics-series.mjs";

function formattedCount(value: number | null) {
  return value === null ? "No disponible" : new Intl.NumberFormat("es-AR").format(value);
}

function Tile({ platform, label, value, children }: { platform: "android" | "windows"; label: string; value: number | null; children: ReactNode }) {
  return (
    <div className="flex flex-col rounded-3xl border border-[var(--outline-variant)] bg-[var(--surface-container)] p-6 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[var(--primary-container)] text-[var(--on-primary-container)]" aria-hidden="true">
          <PlatformIcon platform={platform} size={19} />
        </span>
        <h2 className="text-sm font-medium text-[var(--on-surface-variant)]">{label}</h2>
      </div>
      <p className={`mt-5 font-semibold tracking-tight text-[var(--on-surface)] ${value === null ? "text-2xl" : "text-5xl"}`}>{formattedCount(value)}</p>
      <div className="mt-auto pt-5 text-sm leading-6 text-[var(--on-surface-variant)]">{children}</div>
    </div>
  );
}

export function MetricsSummary({ androidClicks, androidToday, windows, lastSnapshot, today }: {
  androidClicks: number | null;
  androidToday: number | null;
  windows: GitHubWindowsInstallerDownloadSummary | null;
  lastSnapshot: string | null;
  today: string;
}) {
  const release = windows?.latestRelease;

  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2">
      <Tile platform="android" label="Clics en Google Play" value={androidClicks}>
        {androidToday !== null && <p><strong className="font-semibold text-[var(--on-surface)]">{formattedCount(androidToday)}</strong> hoy</p>}
      </Tile>
      <Tile platform="windows" label="Descargas del instalador" value={windows?.totalDownloads ?? null}>
        {release && (
          <p><strong className="font-semibold text-[var(--on-surface)]">{formattedCount(release.downloads)}</strong> de la versión {release.version}, publicada el {formatDay(release.publishedAt.slice(0, 10))}</p>
        )}
        {lastSnapshot && (
          <p className={lastSnapshot < today ? "font-medium text-[var(--status-preparation)]" : ""}>
            {lastSnapshot < today ? "⚠ Falta el registro de hoy. Último" : "Último registro diario"}: {formatDay(lastSnapshot)}
          </p>
        )}
      </Tile>
    </div>
  );
}
