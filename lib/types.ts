export interface CatalogItem {
  id: string
  title: string
  description: string
  price: string
  images: string[]
  status: 'available' | 'sold'
  createdAt: number
}

export interface Testimonial {
  id: string
  name: string
  rating: number
  text: string
  image?: string
  createdAt: number
}

export interface Settings {
  siteName: string
  waNumber: string
  waChannel: string
}
