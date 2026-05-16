import { getFeaturedProducts } from '@/lib/products'
import { Hero } from '@/components/home/Hero'
import { ImageStrip } from '@/components/home/ImageStrip'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { BrandStory } from '@/components/home/BrandStory'
import { Newsletter } from '@/components/home/Newsletter'

export default async function HomePage() {
  const featured = await getFeaturedProducts()

  return (
    <main>
      <Hero />
      <ImageStrip products={featured} />
      <FeaturedProducts products={featured} />
      <BrandStory />
      <Newsletter />
    </main>
  )
}
