"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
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
    }, 5500);
    return () => window.clearInterval(id);
  }, []);

  const toggleBottle = () => {
    setBottleOpen((prev) => !prev);
    spawnHearts(6);
  };

  const activePortrait = HERO_PORTRAIT_IMAGES[portraitIdx];

  return (
    <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden py-14 md:py-24 bg-gradient-to-br from-[#2b091c] via-[#5c0d3b] to-[#3a0b4a]">
      {/* Soft ambient blurred backdrop from the active photo (no faces obscured) */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-2xl scale-110 opacity-35 transition-all duration-700 pointer-events-none"
        style={{ backgroundImage: `url('${activePortrait.src}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#240616]/85 via-transparent to-black/25 pointer-events-none" />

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
            className="absolute bottom-0 text-pink-200/75 select-none"
          >
            ♥
          </motion.div>
        ))}
      </div>

      {/* Cinematic 2-column layout: text on left, clear unobstructed couple photo on right */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="lg:col-span-6 text-center lg:text-left text-white"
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
            className="text-5xl sm:text-6xl md:text-7xl font-hand leading-tight text-shadow-romantic mb-4"
          >
            For My Beautiful Girlfriend
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.85 }}
            className="text-lg md:text-2xl italic text-rose-100/95 mb-8 font-light max-w-xl mx-auto lg:mx-0"
          >
            Every moment with you feels like cinema—warm, magical, and worth
            remembering forever. ✨
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="flex flex-wrap justify-center lg:justify-start gap-4"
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
        </motion.div>

        {/* Right: Unobstructed Couple Portrait Frame (both faces 100% clear) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.9, ease: "easeOut" }}
          className="lg:col-span-6 flex flex-col items-center"
        >
          <div className="bg-white p-3.5 pb-5 rounded-3xl shadow-2xl border border-pink-100 max-w-[370px] w-full">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-rose-100">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePortrait.src}
                  src={activePortrait.src}
                  alt={activePortrait.caption}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55 }}
                  className="w-full h-full object-cover object-top"
                />
              </AnimatePresence>
            </div>

            <div className="pt-3.5 px-1 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-hand text-2xl font-bold text-[#9c27b0] truncate">
                  {activePortrait.caption}
                </p>
                <div className="mt-1 flex items-center gap-3 text-xs text-rose-700/75 font-semibold">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#ff1493]" />
                    {activePortrait.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#ff1493]" />
                    {activePortrait.location}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setPortraitIdx(
                      (prev) =>
                        (prev - 1 + HERO_PORTRAIT_IMAGES.length) %
                        HERO_PORTRAIT_IMAGES.length
                    )
                  }
                  aria-label="Previous hero photo"
                  className="p-2 rounded-full bg-rose-50 hover:bg-rose-100 text-[#9c27b0] transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPortraitIdx(
                      (prev) => (prev + 1) % HERO_PORTRAIT_IMAGES.length
                    )
                  }
                  aria-label="Next hero photo"
                  className="p-2 rounded-full bg-rose-50 hover:bg-rose-100 text-[#9c27b0] transition"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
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
