import { FileTree } from "@/components/bibliotheek/file-tree";

export default function FileTreeDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <FileTree
        defaultOpen={["app", "app/componenten", "components"]}
        defaultActive="app/page.tsx"
        items={[
          {
            name: "app",
            children: [
              { name: "componenten", children: [{ name: "page.tsx" }, { name: "layout.tsx" }] },
              { name: "globals.css" },
              { name: "layout.tsx" },
              { name: "page.tsx" },
            ],
          },
          { name: "components", children: [{ name: "button.tsx" }, { name: "hero.tsx" }] },
          { name: "public", children: [{ name: "logo.svg" }, { name: "og.png" }] },
          { name: "package.json" },
          { name: "README.md" },
        ]}
      />
    </div>
  );
}
