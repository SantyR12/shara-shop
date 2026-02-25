// ─────────────────────────────────────────────
//  components/product/ProductGallery.tsx
// ─────────────────────────────────────────────
'use client'
import { useState }  from 'react'
import { Product, COLOR_HEX } from '@/lib/products'

export default function ProductGallery({ product }: { product: Product }) {
  const [activeColor, setActiveColor] = useState(0)

  return (
    <div className="product-gallery">
      <div className="main-image">
        <div
          className="main-img-fill"
          style={{
            background: `linear-gradient(150deg, ${COLOR_HEX[product.colors[activeColor]]}40 0%, ${COLOR_HEX[product.colors[activeColor]]}90 100%)`,
          }}
        >
          <svg className="gallery-art" viewBox="0 0 200 280" fill="none">
            <circle cx="100" cy="140" r="60" stroke="white" strokeWidth="0.5" opacity=".2"/>
            <circle cx="100" cy="140" r="40" stroke="white" strokeWidth="0.5" opacity=".15"/>
            <path d="M70 80 Q60 110 58 150 Q56 190 60 250 L140 250 Q144 190 142 150 Q140 110 130 80 Q120 68 100 68 Q80 68 70 80Z"
              fill="white" opacity=".15"/>
          </svg>
        </div>
      </div>
      <div className="thumbnails">
        {product.colors.map((c, i) => (
          <button
            key={c}
            className={`thumb ${i === activeColor ? 'active' : ''}`}
            onClick={() => setActiveColor(i)}
            style={{ background: `${COLOR_HEX[c]}60` }}
            aria-label={`Ver en ${c}`}
          />
        ))}
      </div>
    </div>
  )
}
