import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (!pathname.startsWith('/admin') || pathname === '/admin/login') return NextResponse.next()
  try {
    const response = await fetch(new URL('/api/auth/verify', req.url), {
      method: 'GET',
      headers: { cookie: req.headers.get('cookie') || '' },
      cache: 'no-store',
    })
    if (response.ok) return NextResponse.next()
  } catch {}
  return NextResponse.redirect(new URL('/admin/login', req.url))
}
export const config = { matcher: ['/admin/:path*'] }
