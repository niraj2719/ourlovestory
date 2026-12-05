"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Heart } from "lucide-react";
import { HERO_BOTTLE_MESSAGE, HERO_IMAGE } from "@/data/scrapbook";
import { spawnHearts } from "@/lib/hearts";

export function HeroSection() {
  const [bottleOpen, setBottleOpen] = useState(false);

  const toggleBottle = () => {
    setBottleOpen((prev) => !prev);
    spawnHearts(6);
  };

  return (
    <section
      className="relative min-h-[76vh] flex items-center justify-center text-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(24, 6, 15, 0.42) 0%, rgba(76, 5, 36, 0.56) 100%), url('${HERO_IMAGE}')`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-rose-950/60 via-transparent to-black/20 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-4xl px-6 py-24 text-white"
      >
        <span className="inline-block px-4 py-1.5 mb-5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs md:text-sm tracking-wider uppercase font-semibold">
          Niraj &amp; Dikshika • Since May 2021
        </span>

        <h1 className="text-5xl md:text-7xl font-hand leading-tight text-shadow-romantic mb-4 animate-heartbeat">
          For My Beautiful Girlfriend
        </h1>

        <p className="text-lg md:text-2xl italic text-rose-100 mb-8 font-light">
          Every moment with you is magical... ✨
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#messages"
            className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-md px-7 py-3.5 rounded-full border border-white/40 font-semibold transition hover:-translate-y-0.5 shadow-lg"
          >
            <ArrowDown className="w-4 h-4" />
            Discover More
          </a>
          <button
            onClick={() => spawnHearts(14)}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 px-7 py-3.5 rounded-full text-white font-semibold transition hover:scale-105 active:scale-95 shadow-xl shadow-rose-900/30"
          >
            <Heart className="w-4 h-4 fill-white" />
            Send Love 💕
          </button>
        </div>
      </motion.div>

      {/* Floating message in a bottle */}
      <div className="absolute right-6 bottom-16 md:bottom-20 z-20 flex flex-col items-end">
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
