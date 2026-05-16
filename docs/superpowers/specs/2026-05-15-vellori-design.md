# VELLORI — Full Site Design Spec
_Date: 2026-05-15_

## Overview

VELLORI is a coastal luxury resort wear brand (linen + silk, made in India, designed for coastal America). The site is a Next.js 16 App Router e-commerce frontend with three routes, a slide-out cart drawer, and a refined typographic aesthetic using Cormorant Garamond serif + Jost sans.

## Architecture

**Three routes, App Router:**
- `/` — Home page (server component)
- `/shop` — Collection page with filtering (client component for filter state)
- `/shop/[handle]` — Product detail page (server component + client islands)

**Global layout (`src/app/layout.tsx`):**
- Wraps all routes in `CartProvider`
- Renders `Navbar` and `CartDrawer` outside `{children}`
- Fonts already configured: Cormorant Garamond, Jost

**Data:** All product data is static JSON (`src/data/products.json`, 9 products). Functions in `src/lib/products.ts` handle fetching and filtering. No API routes needed.

## Design System

**Colors:** ivory `#F5F0E8` · sand `#E8DCC8` · gold `#C8B89A` · warm `#8B7355` · espresso `#3A3028` · olive `#6B8B6B` · ocean `#4A6A8A`

**Typography:** Cormorant Garamond (font-serif, weights 300/400, used for product names, headings, taglines) · Jost (font-sans, weights 200/300/400, used for labels, UI, tracking-widest uppercase)

**Motion:** Framer Motion — fade-in on scroll for sections, slide-in for cart drawer, hover lifts on product cards.

**Existing primitives:** `Badge`, `Button`, `Input` in `src/components/ui/`

## Route 1: Home `/`

### Navbar
- Fixed top, full-width, `bg-ivory/90 backdrop-blur`
- Becomes solid `bg-ivory border-b border-sand` after 80px scroll (uses existing `useScrollNav` hook)
- Left: `WOMEN · MEN · ABOUT` links (font-sans tracking-wider uppercase text-warm, hover text-espresso)
- Center: `VELLORI` wordmark (font-serif text-2xl tracking-widest text-espresso)
- Right: `BAG (n)` button that opens CartDrawer on click

### Hero
- Full-width, centered, `bg-ivory`, generous vertical padding
- Eyebrow: `MADE IN INDIA · DESIGNED FOR COASTAL AMERICA` (font-sans text-[0.6rem] tracking-widest uppercase text-warm)
- Wordmark: `VELLORI` (font-serif text-6xl font-light tracking-[0.35em] text-espresso)
- Tagline: `Effortless. Sun-worn. Yours.` (font-serif italic font-light text-lg text-warm)
- Two CTAs side-by-side: `Shop Women` and `Shop Men` (font-sans tracking-wider uppercase, underline style, link to `/shop?category=women` and `/shop?category=men`)
- Framer Motion: fade-up on mount

### Image Strip
- 4-column CSS grid, edge-to-edge, no gaps
- Each cell is a lifestyle image (from product data) with `aspect-ratio: 4/3`, `object-fit: cover`
- Images: `images[0]` from each of the 4 featured products

### Featured Products
- Section heading: `THE COLLECTION` (font-sans tracking-widest uppercase text-warm, centered)
- 4-column grid of `ProductCard` components, filtered to `featured: true` (4 products)
- Each card links to `/shop/[handle]`

### Brand Story
- Full-width centered text block, `bg-ivory`
- Section label: `OUR STORY`
- Pull quote: `"Made in India. Worn on coastlines."` (font-serif italic text-2xl text-espresso)
- Supporting copy: one sentence about Indian artisans + coastal design ethos (font-sans text-warm)

### Newsletter
- `bg-sand` section
- Heading: `Stay in the current` (font-sans tracking-widest uppercase text-warm)
- Subhead: `New arrivals, early access, and stories from the coast.` (font-serif text-espresso)
- Email input + submit button inline (uses existing `Input` component + `Button` primary)
- Submit is cosmetic (no backend)

### Footer
- `border-t border-sand`, three columns: copyright left · VELLORI wordmark center · links right (Instagram · Returns · Contact)
- All font-sans text-[0.6rem] tracking-wider uppercase text-warm

## Route 2: Shop `/shop`

### Filter Bar
- Sticky below navbar, `bg-ivory border-b border-sand`
- Left: category tabs — `All` · `Women` · `Men` (active tab gets `text-espresso border-b border-espresso`, inactive `text-warm`)
- Right: dropdown filter buttons — `Size ↓` · `Color ↓` · `Price ↓` · `Sort: Bestsellers ↓`
  - Dropdowns are simple panel popovers (absolute positioned), not a modal
  - Size: checkbox list of all sizes (XS S M L XL XXL)
  - Color: color swatch dots with names
  - Price: min/max inputs
  - Sort: Newest · Price Low–High · Price High–Low · Bestsellers
- Product count line: `n pieces` (font-sans text-warm text-xs tracking-wider)

### Product Grid
- 3-column CSS grid, `gap-6`, full-width with horizontal padding
- Each `ProductCard`:
  - Image: `aspect-ratio: 3/4`, `object-fit: cover`, hover scales to 1.03 (Framer Motion)
  - Badge overlay: top-left, uses existing `Badge` component (`Bestseller` → olive, `New` → warm)
  - Category label: `WOMEN` or `MEN` (font-sans text-[0.6rem] tracking-wider uppercase text-warm)
  - Product name (font-serif text-espresso)
  - Price (font-sans text-espresso)
  - Links to `/shop/[handle]`

### Filtering logic
- `FilterState` type already defined in `src/lib/types.ts`
- `filterProducts()` function already in `src/lib/products.ts`
- URL search params sync for category (`?category=women`) so homepage CTAs deep-link correctly
- All other filter state is local React state (no URL sync needed)

## Route 3: Product Detail `/shop/[handle]`

### Layout
- Two-column, sticky info panel:
  - Left col (flex: 1.2): stacked full-height images, scrollable
  - Right col (flex: 1): sticky info panel, stops at top of below-fold section

### Image Gallery (left)
- Images stacked vertically, full-width of column, `aspect-ratio: 3/4` each
- No thumbnails (editorial stacked style)

### Product Info Panel (right, sticky)
`ProductInfo` is a `'use client'` component (needs color/size state + cart). The PDP page itself is a server component that fetches the product and passes it as a prop to `ProductInfo` and `ImageGallery`.

- Breadcrumb: category + material (font-sans text-[0.6rem] tracking-wider uppercase text-warm)
- Product name (font-serif text-3xl font-light text-espresso)
- Short description italic (font-serif italic text-warm)
- Price (font-sans text-xl text-espresso)
- **Color selector:** row of circular swatches (`w-5 h-5 rounded-full`), selected has espresso ring, shows color name label above
- **Size selector:** row of size pills (bordered rectangles), selected has filled espresso background; tapping unselected selects it
- **Add to Bag button:** full-width, `Button` primary variant, triggers `addItem()` from `useCart` and opens CartDrawer
- Size guide link: text ghost button (cosmetic)

### Below-fold (full-width, below the sticky columns)
Two side-by-side sections, `border-t border-sand`:

**Fabric & Care** (left half):
- Section label: `FABRIC & CARE`
- Key-value rows from `product.fabric[]` array: Composition · Origin · Care · Fit
- Font-sans text-warm label, text-espresso value, `border-b border-sand/50` separators

**Wear It With** (right half):
- Section label: `WEAR IT WITH`
- Row of `outfitPairingHandles` resolved to products (using `getProductsByHandles`)
- Each: small `3/4` image + name, links to that product's PDP
- Section is hidden entirely when `outfitPairingHandles` is undefined or empty; Fabric & Care expands full-width in that case

### `generateStaticParams`
- Export from `/shop/[handle]/page.tsx`, returns all product handles for static generation

## Cart Drawer

- Fixed overlay from right, `w-80`, `bg-ivory`, slides in with Framer Motion (`x: "100%"` → `x: 0`)
- Backdrop: `fixed inset-0 bg-espresso/20`, click to close
- Header: `YOUR BAG (n)` + × close button
- Item list: each item shows small product image + name + size + color name + price + quantity control (− qty +) + remove link
- Footer: subtotal + `Checkout` Button (primary, full-width, cosmetic)
- Empty state: `Your bag is empty.` + `Continue Shopping` link to `/shop`

## Animations (Framer Motion)

- **Page sections:** `fadeInUp` — `opacity: 0, y: 20` → `opacity: 1, y: 0`, triggered on viewport entry, staggered for grids
- **ProductCard hover:** scale 1.03 on image, 300ms ease
- **CartDrawer:** slide from right `x: 100%` → `x: 0`, 350ms ease-out; backdrop fade
- **Navbar:** smooth bg transition on scroll (CSS transition, not Framer)

## File Structure

```
src/
  app/
    layout.tsx          ← add CartProvider, Navbar, CartDrawer
    page.tsx            ← Home (server component)
    shop/
      page.tsx          ← Shop collection (client component)
      [handle]/
        page.tsx        ← Product detail (server + client islands)
  components/
    layout/
      Navbar.tsx
      CartDrawer.tsx
      Footer.tsx
    home/
      Hero.tsx
      ImageStrip.tsx
      FeaturedProducts.tsx
      BrandStory.tsx
      Newsletter.tsx
    shop/
      FilterBar.tsx
      ProductGrid.tsx
      ProductCard.tsx
    product/
      ImageGallery.tsx
      ProductInfo.tsx
      ColorSelector.tsx
      SizeSelector.tsx
      FabricDetails.tsx
      OutfitPairings.tsx
    ui/                 ← already exists (Badge, Button, Input)
```

## Out of Scope

- Real checkout / payment processing
- User accounts / auth
- CMS or backend
- Mobile-specific nav (hamburger menu) — responsive layout via Tailwind breakpoints only
- About page content (link exists in nav, page not built)
