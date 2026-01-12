/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          purple: '#8B5CF6',
          teal: '#14B8A6',
          dark: '#0F172A',
        },
      },
      backgroundImage: {
        'gradient-purple-teal': 'linear-gradient(135deg, #8B5CF6 0%, #14B8A6 100%)',
      },
    },
  },
  plugins: [],
}

