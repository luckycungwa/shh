# Deploying SASSA Help Hub on HostAfrica hCode

The site is a standard Next.js 16 (App Router) application. hCode runs it as a
Node process behind a managed reverse proxy. Netlify and Vercel are **not** used.

## Build & run

| Setting | Value |
| --- | --- |
| Install | `npm ci` (or `npm install`) |
| Build | `npm run build` |
| Start | `npm start` |
| Node | 22 |
| Port | `PORT` env var (default 3000); the app binds `0.0.0.0` |

The app must be built before `npm start` — `next start` serves `.next`, not source.

## The public URL

Use the hostname hCode gives you, e.g.:

```
https://sassa-help-hub.hcode.site/
```

Do **not** use:

- `http://` — the CDN redirects to HTTPS.
- `:3000` — that is the internal container port; the CDN only proxies 443.
- `www.sassa-help-hub.hcode.site` — a second-level subdomain. The wildcard
  certificate covers only one label, so the TLS handshake fails.

## How redirects work

`src/middleware.ts` only redirects the real custom-domain apex
`sassahelphub.co.za` → `https://www.sassahelphub.co.za`. Every other host
(hCode, previews, localhost) is served unchanged.

> Earlier versions prepended `www.` to every host and kept the inbound port.
> Behind hCode that produced `https://www.sassa-help-hub.hcode.site:3000`, which
> can never load. Do not reintroduce host-based redirects.

## Environment variables

Set these in the hCode dashboard (not in the repo):

- `NEXT_PUBLIC_GA_ID` — Google Analytics 4 measurement ID.
- Any `NEXT_PUBLIC_AFFILIATE_*` or AdSense IDs you use.
- Optionally `NEXT_PUBLIC_BUILD_COMMIT_SHA`; hCode's `SOURCE_COMMIT` is picked
  up automatically by `/api/deployment-status`.

## Custom domain (later)

When you are ready to move `sassahelphub.co.za` to hCode:

1. Point `www` at the hCode app (CNAME) and the apex at it (ALIAS/A, or redirect
   at the CDN).
2. Make sure the TLS certificate covers both the apex and `www`.
3. The middleware handles apex → `www`; nothing else changes.

## Health check

```
curl -I https://sassa-help-hub.hcode.site/
```

Expect `200` with no `Location:` header for the platform host.
`/api/deployment-status` returns `{"commit":"..."}` once the commit env var is set.
