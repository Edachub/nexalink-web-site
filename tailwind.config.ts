import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Warm "drawing paper" for light sections, graphite ink for dark ones.
        paper: {
          DEFAULT: "#f3f1ec",
          deep: "#e8e4da",
          line: "#d9d3c5",
        },
        ink: {
          DEFAULT: "#0d1015",
          soft: "#151a22",
          raise: "#1c2330",
          line: "#2a3242",
        },
        // Signal orange: the one loud colour, used for action and "live" moments.
        signal: {
          50: "#fff3ec",
          100: "#ffe1d1",
          200: "#ffbf9e",
          300: "#ff9a6b",
          400: "#ff7a3f",
          500: "#ff5b1f",
          600: "#e94a10",
          700: "#c23a0b",
        },
        // Cobalt for data, charts and links.
        cobalt: {
          300: "#8fb0ff",
          400: "#5f8cff",
          500: "#2f6bff",
          600: "#1f53e0",
        },
        ok: "#16a34a",
        warn: "#f59e0b",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "1240px",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "pulse-dot": {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.9)", opacity: "0" },
        },
        sweep: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "pulse-dot": "pulse-dot 1.8s ease-out infinite",
        sweep: "sweep 3.2s ease-in-out infinite",
        blink: "blink 1.1s step-end infinite",
      },
    },
  },
  plugins: [],
};

export default config;
