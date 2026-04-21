import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#EBF5F4",
          100: "#D6ECEB",
          200: "#ACD9D7",
          300: "#82C6C3",
          400: "#58B3AF",
          500: "#2E9F9A",
          600: "#1E7A74",
          700: "#175C57",
          800: "#103D3A",
          900: "#081F1D",
        },
      },
    },
  },
  plugins: [],
};
export default config;
