/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#FFFDF9',
          100: '#FFF9ED',
          200: '#FFF2DB',
          300: '#FFE5BE',
        },
        vermillion: {
          500: '#EF4444',
          600: '#DC2626',
          700: '#C82D1C',
          800: '#991B1B',
        },
        saffron: {
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
        },
        amberGold: {
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
        },
        charcoalMaroon: '#1A0808',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 30s linear infinite',
        'spin-zodiac': 'spin 60s linear infinite',
        'spin-zodiac-reverse': 'spinReverse 90s linear infinite',
        'marquee': 'marquee 28s linear infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        spinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.88', transform: 'scale(1.02)' },
        }
      }
    },
  },
  plugins: [],
}
