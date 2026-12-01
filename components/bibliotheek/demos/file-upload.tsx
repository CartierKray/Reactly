import { FileUpload } from "@/components/bibliotheek/file-upload";

export default function FileUploadDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <FileUpload className="max-w-lg" maxSizeMb={20} />
    </div>
  );
}
