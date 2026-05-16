import { cn } from '@/lib/utils'
import type { Color } from '@/lib/types'

interface ColorSelectorProps {
  colors: Color[]
  selected: Color
  onChange: (color: Color) => void
}

export function ColorSelector({ colors, selected, onChange }: ColorSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">
        Color — {selected.name}
      </p>
      <div className="flex gap-3">
        {colors.map((color) => (
          <button
            key={color.name}
            onClick={() => onChange(color)}
            aria-label={color.name}
            aria-pressed={selected.name === color.name}
            style={{ backgroundColor: color.hex }}
            className={cn(
              'w-5 h-5 rounded-full transition-all duration-200',
              selected.name === color.name
                ? 'ring-2 ring-offset-2 ring-espresso'
                : 'ring-1 ring-gold hover:ring-warm'
            )}
          />
        ))}
      </div>
    </div>
  )
}
