/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#2563eb", dark: "#1d4ed8", soft: "#dbeafe" },
        navy: { DEFAULT: "#101d3b", light: "#1c2e57" },
      },
      fontFamily: { sans: ["Figtree", "ui-sans-serif", "system-ui", "sans-serif"] },
      boxShadow: { card: "0 1px 2px rgb(16 29 59 / 0.06), 0 8px 24px -14px rgb(16 29 59 / 0.18)" },
    },
  },
  plugins: [],
};
