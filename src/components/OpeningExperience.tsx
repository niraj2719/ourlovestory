"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Gift,
  Heart,
  Lock,
  LogOut,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type { CoupleRole } from "@/types/scrapbook";
import { spawnHearts } from "@/lib/hearts";

interface OpeningExperienceProps {
  open: boolean;
  activeRole: CoupleRole | null;
  onComplete: (role: CoupleRole) => void;
  onLock: () => Promise<void>;
  onDismiss?: () => void;
}

export function OpeningExperience({
  open,
  activeRole,
  onComplete,
  onLock,
  onDismiss,
}: OpeningExperienceProps) {
  const [stage, setStage] = useState<"verify" | "surprise">("verify");
  const [phoneInput, setPhoneInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [verifiedRole, setVerifiedRole] = useState<CoupleRole | null>(null);

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const digits = phoneInput.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Please enter your 10-digit mobile number.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/verify-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: digits }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        role?: CoupleRole;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.role) {
        setError(
          data.error ||
            "Access denied. This private space is only for Niraj & Dikshika."
        );
        return;
      }

      setVerifiedRole(data.role);
      setPhoneInput("");
      if (data.role === "her") {
        setStage("surprise");
        spawnHearts(12);
      } else {
        spawnHearts(10);
        onComplete(data.role);
      }
    } catch {
      setError("Network error while verifying. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenSurprise = () => {
    spawnHearts(26, ["💖", "💕", "🌹", "✨", "❤️", "💋"]);
    const roleToUse = verifiedRole ?? activeRole ?? "her";
    onComplete(roleToUse);
    window.setTimeout(() => setStage("verify"), 350);
  };

  const handleSwitchOrLock = async () => {
    setStage("verify");
    setVerifiedRole(null);
    setError(null);
    await onLock();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gradient-to-br from-rose-950/92 via-[#4a0e36]/92 to-purple-950/95 backdrop-blur-md"
        >
          <motion.div
            key={stage}
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -12 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative bg-white/95 backdrop-blur-xl rounded-3xl p-8 md:p-10 max-w-md w-full text-center shadow-2xl border border-pink-200"
          >
            {onDismiss && activeRole && (
              <button
                type="button"
                onClick={onDismiss}
                aria-label="Close modal"
                className="absolute top-4 right-4 text-rose-400 hover:text-rose-700 p-1 transition"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            {stage === "verify" ? (
              <>
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#ff1493] to-[#9c27b0] text-white flex items-center justify-center shadow-lg mb-4 animate-heartbeat">
                  {activeRole ? (
                    <ShieldCheck className="w-8 h-8" />
                  ) : (
                    <Lock className="w-7 h-7" />
                  )}
                </div>

                <p className="eyebrow-label mb-1">PRIVATE COUPLE SPACE</p>
                <h2 className="text-4xl font-hand font-bold text-[#9c27b0] mb-2">
                  Our Little World
                </h2>
                <p className="text-sm text-rose-900/75 mb-6">
                  {activeRole
                    ? `Currently unlocked as ${
                        activeRole === "you" ? "Niraj" : "Dikshika"
                      }. Enter a registered mobile number to switch, or lock below.`
                    : "Enter your registered mobile number (Niraj or Dikshika) to unlock our memories ❤️"}
                </p>

                <form onSubmit={handleVerifySubmit} className="space-y-4">
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#ff1493] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="Enter 10-digit mobile number"
                      className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-pink-200 bg-rose-50/50 text-center font-semibold tracking-wider text-rose-950 focus:outline-none focus:ring-2 focus:ring-[#ff1493]"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-100 rounded-xl px-3 py-2">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#ff6b6b] via-[#ff1493] to-[#9c27b0] text-white font-extrabold shadow-lg hover:scale-[1.02] active:scale-95 transition disabled:opacity-60"
                  >
                    {loading ? "Verifying..." : "Unlock Our Memories 💖"}
                  </button>
                </form>

                {activeRole && (
                  <div className="mt-5 pt-4 border-t border-pink-100 flex items-center justify-center gap-3">
                    {activeRole === "her" && (
                      <button
                        type="button"
                        onClick={() => setStage("surprise")}
                        className="text-xs font-bold text-[#9c27b0] hover:underline"
                      >
                        Replay Surprise ✨
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleSwitchOrLock}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-800"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Lock Scrapbook
                    </button>
                  </div>
                )}

                <p className="mt-5 text-[11px] text-rose-500/80 flex items-center justify-center gap-1">
                  <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />
                  Protected access — Niraj &amp; Dikshika only
                </p>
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
