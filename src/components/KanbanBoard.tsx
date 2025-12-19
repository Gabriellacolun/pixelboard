"use client";

import { useMemo, useState, useEffect } from "react";
import { Column, Id, Task } from "@/types";
import ColumnContainer from "./ColumnContainer";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { SortableContext, arrayMove } from "@dnd-kit/sortable";
import { createPortal } from "react-dom";
import TaskCard from "./TaskCard";
import { v4 as uuidv4 } from "uuid";

export default function KanbanBoard() {
  // --- ESTADOS INICIALES ---
  const [columns, setColumns] = useState<Column[]>([
    { id: "todo", title: "Pendiente" },
    { id: "doing", title: "En Progreso" },
    { id: "done", title: "Terminado" },
  ]);

  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", columnId: "todo", content: "Aprender Next.js" },
    { id: "2", columnId: "doing", content: "Diseñar UI Pixelada" },
    { id: "3", columnId: "done", content: "Instalar Node" },
  ]);

  // Estado para saber qué estamos arrastrando
  const [activeColumn, setActiveColumn] = useState<Column | null>(null);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  
  // Estado para saber si el componente ya se montó en el cliente (Evita errores de hidratación)
  const [isMounted, setIsMounted] = useState(false);

  const columnsId = useMemo(() => columns.map((col) => col.id), [columns]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 10, 
      },
    })
  );

  // --- PERSISTENCIA DE DATOS (LOCAL STORAGE) ---

  // 1. CARGAR DATOS: Se ejecuta una sola vez al abrir la página
  useEffect(() => {
    setIsMounted(true); // Confirmamos que estamos en el navegador
    
    const savedTasks = localStorage.getItem("pixelboard_tasks");
    const savedColumns = localStorage.getItem("pixelboard_columns");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
    if (savedColumns) {
      setColumns(JSON.parse(savedColumns));
    }
  }, []);

  // 2. GUARDAR DATOS: Se ejecuta cada vez que cambian las tasks o columns
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("pixelboard_tasks", JSON.stringify(tasks));
      localStorage.setItem("pixelboard_columns", JSON.stringify(columns));
    }
  }, [tasks, columns, isMounted]);


  // --- FUNCIONES CRUD ---

  function createTask(columnId: Id) {
    const newTask: Task = {
      id: uuidv4(),
      columnId,
      content: `New Task ${tasks.length + 1}`,
    };
    setTasks([...tasks, newTask]);
  }

  function deleteTask(id: Id) {
    const newTasks = tasks.filter((task) => task.id !== id);
    setTasks(newTasks);
  }

  function updateTask(id: Id, content: string) {
    const newTasks = tasks.map((task) => {
      if (task.id !== id) return task;
      return { ...task, content };
    });
    setTasks(newTasks);
  }

  // --- HANDLERS DND ---

  function onDragStart(event: DragStartEvent) {
    if (event.active.data.current?.type === "Column") {
      setActiveColumn(event.active.data.current.column);
      return;
    }
    if (event.active.data.current?.type === "Task") {
      setActiveTask(event.active.data.current.task);
      return;
    }
  }

  function onDragEnd(event: DragEndEvent) {
    setActiveColumn(null);
    setActiveTask(null);

    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveColumn = active.data.current?.type === "Column";
    if (isActiveColumn) {
      setColumns((columns) => {
        const activeIndex = columns.findIndex((col) => col.id === activeId);
        const overIndex = columns.findIndex((col) => col.id === overId);
        return arrayMove(columns, activeIndex, overIndex);
      });
    }
  }

  function onDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveTask = active.data.current?.type === "Task";
    const isOverTask = over.data.current?.type === "Task";

    if (!isActiveTask) return;

    // Escenario 1: Tarea sobre Tarea
    if (isActiveTask && isOverTask) {
      setTasks((tasks) => {
        const activeIndex = tasks.findIndex((t) => t.id === activeId);
        const overIndex = tasks.findIndex((t) => t.id === overId);

        if (tasks[activeIndex].columnId !== tasks[overIndex].columnId) {
          tasks[activeIndex].columnId = tasks[overIndex].columnId;
        }

        return arrayMove(tasks, activeIndex, overIndex);
      });
    }

    // Escenario 2: Tarea sobre Columna vacía
    const isOverColumn = over.data.current?.type === "Column";
    if (isActiveTask && isOverColumn) {
      setTasks((tasks) => {
        const activeIndex = tasks.findIndex((t) => t.id === activeId);
        tasks[activeIndex].columnId = overId; 
        return arrayMove(tasks, activeIndex, activeIndex); 
      });
    }
  }

  // Si no estamos montados (renderizado del servidor), no mostramos nada para evitar errores visuales
  if (!isMounted) return null;

  return (
    <div className="m-auto flex min-h-screen w-full items-center justify-center overflow-x-auto overflow-y-hidden px-[40px]">
      <DndContext
        sensors={sensors}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onDragOver={onDragOver}
      >
        <div className="flex gap-8">
          <SortableContext items={columnsId}>
            {columns.map((col) => (
              <ColumnContainer
                key={col.id}
                column={col}
                tasks={tasks.filter((task) => task.columnId === col.id)}
                createTask={createTask}
                deleteTask={deleteTask}
                updateTask={updateTask}
              />
            ))}
          </SortableContext>
        </div>

        {createPortal(
          <DragOverlay>
            {activeColumn && (
              <ColumnContainer
                column={activeColumn}
                tasks={tasks.filter((task) => task.columnId === activeColumn.id)}
                createTask={createTask}
                deleteTask={deleteTask}
                updateTask={updateTask}
              />
            )}
            {activeTask && (
              <TaskCard 
                task={activeTask} 
                deleteTask={deleteTask} 
                updateTask={updateTask}
              />
            )}
          </DragOverlay>,
          document.body
        )}
      </DndContext>
    </div>
  );
}