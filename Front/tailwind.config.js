/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ester: "rgb(57, 169, 0)",
        blueSena: "rgb(0,49,77)",
        claroSena: "rgb(80, 229, 249)",
        greenSena: "rgb(56,91,86)",
        yellowSena: "rgb(255,206,64)",
        purpleSena: "rgb(113,39,122)",
      },
    },
  },
  plugins: [],
};
