import { ChatThread } from "@/components/bibliotheek/chat-thread";

export default function ChatThreadDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <ChatThread
        messages={[
          { from: "me", text: "Hoi! Wat kost een website voor mijn bakkerij?" },
          { from: "them", text: "Leuk! Een complete site met bestellen begint bij € 1.499." },
          { from: "them", text: "Inclusief ontwerp, teksten en hosting voor het eerste jaar." },
          { from: "me", text: "Hoe snel kan het live?" },
          { from: "them", text: "Meestal binnen drie weken. Zal ik een voorstel sturen?" },
          { from: "me", text: "Graag!" },
        ]}
      />
    </div>
  );
}
