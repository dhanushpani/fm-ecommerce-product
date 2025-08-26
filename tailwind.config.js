/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        custom: ["kumbhsans"],
      },
      colors: {
        //         - Orange: hsl(26, 100%, 55%)
        // - Pale orange: hsl(25, 100%, 94%)
        // ### Neutral
        // - Very dark blue: hsl(220, 13%, 13%)
        // - Dark grayish blue: hsl(219, 9%, 45%)
        // - Grayish blue: hsl(220, 14%, 75%)
        // - Light grayish blue: hsl(223, 64%, 98%)
        // - White: hsl(0, 0%, 100%)
        // - Black (with 75% opacity for lightbox background): hsl(0, 0%, 0%)
        orange: "hsl(26, 100%, 55%)",
        pale_orange: "hsl(25, 100%, 94%)",
        blue: {
          300: "hsl(220, 13%, 13%)",
          500: "hsl(219, 9%, 45%)",
          600: "hsl(220, 14%, 75%)",
          900: "hsl(223, 64%, 98%)",
        },
        white: "hsl(0, 0%, 100%)",
        black: "hsl(0, 0%, 0%)",
      },
    },
  },

  plugins: [],
};
