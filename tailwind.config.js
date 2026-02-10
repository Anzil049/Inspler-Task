/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1", // Indigo 500 - Similar to the design's purple
        secondary: "#a855f7", // Purple 500
        dark: "#1e1b4b", // Indigo 950 - Dark background
        light: "#f3f4f6", // Gray 100 - Light background
        "gray-nav": "#F3F3F1",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], 
      },
    },
  },
  plugins: [],
}
