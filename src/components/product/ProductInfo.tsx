'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/hooks/useCart'
import { Button } from '@/components/ui/Button'
import { ColorSelector } from './ColorSelector'
import { SizeSelector } from './SizeSelector'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/lib/types'

export function ProductInfo({ product }: { product: Product }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const { addItem, toggleDrawer, closeDrawer } = useCart()
  const router = useRouter()

  function handleAddToBag() {
    addItem(product, selectedSize, selectedColor)
    toggleDrawer()
  }

  function handleOrderNow() {
    addItem(product, selectedSize, selectedColor)
    closeDrawer()
    router.push('/checkout')
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">
          {product.category === 'women' ? 'Women' : 'Men'} · {product.material}
        </p>
        <h1 className="font-serif text-3xl font-light text-espresso leading-tight">
          {product.name}
        </h1>
        <p className="font-serif italic font-light text-warm">{product.shortDescription}</p>
      </div>

      <p className="font-sans text-xl text-espresso">{formatPrice(product.price)}</p>

      <ColorSelector
        colors={product.colors}
        selected={selectedColor}
        onChange={setSelectedColor}
      />

      <SizeSelector
        sizes={product.sizes}
        selected={selectedSize}
        onChange={setSelectedSize}
      />

      <div className="flex flex-col gap-3">
        <Button size="lg" className="w-full" onClick={handleOrderNow}>
          Order Now
        </Button>
        <Button size="lg" variant="outline" className="w-full" onClick={handleAddToBag}>
          Add to Bag
        </Button>
      </div>

      <p className="font-sans text-sm text-warm leading-relaxed">{product.description}</p>
    </div>
  )
}
