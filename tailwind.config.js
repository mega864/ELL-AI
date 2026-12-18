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
        "bg-primary": "#0C0C0E",
        "bg-secondary": "#131316",
        "bg-surface": "#18171A",
        "text-ivory": "#F4EFE6",
        "text-muted": "#B9B3A8",
        "accent-ice": "#8DB8E8",
        "accent-gold": "#E0B04A",
        "border-hairline": "#2E2A24",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
