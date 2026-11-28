import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import CatalogCard from '@/components/CatalogCard'
import { getCatalog, getSettings, getTestimonials } from '@/lib/store'
import { waLink } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [settings, catalog, testimonials] = await Promise.all([
    getSettings(), getCatalog(), getTestimonials(),
  ])
  const featured = catalog.slice(0, 3)
  const latestTesti = testimonials.slice(0, 3)
  const wa = waLink(settings.waNumber, 'Halo admin, saya mau tanya-tanya akun FC Mobile')

  return (
    <>
      <Header settings={settings} />
      <main>
        <section className="bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-500 text-white">
          <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">{settings.siteName}</h1>
            <p className="text-lg md:text-xl opacity-95 max-w-2xl mx-auto mb-8">
              Pusat jual beli akun EA FC Mobile — aman, cepat, dan terpercaya.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link href="/katalog" className="bg-white text-emerald-600 px-6 py-3 rounded-lg font-semibold hover:bg-slate-100 transition">
                Lihat Katalog
              </Link>
              <a href={wa} target="_blank" rel="noreferrer" className="border border-white/40 bg-white/10 px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition">
                Chat Admin
              </a>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { t: 'Aman & Terpercaya', d: 'Transaksi langsung dengan admin, no ribet.' },
              { t: 'Akun Berkualitas', d: 'Akun pilihan dengan detail jelas.' },
              { t: 'Fast Respon', d: 'Admin siap bantu via WhatsApp.' },
            ].map((x) => (
              <div key={x.t} className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="font-semibold text-emerald-700">{x.t}</div>
                <p className="text-sm text-slate-600 mt-1">{x.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Akun Terbaru</h2>
            <Link href="/katalog" className="text-sm text-emerald-600 hover:underline">Lihat semua</Link>
          </div>
          {featured.length === 0 ? (
            <div className="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center text-slate-500">
              Belum ada akun di katalog.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map(item => <CatalogCard key={item.id} item={item} waNumber={settings.waNumber} />)}
            </div>
          )}
        </section>

        <section className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Testimoni Pembeli</h2>
            <Link href="/testimoni" className="text-sm text-emerald-600 hover:underline">Lihat semua</Link>
          </div>
          {latestTesti.length === 0 ? (
            <div className="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center text-slate-500">
              Belum ada testimoni.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              {latestTesti.map(t => (
                <div key={t.id} className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-yellow-500 text-sm">{'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}</div>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-4 whitespace-pre-line">{t.text}</p>
                  {t.image && <img src={t.image} alt="bukti" className="mt-3 rounded-md w-full object-cover max-h-40" />}
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="max-w-6xl mx-auto px-4 py-12">
          <div className="bg-emerald-600 text-white rounded-xl p-8 md:p-12 text-center">
            <h2 className="text-2xl font-bold mb-2">Siap cari akun impianmu?</h2>
            <p className="opacity-90 mb-6">Kepoin saluran WhatsApp kami untuk update akun terbaru.</p>
            <div className="flex gap-3 justify-center flex-wrap">
              <a href={wa} target="_blank" rel="noreferrer" className="bg-white text-emerald-600 px-5 py-2.5 rounded-lg font-semibold">
                Chat Admin
              </a>
              <a href={settings.waChannel} target="_blank" rel="noreferrer" className="border border-white/50 px-5 py-2.5 rounded-lg font-semibold hover:bg-white/10">
                Saluran WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer settings={settings} />
      <WhatsAppFloat waNumber={settings.waNumber} />
    </>
  )
}
