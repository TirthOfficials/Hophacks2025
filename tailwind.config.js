/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./pages/**/*.{js,jsx}"],
    theme: {
    extend: {
    colors: {
    brand: { green: "#22c55e", red: "#ef4444" },
    },
    borderRadius: { "2xl": "1rem", "3xl": "1.5rem" },
    boxShadow: { glow: "0 0 30px rgba(34,197,94,0.35)" },
    },
    },
    plugins: [],
    };