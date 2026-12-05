"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Sparkles,
} from "lucide-react";
import { HERO_BOTTLE_MESSAGE, HERO_PORTRAIT_IMAGES } from "@/data/scrapbook";
import { spawnHearts } from "@/lib/hearts";

const FLOATING_HEARTS = [
  { id: 1, left: "8%", delay: 0, duration: 7.5, size: 18 },
  { id: 2, left: "18%", delay: 1.8, duration: 9.2, size: 14 },
  { id: 3, left: "31%", delay: 0.7, duration: 8.4, size: 22 },
  { id: 4, left: "47%", delay: 2.6, duration: 10.1, size: 15 },
  { id: 5, left: "63%", delay: 1.1, duration: 8.8, size: 20 },
  { id: 6, left: "78%", delay: 3.1, duration: 9.5, size: 16 },
  { id: 7, left: "89%", delay: 0.4, duration: 7.9, size: 21 },
];

export function HeroSection() {
  const [bottleOpen, setBottleOpen] = useState(false);
  const [portraitIdx, setPortraitIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPortraitIdx((prev) => (prev + 1) % HERO_PORTRAIT_IMAGES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  const toggleBottle = () => {
    setBottleOpen((prev) => !prev);
    spawnHearts(6);
  };

  const activePortrait = HERO_PORTRAIT_IMAGES[portraitIdx];

  return (
    <section className="relative min-h-[78vh] flex items-center overflow-hidden py-16 md:py-24 bg-[#2b091c]">
      {/* Sharp, clear full-bleed background couple photo (no card blocking faces) */}
      <AnimatePresence mode="wait">
        <motion.img
          key={activePortrait.src}
          src={activePortrait.src}
          alt={activePortrait.caption}
          initial={{ opacity: 0.35, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.35 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
        />
      </AnimatePresence>

      {/* Left-weighted subtle readability scrim so both faces remain clear */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#240616]/80 via-[#240616]/35 to-black/15 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#240616]/65 via-transparent to-black/20 pointer-events-none" />

      {/* Subtle floating hearts ambiance */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {FLOATING_HEARTS.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: "105%", opacity: 0 }}
            animate={{
              y: ["105%", "-15%"],
              opacity: [0, 0.55, 0.55, 0],
              x: [0, 14, -10, 8],
            }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ left: heart.left, fontSize: heart.size }}
            className="absolute bottom-0 text-pink-200/80 select-none"
          >
            ♥
          </motion.div>
        ))}
      </div>

      {/* Left-aligned hero content (leaves right side & faces unobstructed) */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="max-w-lg text-center md:text-left text-white"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs md:text-sm tracking-[0.18em] uppercase font-bold text-pink-100"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-300" />
            Niraj &amp; Dikshika • Since May 2021
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.85 }}
            className="text-5xl sm:text-6xl font-hand leading-tight text-shadow-romantic mb-4"
          >
            For My Beautiful Girlfriend
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.85 }}
            className="text-lg md:text-xl italic text-rose-100/95 mb-7 font-light"
          >
            Every moment with you is magical... ✨
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="flex flex-wrap justify-center md:justify-start gap-4"
          >
            <a
              href="#messages"
              className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-md px-7 py-3.5 rounded-full border border-white/40 font-bold transition hover:-translate-y-0.5 shadow-lg"
            >
              <ArrowDown className="w-4 h-4" />
              Discover More
            </a>
            <button
              onClick={() => spawnHearts(16)}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#ff6b6b] via-[#ff1493] to-[#9c27b0] hover:opacity-95 px-7 py-3.5 rounded-full text-white font-bold transition hover:scale-105 active:scale-95 shadow-xl shadow-rose-950/40"
            >
              <Heart className="w-4 h-4 fill-white" />
              Send Love 💕
            </button>
          </motion.div>

          {/* Compact background photo switcher pill */}
          <div className="mt-7 inline-flex items-center gap-2 bg-black/35 backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5 text-xs text-pink-100">
            <button
              type="button"
              onClick={() =>
                setPortraitIdx(
                  (prev) =>
                    (prev - 1 + HERO_PORTRAIT_IMAGES.length) %
                    HERO_PORTRAIT_IMAGES.length
                )
              }
              aria-label="Previous background photo"
              className="p-1 rounded-full hover:bg-white/20 transition"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="font-semibold px-1">
              {activePortrait.caption} ({portraitIdx + 1}/
              {HERO_PORTRAIT_IMAGES.length})
            </span>
            <button
              type="button"
              onClick={() =>
                setPortraitIdx(
                  (prev) => (prev + 1) % HERO_PORTRAIT_IMAGES.length
                )
              }
              aria-label="Next background photo"
              className="p-1 rounded-full hover:bg-white/20 transition"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating message in a bottle */}
      <div className="absolute right-5 bottom-14 md:bottom-16 z-20 flex flex-col items-end">
        <AnimatePresence>
          {bottleOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              className="mb-3 bg-white/95 backdrop-blur-md text-rose-900 p-4 rounded-2xl shadow-2xl text-sm w-64 text-center border border-rose-200"
            >
              {HERO_BOTTLE_MESSAGE}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={toggleBottle}
          aria-label="Open message in a bottle"
          className="animate-float-slow bg-white/20 hover:bg-white/30 backdrop-blur-md p-3 rounded-full border border-white/40 shadow-xl transition hover:scale-110"
        >
          <span className="text-3xl select-none" role="img" aria-hidden="true">
            🍾
          </span>
        </button>
      </div>
    </section>
  );
}
