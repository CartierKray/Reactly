import { InputGroup } from "@/components/bibliotheek/input-group";

export default function InputGroupDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-sm space-y-4">
        <InputGroup label="Website" name="website" prefix="https://" suffix=".nl" placeholder="jouwbedrijf" />
        <InputGroup label="Budget" name="budget" prefix="€" suffix="per maand" placeholder="500" inputMode="numeric" />
        <InputGroup label="Instagram" name="instagram" prefix="@" placeholder="jouwbedrijf" hint="Zonder spaties of hoofdletters." />
      </div>
    </div>
  );
}
