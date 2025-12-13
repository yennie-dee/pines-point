/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'teal-dark': '#1a3a3a',
        'teal-darker': '#0f2a2a',
        'gold': '#C8A661',
        'gold-light': '#d4b87a',
        'orange': '#ff6b35',
      },
    },
  },
  plugins: [],
}

