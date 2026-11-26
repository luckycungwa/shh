import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

function isLocalHost(host: string) {
  return host === 'localhost' || host.startsWith('localhost:') || host === '127.0.0.1' || host.startsWith('127.0.0.1:') || host === '[::1]' || host.startsWith('[::1]:')
}

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') || ''
  const url = new URL(request.url)
  const localHost = isLocalHost(host)

  if (!localHost && !host.startsWith('www.')) {
    url.host = `www.${host}`
    url.protocol = 'https:'
    return NextResponse.redirect(url, 301)
  }

  if (!localHost && url.protocol === 'http:') {
    url.protocol = 'https:'
    return NextResponse.redirect(url, 301)
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/:path*',
}
