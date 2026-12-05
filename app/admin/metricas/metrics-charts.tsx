"use client";

import { useMemo, useState } from "react";

type Range = "week" | "months" | "years";
type DailyValues = Record<string, number>;

interface MetricsChartsProps {
  androidByDay: DailyValues;
  windowsSnapshots: DailyValues;
}

interface ChartPoint {
  label: string;
  detail: string;
  value: number | null;
}

const numberFormat = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 1 });

function localDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function makePoints(range: Range, daily: DailyValues): ChartPoint[] {
  const today = new Date();
  const values = new Map<string, number | null>();

  if (range === "week") {
    for (let offset = 6; offset >= 0; offset -= 1) {
      const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
      const key = localDateKey(date);
      values.set(key, daily[key] ?? 0);
    }

    return [...values].map(([key, value]) => {
      const date = new Date(Number(key.slice(0, 4)), Number(key.slice(5, 7)) - 1, Number(key.slice(8, 10)));
      const weekday = new Intl.DateTimeFormat("es-AR", { weekday: "short" }).format(date).replace(".", "");
      const dayMonth = new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "short" }).format(date).replace(".", "");
      return { label: weekday, detail: dayMonth, value };
    });
  }

  const count = range === "months" ? 12 : 6;
  for (let offset = count - 1; offset >= 0; offset -= 1) {
    if (range === "months") {
      const date = new Date(today.getFullYear(), today.getMonth() - offset, 1);
      values.set(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`, 0);
    } else {
      values.set(String(today.getFullYear() - offset), 0);
    }
  }

  for (const [day, value] of Object.entries(daily)) {
    const key = range === "months" ? day.slice(0, 7) : day.slice(0, 4);
    if (values.has(key)) values.set(key, (values.get(key) ?? 0) + value);
  }

  return [...values].map(([key, value]) => {
    if (range === "years") return { label: key, detail: "", value };
    const year = key.slice(0, 4);
    const month = new Intl.DateTimeFormat("es-AR", { month: "short" })
      .format(new Date(Number(year), Number(key.slice(5, 7)) - 1, 1))
      .replace(".", "");
    return { label: month, detail: year.slice(-2), value };
  });
}

function getWindowsDailyDeltas(snapshots: DailyValues): DailyValues {
  const ordered = Object.entries(snapshots).sort(([left], [right]) => left.localeCompare(right));
  const deltas: DailyValues = {};
  let previous: number | null = null;

  for (const [day, cumulative] of ordered) {
    if (previous !== null) deltas[day] = Math.max(0, cumulative - previous);
    previous = cumulative;
  }

  return deltas;
}

function getScale(maxValue: number) {
  if (maxValue <= 10) return { max: Math.max(1, Math.ceil(maxValue)), step: 1 };

  const roughStep = maxValue / 4;
  const magnitude = 10 ** Math.floor(Math.log10(roughStep));
  const normalizedStep = roughStep / magnitude;
  const step = (normalizedStep <= 1 ? 1 : normalizedStep <= 2 ? 2 : normalizedStep <= 5 ? 5 : 10) * magnitude;
  return { max: Math.ceil(maxValue / step) * step, step };
}

function BarChart({
  title,
  description,
  points,
  unit,
  periodSummary,
}: {
  title: string;
  description: string;
  points: ChartPoint[];
  unit: string;
  periodSummary: string;
}) {
  const values = points.map(({ value }) => value ?? 0);
  const hasData = points.some(({ value }) => value !== null && value > 0);
  const maxValue = Math.max(0, ...values);
  const { max, step } = getScale(maxValue);
  const ticks = Array.from({ length: Math.floor(max / step) + 1 }, (_, index) => index * step).reverse();
  const total = points.reduce((sum, point) => sum + (point.value ?? 0), 0);
  const peak = maxValue;

  return (
    <section className="rounded-3xl border border-[var(--outline-variant)] bg-[var(--surface-container)] p-5 sm:p-7">
      <h3 className="text-base font-semibold text-[var(--on-surface)]">{title}</h3>
      <p className="mt-1 text-xs leading-5 text-[var(--on-surface-variant)]">{description}</p>
      {hasData ? (
        <>
          <div
            className="mt-5 grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-2"
            role="img"
            aria-label={`Gráfico de barras: ${title}. ${points.map(({ label, detail, value }) => `${label} ${detail}: ${value === null ? "sin dato" : `${numberFormat.format(value)} ${unit}`}`).join("; ")}. ${periodSummary}: ${numberFormat.format(total)} ${unit}.`}
          >
            <div className="relative h-44 text-right text-[10px] tabular-nums text-[var(--on-surface-variant)] sm:text-xs" aria-hidden="true">
              {ticks.map((tick) => (
                <span
                  key={tick}
                  className="absolute right-0 -translate-y-1/2"
                  style={{ top: `${(1 - tick / max) * 100}%` }}
                >
                  {numberFormat.format(tick)}
                </span>
              ))}
            </div>
            <div className="relative h-44">
              <div className="absolute inset-0" aria-hidden="true">
                {ticks.map((tick) => (
                  <div
                    key={tick}
                    className={`absolute inset-x-0 border-t ${tick === 0 ? "border-[var(--outline)]" : "border-[var(--outline-variant)]/55"}`}
                    style={{ top: `${(1 - tick / max) * 100}%` }}
                  />
                ))}
              </div>
              <div className="absolute inset-0 grid items-end gap-1 sm:gap-2" style={{ gridTemplateColumns: `repeat(${points.length}, minmax(0, 1fr))` }}>
                {points.map(({ label, detail, value }, index) => {
                  const barHeight = value === null || value === 0 ? 0 : Math.max(2, (value / max) * 100);
                  const accessibleLabel = `${label} ${detail}: ${value === null ? "sin dato" : `${numberFormat.format(value)} ${unit}`}`;
                  return (
                    <div key={`${label}-${detail}-${index}`} className="relative flex h-full min-w-0 items-end justify-center" title={accessibleLabel}>
                      <div
                        className="w-[72%] max-w-20 rounded-t-md bg-[var(--primary)] opacity-80"
                        style={{ height: `${barHeight}%` }}
                        aria-hidden="true"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
            <div aria-hidden="true" />
            <div className="mt-2 grid min-h-9 gap-1 text-center text-[9px] leading-tight text-[var(--on-surface-variant)] sm:text-[11px]" style={{ gridTemplateColumns: `repeat(${points.length}, minmax(0, 1fr))` }}>
              {points.map(({ label, detail }, index) => (
                <span key={`${label}-${detail}-${index}`} className="min-w-0">
                  <span className="block truncate font-medium">{label}</span>
                  {detail && <span className="block truncate">{detail}</span>}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-[var(--outline-variant)] pt-3 text-xs text-[var(--on-surface-variant)]">
            <p><span className="font-medium text-[var(--on-surface)]">{periodSummary}:</span> {numberFormat.format(total)} {unit}</p>
            <p><span className="font-medium text-[var(--on-surface)]">Mayor valor del período:</span> {numberFormat.format(peak)} {unit}</p>
          </div>
        </>
      ) : (
        <p className="mt-5 rounded-2xl bg-[var(--surface-container-high)] px-4 py-6 text-sm leading-6 text-[var(--on-surface-variant)]">
          El historial de este período comenzará a mostrarse a medida que se recopilen datos diarios. No hay datos históricos suficientes para reconstruir períodos anteriores.
        </p>
      )}
    </section>
  );
}

export function MetricsCharts({ androidByDay, windowsSnapshots }: MetricsChartsProps) {
  const [range, setRange] = useState<Range>("week");
  const windowsByDay = useMemo(() => getWindowsDailyDeltas(windowsSnapshots), [windowsSnapshots]);
  const androidPoints = useMemo(() => makePoints(range, androidByDay), [range, androidByDay]);
  const windowsPoints = useMemo(() => makePoints(range, windowsByDay), [range, windowsByDay]);

  const ranges: { id: Range; label: string }[] = [
    { id: "week", label: "7 días" },
    { id: "months", label: "Meses" },
    { id: "years", label: "Años" },
  ];

  return (
    <section className="mt-10" aria-labelledby="metrics-history-heading">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="metrics-history-heading" className="text-xl font-semibold text-[var(--on-surface)]">Actividad agregada</h2>
          <p className="mt-1 text-sm text-[var(--on-surface-variant)]">Elegí el agrupamiento. Cada historial comienza cuando se activó su medición; no hay datos anteriores para reconstruirlo.</p>
        </div>
        <div className="flex rounded-full border border-[var(--outline-variant)] p-1" role="group" aria-label="Período de los gráficos">
          {ranges.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={range === id}
              onClick={() => setRange(id)}
              className={`min-h-10 rounded-full px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${range === id ? "bg-[var(--primary)] text-[var(--on-primary)]" : "text-[var(--on-surface-variant)] hover:bg-[var(--surface-container-high)]"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5 grid gap-4">
        <BarChart
          title="Clics en Google Play · Android"
          description="Cada barra muestra los clics agregados en ese día, mes o año."
          points={androidPoints}
          unit="clics"
          periodSummary="Clics en el período"
        />
        <BarChart
          title="Aumentos observados en GitHub · Instalador Windows"
          description="Diferencia entre snapshots diarios del contador acumulado de GitHub."
          points={windowsPoints}
          unit="descargas reportadas"
          periodSummary="Variación observada"
        />
      </div>
      <p className="mt-3 text-xs leading-5 text-[var(--on-surface-variant)]">Las métricas no representan lo mismo: Android cuenta clics en el botón de Google Play; Windows estima variaciones del contador de GitHub, que pueden incluir descargas desde otros sitios. El primer snapshot fija una base y no permite calcular ese día; GitHub no confirma transferencias completas ni instalaciones.</p>
    </section>
  );
}
