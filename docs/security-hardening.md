# Security hardening notes

## Response headers

Next.js adds `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`,
`Referrer-Policy: strict-origin-when-cross-origin`, and a restrictive
`Permissions-Policy` for browser capabilities the website does not use.
Vercel currently supplies HSTS in production; this project deliberately does
not duplicate or override that platform-owned header.

## Content Security Policy rollout

No enforcing CSP is configured yet. The App Router emits inline bootstrap and
Flight payload scripts, the theme is applied by a small inline bootstrap, and
animated components use inline style attributes. A strict policy added without
inventorying these sources could break hydration, theming, animation, or static
rendering.

Before enforcement, test a narrowly scoped `Content-Security-Policy-Report-Only`
on a preview deployment, inspect violations across public pages and the admin
sign-in flow, then remove or authorize each required inline source using a
nonce/hash strategy. Recheck that this strategy preserves static generation and
does not allow broad `unsafe-inline` or `unsafe-eval` sources. Only after the
report-only results are clean should an enforcing policy be considered.
