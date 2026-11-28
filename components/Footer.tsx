import Link from 'next/link'
import type { Settings } from '@/lib/types'
import { waLink } from '@/lib/utils'

export default function Footer({ settings }: { settings: Settings }) {
  return (
    <footer className="mt-20 bg-slate-950 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div><Link href="/" className="inline-flex items-center gap-3 text-white"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-600 font-black">A</span><span className="text-lg font-black">{settings.siteName}</span></Link><p className="mt-4 max-w-sm text-sm leading-7">Temukan akun EA FC Mobile pilihan dengan informasi yang jelas. Konsultasi langsung dengan admin sebelum transaksi.</p><span className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Siap melayani via WhatsApp</span></div>
        <div><h3 className="mb-4 text-xs font-black uppercase tracking-[.2em] text-white">Jelajahi</h3><div className="flex flex-col gap-3 text-sm"><Link href="/" className="transition hover:text-white">Beranda</Link><Link href="/katalog" className="transition hover:text-white">Katalog akun</Link><Link href="/testimoni" className="transition hover:text-white">Testimoni pembeli</Link></div></div>
        <div><h3 className="mb-4 text-xs font-black uppercase tracking-[.2em] text-white">Hubungi kami</h3><div className="flex flex-col gap-3 text-sm"><a href={waLink(settings.waNumber)} target="_blank" rel="noreferrer" className="transition hover:text-white">WhatsApp Admin ↗</a><a href={settings.waChannel} target="_blank" rel="noreferrer" className="transition hover:text-white">Saluran WhatsApp ↗</a></div><p className="mt-5 text-xs leading-6 text-slate-500">Pastikan detail akun dan kesepakatan sudah dikonfirmasi bersama admin.</p></div>
      </div>
      <div className="border-t border-white/10"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs sm:px-6 md:flex-row md:items-center md:justify-between"><span>© {new Date().getFullYear()} {settings.siteName}. All rights reserved.</span><span>Made for FC Mobile players.</span></div></div>
    </footer>
  )
}