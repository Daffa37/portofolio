/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './resources/**/*.blade.php',
    './resources/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: '#0D0B1F',
        surface: '#171533',
        surface2: '#211D45',
        violet: {
          DEFAULT: '#8B5CF6',
          light: '#A78BFA',
        },
        pink: {
          DEFAULT: '#F472B6',
        },
        cyan: {
          DEFAULT: '#22D3EE',
        },
        amber: {
          DEFAULT: '#FBBF24',
        },
        ivory: '#F4F1FF',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grad-main': 'linear-gradient(135deg, #8B5CF6 0%, #F472B6 50%, #FBBF24 100%)',
        'grad-soft': 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(244,114,182,0.15) 50%, rgba(251,191,36,0.15) 100%)',
      },
      animation: {
        blob: 'blob 12s infinite ease-in-out',
        'blob-slow': 'blob 18s infinite ease-in-out',
        blink: 'blink 1s step-end infinite',
        'fade-up': 'fadeUp 0.7s ease forwards',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(24px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
};
