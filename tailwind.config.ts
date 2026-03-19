import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#08111f",
          900: "#0f1b2d",
          800: "#16243a"
        },
        signal: {
          50: "#f3fbf8",
          100: "#d7f4e7",
          300: "#6fd2ac",
          500: "#15a46a",
          700: "#0f7f52"
        },
        coral: {
          300: "#ff9b7a",
          500: "#f46f43"
        },
        sand: "#f6f1e8"
      },
      boxShadow: {
        soft: "0 24px 50px rgba(8, 17, 31, 0.12)"
      },
      backgroundImage: {
        halo:
          "radial-gradient(circle at top left, rgba(111, 210, 172, 0.18), transparent 35%), radial-gradient(circle at bottom right, rgba(244, 111, 67, 0.15), transparent 28%)"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
