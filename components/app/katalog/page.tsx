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
      <main className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold mb-1">Katalog Akun</h1>
        <p className="text-slate-600 mb-6">Pilih akun yang cocok, lalu chat admin untuk pembelian.</p>

        {catalog.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-xl p-10 text-center text-slate-500">
            Belum ada akun yang dijual.
          </div>
        ) : (
          <>
            <h2 className="font-semibold mb-3">Tersedia ({available.length})</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {available.map(item => <CatalogCard key={item.id} item={item} waNumber={settings.waNumber} />)}
            </div>
            {sold.length > 0 && (
              <>
                <h2 className="font-semibold mt-10 mb-3">Terjual ({sold.length})</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {sold.map(item => <CatalogCard key={item.id} item={item} waNumber={settings.waNumber} />)}
                </div>
              </>
            )}
          </>
        )}
      </main>
      <Footer settings={settings} />
      <WhatsAppFloat waNumber={settings.waNumber} />
    </>
  )
}
