/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Plus Jakarta Sans', 'Inter', 'ui-sans-serif']
      },
      colors: {
        ink: '#0B1020',
        midnight: '#08111F',
        violet: '#6D5DFB',
        orchid: '#B15CFF',
        mint: '#2DD4BF',
        coral: '#FF6B6B',
        champagne: '#F4C95D',
        cloud: '#F7F8FB',
        graphite: '#1D2433'
      },
      boxShadow: {
        glow: '0 24px 80px rgba(109, 93, 251, 0.25)',
        soft: '0 18px 60px rgba(15, 23, 42, 0.10)'
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 1.4s linear infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-700px 0' },
          '100%': { backgroundPosition: '700px 0' }
        }
      }
    }
  },
  plugins: []
};
