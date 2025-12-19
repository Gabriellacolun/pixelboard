import type { Metadata } from "next";
// Importamos las fuentes de Google
import { VT323, Press_Start_2P } from "next/font/google"; 
import "./globals.css";

// Configuración de la fuente para textos (VT323)
const vt323 = VT323({ 
  weight: "400", 
  subsets: ["latin"],
  variable: "--font-pixel-text" // Variable CSS
});

// Configuración de la fuente para títulos (Press Start 2P)
const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel-title" // Variable CSS
});

export const metadata: Metadata = {
  title: "PixelBoard",
  description: "Gestor de tareas retro",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      {/* Inyectamos las variables en el body */}
      <body className={`${vt323.variable} ${pressStart.variable} antialiased bg-pastel-cream`}>
        {children}
      </body>
    </html>
  );
}