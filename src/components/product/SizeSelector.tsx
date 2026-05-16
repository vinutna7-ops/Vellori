import { cn } from '@/lib/utils'

interface SizeSelectorProps {
  sizes: string[]
  selected: string
  onChange: (size: string) => void
}

export function SizeSelector({ sizes, selected, onChange }: SizeSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">Size</p>
        <button className="font-sans text-[0.55rem] tracking-wider uppercase text-warm/60 hover:text-warm transition-colors">
          Size Guide
        </button>
      </div>
      <div className="flex gap-2 flex-wrap">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onChange(size)}
            aria-pressed={selected === size}
            className={cn(
              'font-sans text-[0.6rem] tracking-wider uppercase border px-3 py-1.5 transition-all duration-200',
              selected === size
                ? 'border-espresso bg-espresso text-ivory'
                : 'border-sand text-warm hover:border-espresso hover:text-espresso'
            )}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  )
}
