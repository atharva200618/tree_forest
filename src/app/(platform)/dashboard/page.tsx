import Link from "next/link";
import { getCurrentProfile, getProfileStats } from "@/services/profile.service";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sprout, BookOpen, Award, Upload } from "lucide-react";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/auth/login");

  const stats = await getProfileStats(profile.id);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="font-[family-name:var(--font-cormorant)] text-3xl text-accent-warm">
          Welcome, {profile.username}
        </h1>
        <p className="mt-1 text-accent-warm/50">
          Level {Math.floor(profile.xp / 200) + 1} · {profile.streak} day streak
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: Sprout, label: "Trees planted", value: stats.treesPlanted },
          { icon: BookOpen, label: "Growth updates", value: stats.growthUpdates },
          { icon: Award, label: "Badges earned", value: stats.badgeCount },
        ].map((item) => (
          <Card key={item.label}>
            <CardContent className="p-5">
              <item.icon className="h-5 w-5 text-accent-glow" />
              <p className="mt-3 text-2xl font-light text-accent-warm">{item.value}</p>
              <p className="text-sm text-accent-warm/50">{item.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/upload">
              <Upload className="h-4 w-4" />
              Upload story
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/feed">View feed</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/map">Forest map</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
