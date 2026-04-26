/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  daisyui: {
    themes: [
      {
         mytheme: {
          "primary": "#403F3F",
          "secondary": "#D72050",
          "accent": "#706F6F",
          "neutral": "#403F3F",
          "base-100": "#ffffff",
        },
      },
      "light",
    ],
  },
  plugins: [require('daisyui')],
}

