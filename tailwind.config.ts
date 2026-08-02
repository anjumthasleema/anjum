import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      colors: {
        "sap-blue": "#0066CC",
        "sap-blue-light": "#1a80e0",
        "sap-blue-dark": "#004da0",
        navy: "#0A0E1A",
        "navy-mid": "#0d1424",
        "accent-cyan": "#00D4FF",
      },
      animation: {
        "spin-slow": "spin-slow 20s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "pulse-ring": "pulseRing 2s ease-in-out infinite",
        "gradient-shift": "gradientShift 6s ease infinite",
        "shimmer": "shimmer 2.5s infinite",
      },
      keyframes: {
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseRing: {
          "0%": { boxShadow: "0 0 0 0 rgba(0, 102, 204, 0.4)" },
          "70%": { boxShadow: "0 0 0 20px rgba(0, 102, 204, 0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(0, 102, 204, 0)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        "premium": "0 4px 24px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04)",
        "premium-lg": "0 12px 48px rgba(0, 0, 0, 0.12), 0 4px 16px rgba(0, 0, 0, 0.06)",
        "blue-glow": "0 8px 32px rgba(0, 102, 204, 0.35)",
        "blue-glow-lg": "0 16px 60px rgba(0, 102, 204, 0.5)",
        "cyan-glow": "0 8px 32px rgba(0, 212, 255, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
