/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5f7ff",
          100: "#e8edff",
          200: "#cad6ff",
          300: "#9fb4ff",
          400: "#6b8cff",
          500: "#3c63ff",
          600: "#2449f5",
          700: "#1b3acd",
          800: "#1a35a3",
          900: "#1b2f82"
        },
        ink: {
          900: "#0f172a",
          700: "#334155",
          500: "#475569"
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "sans-serif"]
      }
    }
  },
  plugins: []
}