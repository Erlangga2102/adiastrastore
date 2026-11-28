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
      <main className="min-h-[60vh]">
        <section className="bg-slate-950 text-white"><div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20"><p className="text-xs font-black uppercase tracking-[.2em] text-emerald-400">Real stories</p><h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Testimoni Pembeli</h1><p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">Pengalaman dan cerita dari pembeli yang telah bertransaksi bersama Adiastra Store.</p><div className="mt-7 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"><span className="text-amber-400">★★★★★</span><span className="font-bold">{testimonials.length}</span><span className="text-slate-400">cerita pembeli</span></div></div></section>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">{testimonials.length === 0 ? <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-14 text-center"><div className="text-4xl">💬</div><h2 className="mt-4 text-lg font-black text-slate-900">Belum ada testimoni</h2><p className="mt-2 text-sm text-slate-500">Cerita pembeli akan muncul di sini.</p></div> : <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{testimonials.map(t => <article key={t.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><div className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-full bg-emerald-50 text-lg font-black text-emerald-700">{t.name.slice(0,1).toUpperCase()}</span><span className="text-sm tracking-wider text-amber-400" aria-label={t.rating + ' dari 5 bintang'}>{'★'.repeat(t.rating)}{'☆'.repeat(5-t.rating)}</span></div><p className="mt-5 flex-1 whitespace-pre-line text-sm leading-7 text-slate-600">“{t.text}”</p><div className="mt-5 border-t border-slate-100 pt-4"><p className="text-sm font-extrabold text-slate-900">{t.name}</p><p className="mt-1 text-xs font-semibold text-emerald-700">Pembeli Adiastra Store</p></div>{t.image&&<img src={t.image} alt={'Bukti transaksi dari ' + t.name} className="mt-4 max-h-64 w-full rounded-xl object-cover" />}</article>)}</div>}</div>
      </main>
      <Footer settings={settings} />
      <WhatsAppFloat waNumber={settings.waNumber} />
    </>
  )
}