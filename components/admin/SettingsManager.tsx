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
  const [backupBusy, setBackupBusy] = useState(false)
  const [backupMsg, setBackupMsg] = useState('')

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
    <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
      <div><h2 className="font-semibold">Backup & pemulihan data</h2><p className="text-sm text-slate-500 mt-1">Simpan salinan katalog, testimoni, pengaturan, dan transaksi keuangan.</p></div>
      <div className="flex flex-wrap gap-2"><button type="button" disabled={backupBusy} onClick={exportBackup} className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60">{backupBusy ? 'Memproses...' : 'Unduh backup'}</button><label className="cursor-pointer rounded-md border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50">Pulihkan backup<input type="file" accept="application/json,.json" className="hidden" disabled={backupBusy} onChange={e => { importBackup(e.target.files?.[0]); e.currentTarget.value = '' }} /></label></div>
      {backupMsg && <p className="text-sm text-emerald-700">{backupMsg}</p>}
      {err && <p className="text-sm text-red-600">{err}</p>}
    </section>
    </div>
  )
}
