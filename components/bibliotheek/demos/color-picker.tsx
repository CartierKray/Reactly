import { ColorPicker } from "@/components/bibliotheek/color-picker";

export default function ColorPickerDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <ColorPicker defaultValue="#6366f1" />
    </div>
  );
}
