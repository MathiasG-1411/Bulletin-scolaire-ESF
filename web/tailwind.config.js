/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0a7ea4',
        success: '#22C55E',
        warning: '#EAB308',
        error: '#EF4444',
        'status-a': '#22C55E',
        'status-va': '#EAB308',
        'status-na': '#EF4444',
        'status-ne': '#9CA3AF',
        'status-abs': '#F5F5F5',
      },
    },
  },
  plugins: [],
}
