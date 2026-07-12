import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        "primary-hover": "#1E40AF",
        cyan: "#00C2B8",
        orange: "#FFA000",
        ink: "#0F172A",
        muted: "#64748B",
        soft: "#F8FAFC",
        line: "#E2E8F0",
        success: "#10B981"
      },
      fontFamily: {
        manrope: ["var(--font-manrope)", "ui-sans-serif", "system-ui"],
        inter: ["var(--font-inter)", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        card: "0 4px 6px -1px rgb(15 23 42 / 0.08), 0 2px 4px -2px rgb(15 23 42 / 0.08)",
        lift: "0 24px 64px -24px rgb(15 23 42 / 0.25)",
        phone: "0 32px 80px -28px rgb(15 23 42 / 0.45)"
      }
    }
  },
  plugins: []
};

export default config;
