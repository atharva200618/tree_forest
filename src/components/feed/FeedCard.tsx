"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, MapPin, MessageCircle, Share2 } from "lucide-react";
import { useState } from "react";
import type { Story } from "@/types/database";
import { Avatar } from "@/components/ui/avatar";
import { formatRelativeTime } from "@/lib/utils";
import { toast } from "sonner";

interface FeedCardProps {
  story: Story;
  index: number;
  onOpen?: (story: Story) => void;
}

export function FeedCard({ story, index, onOpen }: FeedCardProps) {
  const profile = story.profiles;
  const [liked, setLiked] = useState(story.liked_by_me ?? false);
  const [likes, setLikes] = useState(story.likes_count);
  const [isHovered, setIsHovered] = useState(false);

  const toggleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !liked;
    setLiked(next);
    setLikes((n) => n + (next ? 1 : -1));

    const res = await fetch("/api/likes", {
      method: next ? "POST" : "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ story_id: story.id }),
    });

    if (!res.ok) {
      setLiked(!next);
      setLikes((n) => n - (next ? 1 : -1));
      toast.error("Sign in to like stories");
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: (index % 4) * 0.05, duration: 0.55 }}
      whileHover={{ y: -4 }}
      className="group cursor-pointer overflow-hidden rounded-2xl glass-card"
      onClick={() => onOpen?.(story)}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/10]">
        <Image
          src={story.image_url}
          alt={story.title}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 600px"
        />
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          animate={{ x: ["100%", "-100%"] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-charcoal via-bg-charcoal/20 to-transparent" />

        {/* Glass overlay on hover */}
        <motion.div
          className="absolute inset-0 glass-card backdrop-blur-sm p-5 flex flex-col justify-end pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="mb-3 flex items-center gap-3">
            <Avatar
              src={profile?.avatar_url}
              fallback={profile?.username ?? "?"}
            />
            <div>
              <p className="font-medium text-accent-warm">
                {profile?.username}
              </p>
              <p className="text-xs text-accent-glow">{story.tree_type}</p>
            </div>
          </div>
          <h3 className="font-[family-name:var(--font-cormorant)] text-2xl text-accent-warm">
            {story.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-accent-warm/70">
            {story.description}
          </p>
          {story.location_label && (
            <p className="mt-2 flex items-center gap-1 text-xs text-accent-warm/50">
              <MapPin className="h-3 w-3" />
              {story.location_label}
            </p>
          )}
          <div className="mt-4 flex items-center gap-5 text-sm text-accent-warm/60">
            <button
              type="button"
              onClick={toggleLike}
              className="flex items-center gap-1.5 transition:text-accent-glow"
            >
              <Heart
                className={`h-4 w-4 ${liked ? "fill-accent-glow text-accent-glow" : ""}`}
              />
              {likes}
            </button>
            <span className="flex items-center gap-1.5">
              <MessageCircle className="h-4 w-4" />
              {story.comments_count}
            </span>
            <button
              type="button"
              onClick={async (e) => {
                e.stopPropagation();
                try {
                  if (navigator.share) {
                    await navigator.share({
                      title: story.title,
                      url: `${window.location.origin}/feed?story=${story.id}`,
                    });
                  } else {
                    await navigator.clipboard.writeText(`${window.location.origin}/feed?story=${story.id}`);
                    toast.success("Link copied to clipboard!");
                  }
                } catch (err: any) {
                  if (err.name !== "AbortError" && err.name !== "InvalidStateError") {
                    console.error("Error sharing:", err);
                  }
                }
              }}
              className="flex items-center gap-1.5:text-accent-glow"
            >
              <Share2 className="h-4 w-4" />
            </button>
            <span className="ml-auto text-xs text-accent-warm/40">
              {formatRelativeTime(story.created_at)}
            </span>
          </div>
        </div>
        </motion.div>
      </div>
    </motion.article>
  );
}
