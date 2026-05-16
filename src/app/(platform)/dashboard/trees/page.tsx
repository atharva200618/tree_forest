import { getCurrentProfile } from "@/services/profile.service";
import { getStories } from "@/services/stories.service";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { formatRelativeTime } from "@/lib/utils";

export default async function MyTreesPage() {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/auth/login");

  const { stories } = await getStories({
    userId: profile.id,
    status: "",
    limit: 50,
  });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="font-[family-name:var(--font-cormorant)] text-3xl text-noir-beige">
        My trees & stories
      </h1>
      {stories.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-noir-beige/50">
            No stories yet.{" "}
            <Link href="/upload" className="text-noir-glow hover:underline">
              Upload your first plantation
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {stories.map((s) => (
            <Card key={s.id} className="overflow-hidden">
              <div className="flex gap-4 p-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                  <Image src={s.image_url} alt={s.title} fill className="object-cover" />
                </div>
                <div>
                  <p className="font-medium text-noir-beige">{s.title}</p>
                  <p className="text-sm text-noir-glow">{s.tree_type}</p>
                  <p className="text-xs text-noir-beige/40">
                    {s.status} · {formatRelativeTime(s.created_at)}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
