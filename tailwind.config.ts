import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        surface: "hsl(var(--surface))",
        "surface-strong": "hsl(var(--surface-strong))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        accent: "hsl(var(--accent))",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 52px color-mix(in oklab, hsl(var(--primary)) 34%, transparent)",
        premium: "0 24px 80px rgba(0, 0, 0, 0.16)",
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(circle at 22% 18%, hsl(var(--primary) / .28), transparent 28%), radial-gradient(circle at 76% 28%, hsl(var(--accent) / .24), transparent 30%), linear-gradient(135deg, hsl(var(--background)), hsl(var(--surface)))",
      },
    },
  },
  plugins: [],
};

export default config;
