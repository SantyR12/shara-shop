# Shara Shop — Next.js Project

Tienda e-commerce **Old Money** construida con Next.js 14, TypeScript, Tailwind CSS y Zustand.

---

## 🚀 Instalación y Arranque

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

---

## 📁 Estructura del Proyecto

```
shara-shop/
│
├── app/                         # App Router de Next.js
│   ├── layout.tsx               # Layout raíz (Header, CartDrawer, Cursor)
│   ├── page.tsx                 # Página de Inicio
│   ├── catalogo/
│   │   └── page.tsx             # Catálogo con filtros (?cat=mujer|hombre|new|all)
│   ├── producto/
│   │   └── [slug]/
│   │       └── page.tsx         # Ficha de producto dinámica
│   └── carrito/
│       └── page.tsx             # Página del carrito
│
├── components/
│   ├── layout/
│   │   └── Header.tsx           # Barra de navegación sticky
│   ├── product/
│   │   ├── ProductCard.tsx      # Tarjeta de producto (catálogo/home)
│   │   ├── ProductGallery.tsx   # Galería con thumbnails (client)
│   │   ├── AddToCartPanel.tsx   # Selector color/talla/qty + botón (client)
│   │   ├── FilterSidebar.tsx    # Sidebar de filtros (client)
│   │   └── ProductAccordion.tsx # Acordeón de detalles (client)
│   ├── cart/
│   │   └── CartDrawer.tsx       # Drawer lateral del carrito (client)
│   └── ui/
│       ├── CustomCursor.tsx     # Cursor personalizado (client)
│       └── Toast.tsx            # Notificación toast (client)
│
├── lib/
│   ├── products.ts              # Tipos, datos del catálogo, helpers
│   └── cartStore.ts             # Estado global del carrito (Zustand)
│
├── styles/
│   └── globals.css              # Variables CSS, fuentes, animaciones
│
├── public/                      # Imágenes estáticas (agregar aquí)
├── tailwind.config.ts
├── next.config.js
└── package.json
```

---

## 🔑 Conceptos Clave

### Server vs Client Components

| Archivo | Tipo | Por qué |
|---|---|---|
| `app/page.tsx` | **Server** | No necesita estado — renderiza en el servidor para SEO |
| `app/producto/[slug]/page.tsx` | **Server** | Genera páginas estáticas con `generateStaticParams` |
| `app/catalogo/page.tsx` | **Client** | Usa `useState` para filtros interactivos |
| `AddToCartPanel.tsx` | **Client** | Interacción del usuario: talla, color, qty |
| `CartDrawer.tsx` | **Client** | Lee el store de Zustand |

### Estado Global (Zustand)

```ts
// Usar el carrito en cualquier componente:
import { useCartStore } from '@/lib/cartStore'

const { addItem, items, total } = useCartStore()
addItem(product, 'M', 'navy', 1)
```

### Rutas del Catálogo

```
/catalogo              → Toda la colección
/catalogo?cat=mujer    → Solo mujer
/catalogo?cat=hombre   → Solo hombre
/catalogo?cat=new      → Novedades
```

### Agregar un Nuevo Producto

Edita `lib/products.ts` y agrega un objeto al array `products`:

```ts
{
  id: 13,
  slug: 'mi-nuevo-producto',       // URL: /producto/mi-nuevo-producto
  name: 'Nombre del Producto',
  category: 'mujer',               // 'mujer' | 'hombre'
  type: 'Vestidos',
  price: 280000,
  originalPrice: null,             // null si no tiene descuento
  colors: ['navy', 'cream'],
  sizes: ['XS', 'S', 'M', 'L'],
  badge: 'new',                    // 'bestseller' | 'sale' | 'new' | null
  isNew: true,
  description: '...',
  material: '...',
  care: '...',
}
```

---

## 🛒 Pasarela de Pagos (siguiente paso)

Para integrar Stripe, instala el SDK y crea una API route:

```bash
npm install stripe @stripe/stripe-js
```

```ts
// app/api/checkout/route.ts
import Stripe from 'stripe'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: Request) {
  const { items } = await req.json()
  const session = await stripe.checkout.sessions.create({
    line_items: items.map((item: any) => ({
      price_data: {
        currency: 'cop',
        product_data: { name: item.product.name },
        unit_amount: item.product.price,
      },
      quantity: item.qty,
    })),
    mode: 'payment',
    success_url: `${process.env.NEXT_PUBLIC_URL}/gracias`,
    cancel_url:  `${process.env.NEXT_PUBLIC_URL}/carrito`,
  })
  return Response.json({ url: session.url })
}
```

---

## 🌐 Deploy en Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Para producción
vercel --prod
```

Variables de entorno necesarias en Vercel:
- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_KEY`
- `DATABASE_URL` (cuando conectes PostgreSQL)
- `NEXTAUTH_SECRET` (para autenticación)

---

## 📝 Variables de Entorno (.env.local)

```env
# Pagos
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_KEY=pk_test_...

# Base de datos (Prisma + PostgreSQL)
DATABASE_URL=postgresql://user:password@host:5432/sharadb

# Auth
NEXTAUTH_SECRET=tu_secreto_aqui
NEXTAUTH_URL=http://localhost:3000

# Email
RESEND_API_KEY=re_...

# Imágenes
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=tu_cloud_name
```

---

## 📦 Stack Completo

| Tecnología | Uso |
|---|---|
| Next.js 14 | Framework principal (App Router) |
| TypeScript | Tipado estático |
| Tailwind CSS | Estilos utilitarios |
| Zustand | Estado global del carrito |
| Prisma | ORM base de datos |
| PostgreSQL | Base de datos |
| NextAuth.js | Autenticación |
| Stripe | Pagos |
| Cloudinary | CDN de imágenes |
| Resend | Emails transaccionales |
| Vercel | Hosting y deploy |
