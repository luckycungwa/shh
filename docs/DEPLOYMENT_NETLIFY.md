# Deploying SASSA Help Hub on Netlify — HISTORICAL, SUPERSEDED

> **Superseded 8 December 2026. Do not follow this document.**
>
> Production runs on **HostAfrica hCode**. Netlify is no longer used and no
> Netlify configuration remains in the repository (`netlify.toml` and the
> `@netlify/plugin-nextjs` dependency were removed; `next.config.js` no longer
> reads `COMMIT_REF`). The current deployment guide is
> [`DEPLOYMENT_HCODE.md`](./DEPLOYMENT_HCODE.md).
>
> This file is kept only as a record of the November–December hosting sequence
> and the `404 DEPLOYMENT_NOT_FOUND` incident, so that the history of the
> migrations is not lost. Nothing here describes the live setup.

Netlify **was** the supported deployment target at the time of writing (December
2026). Vercel and Cloudflare configuration had been removed from the repository.

> **Status: resolved 3 December 2026.** The domain now uses Netlify DNS
> (`dns1–dns4.p04.nsone.net`), the primary custom domain is
> `www.sassahelphub.co.za`, and `sassahelphub.co.za` is an alias that redirects
> to it. The live site returns 200. The sections below are kept as a record of
> what went wrong and how to repeat the setup.

## Why the live site showed `404 DEPLOYMENT_NOT_FOUND`

That error is not produced by this app. It is Vercel's edge returning it when a
request arrives for a hostname that is mapped to a Vercel project, but the
specific deployment for that hostname no longer exists.

Evidence collected on 3 December 2026:

```
GET https://www.sassahelphub.co.za/
HTTP/1.1 404 Not Found
Server: Vercel
X-Vercel-Error: DEPLOYMENT_NOT_FOUND
```

```
sassahelphub.co.za NS   ns1.vercel-dns.com, ns2.vercel-dns.com
sassahelphub.co.za A    64.29.17.65, 216.198.79.1   (Vercel anycast)
```

So the domain is still delegated to **Vercel DNS** and still points at Vercel's
edge. Until the nameservers (or the A/CNAME records) are changed, the site will
keep returning the Vercel 404 no matter how well Netlify builds.

The Cloudflare attempt also failed, at `wrangler deploy`, because the
`WORKER_SELF_REFERENCE` service binding pointed at a Worker named
`vite-react-typescript-starter` (the old `package.json` name) instead of `shh`.
Cloudflare is no longer part of the deploy path.

## What the repository now contains

| File | Purpose |
| --- | --- |
| `netlify.toml` | Build command, publish directory, Node 22, Next.js runtime plugin |
| `package.json` | `@netlify/plugin-nextjs` dev dependency; no OpenNext/Wrangler |
| `next.config.js` | Inlines Netlify's `COMMIT_REF` as `NEXT_PUBLIC_BUILD_COMMIT_SHA` |
| `src/app/api/deployment-status/route.ts` | Reports the deployed commit for freshness checks |
| `src/middleware.ts` | Apex → `www` redirect; skips `*.netlify.app` previews |
| `scripts/ship.mjs` | Waits for Netlify production instead of polling Vercel |
| `.github/workflows/production-freshness.yml` | Unchanged; already polls the live commit |

Removed: `wrangler.jsonc`, `open-next.config.ts`, `public/_headers`,
`@opennextjs/cloudflare`, `wrangler`, and the `preview`/`deploy`/`upload`/
`cf-typegen` scripts.

## One-time Netlify setup

1. Sign in at <https://app.netlify.com> and choose **Add new site → Import an
   existing project → GitHub**.
2. Select `luckycungwa/shh` and branch `main`.
3. Leave the build settings alone. `netlify.toml` supplies:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node: `22`
   - Plugin: `@netlify/plugin-nextjs`
4. Add environment variables under **Site configuration → Environment
   variables**:
   - `NEXT_PUBLIC_GA_ID` (required for analytics)
   - Any AdSense IDs currently used by the site
   - Do **not** add `COMMIT_REF`; Netlify provides it automatically.
5. Deploy. Confirm the `*.netlify.app` URL serves the site before touching DNS.

## DNS cutover (completed 3 December 2026)

The domain was delegated to Vercel DNS and pointed at Vercel's edge, which is
why the 404 persisted. It now uses Netlify DNS. The two options below are kept
for reference or for a future domain move.

### Option A — move nameservers to Netlify DNS (recommended)

1. In Netlify: **Domain management → Add a domain →** `sassahelphub.co.za`.
2. Netlify shows four nameservers such as `dns1.p0X.nsone.net`. Copy them.
3. At the **registrar** (where the domain was bought), replace
   `ns1.vercel-dns.com` / `ns2.vercel-dns.com` with the Netlify nameservers.
4. Wait for propagation (usually 15–60 minutes, up to 24 hours).
5. In Netlify, set `www.sassahelphub.co.za` as the **primary** domain and add
   `sassahelphub.co.za` as an alias. The app's middleware also redirects apex to
   `www`.

### Option B — keep the current DNS host and change records

If the registrar or another provider hosts DNS, replace the Vercel records:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `75.2.60.5` (Netlify's load balancer) |
| CNAME | `www` | `<your-site>.netlify.app` |

Delete the old Vercel A records (`64.29.17.65`, `216.198.79.1`) and any
`www` CNAME pointing at Vercel. Do not leave both sets in place.

If the zone is still managed inside Vercel DNS, either move the nameservers as
in Option A, or edit the records in the Vercel DNS dashboard and remove the
domain from the dead Vercel project so Vercel stops claiming the hostname.

## Verification

Run these after the cutover:

```powershell
# Should show Netlify, not Vercel
curl.exe -sS -D - -o NUL https://www.sassahelphub.co.za/

# Should return 200 and the current commit SHA
curl.exe -sS https://www.sassahelphub.co.za/api/deployment-status

# Full content + deployment check
$env:EXPECTED_COMMIT_SHA = (git rev-parse HEAD)
npm run check:production-freshness
```

Expected headers include `Server: Netlify` and an `X-Nf-Request-Id` header.
There must be no `X-Vercel-Error` header.

Confirm the nameserver change took effect:

```powershell
Resolve-DnsName sassahelphub.co.za -Type NS
# Expected: dns1.p0X.nsone.net (Netlify DNS), not ns1.vercel-dns.com
```

## Deploying from this machine (before Git integration is set up)

```powershell
# One-time browser login
npx netlify-cli login

# Link this folder to an existing site, or create a new one
npx netlify-cli init

# Build with Netlify's Next.js runtime and deploy to production
npx netlify-cli deploy --build --prod
```

For a non-interactive machine or CI, use a personal access token instead of
`login`:

```powershell
$env:NETLIFY_AUTH_TOKEN = "<token>"
npx netlify-cli deploy --build --prod --site "<site-id-or-name>"
```

A successful CLI deploy prints a `https://<site>.netlify.app` URL. Check that
URL before changing DNS.

## Deploying future changes

```powershell
npm run ship -- -m "What changed"
```

`ship` validates content, lints, tests, builds, commits, pushes, then waits for
Netlify to serve the new commit and re-runs the freshness checks. It no longer
talks to Vercel.

## Notes

- `next.config.js` keeps the 301 redirects, so legacy URLs still resolve on
  Netlify through the Next.js runtime.
- ISR pages (`/`, `/payment-calendar`, `/status-check`, revalidate 15 minutes)
  are supported by `@netlify/plugin-nextjs`.
- `next/image` optimisation is handled by the Netlify runtime; no extra image
  CDN configuration is required.
- Netlify deploy previews are excluded from the apex → `www` redirect.
