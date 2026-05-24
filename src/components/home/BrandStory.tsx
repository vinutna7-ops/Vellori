'use client'

import { motion } from 'framer-motion'

export function BrandStory() {
  return (
    <section aria-labelledby="story-heading" className="px-16 py-20 border-t border-sand">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center gap-5 max-w-lg mx-auto text-center"
      >
        <p id="story-heading" className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">Our Story</p>
        <p className="font-serif italic text-2xl font-light text-espresso">
          &ldquo;Crafted from the world&rsquo;s finest linens. Worn on coastlines.&rdquo;
        </p>
        <p className="font-sans text-sm text-warm leading-relaxed">
          Every piece is crafted from exclusive European and Mediterranean linens — designed for the unhurried
          pace of coastal life, where the right dress is the only decision that matters.
        </p>
      </motion.div>
    </section>
  )
}
