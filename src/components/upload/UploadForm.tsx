"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Upload, Loader2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

const TREE_TYPES = [
  "Neem",
  "Peepal",
  "Banyan",
  "Amaltas",
  "Gulmohar",
  "Khejri",
  "Other",
];

export function UploadForm() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    tree_type: "Neem",
    location_label: "",
    latitude: "",
    longitude: "",
  });

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const useLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((s) => ({
          ...s,
          latitude: String(pos.coords.latitude),
          longitude: String(pos.coords.longitude),
        }));
        toast.success("Location captured");
      },
      () => toast.error("Could not get location")
    );
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      toast.error("Please add a photo");
      return;
    }

    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const uploadRes = await fetch("/api/upload", { method: "POST", body: fd });
      const uploadData = await uploadRes.json();

      if (!uploadRes.ok) {
        throw new Error(uploadData.error ?? "Upload failed");
      }

      const storyRes = await fetch("/api/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          description: form.description,
          image_url: uploadData.url,
          tree_type: form.tree_type,
          location_label: form.location_label || null,
          latitude: form.latitude ? Number(form.latitude) : null,
          longitude: form.longitude ? Number(form.longitude) : null,
        }),
      });

      const storyData = await storyRes.json();
      if (!storyRes.ok) throw new Error(storyData.error ?? "Failed to save story");

      toast.success("Story submitted for review!");
      router.push("/feed");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mx-auto max-w-xl border-noir-glow/10">
      <CardHeader>
        <CardTitle>Share your plantation story</CardTitle>
        <p className="text-sm text-noir-beige/50">
          Photo → Cloudinary → database → community feed after approval
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-5">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-noir-glow/30 bg-noir-bg/50 py-12 transition hover:border-noir-glow/50">
            {preview ? (
              <div className="relative h-48 w-full">
                <Image src={preview} alt="Preview" fill className="rounded-xl object-cover" />
              </div>
            ) : (
              <>
                <Upload className="h-8 w-8 text-noir-glow" />
                <span className="mt-2 text-sm text-noir-beige/60">Upload tree photo</span>
              </>
            )}
            <input type="file" accept="image/*" className="hidden" onChange={onFile} />
          </label>

          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Neem tree near village school"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Story</Label>
            <Textarea
              id="description"
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="I planted this tree with students..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tree_type">Tree type</Label>
            <select
              id="tree_type"
              className="flex h-11 w-full rounded-xl border border-white/10 bg-noir-bg/80 px-4 text-sm text-noir-beige"
              value={form.tree_type}
              onChange={(e) => setForm({ ...form, tree_type: e.target.value })}
            >
              {TREE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location label</Label>
            <Input
              id="location"
              value={form.location_label}
              onChange={(e) => setForm({ ...form, location_label: e.target.value })}
              placeholder="Nagaur, Rajasthan"
            />
          </div>

          <Button type="button" variant="secondary" onClick={useLocation} className="w-full">
            <MapPin className="h-4 w-4" />
            Use my GPS location
          </Button>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : (
              "Publish story"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
