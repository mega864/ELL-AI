/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "bg-primary": "#111216",
        "bg-secondary": "#18191E",
        "bg-surface": "#1F2128",
        "text-ivory": "#F4EFE6",
        "text-muted": "#A6AAB4",
        "accent-gold": "#D9B36C",
        "accent-gold-dim": "#9E824C",
        "border-hairline": "#262830",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
