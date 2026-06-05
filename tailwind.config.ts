import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#211035",
        plum: "#35145f",
        pink: "#ff4fa3",
        turquoise: "#16d7d2",
        yellow: "#ffe45c",
        paper: "#fff9fd"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "var(--font-inter)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        brutal: "8px 8px 0 #211035",
        soft: "0 24px 80px rgba(33, 16, 53, 0.14)"
      },
      borderRadius: {
        brand: "24px"
      }
    }
  },
  plugins: []
};

export default config;
