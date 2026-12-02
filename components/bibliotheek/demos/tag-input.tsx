import { TagInput } from "@/components/bibliotheek/tag-input";

export default function TagInputDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <TagInput label="Welke diensten zoek je?" defaultValue={["Webdesign", "SEO", "Google Ads"]} max={6} />
    </div>
  );
}
