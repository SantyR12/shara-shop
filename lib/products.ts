// ─────────────────────────────────────────────
//  lib/products.ts
//  Tipos y datos del catálogo de Shara Shop
// ─────────────────────────────────────────────

export type ProductCategory = 'mujer' | 'hombre'
export type ProductBadge    = 'bestseller' | 'sale' | 'new' | null
export type ColorKey        = 'navy' | 'cream' | 'camel' | 'olive' | 'white' | 'black'

export interface Product {
  id:            number
  slug:          string
  name:          string
  category:      ProductCategory
  type:          string
  price:         number
  originalPrice: number | null
  colors:        ColorKey[]
  sizes:         string[]
  badge:         ProductBadge
  isNew:         boolean
  description:   string
  material:      string
  care:          string
}

export const COLOR_HEX: Record<ColorKey, string> = {
  navy:  '#1C2B4A',
  cream: '#E5D9C3',
  camel: '#C4956A',
  olive: '#4B5240',
  white: '#FDFAF5',
  black: '#1A1A1A',
}

export const COLOR_NAMES: Record<ColorKey, string> = {
  navy:  'Navy',
  cream: 'Crema',
  camel: 'Camello',
  olive: 'Oliva',
  white: 'Blanco',
  black: 'Negro',
}

export const products: Product[] = [
  {
    id: 1, slug: 'abrigo-cachemira-clasico',
    name: 'Abrigo Cachemira Clásico', category: 'mujer', type: 'Abrigos',
    price: 485000, originalPrice: null,
    colors: ['navy', 'cream', 'camel'], sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'bestseller', isNew: false,
    description: 'Confeccionado en pura cachemira de grado A, este abrigo encarna la esencia del vestuario Old Money. Su corte recto y su longitud midi crean una silueta intemporalmente elegante.',
    material: '100% Cachemira Grade A · Mongolia',
    care:     'Lavado en seco recomendado',
  },
  {
    id: 2, slug: 'blazer-lana-merino',
    name: 'Blazer Lana Merino', category: 'hombre', type: 'Blazers',
    price: 320000, originalPrice: null,
    colors: ['navy', 'olive'], sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: null, isNew: false,
    description: 'Blazer de corte italiano en lana merino extrafina. Solapa en punta, dos botones de cuerno natural y bolsillos con tapa. El pilar de todo armario refinado.',
    material: '100% Lana Merino Extrafina · Italia',
    care:     'Lavado en seco · Planchar con vapor',
  },
  {
    id: 3, slug: 'vestido-midi-seda-natural',
    name: 'Vestido Midi Seda Natural', category: 'mujer', type: 'Vestidos',
    price: 560000, originalPrice: 720000,
    colors: ['cream', 'white', 'camel'], sizes: ['XS', 'S', 'M', 'L'],
    badge: 'sale', isNew: false,
    description: 'Vestido midi confeccionado en seda natural de 19 momme. Escote en V sutil, manga larga y caída impecable. La definición de la elegancia sin esfuerzo.',
    material: '100% Seda Natural 19mm · China',
    care:     'Lavado a mano · Agua fría',
  },
  {
    id: 4, slug: 'pantalon-plisado-oxford',
    name: 'Pantalón Plisado Oxford', category: 'hombre', type: 'Pantalones',
    price: 198000, originalPrice: null,
    colors: ['navy', 'camel'], sizes: ['28', '30', '32', '34', '36'],
    badge: 'new', isNew: true,
    description: 'Pantalón de tiro alto con pliegues delanteros en gabardina de lana. Corte recto clásico que favorece toda constitución.',
    material: '72% Lana · 28% Poliéster · Portugal',
    care:     'Lavado en seco recomendado',
  },
  {
    id: 5, slug: 'sweater-cuello-alto-merino',
    name: 'Sweater Cuello Alto Merino', category: 'mujer', type: 'Sweaters',
    price: 165000, originalPrice: null,
    colors: ['cream', 'olive', 'navy'], sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'new', isNew: true,
    description: 'Sweater de cuello tortuga en merino extrafino de 2 capas. Suave, cálido y refinado. Una de esas prendas que se llevan durante décadas.',
    material: '100% Merino Extrafino · Nueva Zelanda',
    care:     'Lavado a mano · Secar en plano',
  },
  {
    id: 6, slug: 'camisa-oxford-cuello-club',
    name: 'Camisa Oxford Cuello Club', category: 'hombre', type: 'Camisas',
    price: 142000, originalPrice: null,
    colors: ['white', 'cream'], sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: null, isNew: false,
    description: 'Camisa button-down en tela Oxford de algodón egipcio. Cuello club y puños rectos con botones de nácar. El clásico absoluto de la elegancia americana.',
    material: '100% Algodón Egipcio · Egipto',
    care:     'Lavado a máquina 30°C · Planchar',
  },
  {
    id: 7, slug: 'abrigo-oversized-lana',
    name: 'Abrigo Oversized Lana', category: 'mujer', type: 'Abrigos',
    price: 398000, originalPrice: 520000,
    colors: ['camel', 'navy'], sizes: ['XS', 'S', 'M', 'L'],
    badge: 'sale', isNew: false,
    description: 'Abrigo oversized de silueta cocoon en mezcla de lana botonada. La pieza de temporada que define el espíritu Old Money.',
    material: '80% Lana · 20% Cachemira · Escocia',
    care:     'Lavado en seco únicamente',
  },
  {
    id: 8, slug: 'pantalon-pinstripe-clasico',
    name: 'Pantalón Pinstripe Clásico', category: 'hombre', type: 'Pantalones',
    price: 225000, originalPrice: null,
    colors: ['navy', 'olive'], sizes: ['28', '30', '32', '34', '36', '38'],
    badge: 'new', isNew: true,
    description: 'Pantalón de rayas diplomáticas en sarga de lana. Corte recto con pliegues dobles y cinturilla alta.',
    material: '100% Lana · Inglaterra',
    care:     'Lavado en seco recomendado',
  },
  {
    id: 9, slug: 'vestido-camisero-seda',
    name: 'Vestido Camisero Seda', category: 'mujer', type: 'Vestidos',
    price: 310000, originalPrice: null,
    colors: ['cream', 'white', 'camel'], sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'new', isNew: true,
    description: 'Vestido camisero midi en seda satinada con botonadura de carey falso. Cinturón incluido.',
    material: '100% Seda Satinada · Francia',
    care:     'Lavado a mano en agua fría',
  },
  {
    id: 10, slug: 'blazer-lino-premium',
    name: 'Blazer Lino Premium', category: 'mujer', type: 'Blazers',
    price: 278000, originalPrice: null,
    colors: ['cream', 'olive', 'navy'], sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: null, isNew: false,
    description: 'Blazer desestructurado en lino lavado premium. Corte masculino adaptado a la silueta femenina.',
    material: '100% Lino Premium · Bélgica',
    care:     'Lavado a máquina 30°C · Secar plano',
  },
  {
    id: 11, slug: 'sweater-argyle-cachemira',
    name: 'Sweater Argyle Cachemira', category: 'hombre', type: 'Sweaters',
    price: 245000, originalPrice: null,
    colors: ['navy', 'cream', 'camel'], sizes: ['S', 'M', 'L', 'XL'],
    badge: null, isNew: true,
    description: 'Sweater de rombos Argyle en mezcla de cachemira. El patrón icónico del estilo preppy británico.',
    material: '60% Cachemira · 40% Lana · Escocia',
    care:     'Lavado a mano · Secar en plano',
  },
  {
    id: 12, slug: 'trench-gabardina-clasico',
    name: 'Trench Gabardina Clásico', category: 'mujer', type: 'Abrigos',
    price: 465000, originalPrice: null,
    colors: ['camel', 'navy'], sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'bestseller', isNew: false,
    description: 'El trench definitivo en gabardina de algodón tratada. Cinturón con doble hebilla y forro de tartán.',
    material: '100% Algodón Gabardina · Inglaterra',
    care:     'Lavado en seco · Reproofing anual',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug)
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'all')  return products
  if (category === 'new')  return products.filter(p => p.isNew)
  return products.filter(p => p.category === category)
}

export function formatPrice(price: number): string {
  return '$' + price.toLocaleString('es-CO')
}
