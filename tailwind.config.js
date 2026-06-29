/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Brand palette: deep terracotta + warm cream
      colors: {
        terracotta: {
          50: '#fdf4f0',
          100: '#fae6db',
          200: '#f3c8b3',
          300: '#e9a384',
          400: '#dd7b56',
          500: '#cf5b35',
          600: '#b8472a', // primary brand accent
          700: '#993826',
          800: '#7c3024',
          900: '#662a21',
        },
        cream: {
          50: '#fdfaf4',
          100: '#faf3e6', // light page background
          200: '#f3e6cc',
        },
        charcoal: '#231c18', // warm near-black for text
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out forwards',
      },
    },
  },
  plugins: [],
}
