import { useState } from "react";
import { Id, Task } from "@/types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Props {
  task: Task;
  deleteTask: (id: Id) => void;
  updateTask: (id: Id, content: string) => void;
}

export default function TaskCard({ task, deleteTask, updateTask }: Props) {
  // Estado para saber si estoy escribiendo o solo mirando
  const [editMode, setEditMode] = useState(false);

  // Hook de dnd-kit
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: "Task",
      task,
    },
    disabled: editMode, // Importante: Desactiva el arrastre si estás escribiendo
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  // Función para activar/desactivar modo edición
  const toggleEditMode = () => {
    setEditMode((prev) => !prev);
    setNodeRef(null);
  };

  // 1. Si se está arrastrando (Fantasma)
  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-pastel-cream opacity-30 p-3 h-[80px] min-h-[80px] items-center flex text-left rounded-sm border-2 border-dashed border-pixel-dark cursor-grabbing relative"
      />
    );
  }

  // 2. Si está en Modo Edición (Textarea)
  if (editMode) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        className="bg-white p-3 h-[80px] min-h-[80px] items-center flex text-left rounded-sm ring-2 ring-pastel-pink cursor-text pixel-box relative"
      >
        <textarea
          className="h-[90%] w-full resize-none border-none rounded bg-transparent text-black focus:outline-none font-pixel text-xl"
          value={task.content}
          autoFocus
          placeholder="Escribe tu tarea..."
          onBlur={toggleEditMode} // Al hacer clic fuera, se guarda
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.shiftKey === false) {
              toggleEditMode(); // Al dar Enter, se guarda
            }
          }}
          onChange={(e) => updateTask(task.id, e.target.value)}
        />
      </div>
    );
  }

  // 3. Vista Normal (Tarjeta)
  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={toggleEditMode} // Al hacer clic, entras a editar
      className="bg-white p-3 h-[80px] min-h-[80px] items-center flex text-left rounded-sm hover:ring-2 hover:ring-pastel-pink cursor-grab pixel-box relative group touch-none"
    >
      <p className="whitespace-pre-wrap font-pixel text-xl overflow-y-auto overflow-x-hidden h-[90%] w-full">
        {task.content}
      </p>

      {/* Botón Borrar */}
      <button
        onClick={(e) => {
          e.stopPropagation(); // Evita que el clic active el modo edición
          deleteTask(task.id);
        }}
        className="stroke-gray-500 absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 hover:stroke-red-500 p-1 bg-white/80 rounded transition-opacity"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
          />
        </svg>
      </button>
    </div>
  );
}