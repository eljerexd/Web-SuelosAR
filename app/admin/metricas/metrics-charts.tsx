"use client";

import { useState, type KeyboardEvent } from "react";

import { buildRange, getDailyCounts, getSubsetCounts, getWindowsDailyDeltas, type DailySeries, type MetricsRange } from "@/lib/metrics-series.mjs";

interface MetricsChartsProps {
  /** Null when the storage could not be read. */
  androidByDay: Record<string, number> | null;
  windowsSnapshots: Record<string, number> | null;
  windowsTotal: number | null;
  windowsActiveByDay: Record<string, number> | null;
  windowsNewByDay: Record<string, number> | null;
  /** Buenos Aires calendar day, computed on the server so both renders agree. */
  today: string;
  /** The desktop app reports once per UTC date, so its series uses UTC days. */
  utcToday: string;
}

const numberFormat = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 1 });
const missingPattern = "repeating-linear-gradient(135deg, var(--outline-variant) 0 1px, transparent 1px 6px)";

const ranges: { id: MetricsRange; label: string; previous: string }[] = [
  { id: "week", label: "7 días", previous: "los 7 días anteriores" },
  { id: "month", label: "30 días", previous: "los 30 días anteriores" },
  { id: "months", label: "Meses", previous: "" },
  { id: "years", label: "Años", previous: "" },
];

function getScale(maxValue: number) {
  const roughStep = Math.max(1, maxValue / 4);
  const magnitude = 10 ** Math.floor(Math.log10(roughStep));
  const normalizedStep = roughStep / magnitude;
  const step = (normalizedStep <= 1 ? 1 : normalizedStep <= 2 ? 2 : normalizedStep <= 5 ? 5 : 10) * magnitude;
  return { max: Math.max(step, Math.ceil(maxValue / step) * step), step };
}

function BarChart({ title, description, unit, singular, color, series, range, today, aggregate = "sum", newByDay = null }: {
  title: string;
  description: string;
  unit: string;
  singular: string;
  color: string;
  series: DailySeries | null;
  range: MetricsRange;
  today: string;
  /** "average" is for daily uniques, which cannot be added across days. */
  aggregate?: "sum" | "average";
  /** New installations, drawn as the part of each bar they represent. */
  newByDay?: Record<string, number> | null;
}) {
  const [active, setActive] = useState<number | null>(null);
  const { points, total, previousTotal } = buildRange(range, series ?? {}, today, aggregate);
  const newSeries = newByDay && getSubsetCounts(series ?? {}, newByDay);
  const newBars = newSeries && buildRange(range, newSeries, today, aggregate).points;
  const newTotals = newSeries && buildRange(range, newSeries, today);
  const describeNew = (value: number) => `${numberFormat.format(value)} ${value === 1 ? "nueva" : "nuevas"}`;
  const measured = points.filter(({ value }) => value !== null);
  const { max, step } = getScale(Math.max(0, ...measured.map(({ value }) => value ?? 0)));
  const ticks = Array.from({ length: Math.round(max / step) + 1 }, (_, index) => index * step);
  const labelEvery = points.length > 12 ? 5 : 1;
  const difference = previousTotal === null ? null : total - previousTotal;
  const activePoint = active === null ? null : points[active];
  const unitFor = (value: number) => value === 1 ? singular : unit;
  const perDay = aggregate === "average" ? " por día" : "";
  const grouped = range === "months" || range === "years";
  const describe = (value: number | null) => value === null ? "Sin datos" : `${numberFormat.format(value)} ${unitFor(value)}`;

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") return setActive(null);
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    setActive((current) => Math.min(points.length - 1, Math.max(0, (current ?? points.length - 1 - direction) + direction)));
  }

  return (
    <section className="min-w-0 rounded-3xl border border-[var(--outline-variant)] bg-[var(--surface-container)] p-5 sm:p-7">
      <h3 className="flex items-center gap-2 text-base font-semibold text-[var(--on-surface)]">
        <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
        {title}
      </h3>
      <p className="mt-1 text-xs leading-5 text-[var(--on-surface-variant)]">{description}</p>

      {measured.length === 0 ? (
        <p className="mt-6 rounded-2xl bg-[var(--surface-container-high)] px-4 py-6 text-sm leading-6 text-[var(--on-surface-variant)]">
          {series === null ? "No se pudo leer el historial. Probá recargar la página." : "Todavía no hay datos para este período."}
        </p>
      ) : (
        <>
          {newTotals && (
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--on-surface-variant)]">
              <li className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm" style={{ backgroundColor: color }} aria-hidden="true" />Ya instaladas</li>
              <li className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-[var(--metric-new)]" aria-hidden="true" />Nuevas</li>
            </ul>
          )}
          <div className="mt-5 flex min-h-11 flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="text-3xl font-semibold tracking-tight text-[var(--on-surface)]">
              {numberFormat.format(total)} <span className="text-sm font-medium tracking-normal text-[var(--on-surface-variant)]">{unitFor(total)}{perDay}</span>
            </p>
            {newTotals && <p className="text-xs text-[var(--on-surface-variant)]"><span className="font-semibold text-[var(--on-surface)]">{describeNew(newTotals.total)}</span> en el período</p>}
            {difference !== null && (
              <p className="text-xs text-[var(--on-surface-variant)]">
                <span className="font-semibold text-[var(--on-surface)]">{difference > 0 ? "▲ +" : difference < 0 ? "▼ −" : "= "}{numberFormat.format(Math.abs(difference))}</span>
                {" "}frente a {ranges.find(({ id }) => id === range)!.previous} ({numberFormat.format(previousTotal!)})
              </p>
            )}
          </div>

          <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
            <div className="relative h-44 text-right text-[11px] tabular-nums text-[var(--on-surface-variant)]" aria-hidden="true">
              <span className="invisible">{numberFormat.format(max)}</span>
              {ticks.map((tick) => (
                <span key={tick} className="absolute right-0 -translate-y-1/2" style={{ top: `${(1 - tick / max) * 100}%` }}>{numberFormat.format(tick)}</span>
              ))}
            </div>
            <div
              className="relative h-44 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
              role="group"
              tabIndex={0}
              aria-label={`${title}: ${describe(total)}${perDay} en el período. Usá las flechas izquierda y derecha para recorrer las barras.`}
              onKeyDown={handleKeyDown}
              onBlur={() => setActive(null)}
              onPointerLeave={() => setActive(null)}
            >
              {ticks.map((tick) => (
                <div key={tick} className={`absolute inset-x-0 border-t ${tick === 0 ? "border-[var(--outline)]" : "border-[var(--outline-variant)]/55"}`} style={{ top: `${(1 - tick / max) * 100}%` }} aria-hidden="true" />
              ))}
              <div className="absolute inset-0 flex" aria-hidden="true">
                {points.map(({ key, value }, index) => (
                  <div key={key} className="flex h-full min-w-0 flex-1 items-end justify-center px-px" onPointerEnter={() => setActive(index)} onPointerDown={() => setActive(index)}>
                    {value === null ? (
                      <div className="h-full w-full opacity-60" style={{ backgroundImage: missingPattern }} />
                    ) : (
                      <div
                        className={`flex w-[72%] max-w-6 flex-col justify-end overflow-hidden rounded-t transition-opacity motion-reduce:transition-none ${active === null || active === index ? "" : "opacity-45"}`}
                        style={{ backgroundColor: color, height: `${value === 0 ? 0 : Math.max(2, (value / max) * 100)}%` }}
                      >
                        {newBars && value > 0 && (newBars[index].value ?? 0) > 0 && (
                          <div className="border-t-2 border-[var(--surface-container)] bg-[var(--metric-new)]" style={{ height: `${Math.min(100, (newBars[index].value! / value) * 100)}%` }} />
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div role="status">
                {activePoint && (
                  <div
                    className="pointer-events-none absolute bottom-full z-10 mb-1 w-max max-w-48 rounded-xl bg-[var(--inverse-surface)] px-3 py-2 text-xs text-[var(--inverse-on-surface)] shadow-[var(--shadow-soft)]"
                    style={{ left: `${((active! + 0.5) / points.length) * 100}%`, transform: `translateX(-${((active! + 0.5) / points.length) * 100}%)` }}
                  >
                    <span className="block font-semibold">{describe(activePoint.value)}{activePoint.value !== null && grouped ? perDay : ""}</span>
                    {newTotals && activePoint.value !== null && <span className="block font-semibold">{describeNew(newTotals.points[active!].value ?? 0)}{grouped ? " en total" : ""}</span>}
                    <span className="block">{activePoint.name}{activePoint.key === today ? " (hoy, hasta ahora)" : ""}</span>
                    {activePoint.note && <span className="block">{activePoint.note}</span>}
                  </div>
                )}
              </div>
            </div>
            <div aria-hidden="true" />
            <div className="mt-2 flex text-center text-[11px] leading-tight text-[var(--on-surface-variant)]" aria-hidden="true">
              {points.map(({ key, label, detail }, index) => (
                <span key={key} className="flex min-w-0 flex-1 flex-col items-center whitespace-nowrap">
                  {(points.length - 1 - index) % labelEvery === 0 && <><span className="font-medium">{label}</span><span>{detail}</span></>}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 border-t border-[var(--outline-variant)] pt-3 text-xs text-[var(--on-surface-variant)]">
            {measured.length < points.length && (
              <p className="mb-2 flex items-center gap-2">
                <span className="size-3 shrink-0 rounded-sm border border-[var(--outline-variant)]" style={{ backgroundImage: missingPattern }} aria-hidden="true" />
                Sin datos: no se midió. No equivale a cero.
              </p>
            )}
            <details>
              <summary className="w-fit cursor-pointer rounded py-1 font-medium text-[var(--on-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]">Ver tabla</summary>
              <div className="mt-2 max-h-64 overflow-y-auto">
                <table className="w-full text-left tabular-nums">
                  <thead><tr><th scope="col" className="py-1 font-medium">Período</th><th scope="col" className="py-1 text-right font-medium">{grouped && perDay ? "Promedio diario" : "Valor"}</th>{newTotals && <th scope="col" className="py-1 text-right font-medium">Nuevas</th>}</tr></thead>
                  <tbody>
                    {points.map((point, index) => ({ ...point, added: newTotals?.points[index].value })).reverse().map(({ key, name, value, note, added }) => (
                      <tr key={key} className="border-t border-[var(--outline-variant)]/55">
                        <th scope="row" className="py-1.5 font-normal">{name}{note ? ` · ${note}` : ""}</th>
                        <td className="py-1.5 text-right text-[var(--on-surface)]">{value === null ? "Sin datos" : numberFormat.format(value)}</td>
                        {newTotals && <td className="py-1.5 text-right text-[var(--on-surface)]">{added == null ? "–" : numberFormat.format(added)}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </div>
        </>
      )}
    </section>
  );
}

export function MetricsCharts({ androidByDay, windowsSnapshots, windowsTotal, windowsActiveByDay, windowsNewByDay, today, utcToday }: MetricsChartsProps) {
  const [range, setRange] = useState<MetricsRange>("week");

  return (
    <section className="mt-12" aria-labelledby="metrics-history-heading">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="metrics-history-heading" className="text-xl font-semibold text-[var(--on-surface)]">Evolución</h2>
        <div className="flex rounded-full border border-[var(--outline-variant)] p-1" role="group" aria-label="Período de los gráficos">
          {ranges.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={range === id}
              onClick={() => setRange(id)}
              className={`min-h-10 rounded-full px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:px-4 ${range === id ? "bg-[var(--primary)] text-[var(--on-primary)]" : "text-[var(--on-surface-variant)] hover:bg-[var(--surface-container-high)]"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5 grid items-start gap-4 lg:grid-cols-3">
        <BarChart
          key={`android-${range}`}
          title="Android · Google Play"
          description="Clics en los botones que abren Google Play. No son instalaciones."
          unit="clics"
          singular="clic"
          color="var(--metric-play)"
          series={androidByDay && getDailyCounts(androidByDay, today)}
          range={range}
          today={today}
        />
        <BarChart
          key={`windows-${range}`}
          title="Windows · Instalador"
          description="Aumento diario del contador de GitHub, desde cualquier origen."
          unit="descargas"
          singular="descarga"
          color="var(--metric-downloads)"
          series={windowsSnapshots && getWindowsDailyDeltas(windowsSnapshots, today, windowsTotal)}
          range={range}
          today={today}
        />
        <BarChart
          key={`windows-active-${range}`}
          title="Windows · Uso de la app"
          description="Instalaciones que usaron la app cada día. Es una estimación."
          unit="instalaciones"
          singular="instalación"
          color="var(--metric-active)"
          series={windowsActiveByDay && getDailyCounts(windowsActiveByDay, utcToday)}
          range={range}
          today={utcToday}
          aggregate="average"
          newByDay={windowsNewByDay}
        />
      </div>
    </section>
  );
}
