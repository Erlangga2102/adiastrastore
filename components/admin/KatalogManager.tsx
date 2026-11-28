'use client'
import { useState } from 'react'
import type { CatalogItem } from '@/lib/types'
import { formatDate } from '@/lib/utils'

export default function KatalogManager({ items, onChange }: { items: CatalogItem[]; onChange: () => void }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [images, setImages] = useState<string[]>([])
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'sold'>('all')
  const filteredItems = items.filter(item => (statusFilter === 'all' || item.status === statusFilter) && (item.title + ' ' + item.description).toLowerCase().includes(search.toLowerCase()))

  async function uploadFile(file: File): Promise<string> {
    const fd = new FormData()
    fd.append('file', file)
    const res = await fetch('/api/upload', { method: 'POST', body: fd })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.error || 'Upload gagal')
    return data.url
  }

  async function onFiles(files: FileList | null) {
    if (!files) return
    setErr('')
    const remain = 3 - images.length
    const arr = Array.from(files).slice(0, remain)
    if (arr.length === 0) return
    setUploading(true)
    try {
      const urls = await Promise.all(arr.map(uploadFile))
      setImages(prev => [...prev, ...urls].slice(0, 3))
    } catch (e: any) {
      setErr(e.message || 'Upload gagal')
    } finally {
      setUploading(false)
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setErr('')
    if (!title.trim() || !description.trim()) return setErr('Judul & deskripsi wajib diisi')
    if (images.length === 0) return setErr('Upload minimal 1 foto')
    setSaving(true)
    try {
      const res = await fetch('/api/catalog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, price, images }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan')
      setTitle(''); setDescription(''); setPrice(''); setImages([])
      onChange()
    } catch (e: any) {
      setErr(e.message || 'Gagal menyimpan')
    } finally {
      setSaving(false)
    }
  }

  async function removeItem(id: string) {
    if (!confirm('Hapus item ini?')) return
    const res = await fetch(`/api/catalog/${id}`, { method: 'DELETE' })
    if (res.ok) onChange()
  }

  async function toggleStatus(item: CatalogItem) {
    const next = item.status === 'available' ? 'sold' : 'available'
    const res = await fetch(`/api/catalog/${item.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: next }),
    })
    if (res.ok) onChange()
  }

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
        <h2 className="font-semibold">Tambah Akun Baru</h2>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Judul (contoh: Akun 120 OVR Full Team)" className="w-full border border-slate-300 rounded-md px-3 py-2" />
        <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Deskripsi akun" rows={4} className="w-full border border-slate-300 rounded-md px-3 py-2" />
        <input value={price} onChange={e => setPrice(e.target.value)} placeholder="Harga (contoh: Rp 250.000) — opsional" className="w-full border border-slate-300 rounded-md px-3 py-2" />

        <div>
          <div className="text-sm text-slate-600 mb-1">Foto (maks 3)</div>
          <div className="flex flex-wrap gap-2">
            {images.map((url, i) => (
              <div key={url} className="relative w-24 h-24 rounded-md overflow-hidden border border-slate-200">
                <img src={url} alt="" className="w-full h-full object-cover" />
                <button type="button" onClick={() => setImages(prev => prev.filter((_, idx) => idx !== i))} className="absolute top-1 right-1 bg-red-600 text-white text-xs rounded w-5 h-5">×</button>
              </div>
            ))}
            {images.length < 3 && (
              <label className="w-24 h-24 border-2 border-dashed border-slate-300 rounded-md flex items-center justify-center text-slate-400 text-xs cursor-pointer hover:bg-slate-50">
                <input type="file" accept="image/*" multiple className="hidden" onChange={e => onFiles(e.target.files)} disabled={uploading} />
                {uploading ? '...' : '+ Foto'}
              </label>
            )}
          </div>
        </div>

        {err && <div className="text-sm text-red-600">{err}</div>}

        <button disabled={saving || uploading} className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white px-4 py-2 rounded-md font-medium">
          {saving ? 'Menyimpan...' : 'Simpan'}
        </button>
      </form>

      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3"><h2 className="font-semibold">Daftar Katalog ({filteredItems.length}/{items.length})</h2><div className="flex flex-1 flex-wrap gap-2 sm:justify-end"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari katalog..." className="min-w-0 flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm sm:max-w-xs" /><select value={statusFilter} onChange={e => setStatusFilter(e.target.value as 'all'|'available'|'sold')} className="rounded-md border border-slate-300 px-3 py-2 text-sm"><option value="all">Semua status</option><option value="available">Tersedia</option><option value="sold">Terjual</option></select></div></div>
        {items.length === 0 ? (
          <div className="text-sm text-slate-500">Belum ada item.</div>
        ) : (
          <div className="space-y-2">
            {filteredItems.map(item => (
              <div key={item.id} className="flex gap-3 items-start border border-slate-200 rounded-md p-3">
                <div className="w-16 h-16 rounded overflow-hidden bg-slate-100 shrink-0">
                  {item.images[0] ? <img src={item.images[0]} alt="" className="w-full h-full object-cover" /> : null}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{item.title}</div>
                  <div className="text-xs text-slate-500">{item.price || 'Tanpa harga'} · {formatDate(item.createdAt)}</div>
                  <div className="text-xs mt-1">
                    <span className={`px-2 py-0.5 rounded ${item.status === 'sold' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                      {item.status === 'sold' ? 'Terjual' : 'Tersedia'}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-1 shrink-0">
                  <button onClick={() => toggleStatus(item)} className="text-xs bg-slate-200 hover:bg-slate-300 px-2 py-1 rounded">
                    {item.status === 'available' ? 'Tandai Terjual' : 'Tandai Tersedia'}
                  </button>
                  <button onClick={() => removeItem(item.id)} className="text-xs bg-red-100 text-red-700 hover:bg-red-200 px-2 py-1 rounded">
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        {items.length > 0 && filteredItems.length === 0 && <div className="py-6 text-center text-sm text-slate-500">Tidak ada katalog yang cocok dengan pencarian.</div>}
      </div>
    </div>
  )
}
