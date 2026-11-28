import { put } from '@vercel/blob'
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifySession, SESSION_COOKIE } from '@/lib/auth'

export async function POST(req: Request) {
  const cookieStore = await cookies()
  const ok = await verifySession(cookieStore.get(SESSION_COOKIE)?.value)
  if (!ok) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const form = await req.formData()
  const file = form.get('file') as File | null
  if (!file) return NextResponse.json({ error: 'File wajib diisi' }, { status: 400 })
  if (!file.type.startsWith('image/')) {
    return NextResponse.json({ error: 'File harus berupa gambar' }, { status: 400 })
  }
  if (file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ error: 'Maksimal 5MB' }, { status: 400 })
  }

  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase()
  const filename = `images/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`

  const blob = await put(filename, file, {
    access: 'public',
    addRandomSuffix: false,
    contentType: file.type,
  })

  return NextResponse.json({ url: blob.url })
}
