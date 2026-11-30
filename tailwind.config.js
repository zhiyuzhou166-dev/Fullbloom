/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F5EFE6',
        oat: '#DCC8B4',
        milk: '#B8957A',
        rose: '#DDAFAF',
        sage: '#AAB5A0',
        coffee: '#735D4D',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Serif SC"', 'serif'],
        sans: ['Inter', '"Noto Sans SC"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(115, 93, 77, 0.18)',
        card: '0 4px 24px -8px rgba(115, 93, 77, 0.16)',
      },
    },
  },
  plugins: [],
}
