/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#EAF1EE',
          100: '#D2E3DC',
          200: '#A7C7B8',
          300: '#74A691',
          400: '#4A8469',
          500: '#2E6A4F',
          600: '#1F5340',
          700: '#12322B',
          800: '#0C2520',
          900: '#081815',
        },
        cream: {
          50: '#FBFAF4',
          100: '#F6F2E4',
          200: '#F3E9D7',
          300: '#EADFC2',
          400: '#DCC9A0',
          500: '#C9B07C',
        },
        spice: {
          400: '#E2574A',
          500: '#C0392B',
          600: '#A52A1E',
          700: '#8B1F15',
        },
        gold: {
          400: '#F4B400',
          500: '#E0A100',
          600: '#C28A00',
        },
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.2em',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'scale(1.05)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        marquee: 'marquee 22s linear infinite',
        fadeUp: 'fadeUp 0.7s ease-out both',
        slideIn: 'slideIn 1s ease-out both',
      },
    },
  },
  plugins: [],
};
