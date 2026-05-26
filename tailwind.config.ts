import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0b1020",
        panel: "#101827",
        line: "#243047",
        mint: "#36d399",
        coral: "#ff7a59"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(54, 211, 153, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;
