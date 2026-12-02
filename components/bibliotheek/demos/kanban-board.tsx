import { KanbanBoard } from "@/components/bibliotheek/kanban-board";

export default function KanbanBoardDemo() {
  return (
    <div className="flex size-full items-center justify-center overflow-x-auto p-6">
      <KanbanBoard
        className="min-w-[40rem] max-w-3xl"
        columns={[
          {
            id: "todo",
            title: "Te doen",
            cards: [
              { id: "1", title: "Teksten homepage aanleveren", tag: "Content", color: "#f59e0b" },
              { id: "2", title: "Logo in SVG sturen", tag: "Branding", color: "#ec4899" },
            ],
          },
          { id: "bezig", title: "Bezig", cards: [{ id: "3", title: "Ontwerp productpagina", tag: "Design", color: "#6366f1" }] },
          { id: "klaar", title: "Klaar", cards: [{ id: "4", title: "Domein koppelen", tag: "Techniek", color: "#10b981" }] },
        ]}
      />
    </div>
  );
}
