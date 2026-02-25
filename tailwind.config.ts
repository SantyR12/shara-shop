import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory:    '#FDFAF5',
        cream:    '#F4EFE4',
        sand:     '#E5D9C3',
        navy:     '#1C2B4A',
        'navy-light': '#2A3D6B',
        olive:    '#4B5240',
        gold:     '#B8986A',
        'gold-light': '#D4B896',
        'gold-pale':  '#EAD9BC',
        dark:     '#0F1825',
        muted:    '#7A7265',
        'muted-light': '#A89E91',
        border:   '#DDD5C3',
        'border-light': '#EDE6D8',
      },
      fontFamily: {
        cormorant: ['Cormorant Garamond', 'serif'],
        jost:      ['Jost', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
        widest3: '0.45em',
      },
    },
  },
  plugins: [],
}

export default config
