import { put } from '@vercel/blob'
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifySession, SESSION_COOKIE } from '@/lib/auth'
export async function POST(req: Request) {
  const cookieStore = await cookies()
  if (!(await verifySession(cookieStore.get(SESSION_COOKIE)?.value))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const form = await req.formData()
  const file = form.get('file')
  if (!(file instanceof File)) return NextResponse.json({ error: 'File wajib diisi' }, { status: 400 })
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  if (!allowed.includes(file.type)) return NextResponse.json({ error: 'Format gambar harus JPG, PNG, WEBP, atau GIF' }, { status: 400 })
  if (file.size > 4 * 1024 * 1024) return NextResponse.json({ error: 'Ukuran gambar maksimal 4MB' }, { status: 400 })
  const ext = file.type.split('/')[1].replace('jpeg', 'jpg')
  const filename = `images/${crypto.randomUUID()}.${ext}`
  const blob = await put(filename, file, { access: 'public', addRandomSuffix: false, contentType: file.type })
  return NextResponse.json({ url: blob.url })
}