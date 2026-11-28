import { list, put } from '@vercel/blob'

export const SESSION_COOKIE = 'admin_session'
const AUTH_FILE = 'admin-auth.json'

function secret() {
  const value = process.env.BLOB_READ_WRITE_TOKEN
  if (!value) throw new Error('BLOB_READ_WRITE_TOKEN belum dikonfigurasi')
  return value
}
async function hmac(value: string) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret()), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value)))
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('')
}
async function savedVerifier(): Promise<string | null> {
  try {
    const { blobs } = await list({ prefix: AUTH_FILE, limit: 10 })
    const blob = blobs.find(item => item.pathname === AUTH_FILE)
    if (!blob) return null
    const response = await fetch(blob.url, { cache: 'no-store' })
    if (!response.ok) return null
    const data = await response.json()
    return typeof data.verifier === 'string' ? data.verifier : null
  } catch { throw new Error('Tidak dapat memverifikasi penyimpanan autentikasi') }
}
async function currentVerifier() {
  try {
    const saved = await savedVerifier()
    if (saved) return saved
    return process.env.ADMIN_PASSWORD ? hmac(process.env.ADMIN_PASSWORD) : null
  } catch {
    return null
  }
}
export async function hashPassword(password: string) { return hmac(password) }
export async function verifyPassword(password: string) {
  const expected = await currentVerifier()
  return !!expected && (await hmac(password)) === expected
}
export async function changePassword(currentPassword: string, newPassword: string) {
  if (!(await verifyPassword(currentPassword))) return false
  const verifier = await hmac(newPassword)
  await put(AUTH_FILE, JSON.stringify({ verifier, updatedAt: Date.now() }), {
    access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json',
  })
  return true
}
export async function verifySession(token: string | undefined) {
  if (!token) return false
  const expected = await currentVerifier()
  return !!expected && token === expected
}
