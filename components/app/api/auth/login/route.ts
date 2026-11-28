import { NextResponse } from 'next/server'
import { hashPassword, SESSION_COOKIE } from '@/lib/auth'

export async function POST(req: Request) {
  const adminPw = process.env.ADMIN_PASSWORD
  if (!adminPw) {
    return NextResponse.json({ error: 'ADMIN_PASSWORD belum diset di server' }, { status: 500 })
  }
  const body = await req.json().catch(() => ({}))
  const { password } = body
  if (typeof password !== 'string' || !password) {
    return NextResponse.json({ error: 'Password wajib diisi' }, { status: 400 })
  }
  if (password !== adminPw) {
    return NextResponse.json({ error: 'Password salah' }, { status: 401 })
  }
  const token = await hashPassword(password)
  const res = NextResponse.json({ ok: true })
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })
  return res
}
