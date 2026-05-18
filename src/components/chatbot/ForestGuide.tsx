"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

const QUICK = [
  "Best trees for Rajasthan?",
  "Watering schedule for Neem",
  "How to upload my story?",
];

export function ForestGuide() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: "user", content: text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "assistant", content: data.message },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: "Forest Guide is resting. Try again in a moment.",
        },
      ]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent-moss to-bg-graphite shadow-[0_0_40px_rgba(126,231,135,0.25)]"
        animate={{
          scale: [1, 1.06, 1],
          boxShadow: [
            "0 0 24px rgba(126,231,135,0.2)",
            "0 0 48px rgba(126,231,135,0.45)",
            "0 0 24px rgba(126,231,135,0.2)",
          ],
        }}
        transition={{ duration: 3.5, repeat: Infinity }}
        aria-label="Forest Guide AI"
      >
        <Sparkles className="h-6 w-6 text-accent-glow" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-bg-charcoal/70 backdrop-blur-md"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ type: "spring", damping: 26, stiffness: 280 }}
              className="fixed bottom-24 right-4 left-4 z-50 mx-auto flex max-h-[70vh] max-w-md flex-col overflow-hidden rounded-2xl border border-accent-glow/15 glass-card sm:right-6 sm:left-auto"
            >
              <motion.div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-glow/20">
                    <Sparkles className="h-4 w-4 text-accent-glow" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-accent-warm">Forest Guide</p>
                    <p className="text-xs text-accent-glow">AI · environment focused</p>
                  </div>
                </div>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close">
                  <X className="h-5 w-5 text-accent-warm/50" />
                </button>
              </motion.div>

              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                {messages.length === 0 && (
                  <p className="text-sm text-accent-warm/60">
                    Namaste! Ask about trees, care, climate, or uploading your story.
                  </p>
                )}
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                      m.role === "user"
                        ? "ml-auto border border-accent-moss/30 bg-accent-moss/20 text-accent-warm"
                        : "border border-accent-glow/15 bg-bg-graphite/30 text-accent-warm/90"
                    }`}
                  >
                    {m.content}
                  </div>
                ))}
                {typing && (
                  <div className="flex gap-1 rounded-2xl border border-accent-glow/10 bg-bg-graphite/20 px-4 py-3 w-fit">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-2 w-2 rounded-full bg-accent-glow"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      />
                    ))}
                  </div>
                )}
                <div ref={bottomRef} />
              </div>

              <div className="flex flex-wrap gap-2 border-t border-white/5 p-3">
                {messages.length === 0 &&
                  QUICK.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => send(q)}
                      className="rounded-full border border-accent-glow/20 px-3 py-1 text-xs text-accent-warm/70:text-accent-glow"
                    >
                      {q}
                    </button>
                  ))}
              </div>

              <div className="flex gap-2 border-t border-white/5 p-3">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send(input)}
                  placeholder="Ask the forest..."
                  className="flex-1 rounded-xl bg-bg-charcoal/80 px-3 py-2 text-sm text-accent-warm outline-none ring-1 ring-white/5 focus:ring-accent-glow/30"
                />
                <button
                  type="button"
                  onClick={() => send(input)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-glow text-bg-charcoal"
                  aria-label="Send"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
