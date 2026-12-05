"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Disc3,
  Heart,
  MailOpen,
  Star,
} from "lucide-react";
import {
  ENVELOPE_NOTES,
  LOVE_REASONS_CAROUSEL,
  SONG_LYRICS,
} from "@/data/scrapbook";
import { spawnHearts } from "@/lib/hearts";

export function LoveNotesSection() {
  const [openEnvelopes, setOpenEnvelopes] = useState<Record<number, boolean>>(
    {}
  );
  const [lyricIndex, setLyricIndex] = useState(0);
  const [reasonIndex, setReasonIndex] = useState(0);

  const toggleEnvelope = (id: number) => {
    setOpenEnvelopes((prev) => {
      const nextOpen = !prev[id];
      if (nextOpen) spawnHearts(5);
      return { ...prev, [id]: nextOpen };
    });
  };

  const nextLyric = () => {
    setLyricIndex((prev) => (prev + 1) % SONG_LYRICS.length);
  };

  const nextReason = () => {
    setReasonIndex((prev) => (prev + 1) % LOVE_REASONS_CAROUSEL.length);
  };

  const prevReason = () => {
    setReasonIndex(
      (prev) =>
        (prev - 1 + LOVE_REASONS_CAROUSEL.length) % LOVE_REASONS_CAROUSEL.length
    );
  };

  const renderIcon = (icon: "envelope" | "heart" | "star") => {
    if (icon === "envelope")
      return <MailOpen className="w-8 h-8 text-[#ff1493] mx-auto mb-3 group-hover:-rotate-6 transition" />;
    if (icon === "heart")
      return <Heart className="w-8 h-8 text-[#ff6b6b] mx-auto mb-3 fill-[#ff6b6b]/20 group-hover:scale-110 transition" />;
    return <Star className="w-8 h-8 text-[#9c27b0] mx-auto mb-3 fill-[#9c27b0]/20 group-hover:rotate-12 transition" />;
  };

  return (
    <section id="messages" className="py-12">
      <div className="text-center mb-9">
        <p className="eyebrow-label mb-1">FROM MY HEART TO YOURS</p>
        <h2 className="text-4xl md:text-5xl section-script-title font-bold">
          Sweet Messages For You
        </h2>
        <p className="text-rose-800/65 text-sm mt-2">
          Tap each envelope to open a note from my heart
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ENVELOPE_NOTES.map((note) => {
          const isOpen = Boolean(openEnvelopes[note.id]);
          return (
            <motion.button
              type="button"
              key={note.id}
              onClick={() => toggleEnvelope(note.id)}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group text-left p-6 glass-card rounded-3xl transition"
            >
              <div className="text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#f8bbd0]/40 flex items-center justify-center mb-3">
                  {renderIcon(note.icon)}
                </div>
                <h3 className="font-hand font-bold text-[#9c27b0] text-2xl">
                  {note.title}
                </h3>
                <span className="text-xs font-semibold text-[#ff1493]/75">
                  {isOpen ? "Tap to fold" : "Tap to open"}
                </span>
              </div>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-4 pt-4 border-t border-pink-100 text-rose-950/85 leading-relaxed text-sm md:text-base">
                      {note.message}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      {/* Song Lyrics + Things I Love About You */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card rounded-3xl p-6 flex flex-col justify-between text-center">
          <div>
            <div className="inline-flex items-center gap-2 text-[#9c27b0] font-hand font-bold text-3xl mb-3">
              <Disc3
                className="w-6 h-6 text-[#ff1493] animate-spin"
                style={{ animationDuration: "6s" }}
              />
              Our Song Lyrics
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={lyricIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="italic text-rose-950/85 leading-relaxed py-5 px-4 bg-[#f8bbd0]/20 rounded-2xl border border-pink-100"
              >
                &ldquo;{SONG_LYRICS[lyricIndex]}&rdquo;
              </motion.p>
            </AnimatePresence>
          </div>
          <div>
            <button
              onClick={nextLyric}
              className="mt-4 px-5 py-2 bg-[#f8bbd0]/45 hover:bg-[#f8bbd0]/70 text-[#9c27b0] font-bold text-sm rounded-full transition"
            >
              New Lyric 🎶
            </button>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-3xl font-hand font-bold text-[#9c27b0] text-center mb-4">
              Things I Love About You
            </h3>
            <div className="min-h-[150px] flex items-center justify-center px-4 bg-[#f8bbd0]/20 rounded-2xl border border-pink-100">
              <AnimatePresence mode="wait">
                <motion.p
                  key={reasonIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="text-base md:text-lg text-rose-950/90 text-center leading-relaxed"
                >
                  {LOVE_REASONS_CAROUSEL[reasonIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              onClick={prevReason}
              aria-label="Previous reason"
              className="p-2.5 bg-[#f8bbd0]/45 hover:bg-[#f8bbd0]/70 text-[#9c27b0] rounded-full transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold text-[#ff1493]">
              {reasonIndex + 1} / {LOVE_REASONS_CAROUSEL.length}
            </span>
            <button
              onClick={nextReason}
              aria-label="Next reason"
              className="p-2.5 bg-[#f8bbd0]/45 hover:bg-[#f8bbd0]/70 text-[#9c27b0] rounded-full transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
