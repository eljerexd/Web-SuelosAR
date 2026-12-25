import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import {
  adminGitHubAccountId,
  isAuthorizedAdminSession,
  isAuthorizedGitHubAccountId,
} from "../lib/admin-authorization.mjs";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("admin authorization uses only the verified immutable GitHub account ID", () => {
  assert.equal(adminGitHubAccountId, "223554037");
  assert.equal(isAuthorizedGitHubAccountId(223554037), true);
  assert.equal(isAuthorizedGitHubAccountId("223554037"), true);
  assert.equal(isAuthorizedGitHubAccountId("eljerexd"), false);
  assert.equal(isAuthorizedGitHubAccountId("other-account"), false);
  assert.equal(isAuthorizedGitHubAccountId("123456"), false);
  assert.equal(isAuthorizedGitHubAccountId(null), false);
});

test("dashboard authorization requires the server-derived administrator session claim", () => {
  assert.equal(isAuthorizedAdminSession({ user: { isAdmin: true } }), true);
  assert.equal(isAuthorizedAdminSession({ user: { isAdmin: false } }), false);
  assert.equal(isAuthorizedAdminSession({ user: {} }), false);
  assert.equal(isAuthorizedAdminSession(null), false);
});

test("dashboard page and metrics API authorize before reading or returning metrics", async () => {
  const page = await read("../app/admin/metricas/page.tsx");
  const api = await read("../app/api/admin/metrics/route.ts");
  assert.ok(page.indexOf("if (!await hasAdminSession()) notFound()") < page.indexOf("getAndroidPlayClickCount()"));
  assert.ok(api.indexOf("if (!await hasAdminSession())") < api.indexOf("getAndroidPlayClickCount()"));
  assert.match(page, /index: false, follow: false/);
  assert.doesNotMatch(await read("../app/sitemap.ts"), /admin\/metricas/);
});

test("public click counting is anonymous, same-origin, credential-free, and globally rate limited", async () => {
  const client = await read("../lib/android-play-click.ts");
  const route = await read("../app/api/metrics/android-play-click/route.ts");
  const metrics = await read("../lib/metrics.ts");
  assert.match(client, /credentials: "omit"/);
  assert.match(client, /keepalive: true/);
  assert.match(client, /isTrustedClick/);
  assert.match(route, /origin === expectedOrigin/);
  assert.match(route, /fetchSite === "same-origin"/);
  assert.match(metrics, /maxClicksPerWindow = 120/);
  assert.match(metrics, /EXPIRE/);
  assert.match(metrics, /enableTelemetry: false/);
  assert.match(metrics, /process\.env\.KV_REST_API_URL/);
  assert.match(metrics, /process\.env\.KV_REST_API_TOKEN/);
  assert.doesNotMatch(metrics, /UPSTASH_REDIS_REST_(?:URL|TOKEN)|KV_REST_API_READ_ONLY_TOKEN|Redis\.fromEnv/);
  assert.doesNotMatch(metrics, /user.?agent|ip.?address|fingerprint/i);
});

test("Redis setup documents only the Vercel KV write credentials", async () => {
  const example = await read("../.env.example");
  const docs = await read("../docs/metrics-setup.md");
  assert.match(example, /^KV_REST_API_URL=$/m);
  assert.match(example, /^KV_REST_API_TOKEN=$/m);
  assert.doesNotMatch(example, /UPSTASH_REDIS_REST_|KV_REST_API_READ_ONLY_TOKEN/);
  assert.match(docs, /KV_REST_API_URL/);
  assert.match(docs, /KV_REST_API_TOKEN/);
  assert.match(docs, /does not use `KV_REST_API_READ_ONLY_TOKEN`/);
  assert.doesNotMatch(docs, /`UPSTASH_REDIS_REST_(?:URL|TOKEN)`/);
});

test("Auth.js blocks all non-admin GitHub accounts and uses JWT sessions", async () => {
  const auth = await read("../auth.ts");
  assert.match(auth, /session: \{ strategy: "jwt"/);
  assert.match(auth, /account\?\.provider === "github" && isAuthorizedGitHubAccountId\(profile\?\.id\)/);
  assert.match(auth, /githubAccountId/);
  assert.match(auth, /target\.origin !== base\.origin/);
  assert.match(auth, /target\.protocol !== "https:"/);
  assert.match(auth, /scope: "read:user"/);
  assert.doesNotMatch(auth, /user:email|\/user\/emails/);
});

test("Auth.js explicitly uses AUTH_SECRET and the route exports that same configured handler", async () => {
  const auth = await read("../auth.ts");
  const route = await read("../app/api/auth/[...nextauth]/route.ts");
  const adminSession = await read("../lib/admin-session.ts");

  assert.match(auth, /export const \{ auth, handlers, signIn, signOut \} = NextAuth\(/);
  assert.match(auth, /secret:\s*process\.env\.AUTH_SECRET/);
  assert.doesNotMatch(auth, /NEXTAUTH_SECRET|secret:\s*["'`]/);
  assert.match(route, /import \{ handlers \} from "@\/auth"/);
  assert.match(route, /export const \{ GET, POST \} = handlers/);
  assert.doesNotMatch(route, /NextAuth\(|NEXTAUTH_SECRET|secret\s*:/);
  assert.match(adminSession, /if \(!process\.env\.AUTH_SECRET[\s\S]*?return false/);
});

test("public layout mounts only Vercel Web Analytics, with no consent UI or other analytics providers", async () => {
  const layout = await read("../app/layout.tsx");
  const packageJson = await read("../package.json");
  assert.doesNotMatch(layout, /AnalyticsConsentBanner|AnalyticsSuite|GoogleAnalytics|SpeedInsights/);
  assert.match(layout, /import \{ Analytics \} from "@vercel\/analytics\/next"/);
  assert.match(layout, /<body>[\s\S]*<Analytics \/>[\s\S]*<\/body>/);
  assert.match(packageJson, /"@vercel\/analytics": "\^2\.0\.1"/);
  assert.doesNotMatch(packageJson, /@vercel\/speed-insights/);
});

test("Next.js sends baseline security headers without overriding platform HSTS or enforcing an unreviewed CSP", async () => {
  const config = await read("../next.config.ts");
  const layout = await read("../app/layout.tsx");
  const documentation = await read("../docs/security-hardening.md");

  assert.match(config, /source:\s*"\/:path\*"/);
  assert.match(config, /X-Content-Type-Options",\s*value:\s*"nosniff"/);
  assert.match(config, /X-Frame-Options",\s*value:\s*"DENY"/);
  const referrerPolicy = "strict-origin-when-cross-origin";
  assert.match(config, new RegExp(`Referrer-Policy\\",\\s*value:\\s*\\"${referrerPolicy}\\"`));
  assert.match(layout, new RegExp(`referrer:\\s*\\"${referrerPolicy}\\"`));
  assert.match(config, /Permissions-Policy",\s*value:/);
  assert.doesNotMatch(config, /Strict-Transport-Security|Content-Security-Policy/);
  assert.match(documentation, /Content-Security-Policy-Report-Only/);
});

test("download charts use aggregate daily buckets and the Windows snapshot cron is server-authenticated", async () => {
  const metrics = await read("../lib/metrics.ts");
  const cron = await read("../app/api/cron/snapshot-installer-downloads/route.ts");
  const chart = await read("../app/admin/metricas/metrics-charts.tsx");
  const schedule = await read("../vercel.json");

  assert.match(metrics, /HINCRBY", KEYS\[3\], ARGV\[3\]/);
  assert.match(metrics, /America\/Argentina\/Buenos_Aires/);
  assert.match(metrics, /daily-snapshots/);
  assert.match(cron, /timingSafeEqual/);
  assert.match(cron, /authorization\.startsWith\("Bearer "\)/);
  assert.ok(cron.indexOf("if (!isAuthorizedCronRequest(request))") < cron.indexOf("getGitHubReportedWindowsInstallerDownloads()"));
  assert.match(schedule, /"0 3 \* \* \*"/);
  assert.match(chart, /label: "7 días"/);
  assert.match(chart, /label: "Meses"/);
  assert.match(chart, /label: "Años"/);
  assert.match(chart, /getWindowsDailyDeltas/);
});

test("Windows active and new installations are counted without the installation ID, after GA4 accepts the event", async () => {
  const metrics = await read("../lib/metrics.ts");
  const route = await read("../app/api/metrics/windows-active/route.ts");
  assert.match(metrics, /recordWindowsOpening\(\{ active, isNew \}/);
  assert.doesNotMatch(metrics, /client.?id/i);
  assert.match(route, /recordWindowsOpening\(\{[\s\S]*?\}\)\.catch/);
  assert.ok(route.indexOf("if (!upstream.ok) return unavailable()") < route.indexOf("await recordWindowsOpening("));
});
