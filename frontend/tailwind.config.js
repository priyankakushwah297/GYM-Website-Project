/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './public/index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        kiaan: {
          black: '#0A0A0A',
          charcoal: '#1C1C1C',
          gold: '#D4AF37',
          'gold-dark': '#8C6A16',
          ivory: '#F5F1E6',
          silver: '#A6A6A6',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', '"Oswald"', 'sans-serif'],
        heading: ['"Oswald"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 28px rgba(212, 175, 55, 0.35)',
        'gold-soft': '0 12px 40px -12px rgba(212, 175, 55, 0.22)',
        'card-dark': '0 24px 50px -20px rgba(0, 0, 0, 0.85)',
      },
      backgroundImage: {
        'gold-gradient':
          'linear-gradient(135deg, #F5F1E6 0%, #D4AF37 35%, #8C6A16 100%)',
        'gold-sheen':
          'linear-gradient(90deg, transparent 0%, rgba(212, 175, 55, 0.45) 50%, transparent 100%)',
      },
    },
  },
  plugins: [],
};
