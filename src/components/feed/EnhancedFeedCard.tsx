"use client";

import { motion } from "framer-motion";
import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

interface EnhancedFeedCardProps {
  image: string;
  title: string;
  description: string;
  author: string;
  avatar: string;
  location: string;
  likes: number;
  comments: number;
  trees: number;
  co2: number;
}

export function EnhancedFeedCard({
  image,
  title,
  description,
  author,
  avatar,
  location,
  likes: initialLikes,
  comments,
  trees,
  co2,
}: EnhancedFeedCardProps) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(initialLikes);
  const [isHovered, setIsHovered] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  return (
    <motion.div
      className="overflow-hidden rounded-2xl glass-card depth-2"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Image container with zoom on hover */}
      <motion.div
        className="relative aspect-video overflow-hidden"
        animate={{ scale: isHovered ? 1.05 : 1 }}
        transition={{ duration: 0.4 }}
      >
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Shimmer loading effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          animate={{ x: ["100%", "-100%"] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />

        {/* Glass overlay on hover */}
        <motion.div
          className="absolute inset-0 glass-card backdrop-blur-sm p-6 flex flex-col justify-between"
          style={{ pointerEvents: "none" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Impact stats */}
          <div className="flex gap-4 justify-end">
            <div className="glass-card-sm px-3 py-1.5 rounded-full text-xs">
              <span className="text-accent-glow font-semibold">+{trees}</span>
              <span className="text-accent-warm/60 ml-1">trees</span>
            </div>
            <div className="glass-card-sm px-3 py-1.5 rounded-full text-xs">
              <span className="text-accent-glow font-semibold">{co2}T</span>
              <span className="text-accent-warm/60 ml-1">CO₂</span>
            </div>
          </div>

          {/* Location badge */}
          <div className="glass-card-sm px-4 py-2 rounded-full inline-flex items-center gap-2 w-fit">
            <span>📍</span>
            <span className="text-sm text-accent-warm">{location}</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Author info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.img
              src={avatar}
              alt={author}
              className="h-10 w-10 rounded-full object-cover border border-accent-glow/20"
              whileHover={{ scale: 1.1 }}
            />
            <div>
              <p className="text-sm font-medium text-accent-warm">{author}</p>
              <p className="text-xs text-accent-warm/50">Planter</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 hover:bg-accent-glow/10 rounded-lg transition-colors"
          >
            <Bookmark className="h-4 w-4 text-accent-warm/50 hover:text-accent-glow" />
          </motion.button>
        </div>

        {/* Title & description */}
        <div>
          <h3 className="text-lg font-semibold text-accent-warm">{title}</h3>
          <p className="mt-2 text-sm text-accent-warm/70 line-clamp-2">
            {description}
          </p>
        </div>

        {/* Interactions */}
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div className="flex gap-4">
            <motion.button
              onClick={handleLike}
              className="flex items-center gap-1.5 text-sm text-accent-warm/60 hover:text-accent-glow transition-colors"
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={liked ? { scale: [0.8, 1.2, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                <Heart
                  className="h-4 w-4"
                  fill={liked ? "currentColor" : "none"}
                />
              </motion.div>
              <span>{likes}</span>
            </motion.button>

            <motion.button
              className="flex items-center gap-1.5 text-sm text-accent-warm/60 hover:text-accent-glow transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              <MessageCircle className="h-4 w-4" />
              <span>{comments}</span>
            </motion.button>
          </div>

          <motion.button
            className="p-1.5 hover:bg-accent-glow/10 rounded-lg transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Share2 className="h-4 w-4 text-accent-warm/50 hover:text-accent-glow" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
