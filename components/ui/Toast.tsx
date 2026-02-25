// ─────────────────────────────────────────────
//  components/ui/Toast.tsx
//  Notificación global (se conecta al cartStore)
// ─────────────────────────────────────────────
'use client'

import { useEffect, useState, useRef } from 'react'
import { useCartStore }                 from '@/lib/cartStore'

// Observamos cuando se agregan items para mostrar toast
export default function Toast() {
  const [message, setMsg]    = useState('')
  const [visible, setVisible] = useState(false)
  const prevCount = useRef(0)

  const items = useCartStore(s => s.items)

  useEffect(() => {
    const count = items.reduce((s, i) => s + i.qty, 0)
    if (count > prevCount.current && items.length > 0) {
      const last = items[items.length - 1]
      setMsg(`${last.product.name} agregado al carrito`)
      setVisible(true)
      const t = setTimeout(() => setVisible(false), 2800)
      prevCount.current = count
      return () => clearTimeout(t)
    }
    prevCount.current = count
  }, [items])

  return (
    <div className={`toast ${visible ? 'show' : ''}`}>
      {message}
    </div>
  )
}
