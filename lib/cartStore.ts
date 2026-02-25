// ─────────────────────────────────────────────
//  lib/cartStore.ts
//  Estado global del carrito con Zustand
// ─────────────────────────────────────────────
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Product, ColorKey } from './products'

export interface CartItem {
  key:     string      // `${productId}-${size}-${color}`
  product: Product
  size:    string
  color:   ColorKey
  qty:     number
}

interface CartStore {
  items:        CartItem[]
  isOpen:       boolean
  promoApplied: boolean
  // Actions
  addItem:      (product: Product, size: string, color: ColorKey, qty?: number) => void
  removeItem:   (key: string) => void
  updateQty:    (key: string, delta: number) => void
  applyPromo:   (code: string) => boolean
  openCart:     () => void
  closeCart:    () => void
  // Derived
  totalItems:   () => number
  subtotal:     () => number
  discount:     () => number
  shipping:     () => number
  total:        () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items:        [],
      isOpen:       false,
      promoApplied: false,

      addItem: (product, size, color, qty = 1) => {
        const key = `${product.id}-${size}-${color}`
        set(state => {
          const existing = state.items.find(i => i.key === key)
          if (existing) {
            return { items: state.items.map(i => i.key === key ? { ...i, qty: i.qty + qty } : i) }
          }
          return { items: [...state.items, { key, product, size, color, qty }] }
        })
      },

      removeItem: (key) => set(state => ({ items: state.items.filter(i => i.key !== key) })),

      updateQty: (key, delta) => set(state => ({
        items: state.items.map(i =>
          i.key === key ? { ...i, qty: Math.max(1, Math.min(10, i.qty + delta)) } : i
        ),
      })),

      applyPromo: (code) => {
        if (code.trim().toUpperCase() === 'SHARA10') {
          set({ promoApplied: true })
          return true
        }
        return false
      },

      openCart:  () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      totalItems: () => get().items.reduce((s, i) => s + i.qty, 0),

      subtotal: () => get().items.reduce((s, i) => s + i.product.price * i.qty, 0),

      discount: () => get().promoApplied ? Math.round(get().subtotal() * 0.1) : 0,

      shipping: () => get().subtotal() >= 250000 ? 0 : 15000,

      total: () => get().subtotal() - get().discount() + get().shipping(),
    }),
    {
      name: 'shara-cart',
      // No persistir isOpen entre sesiones
      partialize: (state) => ({ items: state.items, promoApplied: state.promoApplied }),
    }
  )
)
