import { Lamp } from "@/components/bibliotheek/lamp";

export default function LampDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <Lamp className="max-w-3xl rounded-3xl">
        <h2 className="bg-gradient-to-b from-white to-white/55 bg-clip-text text-center text-4xl font-semibold tracking-tight text-transparent md:text-6xl">
          Zet je merk
          <br />
          in het licht
        </h2>
      </Lamp>
    </div>
  );
}
