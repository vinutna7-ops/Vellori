'use client'

import { motion, type Variants } from 'framer-motion'
import { ProductCard } from '@/components/shop/ProductCard'
import type { Product } from '@/lib/types'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section aria-labelledby="collection-heading" className="px-8 py-20">
      <motion.p
        id="collection-heading"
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
