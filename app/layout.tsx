import type { Metadata, Viewport } from 'next'
import './globals.css'
import PWARegister from '@/components/PWARegister'

export const metadata: Metadata = {
  title: 'Market FC Mobile Adiastra',
  description: 'Jual beli akun EA FC Mobile aman & terpercaya.',
  applicationName: 'Adiastra Store Admin',
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, title: 'Adiastra Admin', statusBarStyle: 'default' },
  icons: { icon: '/icon.svg', apple: '/icon.svg' },
}
export const viewport: Viewport = { themeColor: '#0f172a', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id"><body className="bg-slate-50 text-slate-900 antialiased"><PWARegister />{children}</body></html>
}
