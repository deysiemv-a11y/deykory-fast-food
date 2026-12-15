/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          carbon: '#111111',
          surface: '#1C1A19',
          card: '#242120',
          red: '#E11D2E',
          redDark: '#B91523',
          gold: '#F59E0B',
          cream: '#FFF8EE',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
