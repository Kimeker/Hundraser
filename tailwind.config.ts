import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xl: "1100px",
        xlM: "1556px",
        mdM: "1024px",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        text: '#000000',
        footbg: "#edd9c3",
        containerbgc: "#c58b5c",
      },
    },
  },
  plugins: [],
} satisfies Config;
