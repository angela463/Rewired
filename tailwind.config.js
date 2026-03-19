/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"],
        serif: ["Fraunces", "ui-serif", "Georgia", "serif"],
      },
      colors: {
        cream: "rgb(var(--cream) / <alpha-value>)",
        blush: "rgb(var(--blush) / <alpha-value>)",
        mauve: "rgb(var(--mauve) / <alpha-value>)",
        lavender: "rgb(var(--lavender) / <alpha-value>)",
        sand: "rgb(var(--sand) / <alpha-value>)",
        amber: "rgb(var(--amber) / <alpha-value>)",
        champagne: "rgb(var(--champagne) / <alpha-value>)",
        peach: "rgb(var(--peach) / <alpha-value>)",
        roseGold: "rgb(var(--roseGold) / <alpha-value>)",
        lilac: "rgb(var(--lilac) / <alpha-value>)",
      },
      boxShadow: {
        softCard: "0 18px 50px rgba(84, 39, 66, 0.08)",
        softCardHover: "0 24px 70px rgba(84, 39, 66, 0.12)",
        glow: "0 0 0 1px rgba(236, 200, 141, 0.35), 0 18px 65px rgba(241, 178, 187, 0.16)",
        tiny: "0 10px 30px rgba(84, 39, 66, 0.06)",
      },
      keyframes: {
        glowPulse: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.65", filter: "blur(18px)" },
          "50%": { transform: "scale(1.05)", opacity: "1", filter: "blur(22px)" },
        },
        radiance: {
          "0%, 100%": { opacity: 0.55, transform: "translate3d(0,0,0) scale(1)" },
          "50%": { opacity: 1, transform: "translate3d(0,-1px,0) scale(1.03)" },
        },
        auroraDrift: {
          "0%": { transform: "translate3d(-2%, -2%, 0) scale(1)" },
          "50%": { transform: "translate3d(2%, 1%, 0) scale(1.02)" },
          "100%": { transform: "translate3d(-2%, -2%, 0) scale(1)" },
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translate3d(0, 18px, 0)" },
          "100%": { opacity: 1, transform: "translate3d(0, 0, 0)" },
        },
      },
      animation: {
        glowPulse: "glowPulse 7s ease-in-out infinite",
        radiance: "radiance 2.8s ease-in-out infinite",
        auroraDrift: "auroraDrift 14s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

