/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: 'var(--bg-deep)',
          900: 'var(--bg-deep)',
          800: 'var(--bg-purple)',
          700: 'var(--bg-purple-elevated)',
        },
        gold: {
          300: 'var(--gold-bright)',
          400: 'var(--gold)',
          500: 'var(--gold)',
          600: 'var(--gold-dim)',
        },
        cream: {
          100: 'var(--text-body)',
          200: 'var(--text-muted)',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Sans Devanagari"', 'Georgia', 'serif'],
        sans: ['Inter', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 30s linear infinite',
        'spin-zodiac': 'spin 24s linear infinite',
        'marquee': 'marquee 28s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
