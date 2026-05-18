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
        bg: {
          charcoal: "#020617",
          midnight: "#081120",
          graphite: "#0f172a",
        },
        accent: {
          moss: "#8BA888",
          "moss-light": "#C6D8C0",
          warm: "#EAE7DC",
          glow: "#6B9B7F",
        },
      },
      fontFamily: {
        outfit: "var(--font-outfit)",
        cormorant: "var(--font-cormorant)",
      },
      backdropBlur: {
        xs: "4px",
        sm: "12px",
        md: "20px",
        lg: "32px",
        xl: "48px",
      },
      boxShadow: {
        "soft": "0 2px 8px rgba(0, 0, 0, 0.3)",
        "medium": "0 8px 32px rgba(0, 0, 0, 0.4)",
        "deep": "0 16px 48px rgba(0, 0, 0, 0.5)",
        "glow": "0 0 32px rgba(107, 155, 127, 0.2)",
        "glow-sm": "0 0 16px rgba(107, 155, 127, 0.15)",
        "inner-soft": "inset 0 1px 0 rgba(230, 230, 220, 0.05)",
      },
      animation: {
        "fog": "ambient-drift 40s ease-in-out infinite",
        "aurora": "aurora-wave 8s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "float": "float-soft 6s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.6s ease-out",
        "fade-in-down": "fade-in-down 0.6s ease-out",
        "shimmer": "shimmer 2s infinite",
        "slide-in": "slide-in-left 0.5s ease-out",
        "breathing": "breathing 3s ease-in-out infinite",
      },
      keyframes: {
        "ambient-drift": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "25%": { transform: "translate(50px, -30px)" },
          "50%": { transform: "translate(-20px, -50px)" },
          "75%": { transform: "translate(40px, 20px)" },
        },
        "aurora-wave": {
          "0%, 100%": { opacity: "0.3", transform: "translateX(-100%) translateY(0)" },
          "50%": { opacity: "0.6", transform: "translateX(0) translateY(-10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(107, 155, 127, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(107, 155, 127, 0.55)" },
        },
        "float-soft": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-down": {
          from: { opacity: "0", transform: "translateY(-20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        "slide-in-left": {
          from: { opacity: "0", transform: "translateX(-40px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "breathing": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
      },
      backgroundImage: {
        "gradient-radial-moss": "radial-gradient(ellipse 800px 400px at 50% 0%, rgba(107, 155, 127, 0.08) 0%, transparent 50%)",
        "gradient-radial-dark": "radial-gradient(ellipse 600px 600px at 0% 100%, rgba(15, 23, 42, 0.4) 0%, transparent 60%)",
      },
    },
  },
  plugins: [],
};

export default config;
