"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { Check, X, Star } from "lucide-react";

export function AdminPanel() {
  const [analytics, setAnalytics] = useState<{
    totalStories: number;
    pendingStories: number;
    totalUsers: number;
    todayUploads: number;
    topTrees: [string, number][];
    recentStories: {
      id: string;
      title: string;
      status: string;
      profiles?: { username: string };
    }[];
  } | null>(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    fetch("/api/admin/analytics")
      .then((r) => r.json())
      .then(setAnalytics)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const moderate = async (
    id: string,
    status: "approved" | "rejected",
    featured?: boolean
  ) => {
    const res = await fetch(`/api/stories/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, featured }),
    });
    if (res.ok) {
      toast.success(`Story ${status}`);
      load();
    } else toast.error("Action failed");
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <h1 className="font-[family-name:var(--font-cormorant)] text-3xl text-accent-warm">
        Admin dashboard
      </h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total stories", value: analytics?.totalStories },
          { label: "Pending review", value: analytics?.pendingStories },
          { label: "Planters", value: analytics?.totalUsers },
          { label: "Uploads today", value: analytics?.todayUploads },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-5">
              <p className="text-2xl text-accent-glow">{s.value ?? 0}</p>
              <p className="text-sm text-accent-warm/50">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {analytics?.topTrees && analytics.topTrees.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Most planted trees</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {analytics.topTrees.map(([tree, count]) => (
              <div
                key={tree}
                className="flex justify-between text-sm text-accent-warm/70"
              >
                <span>{tree}</span>
                <span className="text-accent-glow">{count}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Moderation queue</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {(analytics?.recentStories ?? []).map((story) => (
            <div
              key={story.id}
              className="flex flex-col gap-3 rounded-xl border border-white/5 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium text-accent-warm">{story.title}</p>
                <p className="text-xs text-accent-warm/50">
                  @{story.profiles?.username} · {story.status}
                </p>
              </div>
              <div className="flex gap-2">
                {story.status === "pending" && (
                  <>
                    <Button
                      size="sm"
                      onClick={() => moderate(story.id, "approved")}
                    >
                      <Check className="h-3 w-3" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => moderate(story.id, "rejected")}
                    >
                      <X className="h-3 w-3" />
                      Reject
                    </Button>
                  </>
                )}
                {story.status === "approved" && (
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => moderate(story.id, "approved", true)}
                  >
                    <Star className="h-3 w-3" />
                    Feature
                  </Button>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
