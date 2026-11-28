'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { Settings } from '@/lib/types'
import { waLink } from '@/lib/utils'

export default function Header({ settings }: { settings: Settings }) {
  const [open, setOpen] = useState(false)
  const wa = waLink(settings.waNumber, 'Halo admin, saya mau tanya-tanya akun FC Mobile')
  const links = [{ href: '/', label: 'Beranda' }, { href: '/katalog', label: 'Katalog' }, { href: '/testimoni', label: 'Testimoni' }]
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-600 text-lg font-black text-white shadow-lg shadow-emerald-600/20">A</span>
          <span className="min-w-0"><span className="block truncate text-base font-black tracking-tight text-slate-950">{settings.siteName}</span><span className="block text-[10px] font-semibold uppercase tracking-[.2em] text-slate-400">FC Mobile Store</span></span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(link => <Link key={link.href} href={link.href} className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700">{link.label}</Link>)}
          <a href={wa} target="_blank" rel="noreferrer" className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-700">Chat Admin <span aria-hidden="true">↗</span></a>
        </nav>
        <button type="button" onClick={() => setOpen(v => !v)} aria-label={open ? 'Tutup menu' : 'Buka menu'} aria-expanded={open} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-xl text-slate-700 md:hidden">{open ? '×' : '☰'}</button>
      </div>
      {open && <nav className="border-t border-slate-100 bg-white px-4 py-4 shadow-xl md:hidden"><div className="mx-auto flex max-w-7xl flex-col gap-1">{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700">{link.label}</Link>)}<a href={wa} target="_blank" rel="noreferrer" className="mt-2 rounded-xl bg-emerald-600 px-4 py-3 text-center text-sm font-bold text-white">Chat Admin ↗</a></div></nav>}
    </header>
  )
}