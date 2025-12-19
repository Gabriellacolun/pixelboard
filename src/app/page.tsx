import BackgroundClouds from "@/components/BackgroundClouds"; // <-- Importar
import KanbanBoard from "@/components/KanbanBoard";
import PixelPet from "@/components/PixelPet";

export default function Home() {
  return (
    <main>
      <BackgroundClouds /> 
      <KanbanBoard />
      <PixelPet />
    </main>
  );
}