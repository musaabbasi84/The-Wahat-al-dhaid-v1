/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#075B35',
        leaf: '#087B42',
        gold: '#F5C52B',
        cream: '#F8F7EF',
        charcoal: '#171B18',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        body: ['"Manrope Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces Variable"', 'Georgia', 'serif'],
        arabic: ['"Reem Kufi"', 'serif'],
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        morph: {
          '0%,100%': { borderRadius: '42% 58% 63% 37% / 45% 40% 60% 55%' },
          '50%': { borderRadius: '58% 42% 38% 62% / 55% 60% 40% 45%' },
        },
      },
      animation: { marquee: 'marquee 38s linear infinite', morph: 'morph 12s ease-in-out infinite' },
    },
  },
  plugins: [],
}
