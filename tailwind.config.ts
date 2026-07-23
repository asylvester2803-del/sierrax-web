import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Identidad SIERRAX v2: base clara y premium. Blanco/gris muy claro
        // predominan; el negro ("charcoal") queda reservado para el footer
        // y secciones de énfasis puntuales; el rojo es solo acento.
        paper: "#ffffff",
        mist: {
          DEFAULT: "#f5f6f7",
          dark: "#eceeef",
        },
        line: "#e3e5e7",
        ink: {
          DEFAULT: "#15171a",
          soft: "#565d63",
          faint: "#8a9198",
        },
        charcoal: {
          DEFAULT: "#0c0e10",
          soft: "#1a1d20",
          line: "#2b2f33",
        },
        accent: {
          DEFAULT: "#7a1f23",
          light: "#9c2a2f",
          dark: "#5c1619",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Arial", "sans-serif"],
        body: ["var(--font-body)", "Helvetica", "Arial", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 2px rgba(15,17,20,0.04), 0 8px 24px -14px rgba(15,17,20,0.16)",
        card: "0 2px 10px rgba(15,17,20,0.05), 0 18px 40px -22px rgba(15,17,20,0.22)",
        "card-hover": "0 4px 16px rgba(15,17,20,0.08), 0 28px 56px -20px rgba(15,17,20,0.3)",
        "dark-card": "0 20px 50px -20px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        "hero-scrim":
          "linear-gradient(90deg, rgba(12,14,16,0.92) 0%, rgba(12,14,16,0.72) 32%, rgba(12,14,16,0.28) 65%, rgba(12,14,16,0.05) 100%)",
        "hero-scrim-bottom":
          "linear-gradient(0deg, rgba(12,14,16,0.65) 0%, rgba(12,14,16,0) 40%)",
        "charcoal-radial":
          "radial-gradient(ellipse at top, #1a1d20 0%, #0c0e10 70%)",
        "fade-mist": "linear-gradient(180deg, #ffffff 0%, #f5f6f7 100%)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      letterSpacing: {
        tightest2: "-0.03em",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "fade-in": "fadeIn 1s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
