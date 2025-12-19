export default function BackgroundClouds() {
    return (
      // Contenedor fijo que cubre toda la pantalla, detrás de todo (z-[-1])
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden select-none">
        
        {/* Nube 1: Arriba, grande y lenta (Lejana) */}
        <div className="absolute top-[10%] opacity-40 animate-cloud-slow scale-125 delay-3">
           <div className="pixel-cloud-shape"></div>
        </div>
  
        {/* Nube 2: Medio, velocidad normal */}
        <div className="absolute top-[35%] opacity-60 animate-cloud-normal delay-1">
           <div className="pixel-cloud-shape"></div>
        </div>
  
        {/* Nube 3: Abajo, pequeña y rápida (Cercana) */}
        <div className="absolute top-[65%] opacity-30 animate-cloud-fast scale-75 delay-2">
           <div className="pixel-cloud-shape"></div>
        </div>
        
         {/* Nube 4: Otra arriba, muy lenta */}
        <div className="absolute top-[20%] opacity-50 animate-cloud-slow scale-90">
           <div className="pixel-cloud-shape"></div>
        </div>
  
        {/* Nube 5: Abajo, normal */}
         <div className="absolute top-[80%] opacity-40 animate-cloud-normal scale-110 delay-3">
           <div className="pixel-cloud-shape"></div>
        </div>
  
      </div>
    );
  }