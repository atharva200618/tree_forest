"use client";

import { motion } from "framer-motion";
import { EnhancedFeedCard } from "./EnhancedFeedCard";
import { useState } from "react";

interface FeedItem {
  id: string;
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

interface EnhancedFeedViewProps {
  items: FeedItem[];
}

export function EnhancedFeedView({ items }: EnhancedFeedViewProps) {
  const [filter, setFilter] = useState<"all" | "recent" | "trending" | "saved">(
    "all"
  );

  const filters = ["all", "recent", "trending", "saved"] as const;

  return (
    <div className="space-y-8 py-8">
      {/* Filter tabs */}
      <motion.div
        className="flex gap-3 px-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {filters.map((f) => (
          <motion.button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === f
                ? "glass-card text-accent-glow"
                : "text-accent-warm/60 hover:text-accent-warm"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </motion.button>
        ))}
      </motion.div>

      {/* Feed grid */}
      <div className="grid gap-6 px-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <EnhancedFeedCard {...item} />
          </motion.div>
        ))}
      </div>

      {/* Load more button */}
      <motion.div
        className="flex justify-center pt-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <motion.button
          className="px-8 py-3 glass-card rounded-full text-accent-warm hover:text-accent-glow font-medium transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Load More Stories
        </motion.button>
      </motion.div>
    </div>
  );
}
