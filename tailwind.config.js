/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#276674",
        "primary-light": "#95d0e0",
        "primary-dark": "#1a4a54",
        surface: "#fbf9f8",
        "surface-low": "#f5f3f3",
        "surface-container": "#efeded",
        "surface-high": "#eae8e7",
        "surface-highest": "#e4e2e2",
        "surface-lowest": "#ffffff",
        "on-surface": "#1b1c1c",
        secondary: "#506166",
        tertiary: "#735b2b",
        "tertiary-container": "#e2c288",
        "on-tertiary-container": "#664f20",
        outline: "#70787b",
        "outline-variant": "#c0c8ca",
      },
      fontFamily: {
        headline: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
