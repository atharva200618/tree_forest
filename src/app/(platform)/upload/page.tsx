import { UploadForm } from "@/components/upload/UploadForm";

export default function UploadPage() {
  return (
    <div>
      <h1 className="mb-6 font-[family-name:var(--font-cormorant)] text-3xl text-accent-warm">
        Plant & share
      </h1>
      <UploadForm />
    </div>
  );
}
