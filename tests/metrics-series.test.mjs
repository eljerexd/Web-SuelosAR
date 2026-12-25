import assert from "node:assert/strict";
import test from "node:test";

import { buildRange, getAndroidDailyCounts, getWindowsDailyDeltas } from "../lib/metrics-series.mjs";

test("Windows midnight snapshots are attributed to the day that ended, across year boundaries", () => {
  const series = getWindowsDailyDeltas({ "2026-12-31": 100, "2027-01-01": 107 }, "2027-01-01", 109);
  assert.deepEqual(series, { "2026-12-31": { value: 7, days: 1 }, "2027-01-01": { value: 2, days: 1 } });
  const years = buildRange("years", series, "2027-01-01").points;
  assert.deepEqual(years.map(({ key, value }) => [key, value]), [["2026", 7], ["2027", 2]]);
});

test("missed Windows snapshots stay unknown and the accumulated difference is flagged", () => {
  const series = getWindowsDailyDeltas({ "2026-12-20": 10, "2026-12-23": 16 }, "2026-12-23", null);
  const points = buildRange("week", series, "2026-12-23").points;
  assert.deepEqual(points.map(({ value }) => value), [null, null, null, null, null, 6, null]);
  assert.equal(points[5].note, "Acumulado de 3 días");
});

test("Android distinguishes unmeasured days from real zeros and compares only complete periods", () => {
  const series = getAndroidDailyCounts({ "2026-12-19": 3, "2026-12-21": 2 }, "2026-12-21");
  const week = buildRange("week", series, "2026-12-21");
  assert.deepEqual(week.points.map(({ value }) => value), [null, null, null, null, 3, 0, 2]);
  assert.equal(week.previousTotal, null);

  const full = getAndroidDailyCounts({ "2026-12-01": 1, "2026-12-10": 4 }, "2026-12-21");
  assert.equal(buildRange("week", full, "2026-12-21").previousTotal, 4);
});
