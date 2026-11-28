import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifySession, SESSION_COOKIE } from '@/lib/auth'
import { getCatalog, saveCatalog } from '@/lib/store'

async function isAdmin() {
  const c = await cookies()
  return await verifySession(c.get(SESSION_COOKIE)?.value)
}

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await ctx.params
  const body = await req.json().catch(() => ({}))
  const items = await getCatalog()
  const idx = items.findIndex(i => i.id === id)
  if (idx === -1) return NextResponse.json({ error: 'Tidak ditemukan' }, { status: 404 })

  if (body.status === 'available' || body.status === 'sold') items[idx].status = body.status
  if (typeof body.title === 'string' && body.title.trim()) items[idx].title = body.title.trim()
  if (typeof body.description === 'string' && body.description.trim()) items[idx].description = body.description.trim()
  if (typeof body.price === 'string') items[idx].price = body.price.trim()

  await saveCatalog(items)
  return NextResponse.json(items[idx])
}

export async function DELETE(_: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await ctx.params
  const items = await getCatalog()
  await saveCatalog(items.filter(i => i.id !== id))
  return NextResponse.json({ ok: true })
}
