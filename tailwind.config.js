/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        amber: {
          50: '#fff8f0',
          100: '#ffedd6',
          200: '#ffd6a8',
          300: '#ffb870',
          400: '#ff9a42',
          500: '#ff8c3c',
          600: '#e06020',
          700: '#c04810',
          800: '#a03408',
          900: '#802404',
        },
        gold: {
          300: '#f5d87a',
          400: '#e8c96a',
          500: '#d4a840',
          600: '#b88820',
        },
        cinema: {
          void:    '#080810',
          deep:    '#0c0c18',
          surface: '#111120',
          elevated:'#16162a',
          text:    '#f0ecf8',
          muted:   '#9a96b0',
          faint:   '#5a5870',
        },
        cream: '#f5ede0',
      },
      fontFamily: {
        display:  ['Cormorant Garamond', 'Georgia', 'serif'],
        body:     ['DM Sans', 'system-ui', 'sans-serif'],
        heading:  ['Space Grotesk', 'DM Sans', 'sans-serif'],
        mono:     ['Space Mono', 'Courier New', 'monospace'],
        sans:     ['DM Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float':          'float 7s ease-in-out infinite',
        'float-slow':     'float 10s ease-in-out infinite',
        'float-delayed':  'float 8s ease-in-out 3s infinite',
        'pulse-amber':    'pulseAmber 3.5s ease-in-out infinite',
        'gradient-drift': 'gradientDrift 10s ease infinite',
        'spin-slow':      'spin 18s linear infinite',
        'shimmer':        'shimmer 2.5s linear infinite',
        'film-scan':      'filmScan 6s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-18px)' },
        },
        pulseAmber: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%':       { opacity: '0.7',  transform: 'scale(1.06)' },
        },
        gradientDrift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%':       { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        filmScan: {
          '0%':   { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '0% 100%' },
        },
      },
      backdropBlur: {
        xs: '2px',
        '4xl': '80px',
      },
      boxShadow: {
        'amber-sm':  '0 0 15px rgba(255,140,60,0.15)',
        'amber':     '0 0 30px rgba(255,140,60,0.22)',
        'amber-lg':  '0 0 60px rgba(255,140,60,0.30)',
        'amber-xl':  '0 0 100px rgba(255,140,60,0.35)',
        'gold':      '0 0 30px rgba(232,201,106,0.18)',
        'cinematic': '0 30px 80px rgba(0,0,0,0.7), 0 10px 30px rgba(0,0,0,0.5)',
        'glass':     '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)',
        'inner-light': 'inset 0 1px 0 rgba(255,255,255,0.06)',
      },
    },
  },
  plugins: [],
}
