'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
export default function PasswordManager() {
  const router = useRouter()
  const [currentPassword,setCurrentPassword] = useState('')
  const [newPassword,setNewPassword] = useState('')
  const [confirmPassword,setConfirmPassword] = useState('')
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  const [success,setSuccess] = useState('')
  async function submit(event: React.FormEvent) {
    event.preventDefault(); setError(''); setSuccess('')
    if (newPassword !== confirmPassword) return setError('Konfirmasi password tidak sama')
    if (newPassword.length < 12) return setError('Password minimal 12 karakter')
    setBusy(true)
    try {
      const response = await fetch('/api/auth/password',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({currentPassword,newPassword})})
      const data = await response.json().catch(()=>({}))
      if (!response.ok) throw new Error(data.error || 'Gagal mengganti password')
      setSuccess('Password berhasil diganti. Login kembali menggunakan password baru.')
      setCurrentPassword('');setNewPassword('');setConfirmPassword('')
      router.replace('/admin/login');router.refresh()
    } catch(e) { setError(e instanceof Error ? e.message : 'Terjadi kesalahan') }
    finally { setBusy(false) }
  }
  return <form onSubmit={submit} className="admin-panel max-w-xl space-y-4">
    <div><h2 className="text-lg font-bold">Keamanan akun</h2><p className="mt-1 text-sm text-slate-500">Password baru wajib minimal 12 karakter.</p></div>
    <label className="block text-sm font-medium">Password saat ini<input type="password" autoComplete="current-password" required value={currentPassword} onChange={e=>setCurrentPassword(e.target.value)} className="admin-input mt-1"/></label>
    <label className="block text-sm font-medium">Password baru<input type="password" autoComplete="new-password" minLength={12} required value={newPassword} onChange={e=>setNewPassword(e.target.value)} className="admin-input mt-1"/></label>
    <label className="block text-sm font-medium">Konfirmasi password baru<input type="password" autoComplete="new-password" minLength={12} required value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} className="admin-input mt-1"/></label>
    {error && <p className="text-sm text-red-600">{error}</p>}{success && <p className="text-sm text-emerald-700">{success}</p>}
    <button disabled={busy} className="admin-primary">{busy?'Menyimpan...':'Ganti password'}</button>
  </form>
}
