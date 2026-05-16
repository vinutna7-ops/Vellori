# VELLORI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete VELLORI e-commerce frontend — Home, Shop, and Product Detail pages with a slide-out cart drawer — deployed to Vercel.

**Architecture:** Three App Router routes (`/`, `/shop`, `/shop/[handle]`) backed by static JSON product data. Global layout wraps all routes in `CartProvider`, `Navbar`, `CartDrawer`, and `Footer`. The shop page is a server component that passes products + initial category to a `'use client'` component managing filter state. PDP is a server component that passes product data to a `'use client'` `ProductInfo` island.

**Tech Stack:** Next.js 16.2, React 19, TypeScript, Tailwind CSS v4, Framer Motion 12, next/image (Unsplash already allowlisted in `next.config.ts`).

---

## File Map

**New files to create:**
```
src/components/layout/Navbar.tsx
src/components/layout/CartDrawer.tsx
src/components/layout/Footer.tsx
src/components/home/Hero.tsx
src/components/home/ImageStrip.tsx
src/components/home/FeaturedProducts.tsx
src/components/home/BrandStory.tsx
src/components/home/Newsletter.tsx
src/components/shop/ProductCard.tsx
src/components/shop/FilterBar.tsx
src/components/shop/ProductGrid.tsx
src/components/shop/ShopClient.tsx
src/components/product/ImageGallery.tsx
src/components/product/ProductInfo.tsx
src/components/product/ColorSelector.tsx
src/components/product/SizeSelector.tsx
src/components/product/FabricDetails.tsx
src/components/product/OutfitPairings.tsx
src/app/shop/page.tsx
src/app/shop/[handle]/page.tsx
```

**Files to modify:**
```
src/app/layout.tsx   ← add CartProvider, Navbar, CartDrawer, Footer
src/app/page.tsx     ← replace placeholder with full home page
.gitignore           ← add .superpowers/
```

---

## Task 1: Project Prep

**Files:**
- Modify: `.gitignore`

- [ ] **Step 1: Add `.superpowers/` to .gitignore**

Open `.gitignore` and add after the `.vercel` line:

```
# brainstorm mockups
.superpowers/
```

- [ ] **Step 2: Verify the dev server starts**

```bash
cd /home/vinutna7/projects/coastal-luxury
npm run dev
```

Expected: Server starts on `http://localhost:3000`, page shows `VELLORI` centered on ivory background. Stop server (`Ctrl+C`).

- [ ] **Step 3: Commit**

```bash
git add .gitignore
git commit -m "chore: ignore brainstorm mockups dir"
```

---

## Task 2: Navbar

**Files:**
- Create: `src/components/layout/Navbar.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create Navbar**

Create `src/components/layout/Navbar.tsx`:

```tsx
'use client'

import Link from 'next/link'
import { useScrollNav } from '@/hooks/useScrollNav'
import { useCart } from '@/hooks/useCart'
import { cn } from '@/lib/utils'

export function Navbar() {
  const isScrolled = useScrollNav()
  const { itemCount, toggleDrawer } = useCart()

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-colors duration-300',
        isScrolled ? 'bg-ivory border-b border-sand' : 'bg-ivory/90 backdrop-blur-sm'
      )}
    >
      <nav className="flex items-center justify-between px-8 py-4">
        <div className="flex items-center gap-6">
          <Link
            href="/shop?category=women"
            className="font-sans text-[0.6rem] tracking-widest uppercase text-warm hover:text-espresso transition-colors"
          >
            Women
          </Link>
          <Link
            href="/shop?category=men"
            className="font-sans text-[0.6rem] tracking-widest uppercase text-warm hover:text-espresso transition-colors"
          >
            Men
          </Link>
          <Link
            href="#"
            className="font-sans text-[0.6rem] tracking-widest uppercase text-warm hover:text-espresso transition-colors"
          >
            About
          </Link>
        </div>

        <Link
          href="/"
          className="font-serif text-2xl font-light tracking-[0.35em] text-espresso hover:text-warm transition-colors"
        >
          VELLORI
        </Link>

        <button
          onClick={toggleDrawer}
          className="font-sans text-[0.6rem] tracking-widest uppercase text-warm hover:text-espresso transition-colors"
        >
          Bag{itemCount > 0 ? ` (${itemCount})` : ''}
        </button>
      </nav>
    </header>
  )
}
```

- [ ] **Step 2: Update layout.tsx**

Replace `src/app/layout.tsx` entirely:

```tsx
import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import { Navbar } from '@/components/layout/Navbar'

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
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="antialiased">
        <CartProvider>
          <Navbar />
          {children}
        </CartProvider>
      </body>
    </html>
  )
}
```

- [ ] **Step 3: Verify**

```bash
npm run dev
```

Open `http://localhost:3000`. Expected: Fixed navbar with `WOMEN · MEN · ABOUT` left, `VELLORI` center, `Bag` right. Stop server.

- [ ] **Step 4: Commit**

```bash
git add src/components/layout/Navbar.tsx src/app/layout.tsx
git commit -m "feat: add Navbar with scroll-aware bg and cart toggle"
```

---

## Task 3: CartDrawer

**Files:**
- Create: `src/components/layout/CartDrawer.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create CartDrawer**

Create `src/components/layout/CartDrawer.tsx`:

```tsx
'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/hooks/useCart'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/lib/utils'

export function CartDrawer() {
  const { items, isOpen, total, closeDrawer, removeItem, updateQuantity } = useCart()
  const itemCount = items.reduce((s, i) => s + i.quantity, 0)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-espresso/20 z-40"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="fixed top-0 right-0 h-full w-80 bg-ivory z-50 flex flex-col shadow-xl"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-sand">
              <span className="font-sans text-[0.6rem] tracking-widest uppercase text-espresso">
                Your Bag{itemCount > 0 ? ` (${itemCount})` : ''}
              </span>
              <button
                onClick={closeDrawer}
                className="text-warm hover:text-espresso transition-colors text-xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center gap-5 text-center">
                  <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">
                    Your bag is empty.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeDrawer}
                    className="font-sans text-[0.6rem] tracking-widest uppercase text-espresso border-b border-espresso pb-0.5 hover:text-warm hover:border-warm transition-colors"
                  >
                    Continue Shopping
                  </Link>
                </div>
              ) : (
                <ul className="flex flex-col gap-6">
                  {items.map((item) => (
                    <li key={`${item.product.id}-${item.size}`} className="flex gap-4">
                      <div className="relative w-16 flex-shrink-0 aspect-[3/4]">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                      <div className="flex-1 flex flex-col gap-1">
                        <p className="font-serif text-sm font-light text-espresso leading-snug">
                          {item.product.name}
                        </p>
                        <p className="font-sans text-[0.55rem] tracking-wider uppercase text-warm">
                          {item.size} · {item.color.name}
                        </p>
                        <p className="font-sans text-xs text-espresso">
                          {formatPrice(item.product.price)}
                        </p>
                        <div className="flex items-center gap-3 mt-1">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                            className="font-sans text-warm hover:text-espresso transition-colors"
                          >
                            −
                          </button>
                          <span className="font-sans text-xs text-espresso w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                            className="font-sans text-warm hover:text-espresso transition-colors"
                          >
                            +
                          </button>
                          <button
                            onClick={() => removeItem(item.product.id, item.size)}
                            className="font-sans text-[0.55rem] tracking-wider uppercase text-warm hover:text-espresso transition-colors ml-auto"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-sand flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <span className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">Total</span>
                  <span className="font-sans text-sm text-espresso">{formatPrice(total)}</span>
                </div>
                <Button size="lg" className="w-full">Checkout</Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
```

- [ ] **Step 2: Add CartDrawer to layout.tsx**

In `src/app/layout.tsx`, add the import and render `<CartDrawer />` after `<Navbar />`:

```tsx
import { CartDrawer } from '@/components/layout/CartDrawer'
```

```tsx
<CartProvider>
  <Navbar />
  <CartDrawer />
  {children}
</CartProvider>
```

- [ ] **Step 3: Verify**

```bash
npm run dev
```

Click `Bag`. Expected: Drawer slides in from right, shows empty state. Clicking backdrop or × closes it. Stop server.

- [ ] **Step 4: Commit**

```bash
git add src/components/layout/CartDrawer.tsx src/app/layout.tsx
git commit -m "feat: add CartDrawer with slide animation and empty state"
```

---

## Task 4: Footer

**Files:**
- Create: `src/components/layout/Footer.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create Footer**

Create `src/components/layout/Footer.tsx`:

```tsx
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-sand px-8 py-6">
      <div className="flex items-center justify-between">
        <span className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">
          © 2025 Vellori
        </span>
        <span className="font-serif text-lg font-light tracking-[0.35em] text-espresso">
          VELLORI
        </span>
        <div className="flex gap-6">
          {['Instagram', 'Returns', 'Contact'].map((label) => (
            <Link
              key={label}
              href="#"
              className="font-sans text-[0.6rem] tracking-widest uppercase text-warm hover:text-espresso transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 2: Add Footer and CartDrawer to layout.tsx**

Final `src/app/layout.tsx` body:

```tsx
<CartProvider>
  <Navbar />
  <CartDrawer />
  {children}
  <Footer />
</CartProvider>
```

Also add the import:

```tsx
import { Footer } from '@/components/layout/Footer'
```

- [ ] **Step 3: Verify**

```bash
npm run dev
```

Expected: Footer appears at the bottom with three columns. Stop server.

- [ ] **Step 4: Commit**

```bash
git add src/components/layout/Footer.tsx src/app/layout.tsx
git commit -m "feat: add Footer with three-column layout"
```

---

## Task 5: ProductCard

**Files:**
- Create: `src/components/shop/ProductCard.tsx`

- [ ] **Step 1: Create ProductCard**

Create `src/components/shop/ProductCard.tsx`:

```tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/lib/types'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.handle}`} className="group block">
      <div className="relative overflow-hidden aspect-[3/4] mb-3">
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        </motion.div>
        {product.badge && (
          <div className="absolute top-3 left-3">
            <Badge
              label={product.badge}
              variant={
                product.badge === 'Bestseller' ? 'olive' :
                product.badge === 'New' ? 'warm' : 'sand'
              }
            />
          </div>
        )}
      </div>
      <p className="font-sans text-[0.55rem] tracking-widest uppercase text-warm mb-1">
        {product.category === 'women' ? 'Women' : 'Men'}
      </p>
      <p className="font-serif font-light text-espresso mb-1">{product.name}</p>
      <p className="font-sans text-sm text-espresso">{formatPrice(product.price)}</p>
    </Link>
  )
}
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/shop/ProductCard.tsx
git commit -m "feat: add ProductCard with hover scale and badge overlay"
```

---

## Task 6: Home — Hero + ImageStrip

**Files:**
- Create: `src/components/home/Hero.tsx`
- Create: `src/components/home/ImageStrip.tsx`

- [ ] **Step 1: Create Hero**

Create `src/components/home/Hero.tsx`:

```tsx
'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="min-h-[88vh] flex items-center justify-center text-center px-8 pt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="flex flex-col items-center gap-6"
      >
        <p className="font-sans text-[0.55rem] tracking-[0.35em] uppercase text-warm">
          Made in India · Designed for Coastal America
        </p>
        <h1 className="font-serif text-7xl font-light tracking-[0.35em] text-espresso">
          VELLORI
        </h1>
        <p className="font-serif italic font-light text-lg text-warm">
          Effortless. Sun-worn. Yours.
        </p>
        <div className="flex gap-10 mt-2">
          <Link
            href="/shop?category=women"
            className="font-sans text-[0.6rem] tracking-widest uppercase text-espresso border-b border-espresso pb-0.5 hover:text-warm hover:border-warm transition-colors"
          >
            Shop Women
          </Link>
          <Link
            href="/shop?category=men"
            className="font-sans text-[0.6rem] tracking-widest uppercase text-espresso border-b border-espresso pb-0.5 hover:text-warm hover:border-warm transition-colors"
          >
            Shop Men
          </Link>
        </div>
      </motion.div>
    </section>
  )
}
```

- [ ] **Step 2: Create ImageStrip**

Create `src/components/home/ImageStrip.tsx`:

```tsx
'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Product } from '@/lib/types'

export function ImageStrip({ products }: { products: Product[] }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="grid grid-cols-4"
    >
      {products.map((product) => (
        <div key={product.id} className="relative aspect-[4/3]">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="25vw"
          />
        </div>
      ))}
    </motion.div>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/home/Hero.tsx src/components/home/ImageStrip.tsx
git commit -m "feat: add Hero and ImageStrip home sections"
```

---

## Task 7: Home — FeaturedProducts, BrandStory, Newsletter + page.tsx

**Files:**
- Create: `src/components/home/FeaturedProducts.tsx`
- Create: `src/components/home/BrandStory.tsx`
- Create: `src/components/home/Newsletter.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create FeaturedProducts**

Create `src/components/home/FeaturedProducts.tsx`:

```tsx
'use client'

import { motion } from 'framer-motion'
import { ProductCard } from '@/components/shop/ProductCard'
import type { Product } from '@/lib/types'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section className="px-8 py-20">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-sans text-[0.6rem] tracking-widest uppercase text-warm text-center mb-12"
      >
        The Collection
      </motion.p>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-4 gap-6"
      >
        {products.map((product) => (
          <motion.div key={product.id} variants={item}>
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
```

- [ ] **Step 2: Create BrandStory**

Create `src/components/home/BrandStory.tsx`:

```tsx
'use client'

import { motion } from 'framer-motion'

export function BrandStory() {
  return (
    <section className="px-16 py-20 border-t border-sand">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center gap-5 max-w-lg mx-auto text-center"
      >
        <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">Our Story</p>
        <p className="font-serif italic text-2xl font-light text-espresso">
          &ldquo;Made in India. Worn on coastlines.&rdquo;
        </p>
        <p className="font-sans text-sm text-warm leading-relaxed">
          Every piece is handcrafted by skilled artisans in India and designed for the unhurried
          pace of coastal life — where the right linen dress is the only decision that matters.
        </p>
      </motion.div>
    </section>
  )
}
```

- [ ] **Step 3: Create Newsletter**

Create `src/components/home/Newsletter.tsx`:

```tsx
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (email.trim()) setSubmitted(true)
  }

  return (
    <section className="bg-sand px-8 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center gap-4 text-center max-w-md mx-auto"
      >
        <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">
          Stay in the current
        </p>
        <p className="font-serif font-light text-xl text-espresso">
          New arrivals, early access, and stories from the coast.
        </p>
        {submitted ? (
          <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm mt-2">
            Thank you — you&apos;re in.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex w-full mt-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 bg-transparent border border-warm/40 border-r-0 px-4 py-3 font-sans text-xs text-espresso placeholder:text-warm/50 focus:outline-none focus:border-warm transition-colors"
            />
            <Button type="submit" size="sm">Join</Button>
          </form>
        )}
      </motion.div>
    </section>
  )
}
```

- [ ] **Step 4: Replace src/app/page.tsx**

Replace the entire file:

```tsx
import { getFeaturedProducts } from '@/lib/products'
import { Hero } from '@/components/home/Hero'
import { ImageStrip } from '@/components/home/ImageStrip'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { BrandStory } from '@/components/home/BrandStory'
import { Newsletter } from '@/components/home/Newsletter'

export default async function HomePage() {
  const featured = await getFeaturedProducts()

  return (
    <main>
      <Hero />
      <ImageStrip products={featured} />
      <FeaturedProducts products={featured} />
      <BrandStory />
      <Newsletter />
    </main>
  )
}
```

- [ ] **Step 5: Verify**

```bash
npm run dev
```

Open `http://localhost:3000`. Expected:
- Large `VELLORI` wordmark with tagline and two CTAs fade up on load
- 4-image strip edge-to-edge
- 4 featured product cards stagger in on scroll
- Brand story quote section
- Sand-background newsletter with email form (submit shows thank-you)
- Footer at the bottom

Stop server.

- [ ] **Step 6: Commit**

```bash
git add src/components/home/ src/app/page.tsx
git commit -m "feat: build complete home page with all sections"
```

---

## Task 8: Shop Page

**Files:**
- Create: `src/components/shop/FilterBar.tsx`
- Create: `src/components/shop/ProductGrid.tsx`
- Create: `src/components/shop/ShopClient.tsx`
- Create: `src/app/shop/page.tsx`

- [ ] **Step 1: Create FilterBar**

Create `src/components/shop/FilterBar.tsx`:

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import type { FilterState } from '@/lib/types'

interface FilterBarProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
  count: number
  availableSizes: string[]
  availableColors: string[]
}

const sortLabels: Record<FilterState['sort'], string> = {
  newest: 'Newest',
  'price-asc': 'Price: Low–High',
  'price-desc': 'Price: High–Low',
  bestsellers: 'Bestsellers',
}

export function FilterBar({ filters, onChange, count, availableSizes, availableColors }: FilterBarProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function toggle(name: string) {
    setOpenDropdown((prev) => (prev === name ? null : name))
  }

  function setCategory(cat: FilterState['category']) {
    onChange({ ...filters, category: cat })
  }

  function toggleSize(size: string) {
    const sizes = filters.sizes.includes(size)
      ? filters.sizes.filter((s) => s !== size)
      : [...filters.sizes, size]
    onChange({ ...filters, sizes })
  }

  function toggleColor(color: string) {
    const colors = filters.colors.includes(color)
      ? filters.colors.filter((c) => c !== color)
      : [...filters.colors, color]
    onChange({ ...filters, colors })
  }

  function setSort(sort: FilterState['sort']) {
    onChange({ ...filters, sort })
    setOpenDropdown(null)
  }

  const categories = [
    { value: 'all' as const, label: 'All' },
    { value: 'women' as const, label: 'Women' },
    { value: 'men' as const, label: 'Men' },
  ]

  return (
    <div ref={barRef} className="sticky top-[57px] z-30 bg-ivory border-b border-sand">
      <div className="flex items-center gap-8 px-8 py-3">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setCategory(cat.value)}
            className={cn(
              'font-sans text-[0.6rem] tracking-widest uppercase pb-0.5 transition-colors',
              filters.category === cat.value
                ? 'text-espresso border-b border-espresso'
                : 'text-warm hover:text-espresso'
            )}
          >
            {cat.label}
          </button>
        ))}

        <div className="ml-auto flex items-center gap-6">
          {/* Size */}
          <div className="relative">
            <button
              onClick={() => toggle('size')}
              className={cn(
                'font-sans text-[0.6rem] tracking-widest uppercase transition-colors',
                filters.sizes.length > 0 ? 'text-espresso' : 'text-warm hover:text-espresso'
              )}
            >
              Size{filters.sizes.length > 0 ? ` (${filters.sizes.length})` : ''} ↓
            </button>
            {openDropdown === 'size' && (
              <div className="absolute right-0 top-full mt-2 bg-ivory border border-sand p-4 flex flex-wrap gap-2 w-44 z-40 shadow-sm">
                {availableSizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => toggleSize(s)}
                    className={cn(
                      'font-sans text-[0.6rem] tracking-wider uppercase border px-2 py-1 transition-colors',
                      filters.sizes.includes(s)
                        ? 'border-espresso text-espresso'
                        : 'border-sand text-warm hover:border-espresso hover:text-espresso'
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Color */}
          <div className="relative">
            <button
              onClick={() => toggle('color')}
              className={cn(
                'font-sans text-[0.6rem] tracking-widest uppercase transition-colors',
                filters.colors.length > 0 ? 'text-espresso' : 'text-warm hover:text-espresso'
              )}
            >
              Color{filters.colors.length > 0 ? ` (${filters.colors.length})` : ''} ↓
            </button>
            {openDropdown === 'color' && (
              <div className="absolute right-0 top-full mt-2 bg-ivory border border-sand p-4 flex flex-col gap-2 w-44 z-40 shadow-sm max-h-60 overflow-y-auto">
                {availableColors.map((c) => (
                  <button
                    key={c}
                    onClick={() => toggleColor(c)}
                    className={cn(
                      'font-sans text-left text-[0.6rem] tracking-wider uppercase transition-colors',
                      filters.colors.includes(c) ? 'text-espresso' : 'text-warm hover:text-espresso'
                    )}
                  >
                    {filters.colors.includes(c) ? '✓ ' : ''}{c}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Price */}
          <div className="relative">
            <button
              onClick={() => toggle('price')}
              className="font-sans text-[0.6rem] tracking-widest uppercase text-warm hover:text-espresso transition-colors"
            >
              Price ↓
            </button>
            {openDropdown === 'price' && (
              <div className="absolute right-0 top-full mt-2 bg-ivory border border-sand p-4 w-52 z-40 shadow-sm">
                <div className="flex gap-4 items-end">
                  <div className="flex flex-col gap-1 flex-1">
                    <label className="font-sans text-[0.55rem] tracking-wider uppercase text-warm">Min</label>
                    <input
                      type="number"
                      value={filters.minPrice || ''}
                      onChange={(e) => onChange({ ...filters, minPrice: Number(e.target.value) || 0 })}
                      placeholder="0"
                      className="border-b border-sand bg-transparent py-1 font-sans text-xs text-espresso placeholder:text-warm/40 focus:outline-none focus:border-espresso w-full transition-colors"
                    />
                  </div>
                  <span className="text-warm text-sm pb-1">–</span>
                  <div className="flex flex-col gap-1 flex-1">
                    <label className="font-sans text-[0.55rem] tracking-wider uppercase text-warm">Max</label>
                    <input
                      type="number"
                      value={filters.maxPrice >= 9999 ? '' : filters.maxPrice}
                      onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) || 9999 })}
                      placeholder="999"
                      className="border-b border-sand bg-transparent py-1 font-sans text-xs text-espresso placeholder:text-warm/40 focus:outline-none focus:border-espresso w-full transition-colors"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sort */}
          <div className="relative">
            <button
              onClick={() => toggle('sort')}
              className="font-sans text-[0.6rem] tracking-widest uppercase text-warm hover:text-espresso transition-colors"
            >
              {sortLabels[filters.sort]} ↓
            </button>
            {openDropdown === 'sort' && (
              <div className="absolute right-0 top-full mt-2 bg-ivory border border-sand py-2 w-48 z-40 shadow-sm">
                {(Object.entries(sortLabels) as [FilterState['sort'], string][]).map(([value, label]) => (
                  <button
                    key={value}
                    onClick={() => setSort(value)}
                    className={cn(
                      'w-full text-left font-sans text-[0.6rem] tracking-widest uppercase px-4 py-2 transition-colors',
                      filters.sort === value ? 'text-espresso' : 'text-warm hover:text-espresso'
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="px-8 pb-2">
        <span className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">
          {count} piece{count !== 1 ? 's' : ''}
        </span>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create ProductGrid**

Create `src/components/shop/ProductGrid.tsx`:

```tsx
'use client'

import { motion } from 'framer-motion'
import { ProductCard } from './ProductCard'
import type { Product } from '@/lib/types'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="flex items-center justify-center py-32">
        <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">
          No pieces match your filters.
        </p>
      </div>
    )
  }

  return (
    <motion.div
      key={products.map((p) => p.id).join(',')}
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-3 gap-6 px-8 py-10"
    >
      {products.map((product) => (
        <motion.div key={product.id} variants={item}>
          <ProductCard product={product} />
        </motion.div>
      ))}
    </motion.div>
  )
}
```

- [ ] **Step 3: Create ShopClient**

Create `src/components/shop/ShopClient.tsx`:

```tsx
'use client'

import { useState } from 'react'
import { filterProducts } from '@/lib/products'
import { FilterBar } from './FilterBar'
import { ProductGrid } from './ProductGrid'
import type { Product, FilterState } from '@/lib/types'

function getUnique<T>(arr: T[]): T[] {
  return Array.from(new Set(arr))
}

interface ShopClientProps {
  products: Product[]
  initialCategory?: string
}

const DEFAULT_FILTERS: FilterState = {
  category: 'all',
  sizes: [],
  colors: [],
  minPrice: 0,
  maxPrice: 9999,
  sort: 'bestsellers',
}

export function ShopClient({ products, initialCategory }: ShopClientProps) {
  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    category:
      initialCategory === 'women' || initialCategory === 'men' ? initialCategory : 'all',
  })

  const availableSizes = getUnique(products.flatMap((p) => p.sizes))
  const availableColors = getUnique(products.flatMap((p) => p.colors.map((c) => c.name)))
  const filtered = filterProducts(products, filters)

  return (
    <main className="pt-16 min-h-screen">
      <FilterBar
        filters={filters}
        onChange={setFilters}
        count={filtered.length}
        availableSizes={availableSizes}
        availableColors={availableColors}
      />
      <ProductGrid products={filtered} />
    </main>
  )
}
```

- [ ] **Step 4: Create src/app/shop/page.tsx**

```tsx
import type { Metadata } from 'next'
import { getAllProducts } from '@/lib/products'
import { ShopClient } from '@/components/shop/ShopClient'

export const metadata: Metadata = { title: 'Shop' }

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const products = await getAllProducts()
  return <ShopClient products={products} initialCategory={category} />
}
```

- [ ] **Step 5: Verify**

```bash
npm run dev
```

- Open `http://localhost:3000/shop` → 9 pieces, 3-column grid, all filters work
- Open `http://localhost:3000/shop?category=women` → 5 pieces, Women tab active
- Click Size dropdown → pills appear, selecting filters grid
- Click outside dropdown → it closes
- Click `Shop Women` on homepage → redirects to `/shop?category=women`

Stop server.

- [ ] **Step 6: Commit**

```bash
git add src/components/shop/FilterBar.tsx src/components/shop/ProductGrid.tsx src/components/shop/ShopClient.tsx src/app/shop/page.tsx
git commit -m "feat: build shop page with filter bar, product grid, and URL-synced category"
```

---

## Task 9: Product Detail Page

**Files:**
- Create: `src/components/product/ImageGallery.tsx`
- Create: `src/components/product/ColorSelector.tsx`
- Create: `src/components/product/SizeSelector.tsx`
- Create: `src/components/product/FabricDetails.tsx`
- Create: `src/components/product/OutfitPairings.tsx`
- Create: `src/components/product/ProductInfo.tsx`
- Create: `src/app/shop/[handle]/page.tsx`

- [ ] **Step 1: Create ImageGallery**

Create `src/components/product/ImageGallery.tsx`:

```tsx
import Image from 'next/image'
import type { Product } from '@/lib/types'

export function ImageGallery({ product }: { product: Product }) {
  return (
    <div className="flex flex-col">
      {product.images.map((src, i) => (
        <div key={i} className="relative aspect-[3/4]">
          <Image
            src={src}
            alt={`${product.name} — view ${i + 1}`}
            fill
            className="object-cover"
            sizes="55vw"
            priority={i === 0}
          />
        </div>
      ))}
    </div>
  )
}
```

- [ ] **Step 2: Create ColorSelector**

Create `src/components/product/ColorSelector.tsx`:

```tsx
import { cn } from '@/lib/utils'
import type { Color } from '@/lib/types'

interface ColorSelectorProps {
  colors: Color[]
  selected: Color
  onChange: (color: Color) => void
}

export function ColorSelector({ colors, selected, onChange }: ColorSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">
        Color — {selected.name}
      </p>
      <div className="flex gap-3">
        {colors.map((color) => (
          <button
            key={color.name}
            onClick={() => onChange(color)}
            title={color.name}
            style={{ backgroundColor: color.hex }}
            className={cn(
              'w-5 h-5 rounded-full transition-all duration-200',
              selected.name === color.name
                ? 'ring-2 ring-offset-2 ring-espresso'
                : 'ring-1 ring-gold hover:ring-warm'
            )}
          />
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Create SizeSelector**

Create `src/components/product/SizeSelector.tsx`:

```tsx
import { cn } from '@/lib/utils'

interface SizeSelectorProps {
  sizes: string[]
  selected: string
  onChange: (size: string) => void
}

export function SizeSelector({ sizes, selected, onChange }: SizeSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">Size</p>
        <button className="font-sans text-[0.55rem] tracking-wider uppercase text-warm/60 hover:text-warm transition-colors">
          Size Guide
        </button>
      </div>
      <div className="flex gap-2 flex-wrap">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onChange(size)}
            className={cn(
              'font-sans text-[0.6rem] tracking-wider uppercase border px-3 py-1.5 transition-all duration-200',
              selected === size
                ? 'border-espresso bg-espresso text-ivory'
                : 'border-sand text-warm hover:border-espresso hover:text-espresso'
            )}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Create FabricDetails**

Create `src/components/product/FabricDetails.tsx`:

```tsx
import type { FabricDetail } from '@/lib/types'

export function FabricDetails({ fabric }: { fabric: FabricDetail[] }) {
  return (
    <div>
      <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm mb-4">
        Fabric & Care
      </p>
      <div className="flex flex-col">
        {fabric.map((row) => (
          <div
            key={row.label}
            className="flex justify-between items-baseline py-2.5 border-b border-sand/50"
          >
            <span className="font-sans text-[0.6rem] tracking-wider uppercase text-warm">
              {row.label}
            </span>
            <span className="font-sans text-xs text-espresso text-right max-w-[60%]">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Create OutfitPairings**

Create `src/components/product/OutfitPairings.tsx`:

```tsx
import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/lib/types'

export function OutfitPairings({ products }: { products: Product[] }) {
  if (products.length === 0) return null

  return (
    <div>
      <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm mb-4">
        Wear It With
      </p>
      <div className="flex gap-6">
        {products.map((product) => (
          <Link
            key={product.handle}
            href={`/shop/${product.handle}`}
            className="group flex flex-col gap-2"
          >
            <div className="relative w-28 aspect-[3/4] overflow-hidden">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="112px"
              />
            </div>
            <p className="font-serif text-xs font-light text-espresso leading-snug">
              {product.name}
            </p>
            <p className="font-sans text-xs text-warm">{formatPrice(product.price)}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
```

Note: add `import { formatPrice } from '@/lib/utils'` at the top of the file.

- [ ] **Step 6: Create ProductInfo**

Create `src/components/product/ProductInfo.tsx`:

```tsx
'use client'

import { useState } from 'react'
import { useCart } from '@/hooks/useCart'
import { Button } from '@/components/ui/Button'
import { ColorSelector } from './ColorSelector'
import { SizeSelector } from './SizeSelector'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/lib/types'

export function ProductInfo({ product }: { product: Product }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const { addItem } = useCart()

  function handleAddToBag() {
    addItem(product, selectedSize, selectedColor)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">
          {product.category === 'women' ? 'Women' : 'Men'} · {product.material}
        </p>
        <h1 className="font-serif text-3xl font-light text-espresso leading-tight">
          {product.name}
        </h1>
        <p className="font-serif italic font-light text-warm">{product.shortDescription}</p>
      </div>

      <p className="font-sans text-xl text-espresso">{formatPrice(product.price)}</p>

      <ColorSelector
        colors={product.colors}
        selected={selectedColor}
        onChange={setSelectedColor}
      />

      <SizeSelector
        sizes={product.sizes}
        selected={selectedSize}
        onChange={setSelectedSize}
      />

      <Button size="lg" className="w-full" onClick={handleAddToBag}>
        Add to Bag
      </Button>

      <p className="font-sans text-sm text-warm leading-relaxed">{product.description}</p>
    </div>
  )
}
```

- [ ] **Step 7: Create src/app/shop/[handle]/page.tsx**

```tsx
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getAllProducts, getProductByHandle, getProductsByHandles } from '@/lib/products'
import { ImageGallery } from '@/components/product/ImageGallery'
import { ProductInfo } from '@/components/product/ProductInfo'
import { FabricDetails } from '@/components/product/FabricDetails'
import { OutfitPairings } from '@/components/product/OutfitPairings'

export async function generateStaticParams() {
  const products = await getAllProducts()
  return products.map((p) => ({ handle: p.handle }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>
}): Promise<Metadata> {
  const { handle } = await params
  const product = await getProductByHandle(handle)
  if (!product) return {}
  return { title: product.name, description: product.shortDescription }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params
  const product = await getProductByHandle(handle)
  if (!product) notFound()

  const pairings = product.outfitPairingHandles
    ? await getProductsByHandles(product.outfitPairingHandles)
    : []

  const hasPairings = pairings.length > 0

  return (
    <main className="pt-16">
      <div className="flex min-h-screen">
        <div className="flex-[1.2]">
          <ImageGallery product={product} />
        </div>
        <div className="flex-1 sticky top-16 h-fit border-l border-sand px-10 py-12 max-h-[calc(100vh-64px)] overflow-y-auto">
          <ProductInfo product={product} />
        </div>
      </div>

      <div className="border-t border-sand px-8 py-12 flex gap-16">
        <div className={hasPairings ? 'flex-1' : 'w-full max-w-xl'}>
          <FabricDetails fabric={product.fabric} />
        </div>
        {hasPairings && (
          <div className="flex-1">
            <OutfitPairings products={pairings} />
          </div>
        )}
      </div>
    </main>
  )
}
```

- [ ] **Step 8: Verify**

```bash
npm run dev
```

- Open `http://localhost:3000/shop/amalfi-linen-dress` → stacked images left, sticky info right
- Select color swatch → label updates above swatches
- Select size pill → it fills espresso
- Click `Add to Bag` → cart drawer opens with the item, showing size + color name
- Adjust quantity in drawer with − and +
- Scroll down → Fabric & Care table + Wear It With pairings visible
- Click a pairing → navigates to that product's PDP
- Open `http://localhost:3000/shop/ischia-drawstring-trouser` → no Wear It With section, Fabric & Care is narrower

Stop server.

- [ ] **Step 9: Commit**

```bash
git add src/components/product/ src/app/shop/[handle]/page.tsx
git commit -m "feat: build product detail page with editorial image layout and cart integration"
```

---

## Task 10: Build Check + Deploy

- [ ] **Step 1: Production build**

```bash
cd /home/vinutna7/projects/coastal-luxury
npm run build
```

Expected: Build completes. All 9 PDP routes appear as static under `/shop/[handle]`. Fix any TypeScript or build errors before continuing.

- [ ] **Step 2: Deploy to Vercel**

```bash
vercel --prod
```

Expected: Deployment URL printed. Visit it and verify:
- Home page loads with all sections and animations
- `/shop` grid loads, filters work, category URL param respected
- At least two PDPs load correctly
- Cart drawer: add, update qty, remove, empty state

- [ ] **Step 3: Commit any build fixes**

```bash
git add -A
git commit -m "fix: resolve build-time issues"
```

---

## Spec Coverage Checklist

| Spec requirement | Task |
|---|---|
| Navbar: fixed, scroll-aware, Bag button opens drawer | Task 2 |
| CartDrawer: slide-in, items, qty controls, empty state | Task 3 |
| Footer: three columns, copyright + wordmark + links | Task 4 |
| ProductCard: 3/4 image, badge overlay, hover scale 1.03 | Task 5 |
| Hero: wordmark, tagline, Shop Women + Shop Men CTAs | Task 6 |
| ImageStrip: 4-column edge-to-edge, `images[0]` per featured product | Task 6 |
| FeaturedProducts: 4-column staggered grid, featured=true filter | Task 7 |
| BrandStory: pull quote + supporting copy | Task 7 |
| Newsletter: email form, cosmetic submit, thank-you state | Task 7 |
| Shop: category tabs + Size/Color/Price/Sort dropdowns | Task 8 |
| Shop: 3-col grid with piece count | Task 8 |
| Shop: `?category=` URL sync from homepage CTAs | Task 8 |
| PDP: stacked images left, sticky info panel right | Task 9 |
| PDP: color swatches (ring on selected), size pills (filled on selected) | Task 9 |
| PDP: Add to Bag → addItem() → drawer opens | Task 9 |
| PDP: Fabric & Care key-value table | Task 9 |
| PDP: Wear It With pairings, hidden if empty | Task 9 |
| PDP: generateStaticParams for all 9 handles | Task 9 |
| Deploy to Vercel | Task 10 |
