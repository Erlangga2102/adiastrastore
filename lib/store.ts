import { put, list } from '@vercel/blob'
import type { CatalogItem, Testimonial, Settings } from './types'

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
    const res = await fetch(`${target.url}?t=${Date.now()}`, { cache: 'no-store' })
    if (!res.ok) return fallback
    return (await res.json()) as T
  } catch {
    return fallback
  }
}

async function writeJson(name: string, data: unknown): Promise<void> {
  await put(name, JSON.stringify(data), {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
  })
}

export async function getCatalog(): Promise<CatalogItem[]> {
  return readJson<CatalogItem[]>('catalog.json', [])
}
export async function saveCatalog(items: CatalogItem[]) {
  await writeJson('catalog.json', items)
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return readJson<Testimonial[]>('testimonials.json', [])
}
export async function saveTestimonials(items: Testimonial[]) {
  await writeJson('testimonials.json', items)
}

export async function getSettings(): Promise<Settings> {
  const s = await readJson<Partial<Settings>>('settings.json', {})
  return { ...DEFAULT_SETTINGS, ...s }
}
export async function saveSettings(s: Settings) {
  await writeJson('settings.json', s)
}
