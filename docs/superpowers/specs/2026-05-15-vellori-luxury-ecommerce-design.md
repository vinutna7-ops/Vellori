# Vellori — Luxury Ecommerce Design Spec
**Date:** 2026-05-15
**Status:** Approved

---

## 1. Brand Overview

**Name:** Vellori
**Tagline:** "Made for the Light" / "Made in India, Designed for Coastal America"
**Category:** Coastal resort wear — women's and men's
**Price range:** Accessible luxury, $80–$250 per piece
**Brand voice:** Sophisticated, calm, intelligent, aspirational, refined, minimal, emotionally resonant
**Business stage:** Real business — launching with dummy product data, Shopify Storefront API integration in Phase 2

**Primary customer:** Women aged 28–45 with a coastal lifestyle aesthetic (Zimmermann/Reformation/Ulla Johnson shopper). She drives ~80% of purchases and often buys for herself and her partner.

---

## 2. Visual Identity

### Color Palette (Amalfi Gold)
| Name | Hex | Usage |
|---|---|---|
| Ivory | `#F5F0E8` | Page background, solid nav |
| Sand | `#E8DCC8` | Cards, sections, swatches |
| Gold | `#C8B89A` | Borders, subtle accents, palette |
| Warm | `#8B7355` | CTAs, links, hover states |
| Espresso | `#3A3028` | Primary text, nav, buttons |
| Olive | `#6B8B6B` | Badges, tags, success states |
| Ocean | `#4A6A8A` | Rare accent — links, active states |

### Typography
- **Serif:** Cormorant Garamond (300, 400, italic) — headings, product names, manifesto, editorial quotes
- **Sans:** Jost (200, 300, 400) — nav links, labels, UI text, price, metadata
- **Pairing rule:** Serif for emotion, sans for information

### Texture & Finish
- Subtle grain overlay (`noise.png`, 3–5% opacity) on hero sections
- Glassmorphism only on mobile cart drawer (`backdrop-filter: blur(12px)`)
- No drop shadows except product cards (soft, 8% opacity)
- High whitespace — minimum 120px section padding desktop, 64px mobile

---

## 3. Architecture

### Approach: Mock data layer with Shopify adapter (Phase 1 → Phase 2)

All UI components consume data through a typed interface in `lib/products.ts`. Phase 1 serves mock JSON from `data/products.json`. When ready for Phase 2, replacing `lib/products.ts` with the Shopify Storefront API client requires zero UI changes.

```
src/
├── app/                        # Next.js 15 App Router
│   ├── page.tsx                # Homepage
│   ├── shop/
│   │   ├── page.tsx            # Collection grid
│   │   └── [handle]/page.tsx   # Product detail
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── cart/page.tsx
│   └── layout.tsx              # Root layout, nav, footer
├── components/
│   ├── ui/                     # Primitives: Button, Badge, Input
│   ├── layout/                 # Navbar, Footer, CartDrawer
│   ├── home/                   # Hero, Manifesto, FeaturedCollection, Newsletter
│   ├── shop/                   # ProductGrid, FilterPanel, ProductCard
│   └── product/                # Gallery, SizeSelector, FabricBreakdown, StickyBar
├── lib/
│   ├── products.ts             # Data interface (swap for Shopify here)
│   └── utils.ts
├── data/
│   └── products.json           # Mock product data (Phase 1)
├── hooks/
│   ├── useCart.ts
│   └── useScrollNav.ts         # Transparent → solid nav transition
└── styles/
    └── globals.css
```

### Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **State:** React Context (cart), no external state library
- **Images:** Next.js `<Image>` with priority on above-fold, Unsplash for dummy lifestyle photography
- **Fonts:** Google Fonts via `next/font/google`
- **Deployment:** Vercel (auto-deploys on push)
- **SEO:** Next.js metadata API, JSON-LD schema, OG images via `next/og`

---

## 4. Pages — Phase 1

### 4.1 Homepage (`/`)
**Layout:** Editorial oversized ghost wordmark (`VELLORI` in giant low-opacity serif behind content)

**Sections in order:**
1. **Nav** — Transparent over hero, transitions to ivory `#F5F0E8` on scroll (`useScrollNav` hook, threshold 80px)
2. **Hero** — Full-height editorial section: oversized ghost wordmark + lifestyle image (half-width) + headline + CTA. Framer Motion fade-up on load.
3. **Brand Manifesto** — 2–3 lines of brand voice copy, centered, Cormorant Garamond italic, large. "Woven for warmth. Designed for the light."
4. **Featured Collection** — 3–4 product cards (lifestyle slide-up style), section title in serif, "View All" link
5. **Craftsmanship Strip** — Full-width sand background, split layout: editorial text left ("Made in India, Designed for Coastal America"), lifestyle image right
6. **Testimonials** — 3 quotes, minimal card layout, customer name + location, star rating
7. **Newsletter Capture** — Minimal email input, single line, sand background, "Join the Vellori Edit" headline
8. **Footer** — Logo, nav links in columns, social links, copyright, payment icons

### 4.2 Shop Collection (`/shop`)
**Layout:** Sticky filter sidebar (desktop) / bottom sheet filter (mobile)

**Features:**
- Filter by: Category (Women/Men), Color (swatch), Size, Price range, Fabric
- Sort: Newest, Price low→high, Price high→low, Bestsellers
- Grid/list toggle
- Product count label ("24 pieces")
- Lifestyle slide-up product cards throughout
- "Load More" button (better for SEO and user control — no infinite scroll)

**Product Card — Lifestyle Slide-Up:**
- 3:4 aspect ratio image
- Hover: size selector bar slides up from bottom of image + "Add to Cart"
- Below image: product name (Cormorant Garamond), material subtitle, price (right-aligned)
- Color swatches (dot style, 10px)
- Wishlist heart (top right)
- Badge (New / Bestseller / Low Stock) top left in olive

### 4.3 Product Detail (`/shop/[handle]`)
**Layout:** 60/40 split — gallery left, info right (desktop). Stacked on mobile.

**Gallery:**
- 4–6 images, click-to-zoom lightbox
- Thumbnail strip below (desktop) / swipeable (mobile)
- Image counter dot indicator

**Info panel:**
- Product name (Cormorant Garamond, large)
- Short descriptor (Jost, italic, warm)
- Price
- Color selector (swatch dots, selected state with ring)
- Size selector (pill buttons, sold-out state struck through)
- Size guide link (opens modal)
- "Add to Bag" CTA — full width, espresso, hover lightens
- Trust badges: "Free shipping over $150" · "Easy 30-day returns" · "Made ethically in India"
- Fabric Breakdown accordion: material composition, care instructions, origin
- Outfit Pairing strip: "Complete the Look" — 2 companion products
- Shipping & Returns accordion
- Review summary (star rating + count)

**Mobile:** Sticky purchase bar at bottom (price + "Add to Bag") — hides when size selector is in view

### 4.4 About (`/about`)
**Sections:**
1. Hero — editorial image, headline: "Made in India. Designed for Coastal America."
2. Story — 2-column layout, founder narrative, brand origin
3. Craftsmanship — process details, fabric sourcing, artisan partnerships
4. Values — 3-column icon strip (Craftsmanship / Sustainability / Transparency)
5. CTA — "Explore the Collection"

### 4.5 Contact (`/contact`)
- Minimal form: Name, Email, Subject (dropdown), Message
- Brand voice copy above form: "We read every message. Expect a reply within 24 hours."
- Email displayed as text link
- No phone number (brand choice — keeps it premium)

### 4.6 Cart (`/cart`)
**Desktop:** Full-page cart layout
**Mobile:** Slide-in glassmorphism drawer from right (`backdrop-filter: blur(12px)`, ivory tint)

**Contents:**
- Line items with image, name, size/color, quantity stepper, remove
- Order summary (subtotal, shipping estimate, total)
- "Proceed to Checkout" CTA
- Upsell strip: "You might also love" — 2 products
- Trust strip: Free shipping threshold indicator ("$X away from free shipping")

---

## 5. Key Interactions & Animations

| Interaction | Implementation |
|---|---|
| Nav transparent → ivory | `useScrollNav` hook, `scrollY > 80`, CSS transition 300ms |
| Page transitions | Framer Motion `AnimatePresence`, fade + 12px upward drift, 400ms |
| Product card hover | CSS `transform: translateY`, size bar slides up 100%→0% |
| Hero entrance | Framer Motion, staggered children, 600ms delay |
| Cart drawer | Framer Motion `x: "100%"` → `x: 0`, 350ms ease |
| Image zoom | CSS `transform: scale(1.08)` on hover, 600ms ease |
| Accordion open/close | Framer Motion height animation |
| Newsletter success | Inline confirmation, no page reload |

---

## 6. SEO Architecture

- `generateMetadata()` per page (title, description, OG image)
- JSON-LD schema: `Product`, `Organization`, `BreadcrumbList`
- Canonical URLs on all pages
- `next/og` for dynamic OG images on product pages
- `robots.txt` and `sitemap.xml` auto-generated
- All images have meaningful `alt` text
- Semantic HTML throughout (`<main>`, `<nav>`, `<article>`, `<section>`)

---

## 7. Performance Targets

- Lighthouse score: 95+ all categories
- LCP < 2.5s
- CLS < 0.1
- All hero images: `priority={true}`, WebP/AVIF via Next.js Image
- Fonts: `display: swap`, preloaded
- No layout shift on nav transition (height reserved)

---

## 8. Phase 2 (Post-Launch)

- Shopify Storefront API replacing mock data layer
- Journal / Editorial page
- Lookbook page
- Sustainability Story page
- FAQ page
- Account Dashboard
- AI outfit recommendations
- Loyalty / rewards integration
- Waitlist functionality
- Klaviyo email integration
- Abandoned cart recovery

---

## 9. Sample Products (Mock Data)

**Women's:**
- Amalfi Linen Dress — $195 — Ivory, Sand, Espresso
- Positano Silk Slip — $220 — Champagne, Dusk
- Capri Linen Set (top + wide-leg) — $175 — Natural, Sage
- Sorrentino Wrap Skirt — $135 — Terra, Ivory
- Ravello Halter Top — $95 — Sand, Olive

**Men's:**
- Portofino Linen Shirt — $145 — White, Stone, Olive
- Ischia Drawstring Trouser — $165 — Sand, Charcoal
- Capri Short — $115 — Warm White, Navy
- Riviera Overshirt — $185 — Natural, Espresso

---

## 10. Environment Setup

```bash
# Clone / init
cd /home/vinutna7/projects/coastal-luxury
npx create-next-app@latest . --typescript --tailwind --app --src-dir --import-alias "@/*"

# Install dependencies
npm install framer-motion clsx tailwind-merge

# Dev
npm run dev

# Deploy
vercel --prod
```

**Environment variables (`.env.local`):**
```
NEXT_PUBLIC_SITE_URL=https://vellori.vercel.app
# Phase 2 — Shopify
SHOPIFY_STOREFRONT_ACCESS_TOKEN=
SHOPIFY_STORE_DOMAIN=
```
