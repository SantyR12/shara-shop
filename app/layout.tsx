// ─────────────────────────────────────────────
//  app/layout.tsx
//  Layout raíz: fuentes, metadata, providers
// ─────────────────────────────────────────────
import type { Metadata } from 'next'
import '../styles/globals.css'
import Header       from '@/components/layout/Header'
import CartDrawer   from '@/components/cart/CartDrawer'
import CustomCursor from '@/components/ui/CustomCursor'
import Toast        from '@/components/ui/Toast'

export const metadata: Metadata = {
  title:       'Shara Shop — Old Money Collection',
  description: 'Prendas de lujo discreto. Elegancia atemporal para quienes comprenden que el verdadero lujo no necesita etiquetas.',
  keywords:    ['moda', 'lujo', 'old money', 'cachemira', 'elegancia'],
  openGraph: {
    title:       'Shara Shop — Old Money Collection',
    description: 'Elegancia atemporal. Lujo discreto.',
    type:        'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <CustomCursor />
        <Toast />
        <div className="announcement-bar">
          Envío gratis en pedidos superiores a $250.000 · Código:{' '}
          <strong>SHARA10</strong> para 10% de descuento
        </div>
        <Header />
        <CartDrawer />
        <main>{children}</main>
      </body>
    </html>
  )
}
