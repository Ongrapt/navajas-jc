import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        steel: {
          base: "rgb(var(--base) / <alpha-value>)",
          panel: "rgb(var(--panel) / <alpha-value>)",
          line: "rgb(var(--line) / <alpha-value>)",
        },
        bone: {
          DEFAULT: "rgb(var(--bone) / <alpha-value>)",
          dim: "rgb(var(--dim) / <alpha-value>)",
        },
        brass: {
          DEFAULT: "rgb(var(--brass) / <alpha-value>)",
          bright: "rgb(var(--bright) / <alpha-value>)",
        },
        oxblood: "rgb(var(--oxblood) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
