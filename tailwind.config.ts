import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F7F3EC",
        beige: "#EDE8DC",
        charcoal: "#1A1A1A",
        gold: "#C9A14A",
        "gold-light": "#D4B96A",
        "mak-red": "#B0231F",
        "warm-gray": "#8A8275",
        "dark-beige": "#D4CCBC",
      },
      fontFamily: {
        display: ["var(--font-bebas)", "Impact", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.3em",
        ultra: "0.5em",
      },
      animation: {
        "bounce-slow": "bounceSlow 2.5s ease-in-out infinite",
        "spin-slow": "spin 12s linear infinite",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
      },
      keyframes: {
        bounceSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(10px)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #C9A14A 0%, #D4B96A 50%, #C9A14A 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
