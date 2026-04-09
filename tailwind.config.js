/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eefbf6',
          100: '#d7f5e8',
          200: '#b2ead2',
          300: '#82d9b3',
          400: '#48c48f',
          500: '#1ea36f',
          600: '#13855a',
          700: '#126a49',
          800: '#12543b',
          900: '#104531',
        },
      },
      boxShadow: {
        card: '0 10px 30px rgba(15, 23, 42, 0.12)',
      },
    },
  },
  plugins: [],
};
