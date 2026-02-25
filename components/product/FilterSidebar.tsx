// ─────────────────────────────────────────────
//  components/product/FilterSidebar.tsx
// ─────────────────────────────────────────────
'use client'

import { formatPrice } from '@/lib/products'

const ALL_SIZES = ['XS','S','M','L','XL','XXL','28','30','32','34','36','38']

interface Props {
  maxPrice:     number
  onMaxPrice:   (v: number) => void
  activeSizes:  string[]
  onSizes:      (sizes: string[]) => void
}

export default function FilterSidebar({ maxPrice, onMaxPrice, activeSizes, onSizes }: Props) {
  function toggleSize(s: string) {
    onSizes(activeSizes.includes(s) ? activeSizes.filter(x => x !== s) : [...activeSizes, s])
  }

  return (
    <aside className="filter-sidebar">
      {/* Talla */}
      <div className="filter-group">
        <div className="filter-group-title">Talla</div>
        <div className="size-grid">
          {ALL_SIZES.map(s => (
            <button
              key={s}
              className={`size-tag ${activeSizes.includes(s) ? 'active' : ''}`}
              onClick={() => toggleSize(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Precio */}
      <div className="filter-group">
        <div className="filter-group-title">Precio máximo</div>
        <input
          type="range"
          className="price-range"
          min={50000}
          max={1000000}
          step={10000}
          value={maxPrice}
          onChange={e => onMaxPrice(Number(e.target.value))}
        />
        <div className="price-labels">
          <span>$50.000</span>
          <span>{formatPrice(maxPrice)}</span>
        </div>
      </div>

      {/* Tipo */}
      <div className="filter-group">
        <div className="filter-group-title">Tipo de Prenda</div>
        {['Abrigos & Sacos','Blazers','Pantalones','Camisas','Vestidos','Sweaters'].map(t => (
          <label key={t} className="filter-label">
            <input type="checkbox" className="filter-checkbox" />
            {t}
          </label>
        ))}
      </div>
    </aside>
  )
}
