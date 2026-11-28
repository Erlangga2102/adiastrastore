import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { changePassword, verifySession, SESSION_COOKIE } from '@/lib/auth'
export async function POST(req: Request) {
  const store = await cookies()
  if (!(await verifySession(store.get(SESSION_COOKIE)?.value))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json().catch(() => ({}))
  if (typeof body.currentPassword !== 'string' || typeof body.newPassword !== 'string') return NextResponse.json({ error: 'Data password tidak valid' }, { status: 400 })
  if (body.newPassword.length < 12) return NextResponse.json({ error: 'Password baru minimal 12 karakter' }, { status: 400 })
  if (body.currentPassword === body.newPassword) return NextResponse.json({ error: 'Password baru harus berbeda' }, { status: 400 })
  if (!(await changePassword(body.currentPassword, body.newPassword))) return NextResponse.json({ error: 'Password lama tidak sesuai' }, { status: 400 })
  const response = NextResponse.json({ ok: true })
  response.cookies.set(SESSION_COOKIE, '', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 0 })
  return response
}
