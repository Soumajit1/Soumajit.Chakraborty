import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F5F3EE",
        surface: "#FFFFFF",
        sage: "#3A6656",
        slateBlue: "#4B6B8A",
        sand: "#8A6D4F",
        ink: {
          primary: "#16191D",
          secondary: "#4E545E",
          muted: "#767C86",
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', "Georgia", "serif"],
        display: ['"Plus Jakarta Sans"', "sans-serif"],
        sans: ['"Inter"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      animation: {
        "aurora-slow": "auroraDrift 20s ease-in-out infinite alternate",
        "aurora-reverse": "auroraDriftReverse 24s ease-in-out infinite alternate",
        "liquid-morph": "liquidMorph 14s ease-in-out infinite",
      },
      keyframes: {
        auroraDrift: {
          "0%": { transform: "translate3d(0, 0, 0) scale(1) rotate(0deg)" },
          "50%": { transform: "translate3d(3%, -2%, 0) scale(1.06) rotate(6deg)" },
          "100%": { transform: "translate3d(-2%, 3%, 0) scale(0.97) rotate(-5deg)" },
        },
        auroraDriftReverse: {
          "0%": { transform: "translate3d(0, 0, 0) scale(1) rotate(0deg)" },
          "50%": { transform: "translate3d(-4%, 2%, 0) scale(1.05) rotate(-7deg)" },
          "100%": { transform: "translate3d(3%, -3%, 0) scale(0.96) rotate(5deg)" },
        },
        liquidMorph: {
          "0%, 100%": {
            borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
          },
          "25%": {
            borderRadius: "42% 58% 65% 35% / 45% 60% 40% 55%",
          },
          "50%": {
            borderRadius: "35% 65% 50% 50% / 55% 40% 60% 45%",
          },
          "75%": {
            borderRadius: "55% 45% 38% 62% / 38% 58% 42% 62%",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
