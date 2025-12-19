import { SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useMemo } from "react";
import { Column, Id, Task } from "@/types";
import TaskCard from "./TaskCard";

interface Props {
  column: Column;
  tasks: Task[];
  createTask: (columnId: Id) => void;
  deleteTask: (id: Id) => void;
  updateTask: (id: Id, content: string) => void;
}

export default function ColumnContainer({
  column,
  tasks,
  createTask,
  deleteTask,
  updateTask,
}: Props) {
  const tasksIds = useMemo(() => tasks.map((task) => task.id), [tasks]);

  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: column.id,
    data: {
      type: "Column",
      column,
    },
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  const columnNumber: Record<string, string> = {
    todo: "01",
    doing: "02",
    done: "03",
  };
  
  const number = columnNumber[column.id] || "??";

  // --- COLORES MATE ---
  const bgColors: Record<string, string> = {
    todo: "bg-[#FFF0F5]",   // Rosa pálido
    doing: "bg-[#F3E5F5]",  // Lila pálido
    done: "bg-[#E0F2F1]",   // Menta pálido
  };

  const accentColors: Record<string, string> = {
    todo: "text-pink-300",
    doing: "text-purple-300",
    done: "text-teal-300",
  };

  const bgColor = bgColors[column.id] || "bg-gray-50";
  const accentColor = accentColors[column.id] || "text-gray-300";

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-gray-100 opacity-50 border-2 border-dashed border-pixel-dark w-[350px] h-[500px] max-h-[500px] rounded-3xl flex flex-col"
      ></div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`w-[350px] h-[500px] max-h-[500px] rounded-[2rem] flex flex-col border-[3px] border-pixel-dark shadow-pixel ${bgColor} overflow-hidden relative`}
    >
      {/* --- ENCABEZADO --- */}
      <div
        {...attributes}
        {...listeners}
        className="h-[90px] cursor-grab p-6 flex items-center justify-between"
      >
        <div className="flex flex-col justify-center">
           
           {/* TÍTULO + CONTADOR (Recuperado) */}
           <div className="flex items-center gap-2 mb-1">
              <span className="font-pixel text-sm text-gray-500 font-bold tracking-widest uppercase">
                {column.title}
              </span>
              
              {/* Aquí está el contador: Pequeña píldora blanca semitransparente */}
              <span className="bg-white/60 px-2 py-0.5 rounded-md text-[10px] text-gray-400 font-bold border border-white/50">
                {tasks.length}
              </span>
           </div>
          
          {/* Número Grande */}
          <span className={`font-retro text-5xl ${accentColor} opacity-80 leading-none`}>
            {number}
          </span>
        </div>

        {/* Nube Decorativa */}
        <div className="opacity-50">
            <svg width="40" height="24" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 12 h4 v-4 h4 v-4 h12 v4 h4 v4 h8 v8 h-4 v4 h-28 v-4 h-4 z" fill="#D1D5DB"/>
            </svg>
        </div>
      </div>

      {/* --- CONTENIDO --- */}
      <div className="flex-grow flex flex-col gap-3 px-5 pb-4 overflow-x-hidden overflow-y-auto">
        <SortableContext items={tasksIds}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              deleteTask={deleteTask}
              updateTask={updateTask}
            />
          ))}
        </SortableContext>
      </div>

      {/* --- BOTÓN AÑADIR --- */}
      <div className="p-5 pt-0">
        <button
          onClick={() => {
            createTask(column.id);
          }}
          className="w-full py-3 rounded-xl bg-white/60 hover:bg-white border-2 border-transparent hover:border-pixel-dark/20 transition-all font-pixel text-gray-500 text-sm shadow-sm"
        >
          + Add task
        </button>
      </div>
    </div>
  );
}