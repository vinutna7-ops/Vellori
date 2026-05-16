'use client'

import { motion, type Variants } from 'framer-motion'
import { ProductCard } from './ProductCard'
import type { Product } from '@/lib/types'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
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
