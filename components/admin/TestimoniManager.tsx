'use client'
import { useState } from 'react'
import type { Testimonial } from '@/lib/types'
import { formatDate } from '@/lib/utils'

export default function TestimoniManager({ items, onChange }: { items: Testimonial[]; onChange: () => void }) {
  const [name, setName] = useState('')
  const [rating, setRating] = useState(5)
  const [text, setText] = useState('')
  const [image, setImage] = useState('')
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState('')

  async function onFile(file?: File) {
    if (!file) return
    setErr(''); setUploading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch('/api/upload', { method: 'POST', body: fd })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Upload gagal')
      setImage(data.url)
    } catch (e: any) {
      setErr(e.message || 'Upload gagal')
    } finally {
      setUploading(false)
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setErr('')
    if (!name.trim() || !text.trim()) return setErr('Nama & testimoni wajib diisi')
    setSaving(true)
    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, rating, text, image }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan')
      setName(''); setRating(5); setText(''); setImage('')
      onChange()
    } catch (e: any) {
      setErr(e.message || 'Gagal menyimpan')
    } finally {
      setSaving(false)
    }
  }

  async function remove(id: string) {
    if (!confirm('Hapus testimoni ini?')) return
    const res = await fetch(`/api/testimonials/${id}`, { method: 'DELETE' })
    if (res.ok) onChange()
  }

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
        <h2 className="font-semibold">Tambah Testimoni</h2>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Nama pembeli" className="w-full border border-slate-300 rounded-md px-3 py-2" />
        <div>
          <div className="text-sm text-slate-600 mb-1">Rating</div>
          <select value={rating} onChange={e => setRating(Number(e.target.value))} className="border border-slate-300 rounded-md px-3 py-2">
            {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} ★</option>)}
          </select>
        </div>
        <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Isi testimoni" rows={3} className="w-full border border-slate-300 rounded-md px-3 py-2" />

        <div>
          <div className="text-sm text-slate-600 mb-1">Bukti (opsional)</div>
          <div className="flex gap-2 items-center">
            {image && (
              <div className="relative w-20 h-20 rounded overflow-hidden border border-slate-200">
                <img src={image} alt="" className="w-full h-full object-cover" />
                <button type="button" onClick={() => setImage('')} className="absolute top-0.5 right-0.5 bg-red-600 text-white text-xs rounded w-5 h-5">×</button>
              </div>
            )}
            <label className="px-3 py-2 bg-slate-200 rounded-md text-sm cursor-pointer hover:bg-slate-300">
              <input type="file" accept="image/*" className="hidden" onChange={e => onFile(e.target.files?.[0])} disabled={uploading} />
              {uploading ? 'Uploading...' : 'Pilih Foto'}
            </label>
          </div>
        </div>

        {err && <div className="text-sm text-red-600">{err}</div>}

        <button disabled={saving || uploading} className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2 rounded-md font-medium">
          {saving ? 'Menyimpan...' : 'Simpan'}
        </button>
      </form>

      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <h2 className="font-semibold mb-3">Daftar Testimoni ({items.length})</h2>
        {items.length === 0 ? (
          <div className="text-sm text-slate-500">Belum ada testimoni.</div>
        ) : (
          <div className="space-y-2">
            {items.map(t => (
              <div key={t.id} className="flex gap-3 items-start border border-slate-200 rounded-md p-3">
                {t.image && (
                  <div className="w-16 h-16 rounded overflow-hidden bg-slate-100 shrink-0">
                    <img src={t.image} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-medium">{t.name} <span className="text-yellow-500">{'★'.repeat(t.rating)}</span></div>
                  <div className="text-sm text-slate-600 line-clamp-2">{t.text}</div>
                  <div className="text-xs text-slate-400 mt-1">{formatDate(t.createdAt)}</div>
                </div>
                <button onClick={() => remove(t.id)} className="text-xs bg-red-100 text-red-700 hover:bg-red-200 px-2 py-1 rounded shrink-0">Hapus</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
