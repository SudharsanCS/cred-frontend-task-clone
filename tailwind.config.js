/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        credBlack: "#0f0f0f",      // The main dark background
        credGray: "#141414",       // Slightly lighter for cards
        credNeon: "#3eed9c",       // CRED's signature bright green
      },
      boxShadow: {
        'pop-black': '4px 4px 0px 0px #000000', // Hard 3D shadows
      }
    },
  },
  plugins: [],
}