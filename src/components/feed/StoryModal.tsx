"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  MapPin,
  MessageCircle,
  Share2,
  X,
  Send,
  Leaf,
} from "lucide-react";
import type { Story, Comment } from "@/types/database";
import { Avatar } from "@/components/ui/avatar";
import { formatRelativeTime } from "@/lib/utils";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

interface StoryModalProps {
  story: Story;
  onClose: () => void;
}

/* ─── floating heart on double-tap ─── */
function FloatingHeart({ id }: { id: number }) {
  return (
    <motion.div
      key={id}
      className="pointer-events-none absolute left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2"
      initial={{ opacity: 1, scale: 0.4, y: 0 }}
      animate={{ opacity: 0, scale: 1.8, y: -120 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <Heart className="h-20 w-20 fill-red-500 text-red-500 drop-shadow-lg" />
    </motion.div>
  );
}

/* ─── single comment row ─── */
function CommentRow({ comment }: { comment: Comment }) {
  const profile = comment.profiles;
  return (
    <div className="flex gap-3 py-3">
      <Avatar src={profile?.avatar_url} fallback={profile?.username ?? "?"} className="h-8 w-8 flex-shrink-0" />
      <div className="min-w-0 flex-1">
        <span className="mr-2 text-sm font-semibold text-accent-warm">
          {profile?.username ?? "user"}
        </span>
        <span className="text-sm text-accent-warm/75">{comment.content}</span>
        <p className="mt-0.5 text-[11px] text-accent-warm/40">
          {formatRelativeTime(comment.created_at)}
        </p>
      </div>
    </div>
  );
}

export function StoryModal({ story, onClose }: StoryModalProps) {
  const profile = story.profiles;

  /* ── like state ── */
  const [liked, setLiked] = useState(story.liked_by_me ?? false);
  const [likes, setLikes] = useState(story.likes_count);
  const [hearts, setHearts] = useState<number[]>([]);
  const lastTap = useRef(0);

  /* ── comments state ── */
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const commentsEndRef = useRef<HTMLDivElement>(null);

  /* ── fetch existing comments ── */
  useEffect(() => {
    fetch(`/api/comments?story_id=${story.id}`)
      .then((r) => r.json())
      .then((d) => setComments(d.comments ?? []));
  }, [story.id]);

  /* ── real-time new comments via Supabase ── */
  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel(`story-comments-${story.id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "comments",
          filter: `story_id=eq.${story.id}`,
        },
        async (payload) => {
          // fetch with profile join so username shows correctly
          const { data } = await supabase
            .from("comments")
            .select("*, profiles:user_id(id, username, avatar_url)")
            .eq("id", payload.new.id)
            .single();
          if (data) {
            setComments((prev) => {
              // avoid duplicate if we already optimistically added it
              if (prev.find((c) => c.id === data.id)) return prev;
              return [...prev, data as Comment];
            });
          }
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [story.id]);

  /* ── scroll to latest comment ── */
  useEffect(() => {
    commentsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [comments]);

  /* ── close on Escape ── */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  /* ── like toggle ── */
  const toggleLike = useCallback(async () => {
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
  }, [liked, story.id]);

  /* ── double-tap like on image ── */
  const handleImageTap = useCallback(() => {
    const now = Date.now();
    if (now - lastTap.current < 350) {
      if (!liked) {
        setLiked(true);
        setLikes((n) => n + 1);
        fetch("/api/likes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ story_id: story.id }),
        });
      }
      setHearts((h) => [...h, now]);
      setTimeout(() => setHearts((h) => h.filter((id) => id !== now)), 900);
    }
    lastTap.current = now;
  }, [liked, story.id]);

  /* ── post comment ── */
  const submitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = commentText.trim();
    if (!text) return;
    setSubmitting(true);

    // optimistic add
    const optimistic: Comment = {
      id: `opt-${Date.now()}`,
      story_id: story.id,
      user_id: "",
      content: text,
      created_at: new Date().toISOString(),
    };
    setComments((prev) => [...prev, optimistic]);
    setCommentText("");

    const res = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ story_id: story.id, content: text }),
    });

    if (!res.ok) {
      setComments((prev) => prev.filter((c) => c.id !== optimistic.id));
      toast.error("Sign in to comment");
    }
    setSubmitting(false);
  };

  return (
    <AnimatePresence>
      {/* backdrop */}
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* modal container */}
        <motion.div
          className="relative flex h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl glass-card"
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* ── LEFT: image panel ── */}
          <div
            className="relative flex-1 cursor-pointer overflow-hidden bg-black select-none"
            onClick={handleImageTap}
          >
            <Image
              src={story.image_url}
              alt={story.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            {/* bottom gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            {/* tree badge */}
            <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 backdrop-blur-sm">
              <Leaf className="h-3.5 w-3.5 text-accent-glow" />
              <span className="text-xs font-medium text-accent-glow">{story.tree_type}</span>
            </div>

            {/* location */}
            {story.location_label && (
              <div className="absolute bottom-4 left-4 flex items-center gap-1 text-xs text-white/70">
                <MapPin className="h-3 w-3" />
                {story.location_label}
              </div>
            )}

            {/* floating hearts on double-tap */}
            {hearts.map((id) => <FloatingHeart key={id} id={id} />)}
          </div>

          {/* ── RIGHT: info + comments panel ── */}
          <div className="flex w-[340px] flex-shrink-0 flex-col border-l border-white/10">
            {/* header */}
            <div className="flex items-center gap-3 border-b border-white/10 p-4">
              <Avatar src={profile?.avatar_url} fallback={profile?.username ?? "?"} className="h-9 w-9" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-accent-warm">
                  {profile?.username ?? "Planter"}
                </p>
                <p className="text-xs text-accent-warm/50">
                  {formatRelativeTime(story.created_at)}
                </p>
              </div>
              <button
                onClick={onClose}
                className="ml-auto rounded-full p-1.5 text-accent-warm/50 transition hover:bg-white/10 hover:text-accent-warm"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* story caption */}
            <div className="border-b border-white/10 p-4">
              <h2 className="font-[family-name:var(--font-cormorant)] text-xl text-accent-warm">
                {story.title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-accent-warm/70">
                {story.description}
              </p>
            </div>

            {/* comments list */}
            <div className="flex-1 overflow-y-auto px-4">
              {comments.length === 0 ? (
                <p className="py-8 text-center text-sm text-accent-warm/30">
                  No comments yet. Be the first! 🌱
                </p>
              ) : (
                comments.map((c) => <CommentRow key={c.id} comment={c} />)
              )}
              <div ref={commentsEndRef} />
            </div>

            {/* action bar */}
            <div className="border-t border-white/10 p-4">
              <div className="mb-3 flex items-center gap-4 text-accent-warm/60">
                <button
                  onClick={toggleLike}
                  className="flex items-center gap-1.5 text-sm transition hover:text-accent-glow"
                >
                  <motion.div
                    animate={liked ? { scale: [1, 1.4, 1] } : { scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Heart
                      className={`h-5 w-5 ${
                        liked ? "fill-red-500 text-red-500" : ""
                      }`}
                    />
                  </motion.div>
                  <span>{likes}</span>
                </button>
                <span className="flex items-center gap-1.5 text-sm">
                  <MessageCircle className="h-5 w-5" />
                  {comments.length}
                </span>
                <button
                  className="ml-auto transition hover:text-accent-glow"
                  onClick={async () => {
                    try {
                      if (navigator.share) {
                        await navigator.share({
                          title: story.title,
                          url: `${window.location.origin}/feed?story=${story.id}`,
                        });
                      } else {
                        // Fallback for browsers that don't support Web Share API
                        await navigator.clipboard.writeText(`${window.location.origin}/feed?story=${story.id}`);
                        toast.success("Link copied to clipboard!");
                      }
                    } catch (err: any) {
                      // Ignore abort errors (user cancelled share) or 'earlier share' state errors
                      if (err.name !== "AbortError" && err.name !== "InvalidStateError") {
                        console.error("Error sharing:", err);
                      }
                    }
                  }}
                >
                  <Share2 className="h-5 w-5" />
                </button>
              </div>

              {/* comment input */}
              <form onSubmit={submitComment} className="flex gap-2">
                <input
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Add a comment…"
                  maxLength={500}
                  className="flex-1 rounded-full bg-white/5 px-4 py-2 text-sm text-accent-warm placeholder:text-accent-warm/30 outline-none focus:ring-1 focus:ring-accent-glow/50"
                />
                <button
                  type="submit"
                  disabled={!commentText.trim() || submitting}
                  className="rounded-full bg-accent-glow/20 p-2 text-accent-glow transition hover:bg-accent-glow/30 disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
