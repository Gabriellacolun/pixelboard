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
        pastel: {
          cream: '#FFF5F5',   // Blanco rosado (muy suave)
          // Estos son los nuevos colores de las columnas:
          pink: '#FFC8DD',    // Rosa algodón de azúcar (Pendiente)
          purple: '#E0BBE4',  // Lavanda suave (En progreso)
          green: '#D4F0F0',   // Menta helada (Terminado)
          blue: '#C4FAF8',    // Azul cielo muy claro
          text: '#5D4E60',    // Texto lila oscuro (más suave que el negro)
        },
        pixel: {
          dark: '#4A3B4E',    // Borde morado oscuro (más suave que negro puro)
        }
      },
      fontFamily: {
        pixel: ['var(--font-pixel-text)'],
        retro: ['var(--font-pixel-title)'],
      },
      boxShadow: {
        // Sombra morada oscura para combinar
        'pixel': '4px 4px 0px 0px #4A3B4E',
        'pixel-sm': '2px 2px 0px 0px #4A3B4E',
      }
    },
  },
  plugins: [],
};
export default config;
