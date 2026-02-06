/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        'sage': '#A8B7A3',
        'terracotta': '#D68C78',
        'warm-gray': '#EAE7E1',
        'hub-bg': '#F8F7F4',
        'sidebar-bg': '#2C2C2E',
        'accent-blue': '#4A90E2',
      }
    },
  },
  plugins: [],
}
