import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["var(--font-geist)", "Arial", "sans-serif"] },
      colors: {
        canvas: "#111111",
        surface: "#1A1A1A",
        primary: "#F5F5F5",
        muted: "#A3A3A3",
        line: "#2A2A2A",
      },
    },
  },
  plugins: [],
};

export default config;
