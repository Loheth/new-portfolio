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
        mc: {
          grass: "#5d8a3c",
          "grass-light": "#6faa45",
          "grass-dark": "#4a6e30",
          dirt: "#866043",
          "dirt-dark": "#5c3d1e",
          stone: "#7f7f7f",
          "stone-dark": "#5a5a5a",
          "stone-light": "#a0a0a0",
          coal: "#2d2d2d",
          obsidian: "#0d0d1a",
          "obsidian-light": "#1a1a2e",
          diamond: "#5decf5",
          "diamond-dark": "#2abfcc",
          gold: "#f0c030",
          emerald: "#17dd62",
          redstone: "#ff3a3a",
          wood: "#9c7a4a",
          "wood-dark": "#7a5c36",
          "ui-dark": "#0f0f23",
          "ui-panel": "#16213e",
          "ui-border": "#1a1a3e",
          "text-primary": "#e8e8e8",
          "text-secondary": "#a0a0a0",
          "text-green": "#55ff55",
          "text-gold": "#ffaa00",
          "inventory-bg": "#131325",
          "inventory-slot": "#1a1a35",
          "inventory-border": "#2d2d5e",
          "inventory-hover": "#252550",
        },
      },
      fontFamily: {
        pixel: ["var(--font-pixel)", "'Press Start 2P'", "monospace"],
        mono: ["var(--font-mono)", "'JetBrains Mono'", "monospace"],
        sans: ["var(--font-sans)", "'Inter'", "sans-serif"],
      },
      backgroundImage: {
        "pixel-grid":
          "linear-gradient(rgba(93,138,60,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(93,138,60,0.05) 1px, transparent 1px)",
        "grass-gradient":
          "linear-gradient(180deg, #5d8a3c 0%, #4a6e30 50%, #866043 100%)",
        "night-sky":
          "linear-gradient(180deg, #0d0d1a 0%, #0f0f23 50%, #131325 100%)",
        "block-shine":
          "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%, rgba(0,0,0,0.2) 100%)",
        "card-gradient":
          "linear-gradient(135deg, #16213e 0%, #0f0f23 100%)",
        "emerald-glow":
          "radial-gradient(circle at center, rgba(23,221,98,0.15) 0%, transparent 70%)",
        "diamond-glow":
          "radial-gradient(circle at center, rgba(93,236,245,0.15) 0%, transparent 70%)",
      },
      backgroundSize: {
        "pixel-32": "32px 32px",
      },
      boxShadow: {
        "block": "4px 4px 0px rgba(0,0,0,0.6), inset -2px -2px 0px rgba(0,0,0,0.3), inset 2px 2px 0px rgba(255,255,255,0.1)",
        "block-hover": "6px 6px 0px rgba(0,0,0,0.7), inset -2px -2px 0px rgba(0,0,0,0.3), inset 2px 2px 0px rgba(255,255,255,0.15)",
        "block-sm": "2px 2px 0px rgba(0,0,0,0.6)",
        "block-inset": "inset 2px 2px 4px rgba(0,0,0,0.5)",
        "emerald": "0 0 20px rgba(23,221,98,0.3), 0 0 40px rgba(23,221,98,0.1)",
        "diamond": "0 0 20px rgba(93,236,245,0.3), 0 0 40px rgba(93,236,245,0.1)",
        "gold": "0 0 20px rgba(240,192,48,0.3), 0 0 40px rgba(240,192,48,0.1)",
        "panel": "0 4px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "pixel-flicker": "pixelFlicker 0.1s steps(1) infinite",
        "glow-emerald": "glowEmerald 2s ease-in-out infinite alternate",
        "block-bounce": "blockBounce 0.5s steps(4) infinite",
        "scanline": "scanline 8s linear infinite",
        "cursor-blink": "cursorBlink 1s steps(1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        glowEmerald: {
          "0%": { boxShadow: "0 0 10px rgba(23,221,98,0.2)" },
          "100%": { boxShadow: "0 0 30px rgba(23,221,98,0.5), 0 0 60px rgba(23,221,98,0.2)" },
        },
        pixelFlicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
        blockBounce: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        cursorBlink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      borderRadius: {
        none: "0",
      },
    },
  },
  plugins: [],
};

export default config;
