import Image from 'next/image'
import type { Product } from '@/lib/types'

export function ImageGallery({ product }: { product: Product }) {
  return (
    <div className="flex flex-col">
      {product.images.map((src, i) => (
        <div key={src} className="relative aspect-[3/4]">
          <Image
            src={src}
            alt={`${product.name} — view ${i + 1}`}
            fill
            className="object-cover"
            sizes="55vw"
            priority={i === 0}
          />
        </div>
      ))}
    </div>
  )
}
