'use client'

import { useState } from 'react'
import { filterProducts } from '@/lib/products'
import { FilterBar } from './FilterBar'
import { ProductGrid } from './ProductGrid'
import type { Product, FilterState } from '@/lib/types'

function getUnique<T>(arr: T[]): T[] {
  return Array.from(new Set(arr))
}

interface ShopClientProps {
  products: Product[]
  initialCategory?: string
}

const DEFAULT_FILTERS: FilterState = {
  category: 'all',
  sizes: [],
  colors: [],
  minPrice: 0,
  maxPrice: 9999,
  sort: 'bestsellers',
}

export function ShopClient({ products, initialCategory }: ShopClientProps) {
  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    category:
      initialCategory === 'women' || initialCategory === 'men' || initialCategory === 'kids' ? initialCategory : 'all',
  })

  const availableSizes = getUnique(products.flatMap((p) => p.sizes))
  const availableColors = getUnique(products.flatMap((p) => p.colors.map((c) => c.name)))
  const filtered = filterProducts(products, filters)

  return (
    <main className="pt-16 min-h-screen">
      <FilterBar
        filters={filters}
        onChange={setFilters}
        count={filtered.length}
        availableSizes={availableSizes}
        availableColors={availableColors}
      />
      <ProductGrid products={filtered} />
    </main>
  )
}
