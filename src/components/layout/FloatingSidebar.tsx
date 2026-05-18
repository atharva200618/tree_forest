"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Leaf, Zap, Trophy, Flame } from "lucide-react";

interface FloatingSidebarProps {
  trees?: number;
  streak?: number;
  xp?: number;
  impact?: number;
}

export function FloatingSidebar({
  trees = 42,
  streak = 7,
  xp = 1250,
  impact = 156.4,
}: FloatingSidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const stats = [
    { icon: Leaf, label: "Trees", value: trees, color: "accent-moss" },
    { icon: Flame, label: "Streak", value: streak, color: "accent-glow" },
    { icon: Trophy, label: "Level", value: Math.floor(xp / 500), color: "accent-warm" },
    { icon: Zap, label: "Impact", value: `${impact}T`, color: "accent-glow" },
  ];

  return (
    <>
      {/* Floating toggle button */}
      <motion.button
        className="fixed bottom-8 right-8 z-40 glass-card-sm p-3 rounded-full hover:glass-card transition-all"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? (
          <ChevronRight className="h-5 w-5 text-accent-glow" />
        ) : (
          <ChevronLeft className="h-5 w-5 text-accent-glow" />
        )}
      </motion.button>

      {/* Floating sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: isMobile ? 300 : 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isMobile ? 300 : 400 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="fixed bottom-24 right-8 z-50 w-80 glass-card p-6 rounded-2xl"
          >
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-6"
            >
              <h3 className="text-xl font-light text-accent-warm">
                Your Ecosystem
              </h3>
              <p className="mt-1 text-xs text-accent-glow/60">
                Realtime impact dashboard
              </p>
            </motion.div>

            {/* Stats Grid */}
            <div className="space-y-4">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    className="glass-card-sm p-4 rounded-xl flex items-center justify-between hover:depth-1 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-${stat.color}/20`}>
                        <Icon className={`h-4 w-4 text-${stat.color}`} />
                      </div>
                      <span className="text-sm text-accent-warm/70">
                        {stat.label}
                      </span>
                    </div>
                    <motion.span
                      className={`font-semibold text-${stat.color}`}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring" }}
                    >
                      {stat.value}
                    </motion.span>
                  </motion.div>
                );
              })}
            </div>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 pt-6 border-t border-white/5"
            >
              <div className="flex justify-between mb-2">
                <span className="text-xs text-accent-warm/60">XP to next level</span>
                <span className="text-xs text-accent-glow font-semibold">
                  {xp % 500}/500
                </span>
              </div>
              <div className="h-2 bg-bg-graphite/50 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-accent-moss to-accent-glow"
                  initial={{ width: 0 }}
                  animate={{ width: `${((xp % 500) / 500) * 100}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </motion.div>

            {/* CTA */}
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-6 w-full py-2 px-4 rounded-lg bg-accent-moss/20 hover:bg-accent-moss/30 text-accent-moss font-medium transition-colors"
            >
              View Full Dashboard →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
