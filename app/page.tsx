// ─────────────────────────────────────────────
//  app/page.tsx
//  Página de Inicio (Home)
// ─────────────────────────────────────────────
import Link          from 'next/link'
import ProductCard   from '@/components/product/ProductCard'
import { products }  from '@/lib/products'

// Los primeros 4 productos son los "destacados"
const featured = products.slice(0, 4)

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-grid">
        <div className="hero-text fade-up">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            Nueva Colección 2026
          </div>
          <h1 className="hero-heading">
            El Arte de<br />Vestir con<br />
            <em>Discreción</em>
          </h1>
          <p className="hero-desc">
            Prendas que hablan en silencio. Diseños atemporales para quienes
            comprenden que el verdadero lujo no necesita etiquetas visibles.
          </p>
          <div className="hero-actions">
            <Link href="/catalogo?cat=new" className="btn-primary">
              Explorar Colección
              <ArrowRight />
            </Link>
            <Link href="/catalogo" className="btn-secondary">Ver Todo</Link>
          </div>
        </div>
        <div className="hero-image">
          <HeroFigure />
          <div className="hero-badge">
            <div className="hero-badge-title">Abrigo Cachemira</div>
            <div className="hero-badge-sub">Old Money · SS 2026</div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="marquee-wrap">
        <div className="marquee-track whitespace-nowrap inline-block">
          {Array(2).fill(null).map((_, r) => (
            <span key={r}>
              {['Elegancia Atemporal','Lujo Discreto','Cachemira & Seda','Diseño Intemporal',
                'Old Money Aesthetic','Crafted with Care','Calidad Sin Límites','Minimalismo Refinado'
               ].map(t => (
                <span key={t} className="marquee-item">
                  <span className="marquee-dot">·</span>{t}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── CATEGORÍAS ── */}
      <section className="section-pad">
        <div className="section-header">
          <h2 className="section-title">
            Explorar por<br /><em>Categoría</em>
          </h2>
          <Link href="/catalogo" className="section-link">
            Ver Todo <ArrowRight size={12} />
          </Link>
        </div>
        <div className="categories-grid">
          {[
            { href: '/catalogo?cat=mujer',  label: 'Mujer',     count: '48 Piezas',  cls: 'bg-mujer'  },
            { href: '/catalogo?cat=hombre', label: 'Hombre',    count: '36 Piezas',  cls: 'bg-hombre' },
            { href: '/catalogo?cat=new',    label: 'Novedades', count: 'SS 2026',    cls: 'bg-new'    },
          ].map(cat => (
            <Link key={cat.href} href={cat.href} className="category-card">
              <div className={`cat-img ${cat.cls} w-full h-full`} />
              <div className="category-overlay">
                <div>
                  <h3 className="cat-name">{cat.label}</h3>
                  <span className="cat-count">{cat.count}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── PRODUCTOS DESTACADOS ── */}
      <section className="section-pad bg-cream">
        <div className="section-header">
          <h2 className="section-title">Piezas <em>Destacadas</em></h2>
          <Link href="/catalogo" className="section-link">
            Ver Colección Completa <ArrowRight size={12} />
          </Link>
        </div>
        <div className="products-grid-4">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* ── FILOSOFÍA ── */}
      <section className="philosophy-grid">
        <div className="philosophy-img">
          <span className="philosophy-mono">S</span>
        </div>
        <div className="philosophy-text">
          <div className="eyebrow-gold">Nuestra Filosofía</div>
          <h2 className="philosophy-heading">
            La ropa como<br /><em>silencio</em> elocuente
          </h2>
          <p className="philosophy-p">
            En Shara Shop creemos que la moda más poderosa es aquella que no grita.
            Cada pieza está concebida para quien comprende que el verdadero lujo reside
            en los detalles imperceptibles: el peso de una tela, la caída de una solapa,
            el silencio de una paleta cromática cuidadosamente elegida.
          </p>
          <p className="philosophy-p mt-4">
            Nuestra colección Old Money celebra ese lenguaje silencioso — el de las
            prendas que duran décadas, trascienden tendencias y revelan carácter sin
            necesidad de logos.
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <SiteFooter />
    </>
  )
}

// ── Inline micro-components (solo usados aquí) ──
function ArrowRight({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}

function HeroFigure() {
  return (
    <div className="hero-figure-bg">
      <svg className="opacity-30 w-36 h-auto" viewBox="0 0 120 260" fill="none">
        <ellipse cx="60" cy="30" rx="18" ry="18" fill="rgba(255,255,255,0.15)" />
        <path d="M42 55 Q35 80 30 130 Q28 165 30 200 L90 200 Q92 165 90 130 Q85 80 78 55 Q70 48 60 48 Q50 48 42 55Z"
          fill="rgba(255,255,255,0.1)" />
        <path d="M30 75 Q15 85 10 120 L30 125 Q35 100 42 85Z" fill="rgba(255,255,255,0.08)" />
        <path d="M90 75 Q105 85 110 120 L90 125 Q85 100 78 85Z" fill="rgba(255,255,255,0.08)" />
      </svg>
    </div>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Link href="/" className="footer-logo">Shara <em>Shop</em></Link>
          <p className="footer-desc">
            Prendas de lujo discreto para quienes comprenden que la elegancia
            verdadera no necesita demostración.
          </p>
        </div>
        {[
          { title:'Colección', links:[
            { label:'Mujer',     href:'/catalogo?cat=mujer'  },
            { label:'Hombre',    href:'/catalogo?cat=hombre' },
            { label:'Novedades', href:'/catalogo?cat=new'    },
          ]},
          { title:'Información', links:[
            { label:'Sobre Nosotros', href:'#' },
            { label:'Guía de Tallas', href:'#' },
            { label:'Sostenibilidad', href:'#' },
          ]},
          { title:'Soporte', links:[
            { label:'Envíos y Devoluciones', href:'#' },
            { label:'Política de Privacidad', href:'#' },
            { label:'Contacto',               href:'#' },
          ]},
        ].map(col => (
          <div key={col.title}>
            <h5 className="footer-col-title">{col.title}</h5>
            <ul>
              {col.links.map(l => (
                <li key={l.label} className="footer-link-item">
                  <Link href={l.href} className="footer-link">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© 2026 Shara Shop. Todos los derechos reservados.</span>
        <span>Diseñado con elegancia · Hecho con propósito</span>
      </div>
    </footer>
  )
}
