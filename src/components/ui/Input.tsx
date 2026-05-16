import { cn } from '@/lib/utils'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export function Input({ label, className, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="font-sans text-[0.6rem] tracking-wider uppercase text-warm">
          {label}
        </label>
      )}
      <input
        className={cn(
          'bg-transparent border-b border-espresso/30 py-2 font-sans text-sm text-espresso placeholder:text-espresso/40 focus:outline-none focus:border-espresso transition-colors',
          className
        )}
        {...props}
      />
    </div>
  )
}
