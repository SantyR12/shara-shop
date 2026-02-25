// ─────────────────────────────────────────────
//  app/producto/[slug]/page.tsx
//  Página de detalle de producto (dinámica)
// ─────────────────────────────────────────────
import { notFound }      from 'next/navigation'
import type { Metadata } from 'next'
import { products, getProductBySlug, formatPrice } from '@/lib/products'
import ProductGallery    from '@/components/product/ProductGallery'
import AddToCartPanel    from '@/components/product/AddToCartPanel'
import ProductAccordion  from '@/components/product/ProductAccordion'
import Link              from 'next/link'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product  = getProductBySlug(slug)
  if (!product) return {}
  return {
    title:       `${product.name} — Shara Shop`,
    description: product.description,
    openGraph:   { title: product.name, description: product.description },
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product  = getProductBySlug(slug)
  if (!product) notFound()

  const accordionItems = [
    { title: 'Descripción',            content: product.description },
    { title: 'Material & Composición', content: product.material },
    {
      title:   'Cuidado de la Prenda',
      content: `${product.care}\n\n• No usar secadora\n• Almacenar en bolsa de tela\n• Evitar exposición directa al sol`,
    },
    {
      title:   'Envío y Devoluciones',
      content: 'Envío gratis en pedidos superiores a $250.000. Entregas en 3–5 días hábiles. Devoluciones dentro de los 30 días.',
    },
  ]

  return (
    <div className="product-detail-grid">
      <ProductGallery product={product} />

      <div className="product-info-panel">
        <nav className="breadcrumb">
          <Link href="/">Inicio</Link>
          <span className="sep">›</span>
          <Link href={`/catalogo?cat=${product.category}`}>
            {product.category === 'mujer' ? 'Mujer' : 'Hombre'}
          </Link>
          <span className="sep">›</span>
          <span>{product.name}</span>
        </nav>

        <div className="detail-category">
          {product.category === 'mujer' ? 'Mujer' : 'Hombre'} · {product.type}
        </div>
        <h1 className="detail-name">{product.name}</h1>

        <div className="detail-price-row">
          <span className="detail-price">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="detail-price-orig">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        <div className="divider" />

        <AddToCartPanel product={product} />
        <ProductAccordion items={accordionItems} />
      </div>
    </div>
  )
}
