"use client";

import { useState } from "react";
import { Heart, Home, KeyRound, Plane, Sparkles } from "lucide-react";
import { TEN_REASONS, TIMELINE_MILESTONES } from "@/data/scrapbook";
import { spawnHearts } from "@/lib/hearts";

export function JourneyAndDreamsSection() {
  const [showAllReasons, setShowAllReasons] = useState(false);
  const [secretInput, setSecretInput] = useState("");
  const [secretStatus, setSecretStatus] = useState<"idle" | "unlocked" | "wrong">(
    "idle"
  );
  const [surpriseOpen, setSurpriseOpen] = useState(false);

  const checkSecretCode = (e: React.FormEvent) => {
    e.preventDefault();
    const expected = (
      process.env.NEXT_PUBLIC_SECRET_NOTE_CODE || "2810"
    ).toLowerCase();
    const val = secretInput.trim().toLowerCase();

    if (val === expected || val === "october28") {
      setSecretStatus("unlocked");
      spawnHearts(10);
    } else {
      setSecretStatus("wrong");
    }
  };

  return (
    <>
      {/* Journey Timeline with circular heart markers */}
      <section className="py-12">
        <div className="text-center mb-10">
          <p className="eyebrow-label mb-1">HOW IT ALL STARTED</p>
          <h2 className="text-4xl md:text-5xl section-script-title font-bold">
            Our Journey Together
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-8 relative before:hidden md:before:block before:absolute before:left-1/2 before:top-2 before:bottom-2 before:w-0.5 before:-translate-x-1/2 before:bg-[#f8bbd0]">
          {TIMELINE_MILESTONES.map((item) => (
            <div
              key={item.id}
              className={`relative md:w-1/2 ${
                item.side === "left"
                  ? "md:pr-10 md:mr-auto"
                  : "md:pl-10 md:ml-auto"
              }`}
            >
              {/* Heart Marker on Center Line */}
              <div
                className={`hidden md:flex absolute top-6 w-8 h-8 rounded-full bg-[#ff1493] text-white items-center justify-center shadow-md z-10 ${
                  item.side === "left" ? "-right-4" : "-left-4"
                }`}
              >
                <Heart className="w-4 h-4 fill-white" />
              </div>

              <div className="glass-card p-6 rounded-3xl hover:-translate-y-1 transition">
                <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#ff1493] bg-[#f8bbd0]/35 px-3 py-1 rounded-full mb-2">
                  {item.date}
                </span>
                <h3 className="font-hand font-bold text-3xl text-[#9c27b0]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-rose-950/80 text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dreams + 10 Reasons + Secret Code + Surprise */}
      <section className="py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-card rounded-3xl p-6 md:p-8">
            <h3 className="text-3xl font-hand font-bold text-[#9c27b0] mb-5 text-center">
              Our Dreams Together
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-sky-50 border border-sky-100 p-5 rounded-2xl text-center">
                <Plane className="w-8 h-8 text-sky-500 mx-auto mb-2" />
                <h4 className="font-bold text-sky-900">Kedarnath 2026</h4>
                <p className="text-xs text-sky-700 mt-1">
                  Exploring spiritual places together
                </p>
              </div>
              <div className="bg-purple-50 border border-purple-100 p-5 rounded-2xl text-center">
                <Home className="w-8 h-8 text-[#9c27b0] mx-auto mb-2" />
                <h4 className="font-bold text-purple-950">Our Future Home</h4>
                <p className="text-xs text-purple-700 mt-1">
                  Building a cozy life side by side
                </p>
              </div>
            </div>

            <h3 className="text-2xl font-hand font-bold text-[#9c27b0] mb-4 text-center">
              10 Reasons Why You&apos;re Amazing
            </h3>
            <div className="space-y-2.5">
              {(showAllReasons ? TEN_REASONS : TEN_REASONS.slice(0, 3)).map(
                (reason, idx) => (
                  <div
                    key={reason}
                    className="p-3 bg-white/85 border border-pink-100 rounded-xl text-sm text-rose-950"
                  >
                    <span className="font-bold text-[#ff1493] mr-1.5">
                      {idx + 1}.
                    </span>
                    {reason}
                  </div>
                )
              )}
            </div>

            <div className="text-center mt-5">
              <button
                onClick={() => setShowAllReasons((prev) => !prev)}
                className="px-6 py-2.5 bg-[#ff1493] hover:bg-[#e01182] text-white font-bold text-sm rounded-full shadow transition"
              >
                {showAllReasons
                  ? "Show Fewer Reasons"
                  : "Show Me More Reasons"}
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <form
              onSubmit={checkSecretCode}
              className="glass-card rounded-3xl p-6 md:p-8 text-center"
            >
              <div className="inline-flex items-center gap-2 text-[#9c27b0] font-hand font-bold text-3xl mb-2">
                <KeyRound className="w-5 h-5 text-[#ff1493]" />
                Secret Message For You
              </div>
              <p className="text-xs text-[#ff1493] font-semibold mb-4">
                Enter our special date to unlock
              </p>
              <input
                value={secretInput}
                onChange={(e) => setSecretInput(e.target.value)}
                placeholder="Our special date (DDMM)"
                className="px-4 py-2.5 border border-pink-200 rounded-xl w-full text-center bg-white/90 focus:outline-none focus:ring-2 focus:ring-[#ff1493]"
              />
              <button
                type="submit"
                className="mt-4 px-6 py-2.5 bg-[#9c27b0] hover:bg-[#821e93] text-white font-bold text-sm rounded-full transition"
              >
                Unlock Message
              </button>

              {secretStatus === "unlocked" && (
                <div className="mt-4 p-4 bg-[#f8bbd0]/30 border border-pink-200 rounded-2xl text-rose-950 text-sm">
                  <h4 className="font-bold mb-1">My Dearest Love,</h4>
                  <p>
                    This is my secret message just for you — you are the most
                    amazing person I&apos;ve ever known... Forever yours ❤️
                  </p>
                </div>
              )}

              {secretStatus === "wrong" && (
                <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-xs">
                  Try again my love! Hint: your birth date and my month (DDMM)
                </div>
              )}
            </form>

            <div className="glass-card rounded-3xl p-6 md:p-8 text-center">
              <h4 className="font-hand font-bold text-3xl text-[#9c27b0] mb-3">
                A Special Surprise For You
              </h4>
              <button
                onClick={() => {
                  const next = !surpriseOpen;
                  setSurpriseOpen(next);
                  if (next) spawnHearts(8);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ff6b6b] to-[#ff1493] text-white font-bold rounded-full shadow-lg hover:scale-105 transition"
              >
                <Sparkles className="w-4 h-4" />
                {surpriseOpen
                  ? "Hide Surprise ✖"
                  : "Click For Your Surprise! 🎁"}
              </button>

              {surpriseOpen && (
                <div className="mt-5 bg-white/90 border border-pink-100 p-4 rounded-2xl text-left">
                  <h5 className="font-bold text-[#9c27b0]">
                    Our Next Adventure Awaits...
                  </h5>
                  <p className="text-sm text-rose-950/80 mt-1">
                    I&apos;ve planned a special day for us! Hint: Long Drive +
                    Special time spent.
                  </p>
                  <img
                    src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=60"
                    onError={(e) => {
                      e.currentTarget.src = "/images/IMG-20250215-WA0030.jpg";
                    }}
                    alt="Romantic getaway"
                    className="mt-3 rounded-xl w-full h-40 object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
