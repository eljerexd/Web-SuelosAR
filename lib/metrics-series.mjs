const dayMs = 86_400_000;
const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const weekdays = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];

const toDate = (key) => new Date(`${key}T00:00:00Z`);
export const addDays = (key, amount) => new Date(toDate(key).getTime() + amount * dayMs).toISOString().slice(0, 10);
const daysBetween = (from, to) => Math.round((toDate(to) - toDate(from)) / dayMs);

export function formatDay(key) {
  const date = toDate(key);
  return `${date.getUTCDate()} ${months[date.getUTCMonth()]}`;
}

/** Days before the first count are absent; later days without clicks are real zeros. */
export function getAndroidDailyCounts(daily, today) {
  const [first] = Object.keys(daily).sort();
  const series = {};
  if (!first) return series;
  for (let day = first; day <= today; day = addDays(day, 1)) series[day] = { value: daily[day] ?? 0, days: 1 };
  return series;
}

/**
 * Snapshots run at midnight in Buenos Aires, so the difference between two of them belongs to the
 * day that just ended. When runs were missed, the last covered day carries the whole difference.
 */
export function getWindowsDailyDeltas(snapshots, today, currentTotal = null) {
  const readings = Object.entries(snapshots)
    .filter(([day]) => day <= today)
    .sort(([left], [right]) => left.localeCompare(right));
  if (readings.length > 0 && currentTotal !== null) readings.push([addDays(today, 1), currentTotal]);

  const series = {};
  for (let index = 1; index < readings.length; index += 1) {
    const [from, previous] = readings[index - 1];
    const [to, total] = readings[index];
    series[addDays(to, -1)] = { value: Math.max(0, total - previous), days: daysBetween(from, to) };
  }
  return series;
}

function dayPoint(series, key, range) {
  const entry = series[key];
  const date = toDate(key);
  return {
    key,
    label: range === "week" ? weekdays[date.getUTCDay()] : String(date.getUTCDate()),
    detail: range === "week" ? String(date.getUTCDate()) : months[date.getUTCMonth()],
    name: `${weekdays[date.getUTCDay()]} ${formatDay(key)}`,
    value: entry?.value ?? null,
    note: entry && entry.days > 1 ? `Acumulado de ${entry.days} días` : null,
  };
}

function groupPoint(series, firstDay, prefix, label, detail) {
  const entries = Object.entries(series).filter(([day]) => day.startsWith(prefix));
  return {
    key: prefix,
    label,
    detail,
    name: detail ? `${label} ${prefix.slice(0, 4)}` : label,
    value: entries.length > 0 ? entries.reduce((sum, [, { value }]) => sum + value, 0) : null,
    note: firstDay?.startsWith(prefix) && !firstDay.endsWith(detail ? "-01" : "-01-01") ? `Datos desde el ${formatDay(firstDay)}` : null,
  };
}

/** Points for a range plus the previous equivalent total, which is null unless fully measured. */
export function buildRange(range, series, today) {
  if (range === "week" || range === "month") {
    const length = range === "week" ? 7 : 30;
    const window = (end) => Array.from({ length }, (_, index) => dayPoint(series, addDays(end, index - length + 1), range));
    const previous = window(addDays(today, -length));
    return {
      points: window(today),
      previousTotal: previous.every(({ value }) => value !== null)
        ? previous.reduce((sum, { value }) => sum + value, 0)
        : null,
    };
  }

  const [firstDay] = Object.keys(series).sort();
  const year = Number(today.slice(0, 4));
  if (range === "years") {
    const start = Math.max(year - 5, Number((firstDay ?? today).slice(0, 4)));
    return {
      points: Array.from({ length: year - start + 1 }, (_, index) => groupPoint(series, firstDay, String(start + index), String(start + index), "")),
      previousTotal: null,
    };
  }

  const monthIndex = (key) => Number(key.slice(0, 4)) * 12 + Number(key.slice(5, 7)) - 1;
  const current = monthIndex(today);
  const start = Math.max(current - 11, Math.min(current - 5, monthIndex(firstDay ?? today)));
  return {
    points: Array.from({ length: current - start + 1 }, (_, index) => {
      const value = start + index;
      const pointYear = Math.floor(value / 12);
      const month = value % 12;
      return groupPoint(series, firstDay, `${pointYear}-${String(month + 1).padStart(2, "0")}`, months[month], String(pointYear).slice(-2));
    }),
    previousTotal: null,
  };
}
