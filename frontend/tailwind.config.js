/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#10B981", // Emerald Green
        secondary: "#3B82F6", // Royal Blue for contrast
        dark: "#0B1120", // Very dark slate/blue background
        card: "#1E293B", // Slate card color
        textMain: "#F8FAFC", // Off-white/slate text
      },
    },
  },
  plugins: [],
}
