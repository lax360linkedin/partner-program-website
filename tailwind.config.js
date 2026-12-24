/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#070D1B',
          900: '#0B1428',
          800: '#12203E',
          700: '#1A2E56',
          600: '#254175',
        },
        ivory: {
          50: '#FCFBF8',
          100: '#F7F4EE',
          200: '#EDE7DB',
          300: '#DDD4C3',
        },
        champagne: {
          300: '#E5CFA0',
          400: '#D4B475',
          500: '#C49A4E',
          600: '#A67E35',
        },
        charcoal: {
          950: '#0F1115',
          900: '#161920',
          800: '#20242E',
          700: '#2F3542',
        },
        brand: {
          royal: '#0A1C96',
          crimson: '#9E1418',
        },
        teal: {
          950: '#071F21',
          900: '#0B2E31',
          800: '#114347',
        },
        indigo: {
          950: '#100E2B',
          900: '#1A1742',
        },
        emerald: {
          950: '#07221B',
          900: '#0D352B',
        },
        burgundy: {
          950: '#230C14',
          900: '#3B1321',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        editorial: '0 24px 60px -20px rgba(7, 13, 27, 0.22)',
        'editorial-dark': '0 24px 60px -20px rgba(0, 0, 0, 0.55)',
      },
    },
  },
  plugins: [],
};
