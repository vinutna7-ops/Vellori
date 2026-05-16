import type { Metadata } from 'next'
import { getAllProducts } from '@/lib/products'
import { ShopClient } from '@/components/shop/ShopClient'

export const metadata: Metadata = { title: 'Shop' }

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const products = await getAllProducts()
  return <ShopClient products={products} initialCategory={category} />
}
