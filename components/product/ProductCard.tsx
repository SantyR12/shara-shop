// ─────────────────────────────────────────────
//  components/product/ProductCard.tsx
//  Tarjeta de producto usada en catálogo y home
// ─────────────────────────────────────────────
'use client'

import Link             from 'next/link'
import { Product, COLOR_HEX, COLOR_NAMES, formatPrice } from '@/lib/products'
import { useCartStore } from '@/lib/cartStore'

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore(s => s.addItem)

  function quickAdd(e: React.MouseEvent) {
    e.preventDefault()
    addItem(product, product.sizes[0], product.colors[0], 1)
  }

  const BADGE_LABEL: Record<string, string> = {
    bestseller: 'Popular',
    sale:       'Oferta',
    new:        'Nuevo',
  }

  return (
    <Link href={`/producto/${product.slug}`} className="product-card group">
      {/* Image area */}
      <div className="product-img-wrap">
        <div className="product-img">
          <ProductSVG product={product} />
        </div>

        {/* Badge */}
        {product.badge && (
          <div className={`product-badge ${product.badge}`}>
            {BADGE_LABEL[product.badge]}
          </div>
        )}

        {/* Hover actions */}
        <div className="product-actions">
          <button onClick={quickAdd}>Agregar al Carrito</button>
          <button className="wishlist-btn" onClick={e => e.preventDefault()}>♡</button>
        </div>
      </div>

      {/* Info */}
      <div className="product-info">
        <div className="prod-category">
          {product.category === 'mujer' ? 'Mujer' : 'Hombre'} · {product.type}
        </div>
        <h4>{product.name}</h4>
        <div className="prod-price">
          {product.originalPrice && (
            <span className="prod-price-orig">{formatPrice(product.originalPrice)}</span>
          )}
          {formatPrice(product.price)}
        </div>
        <div className="color-swatches">
          {product.colors.map(c => (
            <div
              key={c}
              className="swatch"
              style={{ background: COLOR_HEX[c] }}
              title={COLOR_NAMES[c]}
            />
          ))}
        </div>
      </div>
    </Link>
  )
}

// SVG artístico generado por tipo de prenda
function ProductSVG({ product }: { product: Product }) {
  const color = COLOR_HEX[product.colors[0]] ?? '#8A7B6E'

  return (
    <div
      className="prod-svg-bg"
      style={{
        background: `linear-gradient(150deg, ${color}30 0%, ${color}70 50%, ${color} 100%)`,
      }}
    >
      {product.type === 'Abrigos' && <CoatSVG />}
      {product.type === 'Blazers' && <BlazerSVG />}
      {product.type === 'Vestidos' && <DressSVG />}
      {product.type === 'Pantalones' && <TrouserSVG />}
      {product.type === 'Sweaters' && <SweaterSVG />}
      {product.type === 'Camisas' && <ShirtSVG />}
    </div>
  )
}

const CoatSVG = () => (
  <svg viewBox="0 0 200 280" fill="none" className="prod-art-svg">
    <path d="M70 40 Q65 60 58 100 Q50 150 50 220 L150 220 Q150 150 142 100 Q135 60 130 40 Q120 30 100 30 Q80 30 70 40Z"
      fill="white" opacity=".15"/>
    <path d="M70 40 Q60 50 40 65 L50 120 L70 110Z" fill="white" opacity=".12"/>
    <path d="M130 40 Q140 50 160 65 L150 120 L130 110Z" fill="white" opacity=".12"/>
    <line x1="70" y1="40" x2="130" y2="40" stroke="white" strokeWidth="1.5" opacity=".4"/>
  </svg>
)
const BlazerSVG = () => (
  <svg viewBox="0 0 200 280" fill="none" className="prod-art-svg">
    <path d="M65 35 Q60 55 55 90 L55 240 L145 240 L145 90 Q140 55 135 35 L100 55Z"
      fill="white" opacity=".15"/>
    <path d="M65 35 L40 55 L45 130 L65 120Z" fill="white" opacity=".12"/>
    <path d="M135 35 L160 55 L155 130 L135 120Z" fill="white" opacity=".12"/>
    <line x1="100" y1="55" x2="100" y2="240" stroke="white" strokeWidth="1" opacity=".3"/>
    <circle cx="100" cy="120" r="3" fill="white" opacity=".5"/>
    <circle cx="100" cy="140" r="3" fill="white" opacity=".5"/>
  </svg>
)
const DressSVG = () => (
  <svg viewBox="0 0 200 300" fill="none" className="prod-art-svg">
    <path d="M80 50 Q75 70 70 90 Q60 130 55 180 Q50 220 52 280 L148 280 Q150 220 145 180 Q140 130 130 90 Q125 70 120 50Z"
      fill="white" opacity=".15"/>
    <line x1="80" y1="50" x2="120" y2="50" stroke="white" strokeWidth="2" opacity=".5"/>
  </svg>
)
const TrouserSVG = () => (
  <svg viewBox="0 0 200 280" fill="none" className="prod-art-svg">
    <path d="M55 40 L55 140 L95 140 L100 280 L145 280 L140 140 L145 40Z"
      fill="white" opacity=".15"/>
    <line x1="55" y1="40" x2="145" y2="40" stroke="white" strokeWidth="2" opacity=".5"/>
  </svg>
)
const SweaterSVG = () => (
  <svg viewBox="0 0 200 220" fill="none" className="prod-art-svg">
    <path d="M70 50 Q65 70 60 100 L60 200 L140 200 L140 100 Q135 70 130 50 Q120 40 100 40 Q80 40 70 50Z"
      fill="white" opacity=".15"/>
    <path d="M70 50 Q50 60 35 80 L45 130 L65 120Z" fill="white" opacity=".12"/>
    <path d="M130 50 Q150 60 165 80 L155 130 L135 120Z" fill="white" opacity=".12"/>
    <ellipse cx="100" cy="45" rx="15" ry="8" stroke="white" strokeWidth="1.5" fill="none" opacity=".5"/>
  </svg>
)
const ShirtSVG = () => (
  <svg viewBox="0 0 200 240" fill="none" className="prod-art-svg">
    <path d="M72 42 Q67 62 63 95 L63 220 L137 220 L137 95 Q133 62 128 42 L100 58Z"
      fill="white" opacity=".15"/>
    <path d="M72 42 L48 58 L53 125 L72 115Z" fill="white" opacity=".12"/>
    <path d="M128 42 L152 58 L147 125 L128 115Z" fill="white" opacity=".12"/>
    <line x1="100" y1="58" x2="100" y2="220" stroke="white" strokeWidth="1" opacity=".25"/>
  </svg>
)
