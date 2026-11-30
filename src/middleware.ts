import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') || ''
  const hostname = host.split(':')[0]
  const isWww = hostname.startsWith('www.')
  const isLocal = hostname === 'localhost' || hostname === '127.0.0.1'
  const isWorkersDev = hostname.endsWith('.workers.dev')

  const url = new URL(request.url)

  // Keep preview hosts and local development hosts intact.
  if (!isWww && !isLocal && !isWorkersDev) {
    url.host = `www.${host}`
    url.protocol = 'https:'
    return NextResponse.redirect(url, 301)
  }

  if (url.protocol === 'http:' && !isLocal) {
    url.protocol = 'https:'
    return NextResponse.redirect(url, 301)
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/:path*',
}
