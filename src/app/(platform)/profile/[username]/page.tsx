import { notFound } from "next/navigation";
import Image from "next/image";
import { getProfileByUsername, getProfileStats } from "@/services/profile.service";
import { getStories } from "@/services/stories.service";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatRelativeTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  let profile;
  try {
    profile = await getProfileByUsername(username);
  } catch {
    notFound();
  }

  const stats = await getProfileStats(profile.id);
  const { stories } = await getStories({
    userId: profile.id,
    status: "approved",
    limit: 12,
  });

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        <Avatar
          src={profile.avatar_url}
          fallback={profile.username}
          size="lg"
        />
        <div>
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl text-accent-warm">
            {profile.username}
          </h1>
          {profile.location && (
            <p className="text-sm text-accent-warm/50">{profile.location}</p>
          )}
          {profile.bio && (
            <p className="mt-2 max-w-lg text-accent-warm/70">{profile.bio}</p>
          )}
          <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
            <Badge>{stats.treesPlanted} trees</Badge>
            <Badge>{profile.xp} XP</Badge>
            <Badge>{profile.streak} day streak</Badge>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {Array.isArray(stats.badges) &&
          stats.badges.map((ub, i) => {
            const badge = Array.isArray(ub.badges) ? ub.badges[0] : ub.badges;
            if (!badge || typeof badge !== "object") return null;
            const b = badge as { icon?: string; title?: string };
            return (
              <Card key={i}>
                <CardContent className="p-4 text-center">
                  <span className="text-2xl">{b.icon}</span>
                  <p className="mt-1 text-sm text-accent-warm">{b.title}</p>
                </CardContent>
              </Card>
            );
          })}
      </div>

      <div>
        <h2 className="mb-4 font-[family-name:var(--font-cormorant)] text-2xl text-accent-warm">
          Story gallery
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {stories.map((s) => (
            <Card key={s.id} className="overflow-hidden">
              <div className="relative aspect-video">
                <Image src={s.image_url} alt={s.title} fill className="object-cover" />
              </div>
              <CardContent className="p-4">
                <p className="font-medium text-accent-warm">{s.title}</p>
                <p className="text-xs text-accent-glow">{s.tree_type}</p>
                <p className="text-xs text-accent-warm/40">
                  {formatRelativeTime(s.created_at)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
