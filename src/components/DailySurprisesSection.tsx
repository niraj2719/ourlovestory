"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays, Gift, HeartPulse, ListChecks, Lock, RefreshCw } from "lucide-react";
import { DAILY_CHALLENGES, SURPRISE_MESSAGES } from "@/data/scrapbook";
import { spawnHearts } from "@/lib/hearts";

function getCountdownToMidnight(): string {
  const now = new Date();
  const tomorrow = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0,
    0,
    0
  );
  const diff = Math.max(0, tomorrow.getTime() - now.getTime());
  const hrs = Math.floor(diff / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(
    2,
    "0"
  )}:${String(secs).padStart(2, "0")}`;
}

export function DailySurprisesSection() {
  const [surpriseIdx, setSurpriseIdx] = useState(0);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [countdown, setCountdown] = useState("24:00:00");
  const [lovePercent, setLovePercent] = useState(0);
  const [loveResult, setLoveResult] = useState("");
  const meterTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setSurpriseIdx(Math.floor(Math.random() * SURPRISE_MESSAGES.length));
    setChallengeIdx(Math.floor(Math.random() * DAILY_CHALLENGES.length));
    setCountdown(getCountdownToMidnight());

    const timer = window.setInterval(() => {
      setCountdown(getCountdownToMidnight());
    }, 1000);

    return () => {
      window.clearInterval(timer);
      if (meterTimerRef.current) window.clearInterval(meterTimerRef.current);
    };
  }, []);

  const nextSurprise = () => {
    setSurpriseIdx(
      (prev) =>
        (prev + 1 + Math.floor(Math.random() * 3)) % SURPRISE_MESSAGES.length
    );
  };

  const nextChallenge = () => {
    setChallengeIdx((prev) => (prev + 1) % DAILY_CHALLENGES.length);
  };

  const measureLove = () => {
    if (meterTimerRef.current) window.clearInterval(meterTimerRef.current);
    setLovePercent(0);
    setLoveResult("");
    let current = 0;

    meterTimerRef.current = window.setInterval(() => {
      current += 4 + Math.random() * 10;
      if (current >= 99) {
        setLovePercent(99);
        setLoveResult("Result: 99% Soulmate Match! ❤️");
        spawnHearts(10);
        if (meterTimerRef.current) {
          window.clearInterval(meterTimerRef.current);
          meterTimerRef.current = null;
        }
      } else {
        setLovePercent(Math.round(current));
      }
    }, 90);
  };

  return (
    <section
      id="surprises"
      className="py-14 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-3xl bg-[#f8bbd0]/18 my-4"
    >
      <div className="text-center mb-9">
        <p className="eyebrow-label mb-1">EVERY DAY WITH YOU</p>
        <h2 className="text-4xl md:text-5xl section-script-title font-bold">
          Daily Surprises
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Today's Surprise */}
        <div className="glass-card rounded-3xl p-6 text-center flex flex-col justify-between hover:-translate-y-1 transition">
          <div>
            <div className="w-14 h-14 mx-auto rounded-full bg-[#f8bbd0]/45 flex items-center justify-center mb-4">
              <Gift className="w-7 h-7 text-[#ff1493]" />
            </div>
            <h3 className="font-hand font-bold text-[#9c27b0] mb-3 text-2xl">
              Today&apos;s Surprise
            </h3>
            <div className="p-4 bg-white/80 rounded-2xl border border-pink-100 text-rose-950 min-h-[84px] flex items-center justify-center text-sm font-semibold">
              {SURPRISE_MESSAGES[surpriseIdx]}
            </div>
          </div>
          <button
            onClick={nextSurprise}
            className="mt-4 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#ff6b6b] hover:bg-[#ff5252] text-white text-xs font-bold shadow transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            New Surprise
          </button>
        </div>

        {/* Today's Challenge */}
        <div className="glass-card rounded-3xl p-6 text-center flex flex-col justify-between hover:-translate-y-1 transition">
          <div>
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-4">
              <ListChecks className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="font-hand font-bold text-[#9c27b0] mb-3 text-2xl">
              Today&apos;s Challenge
            </h3>
            <div className="p-4 bg-white/80 rounded-2xl border border-emerald-100 text-emerald-950 min-h-[84px] flex items-center justify-center text-sm font-semibold">
              {DAILY_CHALLENGES[challengeIdx]}
            </div>
          </div>
          <button
            onClick={nextChallenge}
            className="mt-4 px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow transition"
          >
            New Challenge
          </button>
        </div>

        {/* Tomorrow's Teaser */}
        <div className="glass-card rounded-3xl p-6 text-center flex flex-col justify-between hover:-translate-y-1 transition">
          <div>
            <div className="w-14 h-14 mx-auto rounded-full bg-[#f8bbd0]/45 flex items-center justify-center mb-4">
              <CalendarDays className="w-7 h-7 text-[#9c27b0]" />
            </div>
            <h3 className="font-hand font-bold text-[#9c27b0] mb-3 text-2xl">
              Tomorrow&apos;s Teaser
            </h3>
            <div className="p-4 bg-white/80 rounded-2xl border border-pink-100 text-rose-950 min-h-[84px] flex flex-col items-center justify-center">
              <p className="text-sm font-semibold">
                Get ready for something special! 🎁
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#ff1493] bg-[#f8bbd0]/30 px-3 py-1 rounded-full">
                <Lock className="w-3.5 h-3.5" />
                Unlocks in {countdown}
              </div>
            </div>
          </div>
          <span className="mt-4 text-xs text-[#9c27b0]/75 font-semibold">
            Refreshes every midnight
          </span>
        </div>

        {/* Our Love Meter */}
        <div className="glass-card rounded-3xl p-6 text-center flex flex-col justify-between hover:-translate-y-1 transition">
          <div>
            <div className="w-14 h-14 mx-auto rounded-full bg-[#f8bbd0]/45 flex items-center justify-center mb-4">
              <HeartPulse className="w-7 h-7 text-[#ff6b6b]" />
            </div>
            <h3 className="font-hand font-bold text-[#9c27b0] mb-3 text-2xl">
              Our Love Meter
            </h3>
            <div className="h-5 bg-pink-100 rounded-full overflow-hidden border border-pink-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#ff6b6b] via-[#ff1493] to-[#9c27b0] transition-all duration-150"
                style={{ width: `${lovePercent}%` }}
              />
            </div>
            <p className="mt-2 text-xs font-bold text-[#9c27b0] min-h-[20px]">
              {loveResult ||
                (lovePercent > 0
                  ? `${lovePercent}%...`
                  : "Tap below to measure!")}
            </p>
          </div>
          <button
            onClick={measureLove}
            className="mt-4 px-4 py-2 rounded-full bg-[#ff6b6b] hover:bg-[#ff5252] text-white text-xs font-bold shadow transition"
          >
            Measure Our Love 💘
          </button>
        </div>
      </div>
    </section>
  );
}
