// ─────────────────────────────────────────────
//  components/cart/CartDrawer.tsx
//  Drawer lateral del carrito
// ─────────────────────────────────────────────
'use client'

import Link              from 'next/link'
import { useCartStore }  from '@/lib/cartStore'
import { formatPrice, COLOR_HEX, COLOR_NAMES } from '@/lib/products'

export default function CartDrawer() {
  const { isOpen, closeCart, items, total } = useCartStore()

  return (
    <>
      {/* Overlay */}
      <div
        className={`drawer-overlay ${isOpen ? 'open' : ''}`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        {/* Header */}
        <div className="drawer-header">
          <h3>Tu Carrito</h3>
          <button className="drawer-close" onClick={closeCart}>✕</button>
        </div>

        {/* Items */}
        <div className="drawer-items">
          {items.length === 0 ? (
            <div className="drawer-empty">
              <div className="empty-icon">🛍️</div>
              <p>Tu carrito está vacío</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.key} className="drawer-item">
                <div
                  className="drawer-item-img"
                  style={{ background: `${COLOR_HEX[item.color]}40` }}
                />
                <div className="drawer-item-info">
                  <div className="drawer-item-name">{item.product.name}</div>
                  <div className="drawer-item-meta">
                    {COLOR_NAMES[item.color]} · {item.size} · ×{item.qty}
                  </div>
                  <div className="drawer-item-price">
                    {formatPrice(item.product.price * item.qty)}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-total">
              <span>Total estimado</span>
              <span className="drawer-total-amount">{formatPrice(total())}</span>
            </div>
            <Link href="/carrito" className="checkout-btn" onClick={closeCart}>
              Ir al Carrito →
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
