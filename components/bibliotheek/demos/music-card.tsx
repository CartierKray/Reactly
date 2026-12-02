import { MusicCard } from "@/components/bibliotheek/music-card";

export default function MusicCardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <MusicCard
        tracks={[
          { title: "Nachtlicht", artist: "Studio Lumen", duration: 214 },
          { title: "Langs de kade", artist: "Haven", duration: 187 },
          { title: "Zondagochtend", artist: "Vela", duration: 241 },
        ]}
      />
    </div>
  );
}
