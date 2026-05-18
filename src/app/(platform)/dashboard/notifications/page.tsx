"use client";

import { useEffect, useState } from "react";
import type { Notification } from "@/types/database";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatRelativeTime } from "@/lib/utils";

export default function NotificationsPage() {
  const [items, setItems] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/notifications")
      .then((r) => r.json())
      .then((d) => setItems(d.notifications ?? []))
      .finally(() => setLoading(false));
  }, []);

  const markRead = async (ids: string[]) => {
    await fetch("/api/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids, read: true }),
    });
    setItems((prev) =>
      prev.map((n) => (ids.includes(n.id) ? { ...n, read: true } : n))
    );
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="font-[family-name:var(--font-cormorant)] text-3xl text-accent-warm">
        Notifications
      </h1>
      {loading ? (
        <Skeleton className="h-20 w-full" />
      ) : items.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-accent-warm/50">
            No notifications yet
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {items.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => !n.read && markRead([n.id])}
              className={`w-full rounded-xl border p-4 text-left transition ${
                n.read
                  ? "border-white/5 bg-bg-midnight/30 opacity-60"
                  : "border-accent-glow/20 bg-bg-graphite/20"
              }`}
            >
              <p className="font-medium text-accent-warm">{n.title}</p>
              {n.body && (
                <p className="mt-1 text-sm text-accent-warm/60">{n.body}</p>
              )}
              <p className="mt-2 text-xs text-accent-warm/40">
                {formatRelativeTime(n.created_at)}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
