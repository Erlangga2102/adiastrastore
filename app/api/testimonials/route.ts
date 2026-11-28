import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifySession, SESSION_COOKIE } from '@/lib/auth'
import { getTestimonials, saveTestimonials } from '@/lib/store'
import type { Testimonial } from '@/lib/types'

async function isAdmin() {
  const c = await cookies()
  return await verifySession(c.get(SESSION_COOKIE)?.value)
}

export async function GET() {
  return NextResponse.json(await getTestimonials())
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Body tidak valid' }, { status: 400 })

  const { name, rating, text, image } = body
  if (typeof name !== 'string' || !name.trim()) {
    return NextResponse.json({ error: 'Nama wajib diisi' }, { status: 400 })
  }
  if (typeof text !== 'string' || !text.trim()) {
    return NextResponse.json({ error: 'Testimoni wajib diisi' }, { status: 400 })
  }
  const r = Number(rating)
  if (!Number.isFinite(r) || r < 1 || r > 5) {
    return NextResponse.json({ error: 'Rating 1–5' }, { status: 400 })
  }

  const t: Testimonial = {
    id: crypto.randomUUID(),
    name: name.trim(),
    rating: Math.round(r),
    text: text.trim(),
    image: typeof image === 'string' && image ? image : undefined,
    createdAt: Date.now(),
  }
  const items = await getTestimonials()
  items.unshift(t)
  await saveTestimonials(items)
  return NextResponse.json(t)
}
