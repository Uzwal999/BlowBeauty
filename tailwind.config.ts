import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "hsl(var(--cream) / <alpha-value>)",
        linen: "hsl(var(--linen) / <alpha-value>)",
        blush: "hsl(var(--blush) / <alpha-value>)",
        rose: "hsl(var(--rose) / <alpha-value>)",
        teal: "hsl(var(--teal) / <alpha-value>)",
        sage: "hsl(var(--sage) / <alpha-value>)",
        ink: "hsl(var(--ink) / <alpha-value>)",
        brass: "hsl(var(--brass) / <alpha-value>)",
        porcelain: "hsl(var(--porcelain) / <alpha-value>)"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Trebuchet MS", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 18px 50px hsl(var(--teal) / 0.14)",
        polish: "0 28px 70px hsl(var(--teal) / 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
