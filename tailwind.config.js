/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        travel: {
          pink: '#FFB5C5',
          pinkLight: '#FFE4E9',
          pinkDark: '#FF8FA3',
          blue: '#87CEEB',
          blueLight: '#B4E4FF',
          blueDark: '#5DADE2',
          yellow: '#FFFACD',
          yellowDark: '#FFD700',
          green: '#98FB98',
          greenLight: '#C1FFC1',
          purple: '#DDA0DD',
          purpleLight: '#E6E6FA',
          orange: '#FFB347',
          cream: '#FFFDD0',
          sky: '#E0F7FA',
        },
        background: '#FFF9F5',
        card: '#FFFFFF',
        primary: '#FF8FA3',
        secondary: '#87CEEB',
        accent: '#FFD700',
      },
      fontFamily: {
        sans: ['Nunito', 'Comic Sans MS', 'cursive', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'float-delayed': 'float 3s ease-in-out 1.5s infinite',
        'float-slow': 'float 4s ease-in-out 2s infinite',
        'float-fast': 'float 2s ease-in-out 0.5s infinite',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
        'bounce-gentle': 'bounce-gentle 1s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
        },
        'pulse-soft': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.9' },
        },
        'bounce-gentle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      boxShadow: {
        'cute': '0 4px 20px rgba(255, 143, 163, 0.2)',
        'cute-lg': '0 8px 30px rgba(255, 143, 163, 0.3)',
        'soft': '0 2px 15px rgba(0, 0, 0, 0.08)',
      },
      borderRadius: {
        'cute': '20px',
        'cute-lg': '30px',
      },
    },
  },
  plugins: [],
}
