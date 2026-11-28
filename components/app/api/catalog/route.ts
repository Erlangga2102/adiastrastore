import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifySession, SESSION_COOKIE } from '@/lib/auth'
import { getCatalog, saveCatalog } from '@/lib/store'
import type { CatalogItem } from '@/lib/types'

async function isAdmin() {
  const c = await cookies()
  return await verifySession(c.get(SESSION_COOKIE)?.value)
}

export async function GET() {
  return NextResponse.json(await getCatalog())
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Body tidak valid' }, { status: 400 })

  const { title, description, price, images } = body
  if (typeof title !== 'string' || !title.trim()) {
    return NextResponse.json({ error: 'Judul wajib diisi' }, { status: 400 })
  }
  if (typeof description !== 'string' || !description.trim()) {
    return NextResponse.json({ error: 'Deskripsi wajib diisi' }, { status: 400 })
  }
  if (!Array.isArray(images) || images.length < 1 || images.length > 3) {
    return NextResponse.json({ error: 'Upload 1–3 foto' }, { status: 400 })
  }

  const item: CatalogItem = {
    id: crypto.randomUUID(),
    title: title.trim(),
    description: description.trim(),
    price: typeof price === 'string' ? price.trim() : '',
    images: images.slice(0, 3),
    status: 'available',
    createdAt: Date.now(),
  }
  const items = await getCatalog()
  items.unshift(item)
  await saveCatalog(items)
  return NextResponse.json(item)
}
