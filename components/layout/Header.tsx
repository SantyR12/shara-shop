// ─────────────────────────────────────────────
//  components/layout/Header.tsx
//  Barra de navegación principal
// ─────────────────────────────────────────────
'use client'

import { useEffect, useState } from 'react'
import Link              from 'next/link'
import { usePathname }   from 'next/navigation'
import { useCartStore }  from '@/lib/cartStore'
import SearchOverlay from '@/components/SearchOverlay'

export default function Header() {
  const pathname = usePathname()
  const { openCart, totalItems } = useCartStore()
  const [count, setCount] = useState(0)
  const [searchOpen, setSearchOpen] = useState(false)
  

  useEffect(() => {
    setCount(totalItems())
    const unsub = useCartStore.subscribe(() => {
      setCount(useCartStore.getState().totalItems())
    })
    return unsub
  }, [])


  const navLinks = [
    { href: '/',                    label: 'Inicio'    },
    { href: '/catalogo',            label: 'Colección' },
    { href: '/catalogo?cat=mujer',  label: 'Mujer'     },
    { href: '/catalogo?cat=hombre', label: 'Hombre'    },
    { href: '/catalogo?cat=new',    label: 'Novedades' },
  ]

  return (
    <header className="site-header">
      <div className="header-inner">
        {/* Logo */}
        <Link href="/" className="logo">
          Shara <em>Shop</em>
        </Link>

        {/* Nav */}
        <nav className="main-nav">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${pathname === link.href ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="header-actions">
          {/* Search */}
          <button
            className="icon-btn"
            aria-label="Buscar"
            onClick={() => setSearchOpen(true)}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>


          {/* Account */}
          <Link href="/cuenta" className="icon-btn" aria-label="Mi cuenta">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.5">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </Link>

          {/* Cart */}
          <button className="icon-btn cart-icon-btn" onClick={openCart} aria-label="Carrito">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {count > 0 && (
              <span className="cart-badge">{count}</span>
            )}
          </button>
        </div>
      </div>
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  )
  
}
