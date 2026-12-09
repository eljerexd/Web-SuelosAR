import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { parseWindowsAnalyticsPayload } from "../lib/windows-analytics.mjs";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Windows analytics accepts only a pseudonymous client ID and allowlisted events", () => {
  assert.deepEqual(parseWindowsAnalyticsPayload({
    client_id: "12001.45002",
    events: ["windows_first_open", "app_open"],
  }), {
    clientId: "12001.45002",
    events: ["windows_first_open", "app_open"],
  });
  assert.equal(parseWindowsAnalyticsPayload({ client_id: "bad", events: ["app_open"] }), null);
  assert.equal(parseWindowsAnalyticsPayload({ client_id: "1.2", events: ["search"] }), null);
  assert.equal(parseWindowsAnalyticsPayload({
    client_id: "1.2",
    events: ["app_open"],
    email: "user@example.com",
  }), null);
  assert.equal(parseWindowsAnalyticsPayload({
    client_id: "1.2",
    events: ["app_open", "app_open"],
  }), null);
});

test("Windows analytics route fixes the GA4 destination and keeps secrets server-side", async () => {
  const route = await read("../app/api/metrics/windows-active/route.ts");
  const example = await read("../.env.example");
  const docs = await read("../docs/metrics-setup.md");

  assert.match(route, /https:\/\/www\.google-analytics\.com\/mp\/collect/);
  assert.match(route, /process\.env\.GA4_MEASUREMENT_ID/);
  assert.match(route, /process\.env\.GA4_API_SECRET/);
  assert.match(route, /allowWindowsAnalyticsRequest\(\)/);
  assert.doesNotMatch(route, /console\.(?:log|error|warn)/);
  assert.doesNotMatch(route, /request\.headers\.get\(["'](?:x-forwarded-for|user-agent)/i);
  assert.match(example, /^GA4_MEASUREMENT_ID=$/m);
  assert.match(example, /^GA4_API_SECRET=$/m);
  assert.match(docs, /GA4_API_SECRET/);
  assert.match(docs, /server-only/i);
});

test("Windows telemetry privacy notice and documentation describe the installation ID", async () => {
  const dictionaries = await read("../lib/i18n/dictionaries.ts");
  const agentGuide = await read("../AGENTS.md");

  assert.match(dictionaries, /identificador aleatorio persistente por instalación/);
  assert.match(dictionaries, /persistent random installation identifier/);
  assert.match(dictionaries, /reutiliza el UUID de sincronización/);
  assert.match(agentGuide, /Excepción solicitada para la app Windows/);
});
