/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['IBM Plex Sans', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      colors: {
        medical: {
          50: '#f0f7ff',
          100: '#e0effe',
          500: '#1a6fb5',
          600: '#155d99',
          700: '#0f4a7a',
          900: '#0a2f4d',
        }
      }
    },
  },
  plugins: [],
}
