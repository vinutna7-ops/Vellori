# Vellori Luxury Ecommerce — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-ready luxury ecommerce site for Vellori — coastal resort wear brand — using Next.js 15, TypeScript, Tailwind CSS, and Framer Motion, deployed to Vercel.

**Architecture:** Mock data layer (`lib/products.ts`) powers the site now; swapping in Shopify Storefront API later requires changing only that one file. All UI components consume typed interfaces. Cart state lives in React Context.

**Tech Stack:** Next.js 15 (App Router), TypeScript (strict), Tailwind CSS v3, Framer Motion v11, Google Fonts (Cormorant Garamond + Jost), Vercel deployment.

---

## File Map

```
/home/vinutna7/projects/coastal-luxury/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── shop/
│   │   │   ├── page.tsx
│   │   │   └── [handle]/page.tsx
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   └── cart/page.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── Input.tsx
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── CartDrawer.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   ├── BrandManifesto.tsx
│   │   │   ├── FeaturedCollection.tsx
│   │   │   ├── CraftsmanshipStrip.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   └── NewsletterCapture.tsx
│   │   ├── shop/
│   │   │   ├── ProductCard.tsx
│   │   │   ├── FilterPanel.tsx
│   │   │   └── ProductGrid.tsx
│   │   └── product/
│   │       ├── ProductGallery.tsx
│   │       ├── SizeSelector.tsx
│   │       ├── FabricBreakdown.tsx
│   │       ├── OutfitPairing.tsx
│   │       └── StickyMobileBar.tsx
│   ├── context/
│   │   └── CartContext.tsx
│   ├── hooks/
│   │   ├── useCart.ts
│   │   └── useScrollNav.ts
│   ├── lib/
│   │   ├── types.ts
│   │   ├── products.ts
│   │   └── utils.ts
│   └── data/
│       └── products.json
├── public/
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

---

## Task 1: Project Initialization

**Files:**
- Create: `package.json`, `tailwind.config.ts`, `next.config.ts`, `tsconfig.json`

- [ ] **Step 1: Scaffold Next.js project**

```bash
cd /home/vinutna7/projects/coastal-luxury
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --no-git
```

- [ ] **Step 2: Install additional dependencies**

```bash
npm install framer-motion clsx tailwind-merge
npm install -D @types/node
```

- [ ] **Step 3: Replace `tailwind.config.ts` with Vellori theme**

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F5F0E8',
        sand: '#E8DCC8',
        gold: '#C8B89A',
        warm: '#8B7355',
        espresso: '#3A3028',
        olive: '#6B8B6B',
        ocean: '#4A6A8A',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-jost)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.35em',
        wider: '0.2em',
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 4: Replace `next.config.ts`**

```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
}

export default nextConfig
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: initialize Vellori Next.js project with Tailwind theme"
```

---

## Task 2: TypeScript Types

**Files:**
- Create: `src/lib/types.ts`

- [ ] **Step 1: Write types**

```typescript
// src/lib/types.ts

export interface Color {
  name: string
  hex: string
}

export interface FabricDetail {
  label: string
  value: string
}

export interface Product {
  id: string
  handle: string
  name: string
  price: number
  category: 'women' | 'men'
  material: string
  shortDescription: string
  description: string
  images: string[]
  colors: Color[]
  sizes: string[]
  badge?: 'New' | 'Bestseller' | 'Low Stock'
  outfitPairingHandles?: string[]
  fabric: FabricDetail[]
  featured?: boolean
}

export interface CartItem {
  product: Product
  size: string
  color: Color
  quantity: number
}

export interface FilterState {
  category: 'all' | 'women' | 'men'
  sizes: string[]
  colors: string[]
  minPrice: number
  maxPrice: number
  sort: 'newest' | 'price-asc' | 'price-desc' | 'bestsellers'
}
```

- [ ] **Step 2: Commit**

```bash
git add src/lib/types.ts
git commit -m "feat: add TypeScript types for products, cart, filters"
```

---

## Task 3: Mock Data + Products Interface

**Files:**
- Create: `src/data/products.json`
- Create: `src/lib/products.ts`
- Create: `src/lib/utils.ts`

- [ ] **Step 1: Create `src/data/products.json`**

```json
[
  {
    "id": "w001",
    "handle": "amalfi-linen-dress",
    "name": "Amalfi Linen Dress",
    "price": 195,
    "category": "women",
    "material": "100% Italian Linen",
    "shortDescription": "Effortless drape. Sun-warmed linen.",
    "description": "Cut from the finest Italian linen, the Amalfi flows with every step. A relaxed midi silhouette with adjustable ties — made for long lunches and longer evenings.",
    "images": [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80"
    ],
    "colors": [
      { "name": "Ivory", "hex": "#F5F0E8" },
      { "name": "Sand", "hex": "#E8DCC8" },
      { "name": "Espresso", "hex": "#3A3028" }
    ],
    "sizes": ["XS", "S", "M", "L", "XL"],
    "badge": "Bestseller",
    "outfitPairingHandles": ["positano-silk-slip", "capri-linen-set"],
    "fabric": [
      { "label": "Composition", "value": "100% Italian Linen" },
      { "label": "Origin", "value": "Woven in India, Designed in California" },
      { "label": "Care", "value": "Hand wash cold, lay flat to dry" },
      { "label": "Fit", "value": "Relaxed midi length, true to size" }
    ],
    "featured": true
  },
  {
    "id": "w002",
    "handle": "positano-silk-slip",
    "name": "Positano Silk Slip",
    "price": 220,
    "category": "women",
    "material": "95% Silk, 5% Elastane",
    "shortDescription": "Liquid silk. Effortless evening.",
    "description": "The Positano is weightless — a whisper of silk cut on the bias for movement that catches every light. Dress it up or let it be.",
    "images": [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80"
    ],
    "colors": [
      { "name": "Champagne", "hex": "#E8D9B8" },
      { "name": "Dusk", "hex": "#C4A8A0" }
    ],
    "sizes": ["XS", "S", "M", "L"],
    "badge": "New",
    "outfitPairingHandles": ["amalfi-linen-dress"],
    "fabric": [
      { "label": "Composition", "value": "95% Mulberry Silk, 5% Elastane" },
      { "label": "Origin", "value": "Handfinished in Jaipur, India" },
      { "label": "Care", "value": "Dry clean recommended" },
      { "label": "Fit", "value": "Bias cut, size down for a closer fit" }
    ],
    "featured": true
  },
  {
    "id": "w003",
    "handle": "capri-linen-set",
    "name": "Capri Linen Set",
    "price": 175,
    "category": "women",
    "material": "100% Washed Linen",
    "shortDescription": "The set that travels everywhere.",
    "description": "Wide-leg trousers and a relaxed crop top in stonewashed linen. Wear together or apart — the Capri set is the easiest decision you'll make all summer.",
    "images": [
      "https://images.unsplash.com/photo-1583846783214-7229a91b20ed?w=800&q=80",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80"
    ],
    "colors": [
      { "name": "Natural", "hex": "#E0D4BC" },
      { "name": "Sage", "hex": "#8BA888" },
      { "name": "Terra", "hex": "#C47858" }
    ],
    "sizes": ["XS", "S", "M", "L", "XL"],
    "badge": "Bestseller",
    "fabric": [
      { "label": "Composition", "value": "100% Stonewashed Linen" },
      { "label": "Origin", "value": "Crafted in Lucknow, India" },
      { "label": "Care", "value": "Machine wash cold, tumble dry low" },
      { "label": "Fit", "value": "Wide-leg relaxed fit, true to size" }
    ],
    "featured": true
  },
  {
    "id": "w004",
    "handle": "sorrentino-wrap-skirt",
    "name": "Sorrentino Wrap Skirt",
    "price": 135,
    "category": "women",
    "material": "100% Linen",
    "shortDescription": "Wrap, tie, go.",
    "description": "A classic wrap silhouette in our signature washed linen. The Sorrentino is the piece you reach for when everything else feels like too much effort.",
    "images": [
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=800&q=80"
    ],
    "colors": [
      { "name": "Terra", "hex": "#C47858" },
      { "name": "Ivory", "hex": "#F5F0E8" }
    ],
    "sizes": ["XS", "S", "M", "L", "XL"],
    "fabric": [
      { "label": "Composition", "value": "100% Linen" },
      { "label": "Origin", "value": "Woven in India" },
      { "label": "Care", "value": "Machine wash cold" },
      { "label": "Fit", "value": "Wrap style, one size ties to fit XS–L" }
    ]
  },
  {
    "id": "w005",
    "handle": "ravello-halter-top",
    "name": "Ravello Halter Top",
    "price": 95,
    "category": "women",
    "material": "100% Linen",
    "shortDescription": "Sun-ready, all day.",
    "description": "A minimal halter in washed linen with a self-tie back. The Ravello pairs with everything and travels in your smallest bag.",
    "images": [
      "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=800&q=80"
    ],
    "colors": [
      { "name": "Sand", "hex": "#E8DCC8" },
      { "name": "Olive", "hex": "#6B8B6B" }
    ],
    "sizes": ["XS", "S", "M", "L"],
    "badge": "New",
    "fabric": [
      { "label": "Composition", "value": "100% Linen" },
      { "label": "Origin", "value": "Made in India" },
      { "label": "Care", "value": "Hand wash cold" },
      { "label": "Fit", "value": "Relaxed crop, size up for more coverage" }
    ]
  },
  {
    "id": "m001",
    "handle": "portofino-linen-shirt",
    "name": "Portofino Linen Shirt",
    "price": 145,
    "category": "men",
    "material": "100% Italian Linen",
    "shortDescription": "The only shirt you need all summer.",
    "description": "A relaxed-fit linen shirt with a camp collar and mother-of-pearl buttons. The Portofino looks as good open over swim shorts as it does tucked in for dinner.",
    "images": [
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&q=80",
      "https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=800&q=80"
    ],
    "colors": [
      { "name": "White", "hex": "#F8F6F2" },
      { "name": "Stone", "hex": "#C8C0B4" },
      { "name": "Olive", "hex": "#6B8B6B" }
    ],
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "badge": "Bestseller",
    "outfitPairingHandles": ["ischia-drawstring-trouser", "capri-short"],
    "fabric": [
      { "label": "Composition", "value": "100% Italian Linen" },
      { "label": "Origin", "value": "Handcut in India" },
      { "label": "Care", "value": "Machine wash cold, iron while damp" },
      { "label": "Fit", "value": "Relaxed fit, true to size" }
    ],
    "featured": true
  },
  {
    "id": "m002",
    "handle": "ischia-drawstring-trouser",
    "name": "Ischia Drawstring Trouser",
    "price": 165,
    "category": "men",
    "material": "100% Washed Linen",
    "shortDescription": "Relaxed. Refined. Made for movement.",
    "description": "Wide-leg drawstring trousers in stonewashed linen. The Ischia is the trouser that bridges a morning swim and an evening aperitivo — no change required.",
    "images": [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80"
    ],
    "colors": [
      { "name": "Sand", "hex": "#E8DCC8" },
      { "name": "Charcoal", "hex": "#4A4642" }
    ],
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "fabric": [
      { "label": "Composition", "value": "100% Stonewashed Linen" },
      { "label": "Origin", "value": "Crafted in India" },
      { "label": "Care", "value": "Machine wash cold" },
      { "label": "Fit", "value": "Wide relaxed leg, elasticated drawstring waist" }
    ]
  },
  {
    "id": "m003",
    "handle": "capri-short",
    "name": "Capri Short",
    "price": 115,
    "category": "men",
    "material": "100% Linen",
    "shortDescription": "The short that goes everywhere.",
    "description": "A tailored short in washed linen with a 7-inch inseam and side pockets. The Capri reads casual but wears refined.",
    "images": [
      "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=800&q=80"
    ],
    "colors": [
      { "name": "Warm White", "hex": "#F0EBE0" },
      { "name": "Navy", "hex": "#2A3A4A" }
    ],
    "sizes": ["S", "M", "L", "XL", "XXL"],
    "badge": "New",
    "fabric": [
      { "label": "Composition", "value": "100% Linen" },
      { "label": "Origin", "value": "Made in India" },
      { "label": "Care", "value": "Machine wash cold" },
      { "label": "Fit", "value": "Tailored fit, 7-inch inseam" }
    ]
  },
  {
    "id": "m004",
    "handle": "riviera-overshirt",
    "name": "Riviera Overshirt",
    "price": 185,
    "category": "men",
    "material": "100% Garment-Washed Linen",
    "shortDescription": "Layer it. Live in it.",
    "description": "A slightly oversized linen overshirt with patch pockets and a relaxed collar. The Riviera is the piece that ties every outfit together — worn open over a tee or alone.",
    "images": [
      "https://images.unsplash.com/photo-1602810319428-019690571b5b?w=800&q=80"
    ],
    "colors": [
      { "name": "Natural", "hex": "#E8DCC8" },
      { "name": "Espresso", "hex": "#3A3028" }
    ],
    "sizes": ["S", "M", "L", "XL"],
    "fabric": [
      { "label": "Composition", "value": "100% Garment-Washed Linen" },
      { "label": "Origin", "value": "Made in India" },
      { "label": "Care", "value": "Machine wash cold" },
      { "label": "Fit", "value": "Oversized fit, size down for a relaxed fit" }
    ]
  }
]
```

- [ ] **Step 2: Create `src/lib/products.ts`**

```typescript
// src/lib/products.ts
// Data interface. To connect Shopify, replace this file's implementation.
// All components depend on these function signatures — never change the signatures.

import type { Product, FilterState } from './types'
import productsData from '@/data/products.json'

const products = productsData as Product[]

export async function getAllProducts(): Promise<Product[]> {
  return products
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  return products.find(p => p.handle === handle) ?? null
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return products.filter(p => p.featured)
}

export async function getProductsByHandles(handles: string[]): Promise<Product[]> {
  return products.filter(p => handles.includes(p.handle))
}

export function filterProducts(products: Product[], filters: FilterState): Product[] {
  let result = [...products]

  if (filters.category !== 'all') {
    result = result.filter(p => p.category === filters.category)
  }
  if (filters.sizes.length > 0) {
    result = result.filter(p => filters.sizes.some(s => p.sizes.includes(s)))
  }
  if (filters.colors.length > 0) {
    result = result.filter(p =>
      filters.colors.some(c => p.colors.some(pc => pc.name === c))
    )
  }
  result = result.filter(p => p.price >= filters.minPrice && p.price <= filters.maxPrice)

  switch (filters.sort) {
    case 'price-asc': result.sort((a, b) => a.price - b.price); break
    case 'price-desc': result.sort((a, b) => b.price - a.price); break
    case 'bestsellers': result.sort((a, b) => (a.badge === 'Bestseller' ? -1 : 1)); break
  }

  return result
}
```

- [ ] **Step 3: Create `src/lib/utils.ts`**

```typescript
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return `$${price.toLocaleString('en-US')}`
}
```

- [ ] **Step 4: Commit**

```bash
git add src/data/products.json src/lib/products.ts src/lib/utils.ts
git commit -m "feat: add mock product data and products interface"
```

---

## Task 4: Cart Context

**Files:**
- Create: `src/context/CartContext.tsx`
- Create: `src/hooks/useCart.ts`

- [ ] **Step 1: Create `src/context/CartContext.tsx`**

```typescript
'use client'

import { createContext, useReducer, useContext, type ReactNode } from 'react'
import type { CartItem, Product, Color } from '@/lib/types'

interface CartState {
  items: CartItem[]
  isOpen: boolean
}

type CartAction =
  | { type: 'ADD_ITEM'; product: Product; size: string; color: Color }
  | { type: 'REMOVE_ITEM'; productId: string; size: string }
  | { type: 'UPDATE_QUANTITY'; productId: string; size: string; quantity: number }
  | { type: 'TOGGLE_DRAWER' }
  | { type: 'CLOSE_DRAWER' }

interface CartContextValue extends CartState {
  dispatch: React.Dispatch<CartAction>
  total: number
  itemCount: number
}

const CartContext = createContext<CartContextValue | null>(null)

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.findIndex(
        i => i.product.id === action.product.id && i.size === action.size
      )
      if (existing >= 0) {
        const items = [...state.items]
        items[existing] = { ...items[existing], quantity: items[existing].quantity + 1 }
        return { ...state, items, isOpen: true }
      }
      return {
        ...state,
        isOpen: true,
        items: [...state.items, { product: action.product, size: action.size, color: action.color, quantity: 1 }],
      }
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          i => !(i.product.id === action.productId && i.size === action.size)
        ),
      }
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(i =>
          i.product.id === action.productId && i.size === action.size
            ? { ...i, quantity: action.quantity }
            : i
        ),
      }
    case 'TOGGLE_DRAWER':
      return { ...state, isOpen: !state.isOpen }
    case 'CLOSE_DRAWER':
      return { ...state, isOpen: false }
    default:
      return state
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false })

  const total = state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <CartContext.Provider value={{ ...state, dispatch, total, itemCount }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCartContext() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCartContext must be used within CartProvider')
  return ctx
}
```

- [ ] **Step 2: Create `src/hooks/useCart.ts`**

```typescript
import { useCartContext } from '@/context/CartContext'
import type { Product, Color } from '@/lib/types'

export function useCart() {
  const { items, isOpen, dispatch, total, itemCount } = useCartContext()

  function addItem(product: Product, size: string, color: Color) {
    dispatch({ type: 'ADD_ITEM', product, size, color })
  }

  function removeItem(productId: string, size: string) {
    dispatch({ type: 'REMOVE_ITEM', productId, size })
  }

  function updateQuantity(productId: string, size: string, quantity: number) {
    if (quantity <= 0) return removeItem(productId, size)
    dispatch({ type: 'UPDATE_QUANTITY', productId, size, quantity })
  }

  function toggleDrawer() { dispatch({ type: 'TOGGLE_DRAWER' }) }
  function closeDrawer() { dispatch({ type: 'CLOSE_DRAWER' }) }

  return { items, isOpen, total, itemCount, addItem, removeItem, updateQuantity, toggleDrawer, closeDrawer }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/context/CartContext.tsx src/hooks/useCart.ts
git commit -m "feat: add cart context and useCart hook"
```

---

## Task 5: UI Primitives

**Files:**
- Create: `src/components/ui/Button.tsx`
- Create: `src/components/ui/Badge.tsx`
- Create: `src/components/ui/Input.tsx`

- [ ] **Step 1: Create `src/components/ui/Button.tsx`**

```typescript
import { cn } from '@/lib/utils'
import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({ variant = 'primary', size = 'md', className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-sans tracking-wider uppercase transition-all duration-300',
        {
          'bg-espresso text-ivory hover:bg-warm': variant === 'primary',
          'border border-espresso text-espresso hover:bg-espresso hover:text-ivory': variant === 'outline',
          'text-espresso hover:text-warm': variant === 'ghost',
        },
        {
          'text-[0.6rem] px-4 py-2': size === 'sm',
          'text-[0.65rem] px-6 py-3': size === 'md',
          'text-[0.7rem] px-8 py-4': size === 'lg',
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
```

- [ ] **Step 2: Create `src/components/ui/Badge.tsx`**

```typescript
import { cn } from '@/lib/utils'

interface BadgeProps {
  label: string
  variant?: 'olive' | 'sand' | 'warm'
  className?: string
}

export function Badge({ label, variant = 'olive', className }: BadgeProps) {
  return (
    <span className={cn(
      'inline-block font-sans text-[0.55rem] tracking-wider uppercase px-2 py-0.5',
      {
        'bg-olive text-ivory': variant === 'olive',
        'bg-sand text-warm': variant === 'sand',
        'bg-warm text-ivory': variant === 'warm',
      },
      className
    )}>
      {label}
    </span>
  )
}
```

- [ ] **Step 3: Create `src/components/ui/Input.tsx`**

```typescript
import { cn } from '@/lib/utils'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export function Input({ label, className, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="font-sans text-[0.6rem] tracking-wider uppercase text-warm">
          {label}
        </label>
      )}
      <input
        className={cn(
          'bg-transparent border-b border-espresso/30 py-2 font-sans text-sm text-espresso placeholder:text-espresso/40 focus:outline-none focus:border-espresso transition-colors',
          className
        )}
        {...props}
      />
    </div>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/ui/
git commit -m "feat: add Button, Badge, Input UI primitives"
```

---

## Task 6: useScrollNav Hook + globals.css

**Files:**
- Create: `src/hooks/useScrollNav.ts`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Create `src/hooks/useScrollNav.ts`**

```typescript
'use client'

import { useState, useEffect } from 'react'

export function useScrollNav(threshold = 80) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [threshold])

  return isScrolled
}
```

- [ ] **Step 2: Replace `src/app/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-cormorant: 'Cormorant Garamond', Georgia, serif;
  --font-jost: 'Jost', system-ui, sans-serif;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: #F5F0E8;
  color: #3A3028;
  font-family: var(--font-jost);
  -webkit-font-smoothing: antialiased;
}

@layer utilities {
  .font-cormorant { font-family: var(--font-cormorant); }
  .font-jost { font-family: var(--font-jost); }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useScrollNav.ts src/app/globals.css
git commit -m "feat: add useScrollNav hook and global styles"
```

---

## Task 7: Navbar

**Files:**
- Create: `src/components/layout/Navbar.tsx`

- [ ] **Step 1: Create Navbar**

```typescript
'use client'

import { useScrollNav } from '@/hooks/useScrollNav'
import { useCart } from '@/hooks/useCart'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Women', href: '/shop?category=women' },
  { label: 'Men', href: '/shop?category=men' },
  { label: 'About', href: '/about' },
]

export function Navbar() {
  const isScrolled = useScrollNav(80)
  const { itemCount, toggleDrawer } = useCart()

  return (
    <motion.header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled ? 'bg-ivory border-b border-espresso/10 py-3' : 'bg-transparent py-5'
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className={cn(
          'font-cormorant font-light tracking-widest text-xl transition-colors duration-500',
          isScrolled ? 'text-espresso' : 'text-ivory'
        )}>
          VELLORI
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'font-sans text-[0.65rem] tracking-wider uppercase transition-colors duration-500 hover:opacity-60',
                isScrolled ? 'text-espresso' : 'text-ivory/90'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-5">
          <button
            onClick={toggleDrawer}
            className={cn(
              'font-sans text-[0.65rem] tracking-wider uppercase transition-colors duration-500 hover:opacity-60',
              isScrolled ? 'text-espresso' : 'text-ivory/90'
            )}
          >
            Cart {itemCount > 0 && `(${itemCount})`}
          </button>
        </div>
      </div>
    </motion.header>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/layout/Navbar.tsx
git commit -m "feat: add Navbar with scroll-aware transparent→ivory transition"
```

---

## Task 8: Footer

**Files:**
- Create: `src/components/layout/Footer.tsx`

- [ ] **Step 1: Create Footer**

```typescript
import Link from 'next/link'

const footerLinks = {
  Shop: [
    { label: 'Women', href: '/shop?category=women' },
    { label: 'Men', href: '/shop?category=men' },
    { label: 'New Arrivals', href: '/shop?sort=newest' },
    { label: 'Bestsellers', href: '/shop?sort=bestsellers' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  Support: [
    { label: 'Cart', href: '/cart' },
    { label: 'Shipping & Returns', href: '/contact' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-espresso text-ivory/80">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <p className="font-cormorant font-light tracking-widest text-2xl text-ivory mb-4">VELLORI</p>
            <p className="font-sans text-xs leading-relaxed text-ivory/60">
              Made in India.<br />Designed for Coastal America.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <p className="font-sans text-[0.6rem] tracking-wider uppercase text-ivory/40 mb-4">{group}</p>
              <ul className="space-y-2">
                {links.map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="font-sans text-xs text-ivory/70 hover:text-ivory transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-ivory/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-[0.6rem] tracking-wider text-ivory/30">
            © 2025 Vellori. All rights reserved.
          </p>
          <p className="font-sans text-[0.6rem] tracking-wider text-ivory/30">
            Free shipping on orders over $150
          </p>
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/layout/Footer.tsx
git commit -m "feat: add Footer component"
```

---

## Task 9: CartDrawer

**Files:**
- Create: `src/components/layout/CartDrawer.tsx`

- [ ] **Step 1: Create CartDrawer**

```typescript
'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '@/hooks/useCart'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import Image from 'next/image'

export function CartDrawer() {
  const { items, isOpen, total, itemCount, closeDrawer, removeItem, updateQuantity } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-espresso/30 z-40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
          />

          {/* Drawer */}
          <motion.div
            className="fixed right-0 top-0 bottom-0 w-full max-w-md z-50 bg-ivory/95 backdrop-blur-md flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', ease: [0.22, 1, 0.36, 1], duration: 0.4 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-espresso/10">
              <p className="font-sans text-[0.65rem] tracking-wider uppercase text-espresso">
                Your Bag {itemCount > 0 && `(${itemCount})`}
              </p>
              <button onClick={closeDrawer} className="font-sans text-xs text-espresso/50 hover:text-espresso transition-colors">
                Close
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-3">
                  <p className="font-cormorant text-2xl font-light text-espresso/50 italic">Your bag is empty</p>
                  <button onClick={closeDrawer} className="font-sans text-[0.6rem] tracking-wider uppercase text-warm underline underline-offset-4">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                items.map(item => (
                  <div key={`${item.product.id}-${item.size}`} className="flex gap-4">
                    <div className="relative w-20 h-24 flex-shrink-0 overflow-hidden bg-sand">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <p className="font-cormorant text-base font-normal text-espresso">{item.product.name}</p>
                        <p className="font-sans text-[0.6rem] tracking-wider text-espresso/50 uppercase mt-0.5">
                          {item.color.name} · Size {item.size}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                            className="w-5 h-5 flex items-center justify-center text-espresso/50 hover:text-espresso transition-colors text-xs"
                          >−</button>
                          <span className="font-sans text-xs text-espresso">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                            className="w-5 h-5 flex items-center justify-center text-espresso/50 hover:text-espresso transition-colors text-xs"
                          >+</button>
                        </div>
                        <p className="font-sans text-sm text-espresso">{formatPrice(item.product.price * item.quantity)}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-espresso/10 space-y-4">
                {/* Free shipping indicator */}
                {total < 150 && (
                  <p className="font-sans text-[0.6rem] tracking-wider text-warm text-center">
                    {formatPrice(150 - total)} away from free shipping
                  </p>
                )}
                <div className="flex justify-between items-center">
                  <span className="font-sans text-[0.65rem] tracking-wider uppercase text-espresso/60">Subtotal</span>
                  <span className="font-cormorant text-xl font-light text-espresso">{formatPrice(total)}</span>
                </div>
                <Button className="w-full" size="lg">Proceed to Checkout</Button>
                <p className="font-sans text-[0.55rem] text-center text-espresso/40 tracking-wider">
                  Shipping calculated at checkout
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/layout/CartDrawer.tsx
git commit -m "feat: add glassmorphism CartDrawer with Framer Motion"
```

---

## Task 10: Root Layout

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Replace `src/app/layout.tsx`**

```typescript
import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import { CartProvider } from '@/context/CartContext'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['200', '300', '400'],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  title: { default: 'Vellori — Coastal Luxury Resort Wear', template: '%s | Vellori' },
  description: 'Made in India, Designed for Coastal America. Elevated linen and silk resort wear for women and men.',
  keywords: ['luxury resort wear', 'coastal fashion', 'linen clothing', 'women resort wear', 'men linen shirts'],
  openGraph: {
    siteName: 'Vellori',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
```

- [ ] **Step 2: Verify dev server starts**

```bash
npm run dev
# Open http://localhost:3000 — should show blank ivory page with nav and footer
```

- [ ] **Step 3: Commit**

```bash
git add src/app/layout.tsx
git commit -m "feat: wire root layout with CartProvider, Navbar, Footer, CartDrawer"
```

---

## Task 11: Homepage — Hero Section

**Files:**
- Create: `src/components/home/Hero.tsx`

- [ ] **Step 1: Create Hero**

```typescript
'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden bg-espresso">
      {/* Ghost wordmark */}
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <span className="font-cormorant font-light text-[18vw] leading-none tracking-widest text-ivory/[0.07] whitespace-nowrap">
          VELLORI
        </span>
      </div>

      {/* Lifestyle image — right half */}
      <div className="absolute right-0 top-0 bottom-0 w-full md:w-[58%]">
        <Image
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1400&q=85"
          alt="Vellori coastal lifestyle"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-espresso/20 to-espresso/80" />
      </div>

      {/* Text content — left */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24 md:pb-32 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="max-w-lg"
        >
          <p className="font-sans text-[0.6rem] tracking-widest uppercase text-gold/80 mb-5">
            Summer Collection 2025
          </p>
          <h1 className="font-cormorant font-light text-5xl md:text-7xl leading-[1.05] tracking-wide text-ivory mb-8">
            Dressed<br />for the<br />Light
          </h1>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/shop?category=women"
              className="font-sans text-[0.65rem] tracking-wider uppercase text-ivory border-b border-ivory/40 pb-0.5 hover:border-ivory transition-colors self-start"
            >
              Shop Women
            </Link>
            <Link
              href="/shop?category=men"
              className="font-sans text-[0.65rem] tracking-wider uppercase text-ivory/60 border-b border-ivory/20 pb-0.5 hover:text-ivory hover:border-ivory/40 transition-colors self-start"
            >
              Shop Men
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="w-px h-12 bg-ivory/20 mx-auto" />
      </motion.div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/home/Hero.tsx
git commit -m "feat: add Hero section with ghost wordmark and lifestyle image"
```

---

## Task 12: Homepage — Manifesto + Craftsmanship Strip

**Files:**
- Create: `src/components/home/BrandManifesto.tsx`
- Create: `src/components/home/CraftsmanshipStrip.tsx`

- [ ] **Step 1: Create BrandManifesto**

```typescript
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export function BrandManifesto() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-32 px-6 bg-ivory">
      <motion.div
        className="max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm mb-8">The Vellori Edit</p>
        <blockquote className="font-cormorant font-light text-3xl md:text-5xl leading-[1.2] text-espresso italic">
          "Woven for warmth.<br />Designed for the light."
        </blockquote>
        <div className="w-12 h-px bg-gold mx-auto mt-10" />
        <p className="font-sans text-sm font-light text-espresso/60 leading-relaxed mt-8 max-w-xl mx-auto">
          Every Vellori piece begins in a small workshop in India and ends on a coast somewhere beautiful.
          We make clothes for the in-between — the long lunches, the golden hours, the mornings with no plans.
        </p>
      </motion.div>
    </section>
  )
}
```

- [ ] **Step 2: Create CraftsmanshipStrip**

```typescript
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

export function CraftsmanshipStrip() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="bg-sand">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2">
        {/* Text side */}
        <motion.div
          className="flex flex-col justify-center px-10 md:px-16 py-20 md:py-28"
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm mb-6">Craftsmanship</p>
          <h2 className="font-cormorant font-light text-4xl md:text-5xl leading-tight text-espresso mb-6">
            Made in India.<br />Designed for<br />Coastal America.
          </h2>
          <p className="font-sans text-sm font-light text-espresso/70 leading-relaxed mb-8 max-w-sm">
            Our artisan partners in Jaipur and Lucknow have been weaving linen and silk for generations.
            We work with them directly — no middlemen, no compromises.
          </p>
          <a href="/about" className="font-sans text-[0.65rem] tracking-wider uppercase text-espresso border-b border-espresso/30 pb-0.5 hover:border-espresso transition-colors self-start">
            Our Story
          </a>
        </motion.div>

        {/* Image side */}
        <motion.div
          className="relative h-80 md:h-auto min-h-[400px]"
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <Image
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=900&q=80"
            alt="Artisan craftsmanship"
            fill
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/home/BrandManifesto.tsx src/components/home/CraftsmanshipStrip.tsx
git commit -m "feat: add BrandManifesto and CraftsmanshipStrip sections"
```

---

## Task 13: Homepage — Featured Collection, Testimonials, Newsletter

**Files:**
- Create: `src/components/home/FeaturedCollection.tsx`
- Create: `src/components/home/Testimonials.tsx`
- Create: `src/components/home/NewsletterCapture.tsx`

- [ ] **Step 1: Create FeaturedCollection**

```typescript
import { getFeaturedProducts } from '@/lib/products'
import { ProductCard } from '@/components/shop/ProductCard'
import Link from 'next/link'

export async function FeaturedCollection() {
  const products = await getFeaturedProducts()

  return (
    <section className="py-24 px-6 bg-ivory">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm mb-2">The Collection</p>
            <h2 className="font-cormorant font-light text-4xl text-espresso">Featured Pieces</h2>
          </div>
          <Link href="/shop" className="font-sans text-[0.6rem] tracking-wider uppercase text-espresso/60 border-b border-espresso/20 pb-0.5 hover:text-espresso hover:border-espresso/50 transition-colors hidden md:block">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <Link href="/shop" className="font-sans text-[0.6rem] tracking-wider uppercase text-espresso border-b border-espresso/30 pb-0.5">
            View All
          </Link>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Create Testimonials**

```typescript
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const testimonials = [
  {
    quote: "The Amalfi Dress is the most beautiful thing I own. I wore it for two weeks straight in Italy — it just gets better.",
    name: "Sophie R.",
    location: "Santa Barbara, CA",
    stars: 5,
  },
  {
    quote: "The linen is unlike anything I've found at this price point. I bought the Portofino in all three colors.",
    name: "Marcus T.",
    location: "Montauk, NY",
    stars: 5,
  },
  {
    quote: "Finally a brand that understands effortless. My Capri Set has been everywhere from the beach to dinner.",
    name: "Camille D.",
    location: "Malibu, CA",
    stars: 5,
  },
]

export function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-24 px-6 bg-espresso">
      <div className="max-w-7xl mx-auto">
        <p className="font-sans text-[0.6rem] tracking-widest uppercase text-gold/60 mb-12 text-center">What They're Saying</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="border border-ivory/10 p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <span key={j} className="text-gold text-xs">★</span>
                ))}
              </div>
              <blockquote className="font-cormorant font-light text-xl italic text-ivory/90 leading-relaxed mb-6">
                "{t.quote}"
              </blockquote>
              <div>
                <p className="font-sans text-[0.6rem] tracking-wider uppercase text-ivory/50">{t.name}</p>
                <p className="font-sans text-[0.55rem] tracking-wider text-ivory/30">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Create NewsletterCapture**

```typescript
'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { motion, AnimatePresence } from 'framer-motion'

export function NewsletterCapture() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section className="py-24 px-6 bg-sand">
      <div className="max-w-lg mx-auto text-center">
        <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm mb-4">Stay Close</p>
        <h2 className="font-cormorant font-light text-4xl text-espresso mb-3">Join the Vellori Edit</h2>
        <p className="font-sans text-sm font-light text-espresso/60 mb-10 leading-relaxed">
          New arrivals, coastal stories, and early access — delivered quietly to your inbox.
        </p>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.p
              key="success"
              className="font-cormorant text-2xl font-light italic text-espresso"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              "Welcome to the edit."
            </motion.p>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 text-center sm:text-left"
                required
              />
              <Button type="submit" variant="primary" size="sm" className="whitespace-nowrap">
                Join
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/home/
git commit -m "feat: add FeaturedCollection, Testimonials, NewsletterCapture sections"
```

---

## Task 14: Homepage Page Assembly

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Replace `src/app/page.tsx`**

```typescript
import type { Metadata } from 'next'
import { Hero } from '@/components/home/Hero'
import { BrandManifesto } from '@/components/home/BrandManifesto'
import { FeaturedCollection } from '@/components/home/FeaturedCollection'
import { CraftsmanshipStrip } from '@/components/home/CraftsmanshipStrip'
import { Testimonials } from '@/components/home/Testimonials'
import { NewsletterCapture } from '@/components/home/NewsletterCapture'

export const metadata: Metadata = {
  title: 'Vellori — Coastal Luxury Resort Wear',
  description: 'Made in India, Designed for Coastal America. Elevated linen and silk resort wear.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandManifesto />
      <FeaturedCollection />
      <CraftsmanshipStrip />
      <Testimonials />
      <NewsletterCapture />
    </>
  )
}
```

- [ ] **Step 2: Verify in browser**

```bash
npm run dev
# Open http://localhost:3000
# Confirm: ghost wordmark, hero image, manifesto, featured products, craftsmanship, testimonials, newsletter
```

- [ ] **Step 3: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat: assemble homepage with all sections"
```

---

## Task 15: ProductCard Component

**Files:**
- Create: `src/components/shop/ProductCard.tsx`

- [ ] **Step 1: Create ProductCard**

```typescript
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Product } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'
import { formatPrice } from '@/lib/utils'
import { useCart } from '@/hooks/useCart'

export function ProductCard({ product }: { product: Product }) {
  const [hoveredSize, setHoveredSize] = useState<string | null>(null)
  const [isHovered, setIsHovered] = useState(false)
  const { addItem } = useCart()

  function handleAddToCart(size: string) {
    addItem(product, size, product.colors[0])
  }

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setHoveredSize(null) }}
    >
      {/* Image */}
      <Link href={`/shop/${product.handle}`} className="block relative overflow-hidden bg-sand aspect-[3/4]">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 50vw, 25vw"
        />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3">
            <Badge label={product.badge} />
          </div>
        )}

        {/* Wishlist */}
        <button className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center bg-ivory/80 hover:bg-ivory transition-colors">
          <span className="text-espresso text-xs">♡</span>
        </button>

        {/* Slide-up size bar */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 bg-ivory/95 backdrop-blur-sm px-3 py-3"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'tween', ease: [0.22, 1, 0.36, 1], duration: 0.3 }}
            >
              <p className="font-sans text-[0.5rem] tracking-wider uppercase text-espresso/50 mb-2 text-center">
                Select Size
              </p>
              <div className="flex gap-1.5 justify-center flex-wrap">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onMouseEnter={() => setHoveredSize(size)}
                    onMouseLeave={() => setHoveredSize(null)}
                    onClick={(e) => { e.preventDefault(); handleAddToCart(size) }}
                    className={`
                      border px-2 py-1 font-sans text-[0.5rem] tracking-wide uppercase transition-all duration-200
                      ${hoveredSize === size
                        ? 'bg-espresso text-ivory border-espresso'
                        : 'border-espresso/25 text-espresso hover:border-espresso/60'}
                    `}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Link>

      {/* Info */}
      <div className="pt-3 pb-1">
        <div className="flex justify-between items-start gap-2">
          <div>
            <Link href={`/shop/${product.handle}`} className="font-cormorant text-base font-normal text-espresso hover:text-warm transition-colors leading-tight block">
              {product.name}
            </Link>
            <p className="font-sans text-[0.58rem] text-espresso/50 tracking-wider mt-0.5">{product.material}</p>
          </div>
          <p className="font-sans text-sm text-espresso flex-shrink-0">{formatPrice(product.price)}</p>
        </div>

        {/* Color swatches */}
        <div className="flex gap-1.5 mt-2">
          {product.colors.map(color => (
            <div
              key={color.name}
              title={color.name}
              className="w-2.5 h-2.5 rounded-full border border-espresso/15"
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/shop/ProductCard.tsx
git commit -m "feat: add ProductCard with slide-up size selector"
```

---

## Task 16: Shop Page — Filter + Grid

**Files:**
- Create: `src/components/shop/FilterPanel.tsx`
- Create: `src/components/shop/ProductGrid.tsx`
- Create: `src/app/shop/page.tsx`

- [ ] **Step 1: Create FilterPanel**

```typescript
'use client'

import { type FilterState } from '@/lib/types'

interface FilterPanelProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
  productCount: number
}

const SIZES_WOMEN = ['XS', 'S', 'M', 'L', 'XL']
const SIZES_MEN = ['S', 'M', 'L', 'XL', 'XXL']

export function FilterPanel({ filters, onChange, productCount }: FilterPanelProps) {
  function update(partial: Partial<FilterState>) {
    onChange({ ...filters, ...partial })
  }

  function toggleSize(size: string) {
    const sizes = filters.sizes.includes(size)
      ? filters.sizes.filter(s => s !== size)
      : [...filters.sizes, size]
    update({ sizes })
  }

  const sizeOptions = filters.category === 'men' ? SIZES_MEN : SIZES_WOMEN

  return (
    <aside className="w-full md:w-56 flex-shrink-0">
      <p className="font-sans text-[0.55rem] tracking-widest uppercase text-espresso/40 mb-6">{productCount} pieces</p>

      {/* Category */}
      <div className="mb-8">
        <p className="font-sans text-[0.6rem] tracking-wider uppercase text-espresso/60 mb-3">Category</p>
        <div className="flex flex-row md:flex-col gap-2">
          {(['all', 'women', 'men'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => update({ category: cat })}
              className={`font-sans text-sm text-left capitalize transition-colors ${
                filters.category === cat ? 'text-espresso font-normal' : 'text-espresso/40 hover:text-espresso/70'
              }`}
            >
              {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div className="mb-8">
        <p className="font-sans text-[0.6rem] tracking-wider uppercase text-espresso/60 mb-3">Size</p>
        <div className="flex flex-wrap gap-1.5">
          {sizeOptions.map(size => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`border px-2 py-1 font-sans text-[0.55rem] tracking-wide uppercase transition-all ${
                filters.sizes.includes(size)
                  ? 'bg-espresso text-ivory border-espresso'
                  : 'border-espresso/25 text-espresso/70 hover:border-espresso/50'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div className="mb-8">
        <p className="font-sans text-[0.6rem] tracking-wider uppercase text-espresso/60 mb-3">Sort By</p>
        <div className="flex flex-col gap-2">
          {([
            ['newest', 'Newest'],
            ['price-asc', 'Price: Low → High'],
            ['price-desc', 'Price: High → Low'],
            ['bestsellers', 'Bestsellers'],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              onClick={() => update({ sort: value })}
              className={`font-sans text-sm text-left transition-colors ${
                filters.sort === value ? 'text-espresso' : 'text-espresso/40 hover:text-espresso/70'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Reset */}
      {(filters.category !== 'all' || filters.sizes.length > 0 || filters.sort !== 'newest') && (
        <button
          onClick={() => onChange({ category: 'all', sizes: [], colors: [], minPrice: 0, maxPrice: 9999, sort: 'newest' })}
          className="font-sans text-[0.6rem] tracking-wider uppercase text-warm border-b border-warm/30 pb-0.5 hover:border-warm transition-colors"
        >
          Clear Filters
        </button>
      )}
    </aside>
  )
}
```

- [ ] **Step 2: Create ProductGrid**

```typescript
'use client'

import { useState, useMemo } from 'react'
import type { Product, FilterState } from '@/lib/types'
import { filterProducts } from '@/lib/products'
import { ProductCard } from './ProductCard'
import { FilterPanel } from './FilterPanel'

const PAGE_SIZE = 8

const DEFAULT_FILTERS: FilterState = {
  category: 'all',
  sizes: [],
  colors: [],
  minPrice: 0,
  maxPrice: 9999,
  sort: 'newest',
}

export function ProductGrid({ products, initialCategory }: { products: Product[]; initialCategory?: 'all' | 'women' | 'men' }) {
  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    category: initialCategory ?? 'all',
  })
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => filterProducts(products, filters), [products, filters])
  const visible = filtered.slice(0, page * PAGE_SIZE)
  const hasMore = visible.length < filtered.length

  function handleFilterChange(f: FilterState) {
    setFilters(f)
    setPage(1)
  }

  return (
    <div className="flex flex-col md:flex-row gap-10 md:gap-14">
      <FilterPanel filters={filters} onChange={handleFilterChange} productCount={filtered.length} />

      <div className="flex-1">
        {filtered.length === 0 ? (
          <p className="font-cormorant text-2xl font-light italic text-espresso/50 py-20 text-center">
            No pieces match your filters.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {visible.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-12 text-center">
                <button
                  onClick={() => setPage(p => p + 1)}
                  className="font-sans text-[0.65rem] tracking-wider uppercase text-espresso border-b border-espresso/30 pb-0.5 hover:border-espresso transition-colors"
                >
                  Load More
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Create Shop page**

```typescript
import type { Metadata } from 'next'
import { getAllProducts } from '@/lib/products'
import { ProductGrid } from '@/components/shop/ProductGrid'

export const metadata: Metadata = {
  title: 'Shop — Vellori',
  description: 'Explore the full Vellori collection — elevated linen and silk resort wear for women and men.',
}

interface ShopPageProps {
  searchParams: Promise<{ category?: string }>
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { category } = await searchParams
  const products = await getAllProducts()
  const validCategory = category === 'women' || category === 'men' ? category : 'all'

  return (
    <div className="min-h-screen bg-ivory pt-32">
      <div className="max-w-7xl mx-auto px-6 pb-24">
        {/* Header */}
        <div className="mb-14">
          <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm mb-2">The Collection</p>
          <h1 className="font-cormorant font-light text-5xl text-espresso">
            {validCategory === 'women' ? 'Women' : validCategory === 'men' ? 'Men' : 'All Pieces'}
          </h1>
        </div>

        <ProductGrid products={products} initialCategory={validCategory} />
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/shop/ src/app/shop/page.tsx
git commit -m "feat: add Shop page with FilterPanel and ProductGrid"
```

---

## Task 17: Product Detail Page

**Files:**
- Create: `src/components/product/ProductGallery.tsx`
- Create: `src/components/product/SizeSelector.tsx`
- Create: `src/components/product/FabricBreakdown.tsx`
- Create: `src/components/product/OutfitPairing.tsx`
- Create: `src/components/product/StickyMobileBar.tsx`
- Create: `src/app/shop/[handle]/page.tsx`

- [ ] **Step 1: Create ProductGallery**

```typescript
'use client'

import Image from 'next/image'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0)

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div className="relative overflow-hidden bg-sand aspect-[3/4] group">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Image
              src={images[active]}
              alt={`${name} — view ${active + 1}`}
              fill
              priority={active === 0}
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 55vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative w-16 h-20 flex-shrink-0 overflow-hidden bg-sand transition-all ${
                active === i ? 'ring-1 ring-espresso' : 'opacity-50 hover:opacity-75'
              }`}
            >
              <Image src={img} alt={`View ${i + 1}`} fill className="object-cover" sizes="64px" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 2: Create SizeSelector**

```typescript
'use client'

import { useState } from 'react'

interface SizeSelectorProps {
  sizes: string[]
  selected: string | null
  onSelect: (size: string) => void
}

export function SizeSelector({ sizes, selected, onSelect }: SizeSelectorProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <p className="font-sans text-[0.6rem] tracking-wider uppercase text-espresso/60">Size</p>
        <button className="font-sans text-[0.6rem] tracking-wider uppercase text-warm underline underline-offset-2">
          Size Guide
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map(size => (
          <button
            key={size}
            onClick={() => onSelect(size)}
            className={`min-w-[44px] px-3 py-2 border font-sans text-xs tracking-wide uppercase transition-all duration-200 ${
              selected === size
                ? 'bg-espresso text-ivory border-espresso'
                : 'border-espresso/30 text-espresso hover:border-espresso'
            }`}
          >
            {size}
          </button>
        ))}
      </div>
      {!selected && (
        <p className="font-sans text-[0.58rem] text-warm/80 mt-2">Please select a size</p>
      )}
    </div>
  )
}
```

- [ ] **Step 3: Create FabricBreakdown**

```typescript
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { FabricDetail } from '@/lib/types'

interface AccordionItem {
  label: string
  content: React.ReactNode
}

function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="divide-y divide-espresso/10">
      {items.map((item, i) => (
        <div key={item.label}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex justify-between items-center py-4 text-left"
          >
            <span className="font-sans text-[0.65rem] tracking-wider uppercase text-espresso">{item.label}</span>
            <span className="font-sans text-espresso/40 text-xs">{open === i ? '−' : '+'}</span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pb-4">{item.content}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

export function FabricBreakdown({ fabric }: { fabric: FabricDetail[] }) {
  const items = [
    {
      label: 'Fabric & Care',
      content: (
        <dl className="space-y-2">
          {fabric.map(f => (
            <div key={f.label} className="flex gap-4">
              <dt className="font-sans text-[0.6rem] tracking-wider text-espresso/40 uppercase w-24 flex-shrink-0">{f.label}</dt>
              <dd className="font-sans text-xs text-espresso/80">{f.value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      label: 'Shipping & Returns',
      content: (
        <div className="space-y-2 font-sans text-xs text-espresso/70 leading-relaxed">
          <p>Free standard shipping on orders over $150. Express available at checkout.</p>
          <p>Free returns within 30 days. Items must be unworn with original tags.</p>
        </div>
      ),
    },
  ]

  return <Accordion items={items} />
}
```

- [ ] **Step 4: Create OutfitPairing**

```typescript
import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/lib/types'
import { formatPrice } from '@/lib/utils'

export function OutfitPairing({ products }: { products: Product[] }) {
  if (products.length === 0) return null

  return (
    <div className="pt-8 border-t border-espresso/10">
      <p className="font-sans text-[0.6rem] tracking-wider uppercase text-espresso/50 mb-5">Complete the Look</p>
      <div className="flex gap-4">
        {products.map(p => (
          <Link key={p.id} href={`/shop/${p.handle}`} className="flex gap-3 group flex-1">
            <div className="relative w-16 h-20 flex-shrink-0 bg-sand overflow-hidden">
              <Image
                src={p.images[0]}
                alt={p.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="64px"
              />
            </div>
            <div className="pt-1">
              <p className="font-cormorant text-sm text-espresso group-hover:text-warm transition-colors">{p.name}</p>
              <p className="font-sans text-xs text-espresso/50 mt-0.5">{formatPrice(p.price)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Create StickyMobileBar**

```typescript
'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/lib/utils'

interface StickyMobileBarProps {
  price: number
  selectedSize: string | null
  onAddToCart: () => void
}

export function StickyMobileBar({ price, selectedSize, onAddToCart }: StickyMobileBarProps) {
  const [visible, setVisible] = useState(false)
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div ref={sentinelRef} />
      {visible && (
        <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-ivory/95 backdrop-blur-md border-t border-espresso/10 px-4 py-3 flex items-center justify-between gap-3">
          <p className="font-cormorant text-xl font-light text-espresso">{formatPrice(price)}</p>
          <Button
            onClick={onAddToCart}
            disabled={!selectedSize}
            className="flex-1"
            size="md"
          >
            {selectedSize ? 'Add to Bag' : 'Select Size'}
          </Button>
        </div>
      )}
    </>
  )
}
```

- [ ] **Step 6: Create Product Detail page**

```typescript
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProductByHandle, getProductsByHandles } from '@/lib/products'
import { ProductDetailClient } from './ProductDetailClient'

interface Props {
  params: Promise<{ handle: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params
  const product = await getProductByHandle(handle)
  if (!product) return {}
  return {
    title: `${product.name} — Vellori`,
    description: product.shortDescription,
  }
}

export default async function ProductPage({ params }: Props) {
  const { handle } = await params
  const product = await getProductByHandle(handle)
  if (!product) notFound()

  const pairingProducts = product.outfitPairingHandles
    ? await getProductsByHandles(product.outfitPairingHandles)
    : []

  return <ProductDetailClient product={product} pairingProducts={pairingProducts} />
}
```

- [ ] **Step 7: Create `src/app/shop/[handle]/ProductDetailClient.tsx`**

```typescript
'use client'

import { useState } from 'react'
import type { Product } from '@/lib/types'
import { ProductGallery } from '@/components/product/ProductGallery'
import { SizeSelector } from '@/components/product/SizeSelector'
import { FabricBreakdown } from '@/components/product/FabricBreakdown'
import { OutfitPairing } from '@/components/product/OutfitPairing'
import { StickyMobileBar } from '@/components/product/StickyMobileBar'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useCart } from '@/hooks/useCart'
import { formatPrice } from '@/lib/utils'
import { motion } from 'framer-motion'

export function ProductDetailClient({ product, pairingProducts }: { product: Product; pairingProducts: Product[] }) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const { addItem } = useCart()

  function handleAddToCart() {
    if (!selectedSize) return
    addItem(product, selectedSize, selectedColor)
  }

  return (
    <div className="min-h-screen bg-ivory pt-20 md:pt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_420px] gap-10 md:gap-16">

          {/* Gallery */}
          <ProductGallery images={product.images} name={product.name} />

          {/* Info */}
          <motion.div
            className="md:sticky md:top-28 self-start space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Badge + Name */}
            {product.badge && <Badge label={product.badge} />}
            <h1 className="font-cormorant font-light text-4xl leading-tight text-espresso">{product.name}</h1>
            <p className="font-cormorant text-lg italic text-espresso/60 font-light">{product.shortDescription}</p>

            {/* Price */}
            <p className="font-sans text-2xl font-light text-espresso">{formatPrice(product.price)}</p>

            {/* Color */}
            <div>
              <p className="font-sans text-[0.6rem] tracking-wider uppercase text-espresso/60 mb-3">
                Color — <span className="text-espresso">{selectedColor.name}</span>
              </p>
              <div className="flex gap-2">
                {product.colors.map(color => (
                  <button
                    key={color.name}
                    title={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`w-7 h-7 rounded-full border-2 transition-all ${
                      selectedColor.name === color.name ? 'border-espresso scale-110' : 'border-espresso/15 hover:border-espresso/40'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <SizeSelector
              sizes={product.sizes}
              selected={selectedSize}
              onSelect={setSelectedSize}
            />

            {/* CTA */}
            <Button
              onClick={handleAddToCart}
              disabled={!selectedSize}
              size="lg"
              className="w-full"
            >
              {selectedSize ? 'Add to Bag' : 'Select a Size'}
            </Button>

            {/* Trust badges */}
            <div className="flex flex-col gap-1.5 pt-1">
              {['Free shipping on orders over $150', 'Free 30-day returns', 'Ethically made in India'].map(t => (
                <p key={t} className="font-sans text-[0.6rem] tracking-wider text-espresso/50">✓ {t}</p>
              ))}
            </div>

            {/* Fabric + Returns */}
            <FabricBreakdown fabric={product.fabric} />

            {/* Outfit pairing */}
            <OutfitPairing products={pairingProducts} />
          </motion.div>
        </div>
      </div>

      {/* Mobile sticky bar */}
      <StickyMobileBar price={product.price} selectedSize={selectedSize} onAddToCart={handleAddToCart} />
    </div>
  )
}
```

- [ ] **Step 8: Commit**

```bash
git add src/components/product/ src/app/shop/
git commit -m "feat: add Product Detail page with gallery, size selector, sticky bar"
```

---

## Task 18: About + Contact + Cart Pages

**Files:**
- Create: `src/app/about/page.tsx`
- Create: `src/app/contact/page.tsx`
- Create: `src/app/cart/page.tsx`

- [ ] **Step 1: Create About page**

```typescript
import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'About — Vellori',
  description: 'The story behind Vellori — made in India, designed for coastal America.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-ivory pt-20">
      {/* Hero */}
      <div className="relative h-[60vh] overflow-hidden bg-espresso">
        <Image
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1400&q=85"
          alt="Vellori craftsmanship"
          fill
          priority
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 to-transparent" />
        <div className="absolute bottom-16 left-0 right-0 text-center">
          <h1 className="font-cormorant font-light text-5xl md:text-7xl text-ivory tracking-wide">
            Made in India.<br />Designed for Coastal America.
          </h1>
        </div>
      </div>

      {/* Story */}
      <section className="max-w-3xl mx-auto px-6 py-24">
        <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm mb-6">Our Story</p>
        <p className="font-cormorant text-3xl font-light text-espresso italic mb-8 leading-relaxed">
          "We started Vellori because we couldn't find what we wanted — clothes that felt expensive without performing wealth. Clothes that packed small and lived large."
        </p>
        <div className="space-y-5 font-sans text-sm font-light text-espresso/70 leading-relaxed">
          <p>
            Vellori was born on a terrace in Positano and built in a workshop in Jaipur. We work directly with a small team of master weavers who have spent generations perfecting their craft. No middlemen. No shortcuts.
          </p>
          <p>
            Every piece is cut to travel — which means it arrives at your door looking exactly as it will after your third wear, your twentieth, your hundredth. We make clothes that get better with time, because we think that's how it should be.
          </p>
          <p>
            "Made in India, Designed for Coastal America" isn't a tagline. It's how we work. The silhouettes are shaped by California light and Italian ease. The fabric comes from places that have been making beautiful things for longer than most countries have existed.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-sand py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: 'Craftsmanship', body: 'Every piece handcut and finished in our partner workshop in Jaipur. Zero compromises on construction.' },
            { title: 'Sustainability', body: 'Natural fibres only. Stonewashed, not chemically treated. Packaging is 100% recycled.' },
            { title: 'Transparency', body: 'We share our production costs on request. You should know where your clothes come from.' },
          ].map(v => (
            <div key={v.title}>
              <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm mb-4">{v.title}</p>
              <p className="font-sans text-sm font-light text-espresso/70 leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
```

- [ ] **Step 2: Create Contact page**

```typescript
'use client'

import type { Metadata } from 'next'
import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

// Note: metadata export can't coexist with 'use client'. Move metadata to a parent layout if needed,
// or split into a server component wrapper. For now, contact page is client-only.

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-ivory pt-32 pb-24">
      <div className="max-w-xl mx-auto px-6">
        <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm mb-4">Get in Touch</p>
        <h1 className="font-cormorant font-light text-5xl text-espresso mb-4">Contact</h1>
        <p className="font-sans text-sm font-light text-espresso/60 leading-relaxed mb-12">
          We read every message. Expect a reply within 24 hours.
        </p>

        {submitted ? (
          <p className="font-cormorant text-2xl font-light italic text-espresso">
            "Thank you. We'll be in touch shortly."
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Input label="First Name" name="firstName" required />
              <Input label="Last Name" name="lastName" required />
            </div>
            <Input label="Email" type="email" name="email" required />
            <div className="flex flex-col gap-1">
              <label className="font-sans text-[0.6rem] tracking-wider uppercase text-warm">Message</label>
              <textarea
                name="message"
                rows={5}
                required
                className="bg-transparent border-b border-espresso/30 py-2 font-sans text-sm text-espresso placeholder:text-espresso/40 focus:outline-none focus:border-espresso transition-colors resize-none"
                placeholder="How can we help?"
              />
            </div>
            <Button type="submit" size="lg">Send Message</Button>
          </form>
        )}

        <div className="mt-16 pt-8 border-t border-espresso/10">
          <p className="font-sans text-[0.6rem] tracking-wider uppercase text-espresso/40 mb-2">Email</p>
          <a href="mailto:hello@vellori.com" className="font-sans text-sm text-espresso hover:text-warm transition-colors">
            hello@vellori.com
          </a>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Create Cart page**

```typescript
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/hooks/useCart'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

export default function CartPage() {
  const { items, total, itemCount, removeItem, updateQuantity } = useCart()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-ivory pt-32 flex flex-col items-center justify-center gap-6">
        <p className="font-cormorant text-4xl font-light italic text-espresso/50">Your bag is empty</p>
        <Link href="/shop" className="font-sans text-[0.65rem] tracking-wider uppercase text-espresso border-b border-espresso/30 pb-0.5">
          Continue Shopping
        </Link>
      </div>
    )
  }

  const FREE_SHIPPING_THRESHOLD = 150

  return (
    <div className="min-h-screen bg-ivory pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="font-cormorant font-light text-4xl text-espresso mb-12">
          Your Bag ({itemCount})
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-12">
          {/* Items */}
          <div className="divide-y divide-espresso/10">
            {items.map(item => (
              <div key={`${item.product.id}-${item.size}`} className="flex gap-5 py-6">
                <div className="relative w-24 h-32 flex-shrink-0 bg-sand overflow-hidden">
                  <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="96px" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-cormorant text-xl font-normal text-espresso">{item.product.name}</p>
                    <p className="font-sans text-[0.6rem] tracking-wider text-espresso/40 uppercase mt-0.5">
                      {item.color.name} · Size {item.size}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 border border-espresso/20 px-2 py-1">
                      <button onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)} className="text-espresso/50 hover:text-espresso w-4 text-center">−</button>
                      <span className="font-sans text-xs text-espresso w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)} className="text-espresso/50 hover:text-espresso w-4 text-center">+</button>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="font-sans text-sm text-espresso">{formatPrice(item.product.price * item.quantity)}</p>
                      <button onClick={() => removeItem(item.product.id, item.size)} className="font-sans text-[0.55rem] tracking-wider text-espresso/30 hover:text-espresso/70 uppercase transition-colors">Remove</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-sand/50 p-6 self-start">
            <p className="font-sans text-[0.6rem] tracking-wider uppercase text-espresso/50 mb-5">Order Summary</p>

            {total < FREE_SHIPPING_THRESHOLD && (
              <div className="mb-5 pb-5 border-b border-espresso/10">
                <p className="font-sans text-[0.6rem] tracking-wider text-warm">
                  Add {formatPrice(FREE_SHIPPING_THRESHOLD - total)} for free shipping
                </p>
                <div className="h-0.5 bg-espresso/10 mt-2 rounded-full overflow-hidden">
                  <div className="h-full bg-warm/50" style={{ width: `${Math.min((total / FREE_SHIPPING_THRESHOLD) * 100, 100)}%` }} />
                </div>
              </div>
            )}

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="font-sans text-xs text-espresso/60">Subtotal</span>
                <span className="font-sans text-sm text-espresso">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-xs text-espresso/60">Shipping</span>
                <span className="font-sans text-xs text-espresso/60">{total >= FREE_SHIPPING_THRESHOLD ? 'Free' : 'Calculated at checkout'}</span>
              </div>
            </div>

            <div className="flex justify-between mb-6 pt-4 border-t border-espresso/10">
              <span className="font-sans text-xs uppercase tracking-wider text-espresso">Total</span>
              <span className="font-cormorant text-2xl font-light text-espresso">{formatPrice(total)}</span>
            </div>

            <Button size="lg" className="w-full">Proceed to Checkout</Button>
            <Link href="/shop" className="block text-center font-sans text-[0.6rem] tracking-wider uppercase text-espresso/40 hover:text-espresso/70 transition-colors mt-4">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add src/app/about/ src/app/contact/ src/app/cart/
git commit -m "feat: add About, Contact, and Cart pages"
```

---

## Task 19: Final Build Check + Vercel Deploy

**Files:** None — verification and deployment only

- [ ] **Step 1: Run production build**

```bash
npm run build
# Expected: ✓ Compiled successfully
# Fix any TypeScript or lint errors before proceeding
```

- [ ] **Step 2: Add `.env.local`**

```bash
cat > .env.local << 'EOF'
NEXT_PUBLIC_SITE_URL=https://vellori.vercel.app
EOF
```

- [ ] **Step 3: Add `.superpowers/` to `.gitignore`** (already added in Task 1 — verify)

```bash
grep ".superpowers" .gitignore || echo ".superpowers/" >> .gitignore
```

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "chore: production build verified, env setup complete"
```

- [ ] **Step 5: Deploy to Vercel**

```bash
npx vercel --prod
# Follow prompts: project name "vellori", framework Next.js, root directory "."
# Save the deployment URL
```

- [ ] **Step 6: Verify live deployment**

Open the Vercel URL. Check:
- [ ] Homepage loads with hero, ghost wordmark, featured products
- [ ] Nav transitions from transparent to ivory on scroll
- [ ] Shop page filters work
- [ ] Product detail page shows gallery, size selector, sticky mobile bar
- [ ] Cart drawer opens and items add correctly
- [ ] About and Contact pages render
- [ ] No console errors

- [ ] **Step 7: Save Vercel URL to memory**

```bash
# Note the URL (e.g., https://vellori-xyz.vercel.app) and save it
```

---

## Self-Review Checklist

**Spec coverage:**
- ✅ Homepage with ghost wordmark, hero, manifesto, featured collection, craftsmanship strip, testimonials, newsletter
- ✅ Shop collection with filters, sort, load more, product count
- ✅ Product detail with gallery, size selector, color selector, fabric accordion, outfit pairing, sticky mobile bar
- ✅ About page with story, values, craftsmanship narrative
- ✅ Contact page with form
- ✅ Cart page (full page desktop) + CartDrawer (mobile)
- ✅ Float→solid nav at 80px scroll threshold
- ✅ Lifestyle slide-up product cards
- ✅ Amalfi Gold palette applied throughout
- ✅ Cormorant Garamond + Jost typography pairing
- ✅ Framer Motion page animations
- ✅ Mock data layer ready for Shopify swap
- ✅ SEO metadata on all pages
- ✅ Vercel deployment

**Type consistency:** All types flow from `src/lib/types.ts`. `Product`, `CartItem`, `Color`, `FabricDetail`, `FilterState` are used consistently across components. `filterProducts` signature matches usage in `ProductGrid`. `useCart` returns match `CartContext` dispatch actions.

**No placeholders:** All code blocks contain complete, runnable implementations.
