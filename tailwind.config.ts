import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sun: {
          DEFAULT: "#F5A623",
          light: "#FFD97D",
          dark: "#E08A00",
        },
        forest: {
          DEFAULT: "#0E1A0F",
          mid: "#1C2E1D",
          light: "#2E7D32",
          bright: "#4CAF50",
        },
        cream: "#FAF6EE",
        muted: "#5A6B5B",
      },
      fontFamily: {
        fraunces: ["Fraunces", "serif"],
        sans: ["DM Sans", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "spin-slow": "spin 40s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(25px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
