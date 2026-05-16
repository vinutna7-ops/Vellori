'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (email.trim()) setSubmitted(true)
  }

  return (
    <section aria-labelledby="newsletter-heading" className="bg-sand px-8 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center gap-4 text-center max-w-md mx-auto"
      >
        <p id="newsletter-heading" className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">
          Stay in the current
        </p>
        <p className="font-serif font-light text-xl text-espresso">
          New arrivals, early access, and stories from the coast.
        </p>
        {submitted ? (
          <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm mt-2">
            Thank you — you&apos;re in.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex w-full mt-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              aria-label="Email address"
              className="flex-1 bg-transparent border border-warm/40 border-r-0 px-4 py-3 font-sans text-xs text-espresso placeholder:text-warm/50 focus:outline-none focus:border-warm transition-colors"
            />
            <Button type="submit" size="sm">Join</Button>
          </form>
        )}
      </motion.div>
    </section>
  )
}
