"use client";

import { useEffect, useState } from "react";
import { Heart, Users } from "lucide-react";
import { subscribeVisitorStats } from "@/lib/coupleService";
import type { CoupleRole, VisitorStats } from "@/types/scrapbook";

interface VisitTrackerSectionProps {
  activeRole: CoupleRole | null;
  modalOpen: boolean;
  onSelectRole: (role: CoupleRole) => void;
  onOpenModal: () => void;
}

function formatTime(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const rem = seconds % 60;
  if (mins < 60) return `${mins}m ${rem}s`;
  const hrs = Math.floor(mins / 60);
  return `${hrs}h ${mins % 60}m`;
}

export function VisitTrackerSection({
  activeRole,
  modalOpen,
  onSelectRole,
  onOpenModal,
}: VisitTrackerSectionProps) {
  const [stats, setStats] = useState<VisitorStats>({
    you: { visits: 0, totalTime: 0 },
    her: { visits: 0, totalTime: 0 },
  });

  useEffect(() => {
    const unsub = subscribeVisitorStats(setStats);
    return () => unsub();
  }, []);

  return (
    <>
      <section className="py-10">
        <div className="glass-card rounded-3xl p-8 max-w-lg mx-auto text-center shadow-xl">
          <div className="inline-flex items-center gap-2 text-rose-600 font-extrabold text-3xl mb-2">
            <Users className="w-7 h-7" />
            Visit Tracker
          </div>
          <p className="text-rose-800/70 text-sm mb-7">
            Track visits &amp; time spent for Niraj &amp; Dikshika in real-time
          </p>

          <div className="grid grid-cols-2 gap-5 mb-6">
            <div className="bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl p-5 text-white shadow-md">
              <h3 className="font-bold text-lg mb-1">Niraj</h3>
              <p className="text-3xl font-extrabold">{stats.you.visits}</p>
              <small className="text-white/85 text-xs">
                {formatTime(stats.you.totalTime)}
              </small>
            </div>

            <div className="bg-gradient-to-br from-sky-400 to-indigo-500 rounded-2xl p-5 text-white shadow-md">
              <h3 className="font-bold text-lg mb-1">Dikshika</h3>
              <p className="text-3xl font-extrabold">{stats.her.visits}</p>
              <small className="text-white/85 text-xs">
                {formatTime(stats.her.totalTime)}
              </small>
            </div>
          </div>

          <button
            onClick={onOpenModal}
            className="text-sm font-semibold text-rose-600 hover:text-rose-700 underline underline-offset-4"
          >
            {activeRole
              ? `Signed in as ${activeRole === "you" ? "Niraj" : "Dikshika"} — Switch profile`
              : "Select Niraj or Dikshika"}
          </button>
        </div>
      </section>

      {/* Role Choice Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 shadow-2xl text-center max-w-sm w-full border border-rose-100">
            <Heart className="w-10 h-10 text-rose-500 fill-rose-500 mx-auto mb-3 animate-pulse" />
            <h2 className="text-2xl font-bold mb-2 text-rose-700">
              Who are you?
            </h2>
            <p className="text-xs text-rose-500 mb-6">
              Choose your profile to personalize visits &amp; secret chat
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => onSelectRole("you")}
                className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold px-5 py-3 rounded-full shadow-lg hover:scale-105 transition"
              >
                Niraj
              </button>
              <button
                onClick={() => onSelectRole("her")}
                className="flex-1 bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-bold px-5 py-3 rounded-full shadow-lg hover:scale-105 transition"
              >
                Dikshika
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
