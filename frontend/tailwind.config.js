/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'lab-bg': '#0f172a', // slate-900
        'lab-panel': '#1e293b', // slate-800
        'neon-green': '#10b981', // emerald-500
        'neon-blue': '#3b82f6', // blue-500
        'neon-red': '#ef4444', // red-500
      }
    },
  },
  plugins: [],
}
