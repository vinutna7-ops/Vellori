import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getAllProducts, getProductByHandle, getProductsByHandles } from '@/lib/products'
import { ImageGallery } from '@/components/product/ImageGallery'
import { ProductInfo } from '@/components/product/ProductInfo'
import { FabricDetails } from '@/components/product/FabricDetails'
import { OutfitPairings } from '@/components/product/OutfitPairings'

export async function generateStaticParams() {
  const products = await getAllProducts()
  return products.map((p) => ({ handle: p.handle }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>
}): Promise<Metadata> {
  const { handle } = await params
  const product = await getProductByHandle(handle)
  if (!product) return {}
  return { title: product.name, description: product.shortDescription }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params
  const product = await getProductByHandle(handle)
  if (!product) notFound()
  if (!product.colors.length || !product.sizes.length) notFound()

  const pairings = product.outfitPairingHandles
    ? await getProductsByHandles(product.outfitPairingHandles)
    : []

  const hasPairings = pairings.length > 0

  return (
    <main className="pt-16">
      <div className="flex min-h-screen">
        <div className="flex-[1.2]">
          <ImageGallery product={product} />
        </div>
        <div className="flex-1 sticky top-16 h-fit border-l border-sand px-10 py-12 max-h-[calc(100vh-64px)] overflow-y-auto">
          <ProductInfo product={product} />
        </div>
      </div>

      <div className="border-t border-sand px-8 py-12 flex gap-16">
        <div className={hasPairings ? 'flex-1' : 'w-full max-w-xl'}>
          <FabricDetails fabric={product.fabric} />
        </div>
        {hasPairings && (
          <div className="flex-1">
            <OutfitPairings products={pairings} />
          </div>
        )}
      </div>
    </main>
  )
}
