"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";

import { useI18n } from "@/components/i18n/i18n-provider";
import { nextProvince, publishedProvinces } from "@/lib/provinces";

import { argentinaProvincePaths, argentinaViewBox } from "./argentina-map-paths";

const total = publishedProvinces.length;
const firstDelay = 250;
const stepDelay = 420;
const [, , viewBoxWidth, viewBoxHeight] = argentinaViewBox.split(" ").map(Number);

/** The next province is drawn last so its dashed outline is not covered by its neighbors. */
const orderedPaths = [...argentinaProvincePaths].sort((a, b) => Number(a.slug === nextProvince.slug) - Number(b.slug === nextProvince.slug));

/**
 * Desktop labels, in map units: `anchor` is a point inside the province, `labelY` the height of its label.
 * They use the empty space on both sides of a tall, narrow country. A new province needs an entry here.
 */
const callouts: Record<string, { side: "left" | "right"; anchor: [number, number]; labelY: number }> = {
  cordoba: { side: "left", anchor: [215, 240], labelY: 260 },
  "san-luis": { side: "left", anchor: [168, 320], labelY: 410 },
  "santa-fe": { side: "right", anchor: [294, 200], labelY: 110 },
  "entre-rios": { side: "right", anchor: [326, 262], labelY: 262 },
  "buenos-aires": { side: "right", anchor: [310, 385], labelY: 414 },
};
const calloutReach = 190;
const labelOffset = `${((viewBoxWidth + calloutReach + 16) / viewBoxWidth) * 100}%`;

const getCalloutPoints = ({ side, anchor, labelY }: (typeof callouts)[string]) => {
  const [end, elbow] = side === "left" ? [-calloutReach, -10] : [viewBoxWidth + calloutReach, viewBoxWidth + 10];
  return `${end},${labelY} ${elbow},${labelY} ${anchor.join(",")}`;
};

interface Selection {
  slug: string;
  /** Vertical center of the province, in % of the map: the card sits beside the map at that height. */
  y: number;
  /** Opened by touch: there is no hover, so the card stays and is what opens the page. */
  pinned: boolean;
}

/**
 * Coverage map: colors each available province once, in release order, when it enters the viewport.
 * Hover (mouse), tap (touch) or focus (keyboard) shows a province's data: next to its label
 * on desktop, in a card on smaller screens.
 */
export function CoverageMap() {
  const reducedMotion = useReducedMotion();
  const router = useRouter();
  const { dictionary } = useI18n();
  const copy = dictionary.features.coverageMap;
  const [revealed, setRevealed] = useState(0);
  const [selection, setSelection] = useState<Selection | null>(null);
  const timers = useRef<number[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);
  const lastPointerType = useRef("mouse");

  const selectedPath = orderedPaths.find(({ slug }) => slug === selection?.slug)?.d;
  const selectedProvince = publishedProvinces.find(({ slug }) => slug === selection?.slug);

  const startReveal = useCallback(() => {
    if (timers.current.length > 0) return;
    // Decided here, not while rendering, so the first client render always matches the server HTML.
    if (reducedMotion) {
      setRevealed(total);
      return;
    }
    timers.current = publishedProvinces.map((_, index) => (
      window.setTimeout(() => setRevealed(index + 1), firstDelay + index * stepDelay)
    ));
  }, [reducedMotion]);

  useEffect(() => () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }, []);

  const select = (slug: string, pinned = false) => {
    const box = svgRef.current?.querySelector<SVGPathElement>(`[data-province="${slug}"]`)?.getBBox();
    if (!box) return;
    setSelection({ slug, pinned, y: ((box.y + box.height / 2) / viewBoxHeight) * 100 });
  };

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    lastPointerType.current = event.pointerType;
    if (event.pointerType !== "mouse" && !(event.target as Element).closest("[data-province], [data-province-card]")) setSelection(null);
  };

  return (
    <section id="coverage" className="scroll-mt-20 px-5 py-14 sm:px-8 lg:py-6" aria-labelledby="coverage-title" onPointerDown={handlePointerDown}>
      <motion.div className="relative mx-auto max-w-6xl text-center" onViewportEnter={startReveal} viewport={{ once: true, amount: 0.2 }}>
        <div className="lg:absolute lg:left-0 lg:top-4 lg:text-left">
          <h2 id="coverage-title" className="text-3xl font-bold tracking-[-0.04em] text-[var(--on-surface)] sm:text-4xl">{copy.title}</h2>
          <p className="mt-2 text-base text-[var(--on-surface-variant)]">
            <span className="sr-only">{total} {copy.countLabel}</span>
            <span className="inline-flex items-center gap-3" aria-hidden="true">
              <span className="inline-grid min-w-6 text-4xl font-bold leading-none tabular-nums text-[var(--primary)]">
                <AnimatePresence initial={false}>
                  <motion.span
                    key={revealed}
                    className="col-start-1 row-start-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.28 }}
                  >
                    {revealed}
                  </motion.span>
                </AnimatePresence>
              </span>
              {copy.countLabel}
            </span>
          </p>
        </div>

        <div className="relative mx-auto mt-8 w-fit lg:mt-0">
          <svg ref={svgRef} viewBox={argentinaViewBox} role="img" aria-label={copy.mapLabel} className="block h-[34rem] w-auto overflow-visible sm:h-[36rem] lg:h-[clamp(30rem,min(calc(100svh_-_8.25rem),calc(114vw_-_32rem)),56rem)]">
            {orderedPaths.map(({ slug, d }) => {
              const index = publishedProvinces.findIndex((province) => province.slug === slug);
              const province = publishedProvinces[index];
              const isNext = slug === nextProvince.slug;
              const isInteractive = Boolean(province) || isNext;
              const isColored = Boolean(province) && index < revealed;
              const fill = isColored ? "var(--primary)" : isNext ? "color-mix(in srgb, var(--status-preparation) 24%, var(--surface-container-high))" : "var(--surface-container-high)";
              const opacity = isColored && selection && selection.slug !== slug ? 0.75 : 1;

              return (
                <path
                  key={slug}
                  d={d}
                  data-province={isInteractive ? slug : undefined}
                  vectorEffect="non-scaling-stroke"
                  strokeLinejoin="round"
                  strokeWidth={isNext ? 1.5 : 0.8}
                  strokeDasharray={isNext ? "3 3" : undefined}
                  style={{ fill, opacity, stroke: isNext ? "var(--status-preparation)" : "var(--surface)" }}
                  className={`transition-[fill,opacity] duration-500 motion-reduce:transition-none ${province ? "cursor-pointer" : ""}`}
                  onPointerEnter={isInteractive ? (event) => { if (event.pointerType === "mouse") select(slug); } : undefined}
                  onPointerLeave={isInteractive ? (event) => { if (event.pointerType === "mouse") setSelection(null); } : undefined}
                  onClick={isInteractive ? () => {
                    if (lastPointerType.current !== "mouse") select(slug, true);
                    else if (province) router.push(province.path);
                  } : undefined}
                />
              );
            })}
            {/* Drawn on top, so the outline is complete and the hovered shape never moves in the DOM. */}
            {selectedPath ? <path d={selectedPath} fill="none" stroke="var(--on-surface)" strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" pointerEvents="none" /> : null}
            <g className="hidden lg:block" fill="none" pointerEvents="none">
              {Object.entries(callouts).map(([slug, callout]) => (
                <g key={slug} className="transition-[stroke] duration-300 motion-reduce:transition-none" style={{ stroke: selection?.slug === slug ? "var(--on-surface)" : "var(--outline)" }}>
                  <polyline points={getCalloutPoints(callout)} strokeWidth={1} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                  <circle cx={callout.anchor[0]} cy={callout.anchor[1]} r={5} style={{ fill: "var(--on-surface)", stroke: "var(--surface)" }} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
                </g>
              ))}
            </g>
          </svg>

          <ul className="hidden lg:block">
            {publishedProvinces.map(({ slug, path, catalogKey, soilData }) => (
              <CalloutLabel key={slug} slug={slug}>
                <Link
                  href={path}
                  className="block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
                  onPointerEnter={() => select(slug)}
                  onPointerLeave={() => setSelection(null)}
                  onFocus={() => select(slug)}
                  onBlur={() => setSelection(null)}
                >
                  <span className={`block text-xl font-semibold leading-7 transition-colors ${selection?.slug === slug ? "text-[var(--primary)]" : "text-[var(--on-surface)]"}`}>{dictionary.catalog.cards[catalogKey].title}</span>
                  <span className={`block text-sm leading-5 text-[var(--on-surface-variant)] transition-opacity duration-300 motion-reduce:transition-none ${selection?.slug === slug ? "opacity-100" : "opacity-0"}`}>
                    <span className="font-semibold tabular-nums text-[var(--on-surface)]">{soilData.count}</span> {copy.units[soilData.unit]} · <span className="font-medium text-[var(--primary)]">{copy.availableLabel}</span>
                  </span>
                </Link>
              </CalloutLabel>
            ))}
            <CalloutLabel slug={nextProvince.slug}>
              <div onPointerEnter={() => select(nextProvince.slug)} onPointerLeave={() => setSelection(null)}>
                <span className={`block text-xl font-semibold leading-7 transition-colors ${selection?.slug === nextProvince.slug ? "text-[var(--status-preparation)]" : "text-[var(--on-surface)]"}`}>{nextProvince.name}</span>
                <span className={`block text-sm font-medium leading-5 text-[var(--status-preparation)] transition-opacity duration-300 motion-reduce:transition-none ${selection?.slug === nextProvince.slug ? "opacity-100" : "opacity-0"}`}>{copy.nextLabel}</span>
              </div>
            </CalloutLabel>
          </ul>

          {/* Phones and tablets. Always over the sea, so it never covers a province (on phones, the free area below Buenos Aires).
              Visual only: the hidden list below carries the same data and links for assistive technology. */}
          {selection ? (
            <div
              data-province-card
              aria-hidden="true"
              className={`absolute left-[45%] top-[56%] z-10 w-max rounded-2xl lg:hidden sm:left-[calc(100%_+_1.25rem)] sm:top-[var(--card-y)] sm:-translate-y-1/2 border border-[var(--outline-variant)] bg-[var(--surface-container)] px-3.5 py-3 text-left shadow-[var(--shadow-soft)] ${selection.pinned && selectedProvince ? "cursor-pointer" : "pointer-events-none"}`}
              style={{ "--card-y": `${selection.y}%` } as CSSProperties}
              onClick={selection.pinned && selectedProvince ? () => router.push(selectedProvince.path) : undefined}
            >
              <p className="flex items-center justify-between gap-4 font-semibold text-[var(--on-surface)]">
                {selectedProvince ? dictionary.catalog.cards[selectedProvince.catalogKey].title : nextProvince.name}
                {selectedProvince ? <ArrowUpRight size={16} className="text-[var(--on-surface-variant)]" /> : null}
              </p>
              {selectedProvince ? (
                <p className="mt-0.5 text-sm text-[var(--on-surface-variant)]">
                  <span className="font-semibold tabular-nums text-[var(--on-surface)]">{selectedProvince.soilData.count}</span> {copy.units[selectedProvince.soilData.unit]}
                </p>
              ) : null}
              <p className={`mt-1.5 flex items-center gap-1.5 text-xs font-medium ${selectedProvince ? "text-[var(--primary)]" : "text-[var(--status-preparation)]"}`}>
                <span className="size-1.5 rounded-full bg-current" />
                {selectedProvince ? copy.availableLabel : copy.nextLabel}
              </p>
            </div>
          ) : null}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[var(--on-surface-variant)] sm:text-sm lg:absolute lg:bottom-4 lg:left-0 lg:mt-0 lg:flex-col lg:items-start">
          <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />{copy.availableLabel}</span>
          <span className="inline-flex items-center gap-2"><span className="w-5 border-t-2 border-dashed border-[var(--status-preparation)]" aria-hidden="true" />{copy.nextLabel}</span>
        </div>

        <ul className="sr-only lg:hidden">
          {publishedProvinces.map(({ slug, path, catalogKey, soilData }) => (
            <li key={slug}>
              <Link href={path} onFocus={() => select(slug)} onBlur={() => setSelection(null)}>
                {dictionary.catalog.cards[catalogKey].title}: {soilData.count} {copy.units[soilData.unit]}. {copy.availableLabel}
              </Link>
            </li>
          ))}
          <li>{nextProvince.name}: {copy.nextLabel}</li>
        </ul>
      </motion.div>
    </section>
  );
}

function CalloutLabel({ slug, children }: { slug: string; children: ReactNode }) {
  const callout = callouts[slug];
  if (!callout) return null;

  return (
    <li
      className={`absolute w-max -translate-y-3.5 ${callout.side === "left" ? "text-right" : "text-left"}`}
      style={{ top: `${(callout.labelY / viewBoxHeight) * 100}%`, [callout.side === "left" ? "right" : "left"]: labelOffset }}
    >
      {children}
    </li>
  );
}
