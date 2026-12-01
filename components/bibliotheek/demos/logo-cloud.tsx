import { LogoCloud } from "@/components/bibliotheek/logo-cloud";

export default function LogoCloudDemo() {
  return (
    <div className="flex size-full items-center justify-center p-4">
      <LogoCloud className="w-full" logos={["Lumen", "Noord", "Atelier", "Fit&Co", "Groen", "Bakkerij", "Studio M", "Vastgoed+"].map((name) => ({ name }))} />
    </div>
  );
}
