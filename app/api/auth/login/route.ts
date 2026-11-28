import { NextResponse } from 'next/server'
import { hashPassword, verifyPassword, SESSION_COOKIE } from '@/lib/auth'
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  if (typeof body.password !== 'string' || !body.password) return NextResponse.json({ error: 'Password wajib diisi' }, { status: 400 })
  if (!(await verifyPassword(body.password))) return NextResponse.json({ error: 'Password salah' }, { status: 401 })
  const response = NextResponse.json({ ok: true })
  response.cookies.set(SESSION_COOKIE, await hashPassword(body.password), {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax',
    path: '/', maxAge: 60 * 60 * 24 * 7,
  })
  return response
}
