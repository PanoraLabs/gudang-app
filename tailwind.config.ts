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
        // Gudang App - Dark Theme with Cyan accents
        bg: "#080b0f",
        surface: "#0e1318",
        surface2: "#141a22",
        surface3: "#1c2430",
        border: "rgba(100, 180, 255, 0.1)",
        "border-active": "rgba(100, 180, 255, 0.28)",
        cyan: "#4fc3e8",
        "cyan-dim": "rgba(79, 195, 232, 0.12)",
        "cyan-glow": "rgba(79, 195, 232, 0.25)",
        amber: "#e8a23a",
        "amber-dim": "rgba(232, 162, 58, 0.12)",
        green: "#3db87a",
        "green-dim": "rgba(61, 184, 122, 0.12)",
        red: "#e85050",
        "red-dim": "rgba(232, 80, 80, 0.12)",
        purple: "#9b72e8",
        "purple-dim": "rgba(155, 114, 232, 0.12)",
        text: "#e8f0f8",
        "text-muted": "#6a8aaa",
        "text-faint": "rgba(232, 240, 248, 0.3)",
        "solana-purple": "#9945ff",
      },
      fontFamily: {
        sans: ["Sora", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
        heading: ["Crimson Pro", "serif"],
      },
      borderRadius: {
        card: "14px",
        btn: "8px",
        pill: "20px",
      },
      animation: {
        "blink-pulse": "blinkPulse 1.5s infinite",
        "slide-up": "slideUp 0.3s ease-out",
        "fade-in": "fadeIn 0.3s ease-out",
        "scale-in": "scaleIn 0.2s ease-out",
        "progress": "progress 1.2s cubic-bezier(0.17, 0.67, 0.83, 0.67) forwards",
      },
      keyframes: {
        blinkPulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        progress: {
          from: { width: "0%" },
          to: { width: "var(--progress-width, 0%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
