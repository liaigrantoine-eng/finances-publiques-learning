import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#66BE00",
          foreground: "#111111"
        },
        muted: {
          DEFAULT: "#F5F6F7",
          foreground: "#667085"
        },
        destructive: {
          DEFAULT: "#D92D20",
          foreground: "#FFFFFF"
        },
        accent: {
          DEFAULT: "#EEF8E7",
          foreground: "#285D00"
        }
      },
      borderRadius: {
        lg: "0.5rem",
        md: "0.375rem",
        sm: "0.25rem"
      },
      boxShadow: {
        soft: "0 18px 40px rgba(17, 17, 17, 0.08)"
      },
      fontFamily: {
        sans: ["Inter", "Arial", "sans-serif"]
      }
    }
  },
  plugins: [animate]
};

export default config;
