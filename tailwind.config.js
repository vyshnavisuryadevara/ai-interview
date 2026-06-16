/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef6ff',
          100: '#d9ecff',
          200: '#bcd9ff',
          300: '#8ec0ff',
          400: '#599dff',
          500: '#3377ff',
          600: '#1a4fff',
          700: '#1439f5',
          800: '#172edc',
          900: '#192cb8',
          950: '#121a7a',
        },
        accent: {
          50: '#e6fff8',
          100: '#b3ffeb',
          200: '#66ffd9',
          300: '#00ffcc',
          400: '#00e6b8',
          500: '#00cc9f',
          600: '#00a885',
          700: '#00866a',
          800: '#006c55',
          900: '#005a47',
          950: '#003d30',
        },
        dark: {
          50: '#f0f0f5',
          100: '#d8d8e3',
          200: '#b4b4c7',
          300: '#8585a3',
          400: '#5a5a7d',
          500: '#3d3d5c',
          600: '#2a2a45',
          700: '#1f1f36',
          800: '#18182b',
          900: '#0f0f1a',
          950: '#080810',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient-x': 'gradient-x 15s ease infinite',
        'gradient-y': 'gradient-y 15s ease infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slide-up 0.5s ease-out',
        'slide-down': 'slide-down 0.5s ease-out',
        'fade-in': 'fade-in 0.3s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'gradient-y': {
          '0%, 100%': { backgroundPosition: '50% 0%' },
          '50%': { backgroundPosition: '50% 100%' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 255, 204, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(0, 255, 204, 0.6)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'dark-gradient': 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #0f0f1a 100%)',
      },
    },
  },
  plugins: [],
};
