'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/lib/types'

export function ProductCard({ product }: { product: Product }) {
  const BADGE_VARIANT: Record<string, 'olive' | 'warm' | 'sand'> = {
    Bestseller: 'olive',
    New: 'warm',
  }
  const categoryLabel: Record<Product['category'], string> = { women: 'Women', men: 'Men', kids: 'Kids' }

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
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (min-width: 1280px) 25vw, 33vw"
          />
        </motion.div>
        {product.badge && (
          <div className="absolute top-3 left-3">
            <Badge
              label={product.badge}
              variant={BADGE_VARIANT[product.badge!] ?? 'sand'}
            />
          </div>
        )}
      </div>
      <p className="font-sans text-[0.55rem] tracking-widest uppercase text-warm mb-1">
        {categoryLabel[product.category]}
      </p>
      <p className="font-serif font-light text-espresso mb-1">{product.name}</p>
      <p className="font-sans text-sm text-espresso">{formatPrice(product.price)}</p>
    </Link>
  )
}
