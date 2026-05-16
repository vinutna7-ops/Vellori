import { cn } from '@/lib/utils'

interface BadgeProps {
  label: string
  variant?: 'olive' | 'sand' | 'warm'
  className?: string
}

export function Badge({ label, variant = 'olive', className }: BadgeProps) {
  return (
    <span className={cn(
      'inline-block font-sans text-[0.55rem] tracking-wider uppercase px-2 py-0.5',
      {
        'bg-olive text-ivory': variant === 'olive',
        'bg-sand text-warm': variant === 'sand',
        'bg-warm text-ivory': variant === 'warm',
      },
      className
    )}>
      {label}
    </span>
  )
}
