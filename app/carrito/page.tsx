// ─────────────────────────────────────────────
//  app/carrito/page.tsx
//  Página del Carrito
// ─────────────────────────────────────────────
'use client'
import { useRouter } from 'next/navigation'
import Link              from 'next/link'
import { useState }      from 'react'
import { useCartStore }  from '@/lib/cartStore'
import { formatPrice, COLOR_HEX, COLOR_NAMES } from '@/lib/products'

export default function CarritoPage() {
  const { items, removeItem, updateQty, applyPromo,
          subtotal, discount, shipping, total, promoApplied } = useCartStore()
  const router = useRouter()
  const [promoCode, setPromoCode] = useState('')
  const [promoMsg,  setPromoMsg]  = useState('')

  function handlePromo() {
    const ok = applyPromo(promoCode)
    setPromoMsg(ok ? '✓ Código aplicado · 10% de descuento' : '✗ Código no válido')
  }

  if (items.length === 0) {
    return (
      <div className="empty-cart-page">
        <div className="empty-icon">🛍</div>
        <h2>Tu carrito está vacío</h2>
        <p>Descubre piezas atemporales en nuestra colección.</p>
        <Link href="/catalogo" className="btn-primary">
          Explorar Colección →
        </Link>
      </div>
    )
  }

  return (
    <div className="cart-page-grid">
      {/* ── ITEMS ── */}
      <section className="cart-items-col">
        <div className="cart-page-header">
          <h1>Mi Carrito</h1>
          <span>{items.reduce((s, i) => s + i.qty, 0)} artículos</span>
        </div>

        {items.map(item => (
          <article key={item.key} className="cart-item">
            {/* Thumbnail */}
            <div
              className="cart-item-thumb"
              style={{ background: `${COLOR_HEX[item.color]}30` }}
            />

            {/* Info */}
            <div className="cart-item-info">
              <Link href={`/producto/${item.product.slug}`} className="cart-item-name">
                {item.product.name}
              </Link>
              <div className="cart-item-meta">
                {COLOR_NAMES[item.color]} · Talla {item.size}
              </div>
              <div className="cart-qty-row">
                <button className="cart-qty-btn" onClick={() => updateQty(item.key, -1)}>−</button>
                <span className="cart-qty-num">{item.qty}</span>
                <button className="cart-qty-btn" onClick={() => updateQty(item.key, +1)}>+</button>
              </div>
            </div>

            {/* Price + remove */}
            <div className="cart-item-price-col">
              <span className="cart-item-price">{formatPrice(item.product.price * item.qty)}</span>
              <button className="cart-remove-btn" onClick={() => removeItem(item.key)}>
                Eliminar
              </button>
            </div>
          </article>
        ))}
      </section>

      {/* ── SUMMARY ── */}
      <aside className="cart-summary-col">
        <h2>Resumen del Pedido</h2>

        <div className="summary-lines">
          <div className="summary-line">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal())}</span>
          </div>
          <div className="summary-line">
            <span>Envío</span>
            <span>{shipping() === 0 ? 'Gratis' : formatPrice(shipping())}</span>
          </div>
          <div className="summary-line">
            <span>Descuento</span>
            <span style={{ color: '#4B5240' }}>
              {discount() > 0 ? `−${formatPrice(discount())}` : '—'}
            </span>
          </div>
          <div className="summary-line total">
            <span>Total</span>
            <span className="summary-total-amount">{formatPrice(total())}</span>
          </div>
        </div>

        {/* Promo */}
        {!promoApplied && (
          <div className="promo-row">
            <input
              type="text"
              className="promo-input"
              placeholder="Código de descuento"
              value={promoCode}
              onChange={e => setPromoCode(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handlePromo()}
            />
            <button className="promo-btn" onClick={handlePromo}>Aplicar</button>
          </div>
        )}
        {promoMsg && (
          <p className={`promo-msg ${promoApplied ? 'success' : 'error'}`}>{promoMsg}</p>
        )}

        <button className="checkout-btn" onClick={() => router.push('/checkout')}>
          <LockIcon />
          Proceder al Pago
        </button>

        <div className="cart-perks">
          {[
            { icon: '🚚', text: 'Envío gratis en pedidos +$250.000' },
            { icon: '🔄', text: 'Devoluciones gratuitas por 30 días' },
            { icon: '🔒', text: 'Pago 100% seguro y encriptado' },
            { icon: '📦', text: 'Packaging premium incluido' },
          ].map(p => (
            <div key={p.text} className="perk">
              <span className="perk-icon">{p.icon}</span>
              <span>{p.text}</span>
            </div>
          ))}
        </div>
      </aside>
    </div>
  )
}

function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}
