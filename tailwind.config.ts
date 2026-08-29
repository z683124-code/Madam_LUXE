import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brandBg: "#F5EBE1",       // Logotipdagi bej rang
        brandSurface: "#ECE0D4",  // Karta foni
        brandDark: "#121212",     // To'q qora matn va aksent
        brandMuted: "#6E675F",    // Nozik kulrang/bej matnlar
        brandBorder: "#DAC9B9",   // Chiziqlar va chegaralar
      },
      fontFamily: {
        serif: ["var(--font-cinzel)", "serif"],
        sans: ["var(--font-montserrat)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;