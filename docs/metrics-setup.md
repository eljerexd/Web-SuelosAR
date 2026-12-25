# SuelosAR aggregate metrics

The website stores two aggregate metrics: Google Play button clicks grouped by Buenos Aires calendar day, and daily snapshots of GitHub's cumulative `.exe` asset download totals for published application releases. Separately, the Windows desktop app sends a random pseudonymous installation ID and open events to a GA4 web stream through a server endpoint. The GitHub value is not a completed-transfer, installation, or website-attribution count. Time-series collection starts when this version is deployed; older daily history cannot be reconstructed from the existing totals.

## Upstash Redis (Vercel Marketplace)

1. From the Vercel project, open **Integrations / Marketplace**, add the Upstash Redis integration, and create or connect a Redis database.
2. Connect the database to this Vercel project. The Vercel integration provides the server-only `KV_REST_API_URL` and `KV_REST_API_TOKEN` environment variables. This application reads those variables directly; do not create duplicate `UPSTASH_REDIS_REST_*` variables. The application needs the write-capable token to atomically increment the counter. It does not use `KV_REST_API_READ_ONLY_TOKEN`.
3. Redeploy after the variables are available. Do not prefix credentials with `NEXT_PUBLIC_` and do not commit them.

Redis persists the single metric total `suelosar:aggregate:android-google-play-clicks:v1`. A short-lived, global minute-window integer counter enforces a cap of 120 accepted clicks per minute. It expires automatically and has no visitor-specific key, IP address, or identifier.

The chart additionally stores one aggregate hash field per Buenos Aires date at `suelosar:aggregate:android-google-play-clicks:daily:v1`. These are counts only, with no user or request identifiers. Global rate-limit keys are short-lived counters, not per-installation records. The original lifetime total remains available.

## Windows desktop openings (GA4 Measurement Protocol)

1. In the existing GA4 property, select or create a **Web data stream** dedicated to Windows desktop events. Copy its `G-...` Measurement ID. This project no longer uses the old public `NEXT_PUBLIC_GA_MEASUREMENT_ID` setting.
2. In that stream, create a Measurement Protocol API secret. Keep it private; never place it in Flutter, `NEXT_PUBLIC_*`, source control, installer files, or API responses.
3. In Vercel **Production** environment variables, set `GA4_MEASUREMENT_ID` and `GA4_API_SECRET`. The existing Windows client endpoint is `POST /api/metrics/windows-active`; it has a fixed Google destination, accepts only a bounded body with an installation ID and allowlisted events, uses the existing Upstash credentials for a global request limit, and never logs or stores the installation ID in Redis.
4. The desktop client creates a random numeric `client_id` and persists it in app preferences, independent from the sync UUID. It sends `app_open` once per UTC date and retries on a later startup/resume if the server does not acknowledge the request. A first-open event is sent once after acknowledgement. GA4 reserves `first_open`, so the endpoint reports this as `windows_first_open`; do not rename it to the reserved event.
5. In GA4 Explorations, use `Event name` with `Total users` filtered to `app_open` for unique installations that opened during each day or month. Use `windows_first_open` with `Total users` for first-seen installations. Prefer unique users over event count because retries are best-effort and may duplicate event records after an ambiguous network timeout. This is an installation estimate, not a count of people or proof of active foreground usage.
6. Validate the configured stream and payload with Google's Measurement Protocol validation tooling and then confirm received events in GA4. A successful HTTP response from the production collect endpoint does not by itself prove Google processed an event. Measurement Protocol alone can have partial reporting; it supplements rather than replaces client tagging/SDK collection.

After GA4 accepts an `app_open`, the endpoint also adds one to an aggregate daily count at `suelosar:aggregate:windows-active-installations:daily:v1`, and a `windows_first_open` adds one to `suelosar:aggregate:windows-new-installations:daily:v1`. The installation ID is not stored. Fields use UTC dates because the app reports once per UTC date; the dashboard averages them, since daily counts cannot be added into unique installations. Retries after an ambiguous timeout can count twice, and the public endpoint cannot prove that a request came from the app, so treat it as an estimate. A failed Redis write is ignored so the app does not resend an event GA4 already accepted. Days before this counter was deployed cannot be reconstructed here.

The endpoint includes a session timestamp and a minimal `engagement_time_msec` launch signal so GA4 can classify a launch as active. It does not measure or transmit the app's actual usage duration.

## Windows download history (Vercel Cron)

Add a server-only `CRON_SECRET` variable in Vercel Production. Generate a long random secret and keep it encrypted; never prefix it with `NEXT_PUBLIC_`. `vercel.json` schedules `/api/cron/snapshot-installer-downloads` daily at 03:00 UTC (midnight in Buenos Aires). Vercel supplies the bearer authorization using `CRON_SECRET`; the route checks it before reading GitHub or writing Redis. Each successful run stores only the current aggregate GitHub-reported `.exe` download total keyed by date. The dashboard derives daily changes from adjacent snapshots. Because each snapshot is taken at midnight, its difference is attributed to the Buenos Aires day that just ended; the current day compares the latest snapshot with GitHub's live total. Days without a snapshot are shown as missing, not as zero. The first snapshot is only a baseline, missed runs can combine changes into a later day, and GitHub does not provide historical daily counts. This is not a completed-download metric.

## GitHub OAuth / Auth.js

1. In GitHub **Settings → Developer settings → OAuth Apps**, create an OAuth App for SuelosAR administration.
2. Set the production homepage URL to `https://web-suelos-ar.vercel.app` and the authorization callback URL to `https://web-suelos-ar.vercel.app/api/auth/callback/github`. Auth requests only the GitHub `read:user` scope and sanitizes the profile down to its numeric ID; it does not request or store an email address.
3. In Vercel Production environment variables, add `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET`, `AUTH_SECRET`, and `AUTH_URL=https://web-suelos-ar.vercel.app`. Generate `AUTH_SECRET` with `npx auth secret`. Keep `AUTH_GITHUB_SECRET`, `AUTH_SECRET`, and `KV_REST_API_TOKEN` marked sensitive/encrypted and server-only. Never use a `NEXT_PUBLIC_` prefix. The Redis URL is server-only as well.
4. The only administrator is checked by immutable GitHub account ID `223554037` (verified for `eljerexd` through GitHub's public user API). The ID is not an authentication credential. Auth.js uses encrypted JWT sessions and no user database. OAuth state validation remains enabled; production redirect callbacks are restricted to the canonical HTTPS origin.
5. Use a separate GitHub OAuth App for local development, with callback `http://localhost:3000/api/auth/callback/github` and `AUTH_URL=http://localhost:3000`; never reuse or expose the production client secret.
6. Sign in at `/api/auth/signin?callbackUrl=%2Fadmin%2Fmetricas`. Direct dashboard access and the metrics read API return 404 unless the server-validated JWT belongs to the configured numeric administrator ID.

Auth.js session cookies are used only for administrator authentication. They do not identify website visitors or participate in click counting. The click request omits credentials, accepts only same-origin requests, filters untrusted synthetic clicks in the browser, and uses the global Redis rate cap as non-invasive abuse protection. No IP-based rate limits or per-visitor records are used.

## Remove the old public GA4 setting

The website no longer reads `NEXT_PUBLIC_GA_MEASUREMENT_ID`; remove that legacy variable from Vercel and local env files if present. This does not replace the server-only `GA4_MEASUREMENT_ID` and `GA4_API_SECRET` used by the Windows endpoint.

## Operational notes

- Public pages, navigation, and downloads do not depend on Redis or Auth.js configuration. If Redis is unavailable, a click still navigates to Google Play; the anonymous increment may be lost. The admin dashboard fails closed when auth is not configured and shows unavailable counts if a provider cannot be reached.
- GitHub's release-asset `download_count` is cached for 15 minutes and summed for `.exe` assets on published application releases. It can include requests from any source and cannot verify completed transfers or installations.
- Vercel, Upstash, GitHub, and Google may process or retain technical request metadata under their own operational policies and settings. The website metrics store does not copy request metadata; the Windows installation ID is sent to GA4 but is not stored in Redis.
- The dashboard is not considered production-ready/private until the external OAuth and Redis setup is complete and the administrator, unauthorized-account, direct-API, and secret-exposure checks pass on the deployed HTTPS site.
