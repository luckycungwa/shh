import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// The only host this app redirects. Everything else — the hCode platform
// host (*.hcode.site), former Netlify/Vercel previews, localhost — is served
// exactly as requested.
//
// Why: the previous logic prepended "www." to EVERY non-local host and kept
// the inbound port. Behind hCode's proxy the request arrives as
// "sassa-help-hub.hcode.site:3000", so it produced
// "https://www.sassa-help-hub.hcode.site:3000" — a second-level subdomain the
// wildcard TLS certificate does not cover, on a port the CDN never proxies.
// That URL could never load. Only the real apex domain should move to www.
const CANONICAL_HOST = 'www.sassahelphub.co.za'
const APEX_HOST = 'sassahelphub.co.za'

export function middleware(request: NextRequest) {
  // Strip any internal port the reverse proxy forwards (e.g. ":3000").
  const hostname = (request.headers.get('host') || '').split(':')[0].toLowerCase()

  if (hostname === APEX_HOST) {
    const url = new URL(request.url)
    // `url.host = ...` keeps the inbound port, so clear it explicitly —
    // otherwise the apex redirect becomes https://www...:3000 behind hCode.
    url.protocol = 'https:'
    url.hostname = CANONICAL_HOST
    url.port = ''
    return NextResponse.redirect(url, 301)
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/:path*',
}

