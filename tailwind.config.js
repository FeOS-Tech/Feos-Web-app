/** @type {import('tailwindcss').Config} **/
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        'slugshadow': '12px -12px 0px 0px',
         
      },
      colors: {
        grey: "#999999",
        bgGrey: "#FAFAFA",
        primary: "#E30613",
        feosBlack: "#1E1E1c",
        backGroundgrey: "#CCCCCC",
        footerBg: "#E5E5E5",
        textGrey: "#616161",
        textWhite: "#F2F1F1",
        textLightGrey: "#E5E5E5",
        textDarkGrey: "#575756",
      },
      keyframes: {
        wiggle: {
          "0%, 100%": { transform: "rotate(-5deg)" },
          "50%": { transform: "rotate(5deg)" },
        },
      },
      animation: {
        wiggle: "wiggle 1s ease-in-out infinite",
      },
      visibility: ["group-hover"],
    },
    screens: {
      "2xs": "300px",
      xs: "375px",
      sm: "425px",
      md: "768px",
      "960px": "960px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1440px",
      "3xl": "1536px",
      xd: "1920px",
      "4k": "2560px",
    },
  },
  plugins: [
    require("tailwind-scrollbar-hide"),
    // ...
  ],
};
