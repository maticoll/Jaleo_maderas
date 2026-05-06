import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        jaleo: {
          // Paleta inspirada en el logo (corte de tronco):
          // - Marrón profundo del borde y la "JL" interna.
          // - Ámbar/marrón medio para acentos.
          // - Crema cálido como fondo neutro.
          DEFAULT: "#7A4A23",
          dark: "#3F2410",
          light: "#C99564",
          cream: "#F4ECDB",
          ink: "#211611",
        },
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
