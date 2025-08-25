/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand color palette
        brand: {
          50: "#f1ecff",
          100: "#e0d6ff",
          200: "#c2aeff",
          300: "#a088ff",
          400: "#876bff",
          500: "#6b2eff",
          600: "#5624e0",
          700: "#4b1fc7",
          800: "#381a96",
          900: "#261464",
        },
        bg: {
          base: "#0a0a0a",
          soft: "#111113",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "calc(var(--radius) + 4px)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
      },
      animation: {
        "marquee": "marquee 30s linear infinite",
        "logo-stroke": "logo-stroke 1.2s ease-out forwards",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "logo-stroke": {
          "0%": { strokeDashoffset: "100" },
          "100%": { strokeDashoffset: "0" },
        },
      },
    },
  },
  plugins: [],
} 