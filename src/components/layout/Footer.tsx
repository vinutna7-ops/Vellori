import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-sand px-8 py-6">
      <div className="flex items-center justify-between">
        <span className="font-sans text-[0.6rem] tracking-widest uppercase text-warm">
          © {new Date().getFullYear()} Vellori
        </span>
        <span className="font-serif text-lg font-light tracking-[0.35em] text-espresso">
          VELLORI
        </span>
        <div className="flex gap-6">
          {['Instagram', 'Returns', 'Contact'].map((label) => (
            <Link
              key={label}
              href="#"
              className="font-sans text-[0.6rem] tracking-widest uppercase text-warm hover:text-espresso transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
