import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifySession, SESSION_COOKIE } from '@/lib/auth'
import { getTestimonials, saveTestimonials } from '@/lib/store'

async function isAdmin() {
  const c = await cookies()
  return await verifySession(c.get(SESSION_COOKIE)?.value)
}

export async function DELETE(_: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await ctx.params
  const items = await getTestimonials()
  await saveTestimonials(items.filter(i => i.id !== id))
  return NextResponse.json({ ok: true })
}
