"use client";

import { useState } from "react";

export default function PixelPet() {
  const [isHovered, setIsHovered] = useState(false);

  // Colores para que sea fácil entender el dibujo
  const C = {
    outline: '#4A3B4E', // Borde oscuro
    white: '#FFFFFF',   // Centro
    lightPink: '#FFF0F5', // Sombra muy suave
    pink: '#FFDDEE',    // Sombra media (algodón)
    darkPink: '#FFC8DD', // Interior orejas / sombra fuerte
    cheek: '#FF9AA2'    // Mejillas
  };

  return (
    <div 
      className="fixed bottom-4 right-8 z-[100] flex flex-col items-center cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Diálogo */}
      <div className={`mb-2 bg-white border-2 border-pixel-dark p-2 rounded-xl transition-all duration-300 shadow-sm ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
        <p className="font-pixel text-xs text-pastel-text">Pixel Fluff! ☁️</p>
      </div>

      {/* EL CONEJITO DE ALGODÓN PIXELADO */}
      {/* Usamos una viewBox de 32x32 para un pixel art detallado */}
      <div className="w-28 h-28 animate-soft-bounce transition-transform group-hover:-translate-y-4 duration-300 filter drop-shadow-md">
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
          
          {/* Sombra en el suelo */}
          <rect x="8" y="30" width="16" height="1" fill={C.outline} fillOpacity="0.2"/>
          <rect x="6" y="29" width="20" height="1" fill={C.outline} fillOpacity="0.2"/>

          {/* --- OREJAS --- */}
          <g className="animate-ear-left origin-bottom">
             {/* Oreja Izquierda - Borde */}
             <path d="M8 2 h4 v1 h1 v2 h1 v4 h-1 v2 h-1 v2 h-4 v-2 h-1 v-4 h1 v-3 h1 v-2 z" fill={C.outline}/>
             {/* Relleno Blanco */}
             <path d="M9 3 h2 v1 h1 v2 h1 v3 h-1 v2 h-3 v-2 h-1 v-4 h1 v-2 z" fill={C.white}/>
             {/* Interior Rosa */}
             <rect x="10" y="5" width="2" height="5" fill={C.darkPink}/>
          </g>
          
           {/* Oreja Derecha - Borde */}
           <path d="M20 2 h4 v1 h1 v2 h1 v3 h-1 v4 h-1 v2 h-4 v-2 h-1 v-2 h-1 v-4 h1 v-2 h1 v-1 z" fill={C.outline}/>
           {/* Relleno Blanco */}
           <path d="M21 3 h2 v1 h1 v2 h1 v3 h-1 v3 h-3 v-2 h-1 v-2 h-1 v-3 h1 v-1 z" fill={C.white}/>
           {/* Interior Rosa */}
           <rect x="22" y="5" width="2" height="5" fill={C.darkPink}/>


          {/* --- CUERPO (La parte esponjosa) --- */}
          
          {/* 1. Borde del cuerpo (Forma redonda hecha de píxeles) */}
          <path d="
            M10 11 h12 
            v1 h2 v1 h2 v1 h1 v2 h1 v6 h-1 v2 h-1 v1 h-2 v1 h-2 v1 h-12
            v-1 h-2 v-1 h-2 v-1 h-1 v-2 h-1 v-6 h1 v-2 h1 v-1 h2 v-1 h2 v-1 z
            " fill={C.outline}/>

          {/* 2. Relleno Base Blanco */}
          <path d="M11 12 h10 v1 h2 v1 h2 v2 h1 v7 h-1 v2 h-2 v1 h-2 v1 h-10 v-1 h-2 v-1 h-2 v-2 h-1 v-7 h1 v-2 h2 v-1 h2 v-1 z" fill={C.white}/>

          {/* 3. Sombreado "Algodón de azúcar" (Capas de rosa) */}
          {/* Sombra inferior suave */}
          <path d="M11 27 h10 v-1 h2 v-1 h2 v-2 h-1 v2 h-2 v1 h-2 v1 h-10 v-1 h-2 v-1 h-2 v-2 h-1 v2 h2 v1 h2 v1 z" fill={C.lightPink}/>
          {/* Sombra inferior media */}
          <path d="M13 28 h6 v-1 h2 v-1 h-10 v1 h2 v1 z" fill={C.pink}/>
           {/* Sombra inferior fuerte */}
          <rect x="15" y="28" width="2" height="1" fill={C.darkPink}/>
          
          {/* --- CARA KAWAII PIXELADA --- */}
          
          {/* Ojos (Grandes y con brillo) */}
          <rect x="12" y="19" width="3" height="3" fill={C.outline}/>
          <rect x="12" y="19" width="1" height="1" fill={C.white}/> {/* Brillo */}
          
          <rect x="23" y="19" width="3" height="3" fill={C.outline}/>
          <rect x="23" y="19" width="1" height="1" fill={C.white}/> {/* Brillo */}

          {/* Mejillas */}
          <rect x="10" y="22" width="3" height="2" fill={C.cheek} fillOpacity="0.7"/>
          <rect x="25" y="22" width="3" height="2" fill={C.cheek} fillOpacity="0.7"/>

          {/* Boca/Nariz pequeña */}
          <rect x="18" y="21" width="2" height="1" fill={C.cheek}/>
          <rect x="17" y="22" width="1" height="1" fill={C.outline}/>
          <rect x="20" y="22" width="1" height="1" fill={C.outline}/>

          {/* Patitas */}
          <rect x="13" y="29" width="3" height="1" fill={C.white} stroke={C.outline} strokeWidth="0.5"/>
          <rect x="22" y="29" width="3" height="1" fill={C.white} stroke={C.outline} strokeWidth="0.5"/>

        </svg>
      </div>
    </div>
  );
}