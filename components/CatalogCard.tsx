import type { CatalogItem } from '@/lib/types'
import { formatPrice, waLink } from '@/lib/utils'

export default function CatalogCard({ item, waNumber }: { item: CatalogItem; waNumber: string }) {
  const text = `Halo admin, saya tertarik dengan akun: ${item.title}`
  const sold = item.status === 'sold'
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
      <div className="relative aspect-square bg-slate-100">
        {item.images[0] ? (
          <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">Tanpa foto</div>
        )}
        {item.images.length > 1 && (
          <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
            +{item.images.length - 1} foto
          </div>
        )}
        {sold && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-bold text-xl rotate-[-12deg] border-2 border-white px-4 py-1 rounded">TERJUAL</span>
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold line-clamp-2">{item.title}</h3>
        <p className="text-sm text-slate-600 mt-1 line-clamp-3 flex-1 whitespace-pre-line">{item.description}</p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-bold text-emerald-600">{formatPrice(item.price)}</span>
          {sold ? (
            <span className="text-xs text-slate-400">Sudah terjual</span>
          ) : (
            <a
              href={waLink(waNumber, text)}
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-3 py-1.5 rounded-md font-medium"
            >
              Beli
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
