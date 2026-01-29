/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      sm: "300px",
      // => @media (min-width: 640px) { ... }

      md: "768px",
      // => @media (min-width: 768px) { ... }

      lg: "1024px",
      // => @media (min-width: 1024px) { ... }

      xl: "1400px",
      // // => @media (min-width: 1280px) { ... }

      "2xl": "1500px",
      // // => @media (min-width: 1536px) { ... }
    },
   extend: {
  keyframes: {
    fadeRight: {
      '0%': { opacity: 0, transform: 'translateX(-40px)' },
      '100%': { opacity: 1, transform: 'translateX(0)' },
    },
    fadeLeft: {
      '0%': { opacity: 0, transform: 'translateX(40px)' },
      '100%': { opacity: 1, transform: 'translateX(0)' },
    },
    fadeUp: {
      '0%': { opacity: 0, transform: 'translateY(40px)' },
      '100%': { opacity: 1, transform: 'translateY(0)' },
    },
  },
  animation: {
    fadeRight: 'fadeRight 1s ease-out forwards',
    fadeLeft: 'fadeLeft 1s ease-out forwards',
    fadeUp: 'fadeUp 1s ease-out forwards',
  },
}

  },
  
  plugins: [],
}
