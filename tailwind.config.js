/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Warm original palette (primary).
        ink: '#171714',
        ivory: '#EDE5D5',
        paper: '#F5F0E6',
        brown: '#A58B68',
        umber: '#6B5436',
        olive: '#65715D',
        moss: '#47523F',
        taupe: '#B8AFA0',
        clay: '#5D564B',
        // Current project aliases, kept so existing class names keep working.
        cream: '#EDE5D5',
        sand: '#A58B68',
        stone: '#B8AFA0',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'Segoe UI', 'sans-serif'],
      },
      minHeight: {
        touch: '48px',
      },
    },
  },
  plugins: [],
}
