import { Terminal } from "@/components/bibliotheek/terminal";

export default function TerminalDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <Terminal
        title="mijn-site — zsh"
        lines={[
          { text: "npx create-next-app@latest mijn-site" },
          { text: "Creating a new Next.js app in ./mijn-site", type: "output" },
          { text: "Installing dependencies…", type: "output" },
          { text: "Klaar in 8,4 s", type: "success" },
          { text: "cd mijn-site && npm run dev" },
          { text: "▲ Next.js · Local: http://localhost:3000", type: "output" },
          { text: "Ready in 1,2 s", type: "success" },
        ]}
      />
    </div>
  );
}
