import { ForestMapbox } from "@/components/map/ForestMapbox";

export default function MapPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-[family-name:var(--font-cormorant)] text-3xl text-noir-beige">
          Forest map
        </h1>
        <p className="mt-1 text-sm text-noir-beige/50">
          Live tree locations · clustered markers · story popups
        </p>
      </div>
      <ForestMapbox />
    </div>
  );
}
