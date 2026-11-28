import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifySession, SESSION_COOKIE } from '@/lib/auth'
import { getFinance, saveFinance } from '@/lib/store'
import type { FinanceEntry } from '@/lib/types'
async function authorized() {
  const store = await cookies()
  return verifySession(store.get(SESSION_COOKIE)?.value)
}
export async function GET() {
  if (!(await authorized())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  return NextResponse.json(await getFinance())
}
export async function POST(req: Request) {
  if (!(await authorized())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json().catch(() => null)
  if (!body || !['income', 'expense'].includes(body.type) || !Number.isSafeInteger(body.amount) || body.amount <= 0) return NextResponse.json({ error: 'Jenis transaksi dan nominal harus valid' }, { status: 400 })
  const date = typeof body.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.date) ? body.date : new Date().toISOString().slice(0, 10)
  const entry: FinanceEntry = { id: crypto.randomUUID(), type: body.type, amount: body.amount, category: typeof body.category === 'string' ? body.category.trim().slice(0, 60) : 'Lainnya', note: typeof body.note === 'string' ? body.note.trim().slice(0, 300) : '', date, createdAt: Date.now() }
  const entries = await getFinance()
  entries.unshift(entry)
  await saveFinance(entries)
  return NextResponse.json(entry)
}
export async function DELETE(req: Request) {
  if (!(await authorized())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json().catch(() => ({}))
  if (typeof body.id !== 'string') return NextResponse.json({ error: 'ID transaksi tidak valid' }, { status: 400 })
  await saveFinance((await getFinance()).filter(item => item.id !== body.id))
  return NextResponse.json({ ok: true })
}
