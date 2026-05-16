import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F5F0E8',
        sand: '#E8DCC8',
        gold: '#C8B89A',
        warm: '#8B7355',
        espresso: '#3A3028',
        olive: '#6B8B6B',
        ocean: '#4A6A8A',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-jost)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.35em',
        wider: '0.2em',
      },
    },
  },
  plugins: [],
}

export default config
