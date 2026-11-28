import Link from 'next/link'
import type { Settings } from '@/lib/types'
import { waLink } from '@/lib/utils'

export default function Header({ settings }: { settings: Settings }) {
  const wa = waLink(settings.waNumber, 'Halo admin, saya mau tanya-tanya akun FC Mobile')
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-bold text-emerald-600 truncate">
          {settings.siteName}
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/" className="hover:text-emerald-600">Beranda</Link>
          <Link href="/katalog" className="hover:text-emerald-600">Katalog</Link>
          <Link href="/testimoni" className="hover:text-emerald-600">Testimoni</Link>
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-block bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-md font-medium"
          >
            Chat Admin
          </a>
        </nav>
      </div>
    </header>
  )
}
