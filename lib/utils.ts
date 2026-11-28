export function waLink(number: string, text?: string): string {
  const n = number.replace(/\D/g, '').replace(/^0/, '62')
  const q = text ? `?text=${encodeURIComponent(text)}` : ''
  return `https://wa.me/${n}${q}`
}

export function formatDate(ts: number): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric',
  }).format(new Date(ts))
}

export function formatPrice(p?: string): string {
  if (!p) return 'Hubungi Admin'
  return p
}
