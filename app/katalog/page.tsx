import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import CatalogCard from '@/components/CatalogCard'
import { getCatalog, getSettings } from '@/lib/store'

export const dynamic = 'force-dynamic'

export default async function KatalogPage() {
  const [settings, catalog] = await Promise.all([getSettings(), getCatalog()])
  const available = catalog.filter(i => i.status === 'available')
  const sold = catalog.filter(i => i.status === 'sold')
  return (
    <>
      <Header settings={settings} />
      <main className="min-h-[60vh]">
        <section className="bg-slate-950 text-white"><div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20"><p className="text-xs font-black uppercase tracking-[.2em] text-emerald-400">Adiastra collection</p><h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Katalog Akun</h1><p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">Temukan akun EA FC Mobile yang sesuai dengan gaya bermainmu. Buka detail untuk melihat deskripsi dan foto, lalu hubungi admin untuk konfirmasi.</p><div className="mt-8 flex flex-wrap gap-3"><span className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"><strong className="text-emerald-400">{available.length}</strong><span className="ml-2 text-slate-300">Tersedia</span></span><span className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"><strong className="text-slate-300">{sold.length}</strong><span className="ml-2 text-slate-400">Terjual</span></span></div></div></section>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
          {catalog.length === 0 ? <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-14 text-center"><div className="text-4xl">🛍️</div><h2 className="mt-4 text-lg font-black text-slate-900">Belum ada akun di katalog</h2><p className="mt-2 text-sm text-slate-500">Koleksi baru akan ditampilkan di halaman ini.</p></div> : <>
            {available.length > 0 && <section><div className="mb-6 flex items-end justify-between"><div><p className="text-xs font-black uppercase tracking-[.18em] text-emerald-700">Ready for you</p><h2 className="mt-1 text-2xl font-black text-slate-950">Akun tersedia</h2></div><span className="text-sm font-semibold text-slate-400">{available.length} item</span></div><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{available.map(item => <CatalogCard key={item.id} item={item} waNumber={settings.waNumber} />)}</div></section>}
            {sold.length > 0 && <section className="mt-14"><div className="mb-6"><p className="text-xs font-black uppercase tracking-[.18em] text-slate-400">Recently claimed</p><h2 className="mt-1 text-2xl font-black text-slate-950">Sudah terjual</h2></div><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{sold.map(item => <CatalogCard key={item.id} item={item} waNumber={settings.waNumber} />)}</div></section>}
          </>}
        </div>
      </main>
      <Footer settings={settings} />
      <WhatsAppFloat waNumber={settings.waNumber} />
    </>
  )
}