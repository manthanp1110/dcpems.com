/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: {
            DEFAULT: '#4A1D1F', // Deep Maroon/Brown from logo
            light: '#702F32',
            dark: '#2E0F10',
          },
          secondary: {
            DEFAULT: '#F59E0B', // Golden/Orange from flame
            light: '#FBBF24',
            dark: '#D97706',
          },
          neutral: {
            100: '#FFF7ED', // Warm off-white
            200: '#FED7AA',
            800: '#451a03',
            900: '#270e02',
            101:'#FFFFFF'
          }
        },
        fontFamily: {
          sans: ['Poppins', 'Inter', 'sans-serif'],
        },
      },
    },
    plugins: [],
  }
