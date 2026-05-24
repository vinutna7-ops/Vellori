'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/hooks/useCart'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/lib/utils'
import type { ShippingInfo, Order } from '@/lib/types'

const EMPTY: ShippingInfo = {
  firstName: '', lastName: '', email: '', phone: '',
  address: '', city: '', state: '', zip: '', country: 'United States',
}

export default function CheckoutPage() {
  const router = useRouter()
  const { items, total, clearCart } = useCart()
  const [shipping, setShipping] = useState<ShippingInfo>(EMPTY)
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '' })
  const [placing, setPlacing] = useState(false)
  const [errors, setErrors] = useState<Partial<ShippingInfo & typeof card>>({})

  useEffect(() => {
    if (items.length === 0 && !placing) router.replace('/shop')
  }, [items.length, placing, router])

  function set(field: keyof ShippingInfo, value: string) {
    setShipping(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  function setCardField(field: keyof typeof card, value: string) {
    if (field === 'number') value = value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
    if (field === 'expiry') value = value.replace(/\D/g, '').slice(0, 4).replace(/^(\d{2})(\d)/, '$1/$2')
    if (field === 'cvv') value = value.replace(/\D/g, '').slice(0, 4)
    setCard(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  function validate() {
    const e: Record<string, string> = {}
    const required: (keyof ShippingInfo)[] = ['firstName', 'lastName', 'email', 'address', 'city', 'state', 'zip']
    for (const k of required) if (!shipping[k].trim()) e[k] = 'Required'
    if (shipping.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email)) e.email = 'Invalid email'
    if (!card.number || card.number.replace(/\s/g, '').length < 16) e.number = 'Required'
    if (!card.expiry || card.expiry.length < 5) e.expiry = 'Required'
    if (!card.cvv || card.cvv.length < 3) e.cvv = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handlePlaceOrder() {
    if (!validate()) return
    setPlacing(true)
    await new Promise(r => setTimeout(r, 900))
    const order: Order = {
      id: `VL-${Date.now().toString(36).toUpperCase()}`,
      items,
      total,
      shipping,
      createdAt: new Date().toISOString(),
    }
    localStorage.setItem(`order-${order.id}`, JSON.stringify(order))
    fetch('/api/send-confirmation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    }).catch(() => {})
    clearCart()
    router.push(`/order-confirmation?id=${order.id}`)
  }

  const shipping_total = total >= 250 ? 0 : 18
  const grand_total = total + shipping_total

  return (
    <main className="pt-20 min-h-screen bg-ivory">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <Link href="/shop" className="inline-block font-sans text-[0.6rem] tracking-widest uppercase text-warm hover:text-espresso transition-colors mb-10">
          ← Continue Shopping
        </Link>

        <h1 className="font-serif text-4xl font-light text-espresso mb-12">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16">
          {/* Left — forms */}
          <div className="flex flex-col gap-10">
            {/* Shipping */}
            <section>
              <h2 className="font-sans text-[0.6rem] tracking-widest uppercase text-espresso mb-6 pb-3 border-b border-sand">
                Shipping Information
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <Field label="First Name" error={errors.firstName}>
                  <input value={shipping.firstName} onChange={e => set('firstName', e.target.value)} className={inputCls(errors.firstName)} />
                </Field>
                <Field label="Last Name" error={errors.lastName}>
                  <input value={shipping.lastName} onChange={e => set('lastName', e.target.value)} className={inputCls(errors.lastName)} />
                </Field>
                <Field label="Email" error={errors.email} className="col-span-2">
                  <input type="email" value={shipping.email} onChange={e => set('email', e.target.value)} className={inputCls(errors.email)} />
                </Field>
                <Field label="Phone" error={errors.phone} className="col-span-2">
                  <input type="tel" value={shipping.phone} onChange={e => set('phone', e.target.value)} className={inputCls(errors.phone)} />
                </Field>
                <Field label="Street Address" error={errors.address} className="col-span-2">
                  <input value={shipping.address} onChange={e => set('address', e.target.value)} className={inputCls(errors.address)} />
                </Field>
                <Field label="City" error={errors.city}>
                  <input value={shipping.city} onChange={e => set('city', e.target.value)} className={inputCls(errors.city)} />
                </Field>
                <Field label="State" error={errors.state}>
                  <input value={shipping.state} onChange={e => set('state', e.target.value)} className={inputCls(errors.state)} />
                </Field>
                <Field label="ZIP Code" error={errors.zip}>
                  <input value={shipping.zip} onChange={e => set('zip', e.target.value)} className={inputCls(errors.zip)} />
                </Field>
                <Field label="Country" error={errors.country}>
                  <select value={shipping.country} onChange={e => set('country', e.target.value)} className={inputCls(errors.country)}>
                    {['United States', 'Canada', 'United Kingdom', 'Australia', 'France', 'Germany', 'India', 'Other'].map(c => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </Field>
              </div>
            </section>

            {/* Payment */}
            <section>
              <h2 className="font-sans text-[0.6rem] tracking-widest uppercase text-espresso mb-6 pb-3 border-b border-sand">
                Payment
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Card Number" error={errors.number} className="col-span-2">
                  <input
                    value={card.number}
                    onChange={e => setCardField('number', e.target.value)}
                    placeholder="•••• •••• •••• ••••"
                    className={inputCls(errors.number)}
                  />
                </Field>
                <Field label="Expiry" error={errors.expiry}>
                  <input
                    value={card.expiry}
                    onChange={e => setCardField('expiry', e.target.value)}
                    placeholder="MM/YY"
                    className={inputCls(errors.expiry)}
                  />
                </Field>
                <Field label="CVV" error={errors.cvv}>
                  <input
                    value={card.cvv}
                    onChange={e => setCardField('cvv', e.target.value)}
                    placeholder="•••"
                    className={inputCls(errors.cvv)}
                  />
                </Field>
              </div>
              <p className="font-sans text-[0.55rem] tracking-wider uppercase text-warm mt-4">
                This is a demo — no real charges will be made.
              </p>
            </section>

            <Button size="lg" onClick={handlePlaceOrder} disabled={placing} className="w-full">
              {placing ? 'Placing Order…' : 'Place Order'}
            </Button>
          </div>

          {/* Right — order summary */}
          <aside className="bg-sand/30 border border-sand p-8 h-fit sticky top-24">
            <h2 className="font-sans text-[0.6rem] tracking-widest uppercase text-espresso mb-6 pb-3 border-b border-sand">
              Order Summary
            </h2>

            <ul className="flex flex-col gap-5 mb-6">
              {items.map(item => (
                <li key={`${item.product.id}-${item.size}`} className="flex gap-4">
                  <div className="relative w-14 flex-shrink-0 aspect-[3/4]">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div className="flex-1 flex flex-col gap-0.5">
                    <p className="font-serif text-sm font-light text-espresso leading-snug">{item.product.name}</p>
                    <p className="font-sans text-[0.55rem] tracking-wider uppercase text-warm">
                      {item.size} · {item.color.name} · Qty {item.quantity}
                    </p>
                    <p className="font-sans text-xs text-espresso mt-auto">{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-2 border-t border-sand pt-4">
              <div className="flex justify-between">
                <span className="font-sans text-[0.6rem] tracking-wider uppercase text-warm">Subtotal</span>
                <span className="font-sans text-xs text-espresso">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-[0.6rem] tracking-wider uppercase text-warm">Shipping</span>
                <span className="font-sans text-xs text-espresso">
                  {shipping_total === 0 ? 'Free' : formatPrice(shipping_total)}
                </span>
              </div>
              {shipping_total > 0 && (
                <p className="font-sans text-[0.55rem] text-warm">Free on orders over $250</p>
              )}
              <div className="flex justify-between mt-2 pt-3 border-t border-sand">
                <span className="font-sans text-[0.6rem] tracking-widest uppercase text-espresso">Total</span>
                <span className="font-sans text-sm font-medium text-espresso">{formatPrice(grand_total)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}

function inputCls(error?: string) {
  return `w-full bg-ivory border ${error ? 'border-red-400' : 'border-sand'} px-3 py-2.5 font-sans text-xs text-espresso placeholder:text-warm/50 focus:outline-none focus:border-warm transition-colors`
}

function Field({
  label, error, children, className,
}: {
  label: string; error?: string; children: React.ReactNode; className?: string
}) {
  return (
    <div className={className}>
      <label className="block font-sans text-[0.55rem] tracking-wider uppercase text-warm mb-1.5">{label}</label>
      {children}
      {error && <p className="font-sans text-[0.55rem] text-red-500 mt-1">{error}</p>}
    </div>
  )
}
