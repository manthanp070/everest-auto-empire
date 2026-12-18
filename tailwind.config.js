/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fbf7ed',
          100: '#f4e8c8',
          200: '#ead49a',
          300: '#dfbd62',
          400: '#d4a63d',
          500: '#c28d24',
          600: '#a97516',
          700: '#8b5e13',
          800: '#704b14',
          900: '#5b3d14',
        },
        ink: {
          50: '#f6f6f7',
          100: '#ebebef',
          200: '#d6d7e0',
          300: '#b3b5c7',
          400: '#8b8eaa',
          500: '#6d7090',
          600: '#585a78',
          700: '#484a62',
          800: '#3e3f52',
          900: '#1d1e2b',
          950: '#12121c',
        },
      },
    },
  },
  plugins: [],
};
