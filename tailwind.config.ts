// File: tailwind.config.ts

import type { Config } from 'tailwindcss';
const { fontFamily } = require("tailwindcss/defaultTheme");

const config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      // ---> TAMBAHAN WARNA BARU DI SINI <---
      colors: {
        'slate-950': 'hsl(222.2, 84%, 2.9%)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', ...fontFamily.sans],
      },
      // Definisi keyframes untuk animasi
      keyframes: {
        "fade-in": {
          "0%": { opacity: '0', transform: 'translateY(10px)' },
          "100%": { opacity: '1', transform: 'translateY(0)' },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      // Membuat class utilitas untuk animasi
      animation: {
        "fade-in": "fade-in 0.4s ease-out", // Ini membuat class `animate-fade-in`
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;