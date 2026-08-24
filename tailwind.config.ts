import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        night: "var(--night)",
        card: "var(--card)",
        sage: "var(--sage)",
        clay: "var(--clay)",
        amber: "var(--amber)",
        moss: "var(--moss)",
        cream: "var(--cream)",
        mist: "var(--mist)",
        border: "var(--border)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        italic: ["var(--font-italic)", "serif"],
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(143, 179, 155, 0.45)",
        "glow-clay": "0 0 40px -8px rgba(201, 123, 90, 0.4)",
        lift: "0 18px 40px -14px rgba(15, 23, 18, 0.55)",
      },
      backgroundImage: {
        "spice-radial":
          "radial-gradient(circle at 8% 8%, rgba(143,179,155,0.16), transparent 42%), radial-gradient(circle at 92% 18%, rgba(201,123,90,0.14), transparent 45%)",
      },
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      animation: {
        "float-slow": "float-slow 6s ease-in-out infinite",
        shimmer: "shimmer 8s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
