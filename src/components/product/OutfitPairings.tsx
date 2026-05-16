import Link from 'next/link'
import Image from 'next/image'
import { formatPrice } from '@/lib/utils'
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
