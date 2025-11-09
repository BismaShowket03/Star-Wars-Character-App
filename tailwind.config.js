/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Species-based colors
        human: "#3B82F6",
        droid: "#10B981",
        wookiee: "#8B4513",
        twilek: "#A855F7",
        hutt: "#F59E0B",
        yodaspecies: "#22C55E",
        toydarian: "#EC4899",
        moncalamari: "#06B6D4",
        gungan: "#14B8A6",
        trandoshan: "#84CC16",
      },
    },
  },
  plugins: [],
};
