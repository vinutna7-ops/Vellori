// src/lib/types.ts

export interface Color {
  name: string
  hex: string
}

export interface FabricDetail {
  label: string
  value: string
}

export interface Product {
  id: string
  handle: string
  name: string
  price: number
  category: 'women' | 'men'
  material: string
  shortDescription: string
  description: string
  images: string[]
  colors: Color[]
  sizes: string[]
  badge?: 'New' | 'Bestseller' | 'Low Stock'
  outfitPairingHandles?: string[]
  fabric: FabricDetail[]
  featured?: boolean
}

export interface CartItem {
  product: Product
  size: string
  color: Color
  quantity: number
}

export interface FilterState {
  category: 'all' | 'women' | 'men'
  sizes: string[]
  colors: string[]
  minPrice: number
  maxPrice: number
  sort: 'newest' | 'price-asc' | 'price-desc' | 'bestsellers'
}
