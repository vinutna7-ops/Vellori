'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/hooks/useCart'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/lib/utils'

export function CartDrawer() {
  const { items, isOpen, total, itemCount, closeDrawer, removeItem, updateQuantity } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            aria-hidden="true"
            className="fixed inset-0 bg-espresso/20 z-40"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="fixed top-0 right-0 h-full w-80 bg-ivory z-50 flex flex-col shadow-xl"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-sand">
              <span className="font-sans text-[0.6rem] tracking-widest uppercase text-espresso">
                Your Bag{itemCount > 0 ? ` (${itemCount})` : ''}
              </span>
              <button
                onClick={closeDrawer}
                aria-label="Close cart"
                className="text-warm hover:text-espresso transition-colors text-xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center gap-5 text-center">
                  <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">
                    Your bag is empty.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeDrawer}
                    className="font-sans text-[0.6rem] tracking-widest uppercase text-espresso border-b border-espresso pb-0.5 hover:text-warm hover:border-warm transition-colors"
                  >
                    Continue Shopping
                  </Link>
                </div>
              ) : (
                <ul className="flex flex-col gap-6">
                  {items.map((item) => (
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
                        <p className="font-serif text-sm font-light text-espresso leading-snug">
                          {item.product.name}
                        </p>
                        <p className="font-sans text-[0.55rem] tracking-wider uppercase text-warm">
                          {item.size} · {item.color.name}
                        </p>
                        <p className="font-sans text-xs text-espresso">
                          {formatPrice(item.product.price)}
                        </p>
                        <div className="flex items-center gap-3 mt-1">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                            className="font-sans text-warm hover:text-espresso transition-colors"
                          >
                            −
                          </button>
                          <span className="font-sans text-xs text-espresso w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                            className="font-sans text-warm hover:text-espresso transition-colors"
                          >
                            +
                          </button>
                          <button
                            onClick={() => removeItem(item.product.id, item.size)}
                            className="font-sans text-[0.55rem] tracking-wider uppercase text-warm hover:text-espresso transition-colors ml-auto"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-sand flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <span className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">Total</span>
                  <span className="font-sans text-sm text-espresso">{formatPrice(total)}</span>
                </div>
                <Link href="/checkout" onClick={closeDrawer} className="block">
                  <Button size="lg" className="w-full">Checkout</Button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
