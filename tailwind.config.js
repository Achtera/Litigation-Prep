/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Georgia', 'serif'],
      },
      colors: {
        bg: '#faf8f4',
        surf: '#ffffff',
        surf2: '#f2efe6',
        red: '#a13a2c',
        redlight: 'rgba(161, 58, 44, 0.08)',
        gold: '#96731f',
        goldlight: 'rgba(150, 115, 31, 0.12)',
        green: '#1f7a45',
        greenlight: 'rgba(31, 122, 69, 0.10)',
        orange: '#a8501a',
        orangelight: 'rgba(168, 80, 26, 0.10)',
        text: '#26303d',
        muted: 'rgba(38, 48, 61, 0.55)',
        border: 'rgba(38, 48, 61, 0.12)',
      },
    },
  },
  plugins: [],
}