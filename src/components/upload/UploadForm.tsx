"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Upload, Loader2, MapPin, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LocationPicker } from "@/components/upload/LocationPicker";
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
  const [gpsLoading, setGpsLoading] = useState(true);
  const [form, setForm] = useState({
    title: "",
    description: "",
    tree_type: "Neem",
    location_label: "",
    latitude: "",
    longitude: "",
  });

  const [isIdentifying, setIsIdentifying] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

  const captureGps = useCallback((silent = false) => {
    if (!navigator.geolocation) {
      setGpsLoading(false);
      if (!silent) toast.error("Geolocation not supported on this device");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((s) => ({
          ...s,
          latitude: String(pos.coords.latitude),
          longitude: String(pos.coords.longitude),
        }));
        setGpsLoading(false);
        if (!silent) toast.success("GPS location captured");
      },
      () => {
        setGpsLoading(false);
        if (!silent) toast.error("Could not get location — pin manually on the map");
      },
      { enableHighAccuracy: true, timeout: 12000 }
    );
  }, []);

  useEffect(() => {
    captureGps(true);
  }, [captureGps]);

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setUploadedUrl(null);
  };

  const identifyWithAI = async () => {
    if (!file) {
      toast.error("Please add a photo first");
      return;
    }
    setIsIdentifying(true);
    try {
      let urlToIdentify = uploadedUrl;

      if (!urlToIdentify) {
        toast.info("Uploading image for AI analysis...");
        const fd = new FormData();
        fd.append("file", file);
        const uploadRes = await fetch("/api/upload", { method: "POST", body: fd });
        const uploadData = await uploadRes.json();
        if (!uploadRes.ok) throw new Error(uploadData.error ?? "Upload failed");
        urlToIdentify = uploadData.url;
        setUploadedUrl(uploadData.url);
      }

      toast.info("AI is analyzing your tree...");
      const aiRes = await fetch("/api/ai/identify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl: urlToIdentify }),
      });

      const aiData = await aiRes.json();
      if (!aiRes.ok) throw new Error(aiData.error ?? "AI analysis failed");

      setForm((prev) => ({
        ...prev,
        tree_type: aiData.treeType || prev.tree_type,
        description: aiData.description || prev.description,
        title: aiData.treeType ? `${aiData.treeType} planted by me` : prev.title,
      }));
      toast.success("AI auto-filled the details!");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to identify tree");
    } finally {
      setIsIdentifying(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file && !uploadedUrl) {
      toast.error("Please add a photo");
      return;
    }
    if (!form.latitude || !form.longitude) {
      toast.error("Please set your tree location on the map or enable GPS");
      return;
    }
    if (!form.location_label.trim()) {
      toast.error("Please add a location name (city or area)");
      return;
    }

    setLoading(true);
    try {
      let finalImageUrl = uploadedUrl;

      if (!finalImageUrl && file) {
        const fd = new FormData();
        fd.append("file", file);
        const uploadRes = await fetch("/api/upload", { method: "POST", body: fd });
        const uploadData = await uploadRes.json();

        if (!uploadRes.ok) {
          throw new Error(uploadData.error ?? "Upload failed");
        }
        finalImageUrl = uploadData.url;
      }

      const storyRes = await fetch("/api/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          description: form.description,
          image_url: finalImageUrl,
          tree_type: form.tree_type,
          location_label: form.location_label.trim(),
          latitude: Number(form.latitude),
          longitude: Number(form.longitude),
        }),
      });

      const storyData = await storyRes.json();
      if (!storyRes.ok) throw new Error(storyData.error ?? "Failed to save story");

      toast.success("Story submitted for review!", {
        description:
          "Your plantation is pending approval. It will appear on the map and feed once verified.",
        duration: 6000,
        icon: <CheckCircle2 className="h-5 w-5 text-accent-glow" />,
      });
      router.push("/dashboard/trees");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const hasLocation = Boolean(form.latitude && form.longitude);

  return (
    <Card className="mx-auto max-w-xl border-accent-glow/10">
      <CardHeader>
        <CardTitle>Share your plantation story</CardTitle>
        <p className="text-sm text-accent-warm/50">
          Photo + GPS pin required so your tree appears on the global map after approval.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-5">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-accent-glow/30 bg-bg-charcoal/50 py-12 transition:border-accent-glow/50">
            {preview ? (
              <div className="relative h-48 w-full">
                <Image src={preview} alt="Preview" fill className="rounded-xl object-cover" />
              </div>
            ) : (
              <>
                <Upload className="h-8 w-8 text-accent-glow" />
                <span className="mt-2 text-sm text-accent-warm/60">Upload tree photo</span>
              </>
            )}
            <input type="file" accept="image/*" className="hidden" onChange={onFile} />
          </label>

          {preview && (
            <Button
              type="button"
              variant="secondary"
              onClick={identifyWithAI}
              disabled={isIdentifying}
              className="w-full border border-accent-glow/30 bg-accent-glow/10 text-accent-glow hover:bg-accent-glow/20"
            >
              {isIdentifying ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> AI is analyzing...
                </>
              ) : (
                "Auto-fill with AI (Tree Identifier)"
              )}
            </Button>
          )}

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
              className="flex h-11 w-full rounded-xl border border-white/10 bg-bg-charcoal/80 px-4 text-sm text-accent-warm"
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

          <div className="space-y-3 rounded-xl border border-white/10 bg-bg-charcoal/40 p-4">
            <div className="flex items-center justify-between gap-2">
              <Label className="text-accent-warm">Tree location *</Label>
              {gpsLoading ? (
                <span className="flex items-center gap-1 text-xs text-accent-warm/50">
                  <Loader2 className="h-3 w-3 animate-spin" /> Getting GPS...
                </span>
              ) : hasLocation ? (
                <span className="text-xs text-accent-glow">Location set</span>
              ) : (
                <span className="text-xs text-amber-400/80">Required</span>
              )}
            </div>

            <Button
              type="button"
              variant="secondary"
              onClick={() => captureGps(false)}
              className="w-full"
            >
              <MapPin className="h-4 w-4" />
              {hasLocation ? "Refresh GPS" : "Use my GPS location"}
            </Button>

            <div className="space-y-2">
              <Label htmlFor="location">Location name *</Label>
              <Input
                id="location"
                required
                value={form.location_label}
                onChange={(e) => setForm({ ...form, location_label: e.target.value })}
                placeholder="Nagaur, Rajasthan"
              />
            </div>

            <LocationPicker
              latitude={form.latitude}
              longitude={form.longitude}
              onChange={(lat, lng) =>
                setForm((s) => ({ ...s, latitude: lat, longitude: lng }))
              }
            />
          </div>

          <Button type="submit" disabled={loading || !hasLocation} className="w-full">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              "Submit for review"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
