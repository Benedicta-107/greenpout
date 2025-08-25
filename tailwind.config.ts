import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gp: {
          900: "#0b2a17", // very dark green (footer bottom)
          800: "#11361F",
          700: "#173F23", // nav/section band
          600: "#1C4A28",
          500: "#1F5A2E", // main header bar / buttons
          400: "#2E7A3F",
          300: "#5AAE6A",
          200: "#BBE7C3",
          100: "#E7F6EC",
        },
        accent: "#B38E2E", // warm gold for CTAs
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,.08)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
export default config;
