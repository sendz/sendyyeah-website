/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "../docs/**/*.mdx"],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {},
  },
  plugins: [
    require("daisyui")
  ],
  corePlugins: {
    preflight: false,
  },
  daisyui: {
    prefix: "daisy-",
    darkTheme: "dark",
    themes: [
      {
        light: {
          primary: "#a8432a",
          "primary-content": "#ffffff",
          secondary: "#6c6458",
          "secondary-content": "#ffffff",
          accent: "#a8432a",
          "accent-content": "#ffffff",
          neutral: "#221f1a",
          "neutral-content": "#faf7f2",
          "base-100": "#faf7f2",
          "base-200": "#f2ede5",
          "base-300": "#e4dcd0",
          "base-content": "#221f1a",
          info: "#3b82f6",
          success: "#2f855a",
          warning: "#b7791f",
          error: "#c53030"
        }
      },
      {
        dark: {
          primary: "#e68863",
          "primary-content": "#171512",
          secondary: "#b0a698",
          "secondary-content": "#171512",
          accent: "#e68863",
          "accent-content": "#171512",
          neutral: "#f2ede4",
          "neutral-content": "#171512",
          "base-100": "#171512",
          "base-200": "#201d19",
          "base-300": "#342f28",
          "base-content": "#f2ede4",
          info: "#60a5fa",
          success: "#48bb78",
          warning: "#ecc94b",
          error: "#f56565"
        }
      }
    ]
  }
}
