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

## Custom domain — live on hCode

`www.sassahelphub.co.za` is served by hCode in production. Confirmed 12 Dec 2026:

| Record | Points at | Notes |
| --- | --- | --- |
| `www` CNAME | `connect.hcode.site` | Fronted by Cloudflare, so the public `www` reaches hCode through Cloudflare |
| apex `A` | `169.239.181.134` | Host Africa IP, served by Caddy, **not** Cloudflare-proxied |

The apex and `www` therefore take different network paths. It works — the apex
301s to `www` via `src/middleware.ts` — but it is asymmetric and should not be
changed casually. Keeping one consistent path is worth doing when there is a
quiet window, not during an active ranking recovery.

## Deployment identity

`/api/deployment-status` returns `{"commit":"…"}`.

`next.config.js` resolves the SHA in this order:

1. `NEXT_PUBLIC_BUILD_COMMIT_SHA`
2. `SOURCE_COMMIT` / `GIT_COMMIT` (hCode/Coolify)
3. `git rev-parse --short HEAD` from the build checkout
4. empty, which returns `503`

Step 3 was added on 12 Dec 2026 because hCode did not export a commit variable,
so the endpoint answered `503` and production could not be identified. With the
git fallback it answers `200` without any dashboard configuration. If a build
runs from a source tarball with no `.git`, step 4 applies and the endpoint will
`503` again — set `NEXT_PUBLIC_BUILD_COMMIT_SHA` in the hCode dashboard in that
case.

## Health check

```
curl -I https://sassa-help-hub.hcode.site/
```

Expect `200` with no `Location:` header for the platform host.
`/api/deployment-status` returns `{"commit":"..."}` — see "Deployment identity".
