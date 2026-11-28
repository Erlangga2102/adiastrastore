'use client'
import { useState } from 'react'
import type { Settings } from '@/lib/types'

export default function SettingsManager({ settings, onSaved }: { settings: Settings; onSaved: () => void }) {
  const [siteName, setSiteName] = useState(settings.siteName)
  const [waNumber, setWaNumber] = useState(settings.waNumber)
  const [waChannel, setWaChannel] = useState(settings.waChannel)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true); setMsg(''); setErr('')
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ siteName, waNumber, waChannel }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan')
      setMsg('Pengaturan tersimpan')
      onSaved()
    } catch (e: any) {
      setErr(e.message || 'Gagal menyimpan')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
      <h2 className="font-semibold">Pengaturan</h2>
      <div>
        <label className="text-sm text-slate-600 block mb-1">Nama Website</label>
        <input value={siteName} onChange={e => setSiteName(e.target.value)} className="w-full border border-slate-300 rounded-md px-3 py-2" />
      </div>
      <div>
        <label className="text-sm text-slate-600 block mb-1">Nomor WhatsApp Admin</label>
        <input value={waNumber} onChange={e => setWaNumber(e.target.value)} placeholder="6281234567890" className="w-full border border-slate-300 rounded-md px-3 py-2" />
        <div className="text-xs text-slate-500 mt-1">Format: 62xxx (tanpa + atau 0 di depan)</div>
      </div>
      <div>
        <label className="text-sm text-slate-600 block mb-1">Link Saluran WhatsApp</label>
        <input value={waChannel} onChange={e => setWaChannel(e.target.value)} placeholder="https://whatsapp.com/channel/xxxxx" className="w-full border border-slate-300 rounded-md px-3 py-2" />
      </div>

      {msg && <div className="text-sm text-emerald-600">{msg}</div>}
      {err && <div className="text-sm text-red-600">{err}</div>}

      <button disabled={saving} className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2 rounded-md font-medium">
        {saving ? 'Menyimpan...' : 'Simpan Pengaturan'}
      </button>
    </form>
  )
}
