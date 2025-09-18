/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // ✅ เปิด Dark Mode ด้วย class
  content: [
    './components/**/*.{vue,js,ts}',
    './pages/**/*.{vue,js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
