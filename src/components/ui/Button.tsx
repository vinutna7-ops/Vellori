import { cn } from '@/lib/utils'
import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({ variant = 'primary', size = 'md', className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-sans tracking-wider uppercase transition-all duration-300',
        {
          'bg-espresso text-ivory hover:bg-warm': variant === 'primary',
          'border border-espresso text-espresso hover:bg-espresso hover:text-ivory': variant === 'outline',
          'text-espresso hover:text-warm': variant === 'ghost',
        },
        {
          'text-[0.6rem] px-4 py-2': size === 'sm',
          'text-[0.65rem] px-6 py-3': size === 'md',
          'text-[0.7rem] px-8 py-4': size === 'lg',
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
