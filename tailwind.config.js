/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        spice: {
          red: '#B22222',
          'red-light': '#D14545',
          'red-dark': '#8B1A1A',
        },
        turmeric: {
          DEFAULT: '#F4B400',
          light: '#FFD24D',
          dark: '#C89B00',
        },
        earth: {
          DEFAULT: '#6B4226',
          light: '#8B5A3C',
          dark: '#4A2D1A',
        },
        // Logo-inspired dark forest green
        fresh: {
          DEFAULT: '#1B6B35',
          light: '#2E7D32',
          dark: '#0F4020',
        },
        cream: '#FFF8F0',
        // Logo gold/olive accent
        gold: {
          DEFAULT: '#B8960C',
          light: '#D4AF37',
          dark: '#8B7000',
        },
        // Deep forest green from logo badge
        forest: {
          DEFAULT: '#1A3D1F',
          light: '#2A5C30',
          dark: '#0D2010',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Montserrat', 'sans-serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        shimmer: 'shimmer 2s linear infinite',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(10deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(27, 61, 31, 0.08)',
        'soft-lg': '0 8px 40px rgba(27, 61, 31, 0.14)',
        'glass': '0 8px 32px rgba(27, 107, 53, 0.08)',
        'gold': '0 4px 20px rgba(184, 150, 12, 0.28)',
      },
      backgroundImage: {
        'gradient-spice': 'linear-gradient(135deg, #B22222 0%, #8B1A1A 100%)',
        'gradient-forest': 'linear-gradient(135deg, #1A3D1F 0%, #0D2010 100%)',
        'gradient-gold': 'linear-gradient(135deg, #B8960C 0%, #D4AF37 100%)',
        'gradient-cream': 'linear-gradient(180deg, #FFF8F0 0%, #FFFFFF 100%)',
      },
    },
  },
  plugins: [],
};
