/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A0E13",
          900: "#070A0E",
          800: "#0E141C",
          700: "#161D27",
          600: "#1F2937",
          500: "#374151",
        },
        paper: "#F5F6F8",
        accent: {
          DEFAULT: "#2F6BFF",
          dark: "#1E4FD8",
          light: "#5B8CFF",
        },
        neon: "#22D3EE",
        deal: "#FF3D57",
        gold: {
          DEFAULT: "#FFB020",
          dark: "#B45309",
        },
        success: "#10B981",
      },
      // Allow every integer opacity modifier (text-ink/45, border-ink/8, …)
      opacity: Array.from({ length: 101 }, (_, i) => [String(i), String(i / 100)]).reduce(
        (acc, [k, v]) => ({ ...acc, [k]: v }),
        {}
      ),
      fontFamily: {
        display: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        floaty: "floaty 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
