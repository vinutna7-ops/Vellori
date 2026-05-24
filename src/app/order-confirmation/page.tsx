'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { formatPrice } from '@/lib/utils'
import type { Order } from '@/lib/types'

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="pt-20 min-h-screen bg-ivory" />}>
      <OrderConfirmationContent />
    </Suspense>
  )
}

function OrderConfirmationContent() {
  const params = useSearchParams()
  const id = params.get('id')
  const [order, setOrder] = useState<Order | null>(null)

  useEffect(() => {
    if (!id) return
    const raw = localStorage.getItem(`order-${id}`)
    if (raw) setOrder(JSON.parse(raw))
  }, [id])

  if (!order) {
    return (
      <main className="pt-20 min-h-screen bg-ivory flex items-center justify-center">
        <div className="text-center">
          <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm mb-4">Order not found</p>
          <Link href="/shop" className="font-sans text-[0.6rem] tracking-widest uppercase text-espresso border-b border-espresso pb-0.5 hover:text-warm hover:border-warm transition-colors">
            Shop Now
          </Link>
        </div>
      </main>
    )
  }

  const { shipping } = order

  return (
    <main className="pt-20 min-h-screen bg-ivory">
      <div className="max-w-2xl mx-auto px-6 py-16 text-center">
        {/* Checkmark */}
        <div className="w-14 h-14 border border-espresso rounded-full flex items-center justify-center mx-auto mb-8">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-espresso">
            <path d="M4 10l4.5 4.5L16 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm mb-2">Order Confirmed</p>
        <h1 className="font-serif text-4xl font-light text-espresso mb-3">Thank You</h1>
        <p className="font-serif italic font-light text-warm mb-2">
          {shipping.firstName} {shipping.lastName}
        </p>
        <p className="font-sans text-[0.55rem] tracking-wider uppercase text-warm mb-1">Order {order.id}</p>
        <p className="font-sans text-[0.55rem] tracking-wider text-warm mb-12">
          Confirmation sent to {shipping.email}
        </p>

        {/* Items */}
        <div className="border border-sand p-8 text-left mb-8">
          <h2 className="font-sans text-[0.6rem] tracking-widest uppercase text-espresso mb-6 pb-3 border-b border-sand">
            Your Order
          </h2>
          <ul className="flex flex-col gap-5 mb-6">
            {order.items.map(item => (
              <li key={`${item.product.id}-${item.size}`} className="flex gap-4">
                <div className="relative w-16 flex-shrink-0 aspect-[3/4]">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div className="flex-1 flex flex-col gap-1">
                  <p className="font-serif text-sm font-light text-espresso leading-snug">{item.product.name}</p>
                  <p className="font-sans text-[0.55rem] tracking-wider uppercase text-warm">
                    {item.size} · {item.color.name} · Qty {item.quantity}
                  </p>
                  <p className="font-sans text-xs text-espresso">{formatPrice(item.product.price * item.quantity)}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-2 border-t border-sand pt-4">
            <div className="flex justify-between">
              <span className="font-sans text-[0.6rem] tracking-wider uppercase text-warm">Subtotal</span>
              <span className="font-sans text-xs text-espresso">{formatPrice(order.total)}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-sans text-[0.6rem] tracking-wider uppercase text-warm">Shipping</span>
              <span className="font-sans text-xs text-espresso">{order.total >= 250 ? 'Free' : formatPrice(18)}</span>
            </div>
            <div className="flex justify-between mt-2 pt-3 border-t border-sand">
              <span className="font-sans text-[0.6rem] tracking-widest uppercase text-espresso">Total</span>
              <span className="font-sans text-sm font-medium text-espresso">
                {formatPrice(order.total + (order.total >= 250 ? 0 : 18))}
              </span>
            </div>
          </div>
        </div>

        {/* Shipping address */}
        <div className="border border-sand p-8 text-left mb-12">
          <h2 className="font-sans text-[0.6rem] tracking-widest uppercase text-espresso mb-4 pb-3 border-b border-sand">
            Shipping To
          </h2>
          <p className="font-serif font-light text-espresso text-sm leading-relaxed">
            {shipping.firstName} {shipping.lastName}<br />
            {shipping.address}<br />
            {shipping.city}, {shipping.state} {shipping.zip}<br />
            {shipping.country}
          </p>
        </div>

        <p className="font-serif italic font-light text-warm text-sm mb-8">
          Your pieces are being carefully prepared and will arrive within 5–7 business days.
        </p>

        <Link
          href="/shop"
          className="inline-block font-sans text-[0.6rem] tracking-widest uppercase text-espresso border-b border-espresso pb-0.5 hover:text-warm hover:border-warm transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </main>
  )
}
