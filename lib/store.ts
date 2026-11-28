import { put, list } from '@vercel/blob'
import type { CatalogItem, Testimonial, Settings, FinanceEntry } from './types'

export const DEFAULT_SETTINGS: Settings = {
  siteName: 'Market FC Mobile Adiastra',
  waNumber: '6281234567890',
  waChannel: 'https://whatsapp.com/channel/xxxxx',
}
async function readJson<T>(name: string, fallback: T): Promise<T> {
  try {
    const { blobs } = await list({ prefix: name, limit: 10 })
    const target = blobs.find(b => b.pathname === name)
    if (!target) return fallback
    const res = await fetch(target.url, { cache: 'no-store' })
    if (!res.ok) return fallback
    return await res.json() as T
  } catch { return fallback }
}
async function writeJson(name: string, data: unknown) {
  await put(name, JSON.stringify(data), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json' })
}
async function encryptionKey() {
  const token = process.env.BLOB_READ_WRITE_TOKEN
  if (!token) throw new Error('BLOB_READ_WRITE_TOKEN belum dikonfigurasi')
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token))
  return crypto.subtle.importKey('raw', digest, 'AES-GCM', false, ['encrypt', 'decrypt'])
}
async function encryptJson(data: unknown) {
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await encryptionKey(), new TextEncoder().encode(JSON.stringify(data)))
  const bytes = new Uint8Array(iv.length + cipher.byteLength)
  bytes.set(iv); bytes.set(new Uint8Array(cipher), iv.length)
  return btoa(Array.from(bytes, b => String.fromCharCode(b)).join(''))
}
async function decryptJson<T>(encoded: string, fallback: T): Promise<T> {
  try {
    const bytes = Uint8Array.from(atob(encoded), c => c.charCodeAt(0))
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12) }, await encryptionKey(), bytes.slice(12))
    return JSON.parse(new TextDecoder().decode(plain)) as T
  } catch { return fallback }
}
export async function getCatalog() { return readJson<CatalogItem[]>('catalog.json', []) }
export async function saveCatalog(items: CatalogItem[]) { return writeJson('catalog.json', items) }
export async function getTestimonials() { return readJson<Testimonial[]>('testimonials.json', []) }
export async function saveTestimonials(items: Testimonial[]) { return writeJson('testimonials.json', items) }
export async function getSettings(): Promise<Settings> {
  const settings = await readJson<Partial<Settings>>('settings.json', {})
  return { ...DEFAULT_SETTINGS, ...settings }
}
export async function saveSettings(settings: Settings) { return writeJson('settings.json', settings) }
export async function getFinance(): Promise<FinanceEntry[]> {
  const { blobs } = await list({ prefix: 'finance.enc', limit: 10 })
  const blob = blobs.find(item => item.pathname === 'finance.enc')
  if (!blob) return []
  const response = await fetch(blob.url, { cache: 'no-store' })
  return response.ok ? decryptJson<FinanceEntry[]>(await response.text(), []) : []
}
export async function saveFinance(entries: FinanceEntry[]) {
  const value = await encryptJson(entries)
  await put('finance.enc', value, { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'text/plain' })
}
