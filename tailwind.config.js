/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        white: '#26301E',
        ink: {
          950: '#FAF9F5',
          900: '#F4F1E9',
          850: '#EEEADF',
          800: '#E4E0D4',
          700: '#D4CFBF',
        },
        olive: {
          300: '#7D895D',
          400: '#596841',
          500: '#465333',
          600: '#384328',
          700: '#26301E',
        },
        gold: {
          300: '#D8BD7A',
          400: '#C6A45A',
          500: '#A9853B',
        },
        accent: {
          300: '#7D895D',
          400: '#465333',
          500: '#26301E',
        },
        ice: {
          300: '#D8BD7A',
          400: '#C6A45A',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(0.8)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'spin-slow': 'spin-slow 22s linear infinite',
        'fade-up': 'fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
