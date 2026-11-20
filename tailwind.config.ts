import type { Config } from "tailwindcss";

export default {
  darkMode: "class", // Enables dark mode using a class
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#d16527",
        primaryhover: "#b3521a",
        ember: "#f2a13a",
        background: "var(--background)",
        foreground: "var(--foreground)",
        blackOne: "#121212",
        blackTwo: "#181818",
        whiteOne: "#ffffff",
        whiteTwo: "#f9f9f9",
      },
      fontFamily: {
        sans: ["var(--font-barlow)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-alegreya)", "ui-serif", "Georgia", "serif"],
        serif: ["var(--font-merriweather)", "ui-serif", "Georgia", "serif"],
      },

      boxShadow: {
        "dark": "0 2px 50px rgba(0, 0, 0, 0.7)", // Custom dark shadow
      },
      animation: {
        "spin-wheel": "spin 24s linear infinite",
        "spin-orbit": "spin 60s linear infinite reverse",
        "spin-badge": "spin 18s linear infinite",
        "spin-fan": "spin 3s linear infinite",
      },
      minHeight: {
        // Viewport minus HeaderTop (48px) + Header (99px) at xl, so header + hero fill one screen
        hero: "calc(100svh - 9.25rem)",
      },
      screens: {
        xs: "475px", // Add the xs breakpoint for very small screens
      },
    },
  },
  plugins: [],
} satisfies Config;
