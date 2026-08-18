import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "iron-crimson": "#E63946",
        "chalk-white": "#F8F9FA",
        "glow-amber": "#FFB703",
        "steel-dark": "#121212",
        "concrete-dark": "#1A1A1A",
        "pitch-black": "#0A0A0A",
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "sans-serif"],
      },
      animation: {
        "pulse-glow": "pulseGlow 2.5s infinite ease-in-out",
        "chalk-float": "chalkFloat 8s infinite linear",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.4", filter: "blur(20px)" },
          "50%": { opacity: "0.8", filter: "blur(35px)" },
        },
        chalkFloat: {
          "0%": { transform: "translateY(0px) rotate(0deg)", opacity: "0.2" },
          "50%": { transform: "translateY(-15px) rotate(5deg)", opacity: "0.5" },
          "100%": { transform: "translateY(0px) rotate(0deg)", opacity: "0.2" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
