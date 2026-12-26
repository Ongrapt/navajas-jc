import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        steel: {
          base: "#100f0e",
          panel: "#1e1b18",
          line: "#453b33",
        },
        bone: {
          DEFAULT: "#fff5e6",
          dim: "#cabeb1",
        },
        brass: {
          DEFAULT: "#edbc85",
          bright: "#ffcf99",
        },
        oxblood: "#ffa69e",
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
