/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111111',
        coal: '#1c1c1c',
        hazard: '#ffcc00',
        hazardDark: '#e0b400',
      },
      fontFamily: {
        head: ['Oswald', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        hazardStripe:
          'repeating-linear-gradient(45deg, #ffcc00 0 22px, #111111 22px 44px)',
      },
    },
  },
  plugins: [],
}
