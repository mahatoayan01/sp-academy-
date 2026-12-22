/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        peacock: {
          950: '#072427',
          900: '#0B3B3C',
          800: '#0F4C4D',
          700: '#166065',
          600: '#1D747A',
          100: '#E3EFEF',
          50: '#F1F7F7',
        },
        gold: {
          600: '#A67F38',
          500: '#C6A15B',
          400: '#D8B979',
          300: '#E5CFA0',
          100: '#F6EEDC',
        },
        porcelain: {
          50: '#FDFBF8',
          100: '#FAF6F0',
          200: '#F2ECE1',
          300: '#E5DAC8',
        },
        ink: {
          900: '#102426',
          700: '#2E4749',
          500: '#566E70',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        atelier: '0 24px 60px -24px rgba(11, 59, 60, 0.22)',
        card: '0 12px 32px -18px rgba(11, 59, 60, 0.16)',
        gold: '0 14px 36px -14px rgba(198, 161, 91, 0.45)',
      },
    },
  },
  plugins: [],
};
