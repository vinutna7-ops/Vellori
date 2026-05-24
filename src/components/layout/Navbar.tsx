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
            href="/shop?category=kids"
            className="font-sans text-[0.6rem] tracking-widest uppercase text-warm hover:text-espresso transition-colors"
          >
            Kids
          </Link>
          <Link
            href="#" // placeholder until /about page is built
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
          aria-label={itemCount > 0 ? `Shopping bag, ${itemCount} item${itemCount !== 1 ? 's' : ''}` : 'Shopping bag'}
          className="font-sans text-[0.6rem] tracking-widest uppercase text-warm hover:text-espresso transition-colors"
        >
          Bag{itemCount > 0 ? ` (${itemCount})` : ''}
        </button>
      </nav>
    </header>
  )
}
