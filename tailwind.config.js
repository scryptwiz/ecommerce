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
        iconMuted: "#9E9E9E",
        placeholder: "#BDBDBD",
        divider: "#E0E0E0",
      },
      fontFamily: {
        sans: ["SpaceGrotesk_400Regular", "sans-serif"],
        "sans-light": ["SpaceGrotesk_300Light", "sans-serif"],
        "sans-medium": ["SpaceGrotesk_500Medium", "sans-serif"],
        "sans-semibold": ["SpaceGrotesk_600SemiBold", "sans-serif"],
        "sans-bold": ["SpaceGrotesk_700Bold", "sans-serif"],
      },
    },
  },
  plugins: [],
};
