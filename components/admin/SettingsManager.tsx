'use client'
import { useState } from 'react'
import type { Settings } from '@/lib/types'

export default function SettingsManager({settings,onSaved}:{settings:Settings;onSaved:()=>void}) {
 const [siteName,setSiteName]=useState(settings.siteName)
 const [waNumber,setWaNumber]=useState(settings.waNumber)
 const [waChannel,setWaChannel]=useState(settings.waChannel)
 const [saving,setSaving]=useState(false)
 const [msg,setMsg]=useState('')
 const [err,setErr]=useState('')
 const [backupBusy,setBackupBusy]=useState(false)
 const [backupMsg,setBackupMsg]=useState('')
 async function submit(e:React.FormEvent){
  e.preventDefault();setSaving(true);setMsg('');setErr('')
  try{const res=await fetch('/api/settings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({siteName,waNumber,waChannel})});const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error(data.error||'Gagal menyimpan');setMsg('Pengaturan tersimpan');onSaved()}
  catch(e){setErr(e instanceof Error?e.message:'Gagal menyimpan')}finally{setSaving(false)}
 }
 async function exportBackup(){
  setBackupBusy(true);setBackupMsg('');setErr('')
  try{const res=await fetch('/api/backup',{cache:'no-store'});if(!res.ok)throw new Error('Gagal membuat backup');const blob=new Blob([JSON.stringify(await res.json(),null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='adiastra-backup.json';a.click();URL.revokeObjectURL(url);setBackupMsg('Backup berhasil diunduh. Simpan file ini di tempat aman.')}
  catch(e){setErr(e instanceof Error?e.message:'Backup gagal')}finally{setBackupBusy(false)}
 }
 async function importBackup(file?:File){
  if(!file)return
  if(!confirm('Pulihkan backup? Data katalog, testimoni, pengaturan, dan keuangan saat ini akan ditimpa.'))return
  setBackupBusy(true);setBackupMsg('');setErr('')
  try{const payload=JSON.parse(await file.text());const res=await fetch('/api/backup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error(data.error||'Pemulihan gagal');setBackupMsg('Backup berhasil dipulihkan.');onSaved()}
  catch(e){setErr(e instanceof Error?e.message:'File backup tidak valid')}finally{setBackupBusy(false)}
 }
 return <div className="space-y-5">
  <form onSubmit={submit} className="admin-panel space-y-3">
   <h2 className="font-semibold">Pengaturan toko</h2>
   <div><label className="mb-1 block text-sm text-slate-600">Nama Website</label><input value={siteName} onChange={e=>setSiteName(e.target.value)} className="admin-input"/></div>
   <div><label className="mb-1 block text-sm text-slate-600">Nomor WhatsApp Admin</label><input value={waNumber} onChange={e=>setWaNumber(e.target.value)} placeholder="6281234567890" className="admin-input"/><p className="mt-1 text-xs text-slate-500">Format: 62xxx (tanpa + atau 0 di depan)</p></div>
   <div><label className="mb-1 block text-sm text-slate-600">Link Saluran WhatsApp</label><input value={waChannel} onChange={e=>setWaChannel(e.target.value)} placeholder="https://whatsapp.com/channel/xxxxx" className="admin-input"/></div>
   {msg&&<p className="text-sm text-emerald-600">{msg}</p>}{err&&<p className="text-sm text-red-600">{err}</p>}
   <button disabled={saving} className="admin-primary">{saving?'Menyimpan...':'Simpan Pengaturan'}</button>
  </form>
  <section className="admin-panel space-y-3">
   <div><h2 className="font-semibold">Backup & pemulihan data</h2><p className="mt-1 text-sm text-slate-500">Backup mencakup katalog, testimoni, pengaturan, dan transaksi keuangan.</p></div>
   <div className="flex flex-wrap gap-2"><button type="button" disabled={backupBusy} onClick={exportBackup} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">{backupBusy?'Memproses...':'Unduh backup'}</button><label className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-50">Pulihkan backup<input type="file" accept="application/json,.json" className="hidden" disabled={backupBusy} onChange={e=>{void importBackup(e.target.files?.[0]);e.currentTarget.value=''}}/></label></div>
   {backupMsg&&<p className="text-sm text-emerald-700">{backupMsg}</p>}{err&&<p className="text-sm text-red-600">{err}</p>}
   <p className="text-xs text-amber-700">Pemulihan akan menimpa data toko yang sedang tersimpan. Buat backup terbaru sebelum memulihkan.</p>
  </section>
 </div>
}
