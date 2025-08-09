/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./*.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#2563EB',
        'primary-focus': '#1D4ED8',
        'secondary': '#475569',
        'background': '#F1F5F9',
        'surface': '#FFFFFF',
        'on-surface': '#1E293B',
        'success': '#22C55E',
        'danger': '#EF4444',
        'warning': '#F59E0B',
      },
    },
  },
  plugins: [],
}