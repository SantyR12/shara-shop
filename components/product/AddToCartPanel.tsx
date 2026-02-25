// ─────────────────────────────────────────────
//  components/product/AddToCartPanel.tsx
//  Selector de color, talla, cantidad + botón
//  (Client Component — usa hooks y estado local)
// ─────────────────────────────────────────────
'use client'

import { createClient } from '@/lib/supabase'
import { useState }     from 'react'
import { Product, COLOR_HEX, COLOR_NAMES, ColorKey } from '@/lib/products'
import { useCartStore } from '@/lib/cartStore'

export default function AddToCartPanel({ product }: { product: Product }) {
  const addItem = useCartStore(s => s.addItem)

  const [selectedColor, setColor] = useState<ColorKey>(product.colors[0])
  const [selectedSize,  setSize]  = useState<string | null>(null)
  const [qty,           setQty]   = useState(1)
  const [added,         setAdded] = useState(false)
  const [error,         setError] = useState('')

  async function handleAdd() {
    if (!selectedSize) { setError('Por favor selecciona una talla'); return }
    
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      window.location.href = '/login';
      return;
    }
    
    setError('')
    addItem(product, selectedSize, selectedColor, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2200)
  }

  return (
    <div className="add-to-cart-panel">
      {/* Color */}
      <div className="option-label">
        Color: <strong>{COLOR_NAMES[selectedColor]}</strong>
      </div>
      <div className="color-selector">
        {product.colors.map(c => (
          <button
            key={c}
            className={`color-btn ${c === selectedColor ? 'selected' : ''}`}
            style={{ background: COLOR_HEX[c] }}
            title={COLOR_NAMES[c]}
            onClick={() => setColor(c)}
            aria-label={COLOR_NAMES[c]}
          />
        ))}
      </div>

      {/* Talla */}
      <div className="option-label" style={{ marginTop: '1.5rem' }}>
        Talla
        <a href="#" className="size-guide-link">Guía de tallas →</a>
      </div>
      <div className="size-selector">
        {product.sizes.map(s => (
          <button
            key={s}
            className={`size-btn ${s === selectedSize ? 'selected' : ''}`}
            onClick={() => { setSize(s); setError('') }}
          >
            {s}
          </button>
        ))}
      </div>
      {error && <p className="size-error">{error}</p>}

      {/* Cantidad + Agregar */}
      <div className="add-to-cart-row">
        <div className="qty-control">
          <button className="qty-up"   onClick={() => setQty(q => Math.min(10, q + 1))}>+</button>
          <span   className="qty-num">{qty}</span>
          <button className="qty-down" onClick={() => setQty(q => Math.max(1,  q - 1))}>−</button>
        </div>
        <button
          className={`add-cart-btn ${added ? 'added' : ''}`}
          onClick={handleAdd}
        >
          {added ? (
            <><CheckIcon /> Agregado al Carrito</>
          ) : (
            <><BagIcon /> Agregar al Carrito</>
          )}
        </button>
      </div>

      {/* Favoritos */}
      <button className="wishlist-full-btn">
        <HeartIcon /> Agregar a Favoritos
      </button>
    </div>
  )
}

const BagIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
)
const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)
const HeartIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
)
