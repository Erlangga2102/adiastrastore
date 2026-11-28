'use client'
import { useEffect, useMemo, useState } from 'react'
import type { FinanceEntry } from '@/lib/types'
const money=(n:number)=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n)
export default function FinanceManager() {
  const [items,setItems]=useState<FinanceEntry[]>([])
  const [type,setType]=useState<'income'|'expense'>('income')
  const [amount,setAmount]=useState('')
  const [category,setCategory]=useState('Penjualan akun')
  const [note,setNote]=useState('')
  const [date,setDate]=useState(new Date().toISOString().slice(0,10))
  const [filter,setFilter]=useState('all')
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  async function load(){const r=await fetch('/api/finance',{cache:'no-store'});if(!r.ok)throw new Error('Gagal memuat transaksi');setItems(await r.json())}
  useEffect(()=>{load().catch(e=>setError(e.message))},[])
  const filtered=useMemo(()=>filter==='all'?items:items.filter(i=>i.date.startsWith(filter)),[items,filter])
  const income=filtered.filter(i=>i.type==='income').reduce((s,i)=>s+i.amount,0)
  const expense=filtered.filter(i=>i.type==='expense').reduce((s,i)=>s+i.amount,0)
  const monthly = useMemo(() => {
    const totals = new Map<string, { income: number; expense: number }>()
    for (const item of items) {
      const month = item.date.slice(0, 7)
      const current = totals.get(month) || { income: 0, expense: 0 }
      current[item.type] += item.amount
      totals.set(month, current)
    }
    return Array.from(totals.entries()).sort((a,b)=>a[0].localeCompare(b[0])).slice(-6)
  }, [items])
  function exportCsv() {
    const rows = [['Tanggal','Jenis','Kategori','Nominal','Catatan'], ...filtered.map(i=>[i.date,i.type==='income'?'Masuk':'Keluar',i.category,String(i.amount),i.note])]
    const csv = '\uFEFF' + rows.map(row=>row.map(cell=>'"'+String(cell).replace(/"/g,'""')+'"').join(';')).join('\\r\\n')
    const url = URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}))
    const anchor = document.createElement('a')
    anchor.href=url;anchor.download='adiastra-keuangan.csv';anchor.click();URL.revokeObjectURL(url)
  }
  async function submit(e:React.FormEvent){
    e.preventDefault();setError('')
    const value=Number(amount)
    if(!Number.isSafeInteger(value)||value<=0)return setError('Nominal harus berupa bilangan rupiah positif')
    setBusy(true)
    try{const r=await fetch('/api/finance',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type,amount:value,category,note,date})});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Gagal menyimpan');setAmount('');setNote('');await load()}
    catch(e){setError(e instanceof Error?e.message:'Terjadi kesalahan')}finally{setBusy(false)}
  }
  async function remove(id:string){if(!confirm('Hapus transaksi ini?'))return;const r=await fetch('/api/finance',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({id})});if(r.ok)await load();else setError('Gagal menghapus transaksi')}
  return <div className="space-y-5">
    <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-xl font-bold">Keuangan toko</h2><p className="text-sm text-slate-500">Pantau uang masuk, uang keluar, dan selisih bersih.</p></div><label className="text-xs font-medium text-slate-500">Filter periode<input aria-label="Filter bulan" type="month" value={filter==='all'?'':filter} onChange={e=>setFilter(e.target.value||'all')} className="admin-input mt-1"/></label></div>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"><div className="admin-stat"><p className="text-sm text-slate-500">Uang masuk</p><p className="mt-2 text-xl font-black text-emerald-700">{money(income)}</p></div><div className="admin-stat"><p className="text-sm text-slate-500">Uang keluar</p><p className="mt-2 text-xl font-black text-rose-600">{money(expense)}</p></div><div className="admin-stat"><p className="text-sm text-slate-500">Total perputaran</p><p className="mt-2 text-xl font-black">{money(income+expense)}</p></div><div className="admin-stat"><p className="text-sm text-slate-500">Laba bersih / selisih</p><p className={`mt-2 text-xl font-black ${income-expense>=0?'text-sky-700':'text-rose-600'}`}>{money(income-expense)}</p></div></div>
    <form onSubmit={submit} className="admin-panel space-y-3"><h3 className="font-bold">Catat transaksi baru</h3><div className="grid gap-3 sm:grid-cols-2">
      <label className="text-sm font-medium">Jenis<select value={type} onChange={e=>setType(e.target.value as 'income'|'expense')} className="admin-input mt-1"><option value="income">Uang masuk</option><option value="expense">Uang keluar</option></select></label>
      <label className="text-sm font-medium">Nominal (Rp)<input type="number" min="1" step="1" required value={amount} onChange={e=>setAmount(e.target.value)} placeholder="250000" className="admin-input mt-1"/></label>
      <label className="text-sm font-medium">Kategori<input required maxLength={60} value={category} onChange={e=>setCategory(e.target.value)} className="admin-input mt-1"/></label>
      <label className="text-sm font-medium">Tanggal<input type="date" required value={date} onChange={e=>setDate(e.target.value)} className="admin-input mt-1"/></label>
    </div><label className="block text-sm font-medium">Catatan (opsional)<textarea maxLength={300} rows={2} value={note} onChange={e=>setNote(e.target.value)} className="admin-input mt-1"/></label>
    {error&&<p className="text-sm text-red-600">{error}</p>}<button disabled={busy} className="admin-primary">{busy?'Menyimpan...':'Simpan transaksi'}</button></form>
    <section className="admin-panel">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold">Tren arus kas bulanan</h3><button type="button" onClick={exportCsv} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold hover:bg-slate-50">Export CSV</button></div>
      {monthly.length===0?<p className="text-sm text-slate-500">Belum ada data untuk grafik.</p>:<div className="space-y-3">{monthly.map(([month,values])=>{const max=Math.max(values.income,values.expense,1);return <div key={month}><div className="mb-1 flex justify-between text-xs"><span className="font-semibold">{month}</span><span className="text-slate-500">Masuk {money(values.income)} · Keluar {money(values.expense)}</span></div><div className="space-y-1"><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-emerald-500" style={{width:(values.income/max*100)+'%'}}/></div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-rose-400" style={{width:(values.expense/max*100)+'%'}}/></div></div></div>})}</div>}
      <div className="mt-3 flex gap-4 text-xs text-slate-500"><span>● <span className="text-emerald-700">Uang masuk</span></span><span>● <span className="text-rose-600">Uang keluar</span></span></div>
    </section>
    <section className="admin-panel"><div className="mb-3 flex items-center justify-between"><h3 className="font-bold">Riwayat transaksi</h3><span className="text-xs text-slate-500">{filtered.length} catatan</span></div>
      {filtered.length===0?<p className="py-6 text-center text-sm text-slate-500">Belum ada transaksi untuk periode ini.</p>:<div className="divide-y divide-slate-100">{filtered.map(item=><div key={item.id} className="flex items-start gap-3 py-3"><span className={`rounded-lg px-2 py-1 text-xs font-bold ${item.type==='income'?'bg-emerald-50 text-emerald-700':'bg-rose-50 text-rose-700'}`}>{item.type==='income'?'MASUK':'KELUAR'}</span><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{item.category}</p><p className="text-xs text-slate-500">{item.date}{item.note?' · '+item.note:''}</p></div><div className="text-right"><p className={`whitespace-nowrap text-sm font-bold ${item.type==='income'?'text-emerald-700':'text-rose-600'}`}>{item.type==='income'?'+':'−'}{money(item.amount)}</p><button onClick={()=>remove(item.id)} className="mt-1 text-xs text-slate-400 hover:text-red-600">Hapus</button></div></div>)}</div>}
    </section><p className="text-xs text-slate-500">Catatan: laba bersih adalah estimasi arus kas (uang masuk dikurangi uang keluar yang dicatat), bukan laba akuntansi otomatis. Catat modal pembelian akun dan semua biaya sebagai uang keluar agar hasilnya lebih akurat. Masukkan modal dan biaya pembelian akun sebagai uang keluar agar perhitungannya lebih mendekati laba usaha.</p>
  </div>
}
