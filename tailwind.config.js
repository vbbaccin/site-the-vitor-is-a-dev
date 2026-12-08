/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dark: {
          50: '#eef4f7',
          100: '#dce7ed',
          200: '#b8cdd8',
          300: '#93b1c0',
          400: '#6b90a4',
          500: '#4f7488',
          600: '#355566',
          700: '#213b49',
          800: '#152935',
          900: '#0d1c26',
          950: '#07111a',
        },
        neon: {
          green: '#5fd3bf',
          emerald: '#3cb9ab',
          lime: '#f3b25e',
        },
        border: 'rgba(124, 161, 179, 0.18)',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 18px 60px rgba(95, 211, 191, 0.18)',
      },
      keyframes: {
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(24px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
      },
    },
  },
  plugins: [],
}
