"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Heart, Sparkles, X } from "lucide-react";
import type { CoupleRole } from "@/types/scrapbook";
import { spawnHearts } from "@/lib/hearts";

interface OpeningExperienceProps {
  open: boolean;
  onComplete: (role: CoupleRole) => void;
  onDismiss?: () => void;
}

export function OpeningExperience({
  open,
  onComplete,
  onDismiss,
}: OpeningExperienceProps) {
  const [stage, setStage] = useState<"choose" | "surprise">("choose");
  const [pickedRole, setPickedRole] = useState<CoupleRole>("her");

  const handleChoose = (role: CoupleRole) => {
    setPickedRole(role);
    if (role === "her") {
      setStage("surprise");
      spawnHearts(10);
    } else {
      onComplete(role);
    }
  };

  const handleOpenSurprise = () => {
    spawnHearts(24, ["💖", "💕", "🌹", "✨", "❤️", "💋"]);
    onComplete(pickedRole);
    window.setTimeout(() => setStage("choose"), 400);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gradient-to-br from-rose-950/85 via-[#4a0e36]/85 to-purple-950/90 backdrop-blur-md"
        >
          <motion.div
            key={stage}
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -12 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative bg-white/95 backdrop-blur-xl rounded-3xl p-8 md:p-10 max-w-md w-full text-center shadow-2xl border border-pink-200"
          >
            {onDismiss && (
              <button
                type="button"
                onClick={onDismiss}
                aria-label="Close welcome modal"
                className="absolute top-4 right-4 text-rose-400 hover:text-rose-700 p-1 transition"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            {stage === "choose" ? (
              <>
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#ff1493] to-[#9c27b0] text-white flex items-center justify-center shadow-lg mb-4 animate-heartbeat">
                  <Heart className="w-8 h-8 fill-white" />
                </div>

                <p className="eyebrow-label mb-1">OUR LITTLE UNIVERSE</p>
                <h2 className="text-4xl font-hand font-bold text-[#9c27b0] mb-2">
                  Welcome Home
                </h2>
                <p className="text-sm text-rose-900/75 mb-7">
                  Choose who&apos;s opening our scrapbook today so we can
                  personalize your surprise ✨
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => handleChoose("her")}
                    className="group p-4 rounded-2xl bg-gradient-to-br from-[#ff6b6b] via-[#ff1493] to-[#9c27b0] text-white font-bold shadow-lg hover:scale-[1.03] transition flex flex-col items-center gap-1"
                  >
                    <span className="text-2xl">👸🏻</span>
                    <span>Dikshika</span>
                    <span className="text-[11px] font-normal text-pink-100">
                      Open my surprise
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleChoose("you")}
                    className="group p-4 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white font-bold shadow-lg hover:scale-[1.03] transition flex flex-col items-center gap-1"
                  >
                    <span className="text-2xl">🤴🏻</span>
                    <span>Niraj</span>
                    <span className="text-[11px] font-normal text-sky-100">
                      Enter scrapbook
                    </span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="w-20 h-20 mx-auto rounded-full bg-[#f8bbd0]/45 flex items-center justify-center mb-5 relative">
                  <Gift className="w-10 h-10 text-[#ff1493] animate-bounce" />
                  <Sparkles className="w-5 h-5 text-[#9c27b0] absolute -top-1 -right-1 animate-pulse" />
                </div>

                <p className="eyebrow-label mb-1">SPECIALLY MADE FOR YOU</p>
                <h2 className="text-4xl md:text-5xl font-hand font-bold text-[#9c27b0] mb-3">
                  Hey Beautiful Dikshika ❤️
                </h2>
                <p className="text-rose-950/85 text-sm md:text-base leading-relaxed mb-7">
                  Every photo, song, hidden note, and little counter inside this
                  page was crafted just for you. Ready to step inside our
                  memories?
                </p>

                <button
                  type="button"
                  onClick={handleOpenSurprise}
                  className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-[#ff6b6b] via-[#ff1493] to-[#9c27b0] text-white font-extrabold text-base shadow-xl hover:scale-[1.03] active:scale-95 transition inline-flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  Open Your Surprise 🎁
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
