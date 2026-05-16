"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, MapPin, MessageCircle } from "lucide-react";
import type { Story } from "@/lib/types";
import { GlassCard } from "./GlassCard";

interface StoryCardProps {
  story: Story;
  index?: number;
}

export function StoryCard({ story, index = 0 }: StoryCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="group"
    >
      <GlassCard className="overflow-hidden" hover>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={story.image}
            alt={`${story.treeType} plantation by ${story.username}`}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 400px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir-bg/80 via-transparent to-transparent" />
        </div>
        <div className="space-y-3 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-noir-teal/30 text-sm font-semibold text-noir-glow">
              {story.avatar}
            </div>
            <div>
              <p className="font-medium text-noir-beige">{story.username}</p>
              <p className="text-xs text-noir-glow">{story.treeType}</p>
            </div>
          </div>
          <p className="line-clamp-2 text-sm leading-relaxed text-noir-beige/70">
            {story.preview}
          </p>
          <p className="flex items-center gap-1 text-xs text-noir-beige/50">
            <MapPin className="h-3 w-3" />
            {story.location}
          </p>
          <div className="flex gap-4 border-t border-white/5 pt-3 text-xs text-noir-beige/50">
            <span className="flex items-center gap-1">
              <Heart className="h-3.5 w-3.5 text-noir-glow/70" />
              {story.likes}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="h-3.5 w-3.5" />
              {story.comments}
            </span>
          </div>
        </div>
      </GlassCard>
    </motion.article>
  );
}
