"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, MapPin, MessageCircle } from "lucide-react";
import type { Story } from "@/types/database";
import { GlassCard } from "./GlassCard";
import { Avatar } from "./avatar";

interface StoryCardProps {
  story: Story;
  index?: number;
}

export function StoryCard({ story, index = 0 }: StoryCardProps) {
  const profile = story.profiles;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="group"
    >
      <Link href={`/feed?story=${story.id}`}>
        <GlassCard className="overflow-hidden transition duration-300 hover:-translate-y-1">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={story.image_url}
              alt={`${story.tree_type} plantation by ${profile?.username ?? "planter"}`}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 400px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-charcoal/80 via-transparent to-transparent" />
          </div>
          <div className="space-y-3 p-5">
            <div className="flex items-center gap-3">
              <Avatar
                src={profile?.avatar_url}
                fallback={profile?.username ?? "?"}
                className="h-10 w-10 text-sm"
              />
              <div>
                <p className="font-medium text-accent-warm">
                  {profile?.username ?? "Anonymous"}
                </p>
                <p className="text-xs text-accent-glow">{story.tree_type}</p>
              </div>
            </div>
            <p className="line-clamp-2 text-sm leading-relaxed text-accent-warm/70">
              {story.description}
            </p>
            {story.location_label && (
              <p className="flex items-center gap-1 text-xs text-accent-warm/50">
                <MapPin className="h-3 w-3" />
                {story.location_label}
              </p>
            )}
            <div className="flex gap-4 border-t border-white/5 pt-3 text-xs text-accent-warm/50">
              <span className="flex items-center gap-1">
                <Heart className="h-3.5 w-3.5 text-accent-glow/70" />
                {story.likes_count}
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="h-3.5 w-3.5" />
                {story.comments_count}
              </span>
            </div>
          </div>
        </GlassCard>
      </Link>
    </motion.article>
  );
}
