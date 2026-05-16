'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Product } from '@/lib/types'

export function ImageStrip({ products }: { products: Product[] }) {
  return (
    <motion.section
      aria-hidden="true"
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
            alt=""
            aria-hidden="true"
            fill
            className="object-cover"
            sizes="25vw"
          />
        </div>
      ))}
    </motion.section>
  )
}
