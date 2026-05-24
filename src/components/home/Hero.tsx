'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="min-h-[88vh] flex items-center justify-center text-center px-8 pt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="flex flex-col items-center gap-6"
      >
        <p className="font-sans text-[0.55rem] tracking-[0.35em] uppercase text-warm">
          Crafted from the World's Finest Linens · Designed for Coastal Living
        </p>
        <h1 id="hero-heading" className="font-serif text-7xl font-light tracking-[0.35em] text-espresso">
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
