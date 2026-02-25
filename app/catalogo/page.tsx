// ─────────────────────────────────────────────
//  app/catalogo/page.tsx
//  Página del Catálogo con filtros
//
//  IMPORTANTE: useSearchParams() requiere estar
//  dentro de un <Suspense> boundary en Next.js.
//  Por eso separamos la lógica en CatalogoContent
//  y exportamos CatalogoPage como wrapper con Suspense.
// ─────────────────────────────────────────────
import { Suspense }           from 'react'
import CatalogoContent        from './CatalogoContent'

// Skeleton mientras carga el catálogo
function CatalogoSkeleton() {
  return (
    <div className="catalog-layout">
      <aside className="filter-sidebar" />
      <main className="catalog-main">
        <div className="catalog-hero">
          <div style={{ height: 40, background: '#E5D9C3', width: 300, marginBottom: 8 }} />
          <div style={{ height: 18, background: '#EDE6D8', width: 240 }} />
        </div>
        <div className="catalog-grid" style={{ marginTop: '2rem' }}>
          {Array(6).fill(null).map((_, i) => (
            <div key={i} style={{ aspectRatio: '3/4', background: '#F4EFE4', borderRadius: 2 }} />
          ))}
        </div>
      </main>
    </div>
  )
}

// La página exportada DEBE ser Server Component (sin 'use client')
// y envuelve el contenido interactivo en Suspense
export default function CatalogoPage() {
  return (
    <Suspense fallback={<CatalogoSkeleton />}>
      <CatalogoContent />
    </Suspense>
  )
}
