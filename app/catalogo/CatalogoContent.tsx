// ─────────────────────────────────────────────
//  app/catalogo/CatalogoContent.tsx
//  Contenido interactivo del catálogo.
//  Este archivo es 'use client' porque usa
//  useSearchParams, useState y useMemo.
// ─────────────────────────────────────────────
'use client'

import { useState, useMemo }   from 'react'
import { useSearchParams }     from 'next/navigation'
import ProductCard             from '@/components/product/ProductCard'
import FilterSidebar           from '@/components/product/FilterSidebar'
import { getProductsByCategory } from '@/lib/products'

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'new'

const CATEGORY_TITLES: Record<string, string> = {
  all:    'Toda la Colección',
  mujer:  'Colección Mujer',
  hombre: 'Colección Hombre',
  new:    'Nuevas Llegadas',
}

export default function CatalogoContent() {
  const searchParams  = useSearchParams()
  const catParam      = searchParams.get('cat') || 'all'

  const [sortKey,     setSort]    = useState<SortKey>('featured')
  const [maxPrice,    setMaxPrice] = useState(1000000)
  const [activeSizes, setSizes]   = useState<string[]>([])

  const filtered = useMemo(() => {
    let list = getProductsByCategory(catParam)
    list = list.filter(p => p.price <= maxPrice)
    if (activeSizes.length > 0) {
      list = list.filter(p => p.sizes.some(s => activeSizes.includes(s)))
    }
    switch (sortKey) {
      case 'price-asc':  return [...list].sort((a, b) => a.price - b.price)
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price)
      case 'new':        return [...list].filter(p => p.isNew).concat(list.filter(p => !p.isNew))
      default:           return list
    }
  }, [catParam, sortKey, maxPrice, activeSizes])

  return (
    <div className="catalog-layout">
      {/* ── Sidebar ── */}
      <FilterSidebar
        maxPrice={maxPrice}
        onMaxPrice={setMaxPrice}
        activeSizes={activeSizes}
        onSizes={setSizes}
      />

      {/* ── Main ── */}
      <main className="catalog-main">
        {/* Hero label */}
        <div className="catalog-hero">
          <h1 className="catalog-h1">{CATEGORY_TITLES[catParam] ?? 'Colección'}</h1>
          <p className="catalog-sub">Piezas atemporales de lujo discreto</p>
        </div>

        {/* Toolbar */}
        <div className="catalog-toolbar">
          <span className="catalog-count">{filtered.length} productos</span>
          <select
            className="sort-select"
            value={sortKey}
            onChange={e => setSort(e.target.value as SortKey)}
          >
            <option value="featured">Destacados</option>
            <option value="price-asc">Precio: Menor a Mayor</option>
            <option value="price-desc">Precio: Mayor a Menor</option>
            <option value="new">Más Recientes</option>
          </select>
        </div>

        {/* Grid */}
        <div className="catalog-grid">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="empty-catalog">
            <p>No se encontraron productos con los filtros seleccionados.</p>
          </div>
        )}
      </main>
    </div>
  )
}
