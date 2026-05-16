import type { FabricDetail } from '@/lib/types'

export function FabricDetails({ fabric }: { fabric: FabricDetail[] }) {
  return (
    <div>
      <p className="font-sans text-[0.6rem] tracking-widest uppercase text-warm mb-4">
        Fabric & Care
      </p>
      <div className="flex flex-col">
        {fabric.map((row) => (
          <div
            key={row.label}
            className="flex justify-between items-baseline py-2.5 border-b border-sand/50"
          >
            <span className="font-sans text-[0.6rem] tracking-wider uppercase text-warm">
              {row.label}
            </span>
            <span className="font-sans text-xs text-espresso text-right max-w-[60%]">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
