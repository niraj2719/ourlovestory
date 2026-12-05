"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { incrementKissCount, subscribeKissCount } from "@/lib/coupleService";
import { spawnHearts } from "@/lib/hearts";
import type { SyncBackend } from "@/types/scrapbook";

export function KissSection() {
  const [totalKisses, setTotalKisses] = useState(0);
  const [syncMode, setSyncMode] = useState<SyncBackend>("local");
  const [showOverlay, setShowOverlay] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const unsub = subscribeKissCount((total, mode) => {
      setTotalKisses(total);
      setSyncMode(mode);
    });
    return () => {
      unsub();
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, []);

  const handleSendKiss = async () => {
    if (isSending) return;
    setIsSending(true);
    window.setTimeout(() => setIsSending(false), 600);

    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {
        // Autoplay may be blocked in some contexts
      });
    }

    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(50);
    }

    setShowOverlay(true);
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => setShowOverlay(false), 2600);

    spawnHearts(12, ["💋", "❤️", "💖", "🌹", "💕"]);
    const nextTotal = await incrementKissCount();
    setTotalKisses(nextTotal);
  };

  return (
    <section className="my-12 rounded-3xl py-16 px-6 bg-gradient-to-br from-[#ff6b6b] via-[#ff1493] to-[#9c27b0] text-white text-center relative overflow-hidden shadow-2xl">
      <div className="max-w-3xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-6xl font-hand font-bold mb-5">
          Thank You For Being You
        </h2>
        <p className="text-lg md:text-xl text-pink-50 mb-8 leading-relaxed">
          My life is infinitely better with you in it. I cherish every moment we
          share and look forward to creating countless more beautiful memories
          together.
        </p>

        <div className="inline-flex flex-col items-center gap-1.5 mb-6 bg-white/15 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/25">
          <p className="text-lg md:text-xl font-bold">
            Total Kisses Sent: {totalKisses.toLocaleString()} 💋
          </p>
          <span className="text-[11px] uppercase tracking-wider text-pink-100/85">
            {syncMode === "supabase"
              ? "Live Cloud Sync (Supabase)"
              : syncMode === "firebase"
              ? "Live Cloud Sync (Firestore)"
              : "Saved on this device"}
          </span>
        </div>

        <div>
          <button
            onClick={handleSendKiss}
            disabled={isSending}
            className="px-8 py-4 bg-white text-[#ff1493] hover:bg-pink-50 font-extrabold rounded-full shadow-xl hover:scale-105 active:scale-95 transition text-lg disabled:opacity-70"
          >
            💋 Send a Kiss!
          </button>
        </div>
      </div>

      <audio ref={audioRef} src="/audio/kiss-audio.mp3" preload="auto" />

      <AnimatePresence>
        {showOverlay && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1.1 }}
            exit={{ opacity: 0, scale: 0.75 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          >
            <div className="text-8xl md:text-9xl drop-shadow-2xl select-none">
              💋
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
