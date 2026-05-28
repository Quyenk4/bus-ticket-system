/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00468B',
          dark: '#003366',
          light: '#E6EEF5',
        },
        secondary: {
          DEFAULT: '#FFD700',
          dark: '#B8860B',
          light: '#FFF8E1',
        },
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'Inter', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
