/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f4f7f4',
          100: '#e1e9e1',
          200: '#c5d5c5',
          300: '#9db79d',
          400: '#719571',
          500: '#527852',
          600: '#406040',
          700: '#344e34',
          800: '#2c3f2c',
          900: '#263626',
          950: '#141d14',
        },
        emerald: {
          custom: '#10b981',
        },
        royal: {
          dark: '#0f172a',
          card: 'rgba(255, 255, 255, 0.05)',
        }
      },
      backgroundImage: {
        'sage-gradient': 'linear-gradient(135deg, #141d14 0%, #1a2e1a 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
