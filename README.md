# Pixelboard

Tablero Kanban web con estética pixel art para organizar tareas en columnas. Es la base de una futura herramienta de gestión de producción y mantenimiento para PyMEs: órdenes de trabajo, registro de paros e indicadores de planta.

**Demo en vivo:** https://pixelboard-alpha.vercel.app

![Captura de pixelboard](https://s0.wp.com/mshots/v1/https%3A%2F%2Fpixelboard-alpha.vercel.app?w=1200)

## Funcionalidades

- Columnas y tareas con arrastrar y soltar (drag and drop), incluyendo reordenar columnas y mover tareas entre columnas.
- Crear, editar y eliminar tareas.
- Persistencia local automática: el tablero se guarda en el navegador y se restaura al volver.
- Interfaz tipada con TypeScript y componentes reutilizables.

## Tecnologías

Next.js 14 · React 18 · TypeScript · Tailwind CSS · dnd-kit · uuid

## Ejecutar localmente

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Aprendizajes

- Manejo de estado complejo e interacciones de arrastrar y soltar con dnd-kit.
- Tipado de dominio (tareas y columnas) con TypeScript.
- Persistencia en el cliente y prevención de errores de hidratación en Next.js.

## Siguientes pasos

- [ ] Añadir captura/GIF de demostración y demo en línea.
- [ ] Fechas, prioridades y etiquetas en las tareas.
- [ ] Evolucionar hacia órdenes de trabajo y mantenimiento: responsables, estados de máquina y registro de paros.
