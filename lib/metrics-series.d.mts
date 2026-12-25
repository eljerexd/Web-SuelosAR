export type MetricsRange = "week" | "month" | "months" | "years";
export type DailySeries = Record<string, { value: number; days: number }>;

export interface MetricsPoint {
  key: string;
  label: string;
  detail: string;
  name: string;
  value: number | null;
  note: string | null;
}

export function addDays(key: string, amount: number): string;
export function formatDay(key: string): string;
export function getDailyCounts(daily: Record<string, number>, today: string): DailySeries;
export function getSubsetCounts(series: DailySeries, daily: Record<string, number>): DailySeries;
export function getWindowsDailyDeltas(snapshots: Record<string, number>, today: string, currentTotal?: number | null): DailySeries;
export function buildRange(range: MetricsRange, series: DailySeries, today: string, aggregate?: "sum" | "average"): { points: MetricsPoint[]; total: number; previousTotal: number | null };
