'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import type { FilterState } from '@/lib/types'

interface FilterBarProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
  count: number
  availableSizes: string[]
  availableColors: string[]
}

const sortLabels: Record<FilterState['sort'], string> = {
  newest: 'Newest',
  'price-asc': 'Price: Low–High',
  'price-desc': 'Price: High–Low',
  bestsellers: 'Bestsellers',
}

export function FilterBar({ filters, onChange, count, availableSizes, availableColors }: FilterBarProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpenDropdown(null)
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  function toggle(name: string) {
    setOpenDropdown((prev) => (prev === name ? null : name))
  }

  function setCategory(cat: FilterState['category']) {
    onChange({ ...filters, category: cat })
  }

  function toggleSize(size: string) {
    const sizes = filters.sizes.includes(size)
      ? filters.sizes.filter((s) => s !== size)
      : [...filters.sizes, size]
    onChange({ ...filters, sizes })
  }

  function toggleColor(color: string) {
    const colors = filters.colors.includes(color)
      ? filters.colors.filter((c) => c !== color)
      : [...filters.colors, color]
    onChange({ ...filters, colors })
  }

  function setSort(sort: FilterState['sort']) {
    onChange({ ...filters, sort })
    setOpenDropdown(null)
  }

  const categories = [
    { value: 'all' as const, label: 'All' },
    { value: 'women' as const, label: 'Women' },
    { value: 'men' as const, label: 'Men' },
    { value: 'kids' as const, label: 'Kids' },
  ]

  return (
    <div ref={barRef} className="sticky top-[57px] z-30 bg-ivory border-b border-sand">
      <div className="flex items-center gap-8 px-8 py-3">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setCategory(cat.value)}
            className={cn(
              'font-sans text-[0.6rem] tracking-widest uppercase pb-0.5 transition-colors',
              filters.category === cat.value
                ? 'text-espresso border-b border-espresso'
                : 'text-warm hover:text-espresso'
            )}
          >
            {cat.label}
          </button>
        ))}

        <div className="ml-auto flex items-center gap-6">
          {/* Size */}
          <div className="relative">
            <button
              onClick={() => toggle('size')}
              aria-expanded={openDropdown === 'size'}
              aria-haspopup="listbox"
              className={cn(
                'font-sans text-[0.6rem] tracking-widest uppercase transition-colors',
                filters.sizes.length > 0 ? 'text-espresso' : 'text-warm hover:text-espresso'
              )}
            >
              Size{filters.sizes.length > 0 ? ` (${filters.sizes.length})` : ''} ↓
            </button>
            {openDropdown === 'size' && (
              <div role="listbox" className="absolute right-0 top-full mt-2 bg-ivory border border-sand p-4 flex flex-wrap gap-2 w-44 z-40 shadow-sm">
                {availableSizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => toggleSize(s)}
                    className={cn(
                      'font-sans text-[0.6rem] tracking-wider uppercase border px-2 py-1 transition-colors',
                      filters.sizes.includes(s)
                        ? 'border-espresso text-espresso'
                        : 'border-sand text-warm hover:border-espresso hover:text-espresso'
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Color */}
          <div className="relative">
            <button
              onClick={() => toggle('color')}
              aria-expanded={openDropdown === 'color'}
              aria-haspopup="listbox"
              className={cn(
                'font-sans text-[0.6rem] tracking-widest uppercase transition-colors',
                filters.colors.length > 0 ? 'text-espresso' : 'text-warm hover:text-espresso'
              )}
            >
              Color{filters.colors.length > 0 ? ` (${filters.colors.length})` : ''} ↓
            </button>
            {openDropdown === 'color' && (
              <div role="listbox" className="absolute right-0 top-full mt-2 bg-ivory border border-sand p-4 flex flex-col gap-2 w-44 z-40 shadow-sm max-h-60 overflow-y-auto">
                {availableColors.map((c) => (
                  <button
                    key={c}
                    onClick={() => toggleColor(c)}
                    className={cn(
                      'font-sans text-left text-[0.6rem] tracking-wider uppercase transition-colors',
                      filters.colors.includes(c) ? 'text-espresso' : 'text-warm hover:text-espresso'
                    )}
                  >
                    {filters.colors.includes(c) ? '✓ ' : ''}{c}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Price */}
          <div className="relative">
            <button
              onClick={() => toggle('price')}
              aria-expanded={openDropdown === 'price'}
              aria-haspopup="listbox"
              className="font-sans text-[0.6rem] tracking-widest uppercase text-warm hover:text-espresso transition-colors"
            >
              Price ↓
            </button>
            {openDropdown === 'price' && (
              <div role="listbox" className="absolute right-0 top-full mt-2 bg-ivory border border-sand p-4 w-52 z-40 shadow-sm">
                <div className="flex gap-4 items-end">
                  <div className="flex flex-col gap-1 flex-1">
                    <label htmlFor="price-min" className="font-sans text-[0.55rem] tracking-wider uppercase text-warm">Min</label>
                    <input
                      id="price-min"
                      type="number"
                      value={filters.minPrice || ''}
                      onChange={(e) => onChange({ ...filters, minPrice: Number(e.target.value) || 0 })}
                      placeholder="0"
                      className="border-b border-sand bg-transparent py-1 font-sans text-xs text-espresso placeholder:text-warm/40 focus:outline-none focus:border-espresso w-full transition-colors"
                    />
                  </div>
                  <span className="text-warm text-sm pb-1">–</span>
                  <div className="flex flex-col gap-1 flex-1">
                    <label htmlFor="price-max" className="font-sans text-[0.55rem] tracking-wider uppercase text-warm">Max</label>
                    <input
                      id="price-max"
                      type="number"
                      value={filters.maxPrice >= 9999 ? '' : filters.maxPrice}
                      onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) || 9999 })}
                      placeholder="999"
                      className="border-b border-sand bg-transparent py-1 font-sans text-xs text-espresso placeholder:text-warm/40 focus:outline-none focus:border-espresso w-full transition-colors"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sort */}
          <div className="relative">
            <button
              onClick={() => toggle('sort')}
              aria-expanded={openDropdown === 'sort'}
              aria-haspopup="listbox"
              className="font-sans text-[0.6rem] tracking-widest uppercase text-warm hover:text-espresso transition-colors"
            >
              {sortLabels[filters.sort]} ↓
            </button>
            {openDropdown === 'sort' && (
              <div role="listbox" className="absolute right-0 top-full mt-2 bg-ivory border border-sand py-2 w-48 z-40 shadow-sm">
                {(Object.entries(sortLabels) as [FilterState['sort'], string][]).map(([value, label]) => (
                  <button
                    key={value}
                    onClick={() => setSort(value)}
                    className={cn(
                      'w-full text-left font-sans text-[0.6rem] tracking-widest uppercase px-4 py-2 transition-colors',
                      filters.sort === value ? 'text-espresso' : 'text-warm hover:text-espresso'
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="px-8 pb-2">
        <span className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">
          {count} piece{count !== 1 ? 's' : ''}
        </span>
      </div>
    </div>
  )
}
