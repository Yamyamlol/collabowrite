/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // wherever your components are
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#4A90E2",
          orange: "#F5A623",
          grayLight: "#F7F8FA",
          grayDark: "#333333",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ["Roboto", "sans-serif"],
        cursive: ["Pacifico", "cursive"],
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
      },
    },
  },
  plugins: [],
};
