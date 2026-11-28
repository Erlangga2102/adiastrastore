'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { CatalogItem, Testimonial, Settings } from '@/lib/types'
import KatalogManager from './KatalogManager'
import TestimoniManager from './TestimoniManager'
import SettingsManager from './SettingsManager'

type Tab = 'katalog' | 'testimoni' | 'settings'

export default function AdminDashboard() {
  const router = useRouter()
  const [tab, setTab] = useState<Tab>('katalog')
  const [catalog, setCatalog] = useState<CatalogItem[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [settings, setSettings] = useState<Settings | null>(null)
  const [loading, setLoading] = useState(true)

  async function loadAll() {
    try {
      const [c, t, s] = await Promise.all([
        fetch('/api/catalog', { cache: 'no-store' }).then(r => r.json()),
        fetch('/api/testimonials', { cache: 'no-store' }).then(r => r.json()),
        fetch('/api/settings', { cache: 'no-store' }).then(r => r.json()),
      ])
      setCatalog(Array.isArray(c) ? c : [])
      setTestimonials(Array.isArray(t) ? t : [])
      setSettings(s)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadAll() }, [])

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/admin/login')
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="font-bold">Admin — Market FC Mobile Adiastra</div>
          <button onClick={logout} className="text-sm text-red-600 hover:underline">Logout</button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="flex gap-2 mb-6">
          {(['katalog', 'testimoni', 'settings'] as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-md text-sm font-medium capitalize ${tab === t ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200'}`}
            >
              {t === 'settings' ? 'Pengaturan' : t}
            </button>
          ))}
        </div>

        {loading || !settings ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-500">Loading...</div>
        ) : (
          <>
            {tab === 'katalog' && (
              <KatalogManager items={catalog} onChange={loadAll} />
            )}
            {tab === 'testimoni' && (
              <TestimoniManager items={testimonials} onChange={loadAll} />
            )}
            {tab === 'settings' && (
              <SettingsManager settings={settings} onSaved={loadAll} />
            )}
          </>
        )}
      </div>
    </div>
  )
}
