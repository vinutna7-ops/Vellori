// src/lib/products.ts
import type { Product, FilterState } from './types'
import productsData from '@/data/products.json'

const products = productsData as Product[]

export async function getAllProducts(): Promise<Product[]> {
  return products
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  return products.find(p => p.handle === handle) ?? null
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return products.filter(p => p.featured)
}

export async function getProductsByHandles(handles: string[]): Promise<Product[]> {
  return products.filter(p => handles.includes(p.handle))
}

export function filterProducts(products: Product[], filters: FilterState): Product[] {
  let result = [...products]

  if (filters.category !== 'all') {
    result = result.filter(p => p.category === filters.category)
  }
  if (filters.sizes.length > 0) {
    result = result.filter(p => filters.sizes.some(s => p.sizes.includes(s)))
  }
  if (filters.colors.length > 0) {
    result = result.filter(p =>
      filters.colors.some(c => p.colors.some(pc => pc.name === c))
    )
  }
  result = result.filter(p => p.price >= filters.minPrice && p.price <= filters.maxPrice)

  switch (filters.sort) {
    case 'price-asc': result.sort((a, b) => a.price - b.price); break
    case 'price-desc': result.sort((a, b) => b.price - a.price); break
    case 'bestsellers': result.sort((a, b) => (a.badge === 'Bestseller' ? -1 : 1)); break
  }

  return result
}
