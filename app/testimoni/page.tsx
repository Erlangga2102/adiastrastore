import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import { getSettings, getTestimonials } from '@/lib/store'

export const dynamic = 'force-dynamic'

export default async function TestimoniPage() {
  const [settings, testimonials] = await Promise.all([getSettings(), getTestimonials()])
  return (
    <>
      <Header settings={settings} />
      <main className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold mb-1">Testimoni Pembeli</h1>
        <p className="text-slate-600 mb-6">Bukti nyata dari pembeli yang sudah bertransaksi.</p>

        {testimonials.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-xl p-10 text-center text-slate-500">
            Belum ada testimoni.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map(t => (
              <div key={t.id} className="bg-white border border-slate-200 rounded-xl p-4">
                <div className="font-semibold">{t.name}</div>
                <div className="text-yellow-500 text-sm">{'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}</div>
                <p className="text-sm text-slate-600 mt-2 whitespace-pre-line">{t.text}</p>
                {t.image && <img src={t.image} alt="bukti" className="mt-3 rounded-md w-full object-cover" />}
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer settings={settings} />
      <WhatsAppFloat waNumber={settings.waNumber} />
    </>
  )
}
