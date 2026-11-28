import type { Settings } from '@/lib/types'
import { waLink } from '@/lib/utils'

export default function Footer({ settings }: { settings: Settings }) {
  return (
    <footer className="mt-16 bg-slate-900 text-slate-300">
      <div className="max-w-6xl mx-auto px-4 py-8 grid gap-6 md:grid-cols-3">
        <div>
          <div className="font-bold text-white">{settings.siteName}</div>
          <p className="text-sm mt-2">Jual beli akun EA FC Mobile aman & terpercaya.</p>
        </div>
        <div>
          <div className="font-semibold text-white mb-2">Kontak</div>
          <a href={waLink(settings.waNumber)} target="_blank" rel="noreferrer" className="text-sm hover:text-white block">
            WhatsApp Admin
          </a>
          <a href={settings.waChannel} target="_blank" rel="noreferrer" className="text-sm hover:text-white block">
            Saluran WhatsApp
          </a>
        </div>
        <div>
          <div className="font-semibold text-white mb-2">Menu</div>
          <a href="/katalog" className="text-sm hover:text-white block">Katalog</a>
          <a href="/testimoni" className="text-sm hover:text-white block">Testimoni</a>
        </div>
      </div>
      <div className="border-t border-slate-800 text-center text-xs py-4">
        © {new Date().getFullYear()} {settings.siteName}
      </div>
    </footer>
  )
}
