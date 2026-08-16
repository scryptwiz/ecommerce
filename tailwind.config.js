/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./App.tsx",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#A1C249",
        secondary: "#E4F3BD",
        appWhite: "#F7F7F7",
        appBlack: "#1A1A1A",
      },
      fontFamily: {
        sans: ["SpaceGrotesk", "sans-serif"],
      },
    },
  },
  plugins: [],
};
