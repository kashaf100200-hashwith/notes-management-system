/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          violet: '#8B5CF6',
          cyan: '#06B6D4',
          blue: '#3B82F6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
        'hero-dark':
          'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(139,92,246,0.22), transparent), radial-gradient(ellipse 60% 50% at 90% 10%, rgba(6,182,212,0.18), transparent), linear-gradient(180deg, #0F172A 0%, #1E1B4B 55%, #312E81 100%)',
        'hero-light':
          'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(139,92,246,0.16), transparent), radial-gradient(ellipse 60% 50% at 90% 10%, rgba(6,182,212,0.14), transparent), linear-gradient(180deg, #F8FAFC 0%, #EEF2FF 55%, #E0E7FF 100%)',
      },
      boxShadow: {
        glow: '0 0 24px -2px rgba(139,92,246,0.55), 0 0 60px -10px rgba(59,130,246,0.35)',
        'glow-cyan': '0 0 24px -2px rgba(6,182,212,0.55)',
        'glow-sm': '0 0 14px -2px rgba(139,92,246,0.5)',
        glass: '0 8px 32px -8px rgba(0,0,0,0.45)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'float-slow': {
          '0%,100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-24px) translateX(12px)' },
        },
        'pulse-soft': {
          '0%,100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out forwards',
        shimmer: 'shimmer 1.6s infinite',
        'float-slow': 'float-slow 14s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
