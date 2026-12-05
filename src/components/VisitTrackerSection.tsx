"use client";

import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { subscribeVisitorStats } from "@/lib/coupleService";
import type { CoupleRole, SyncBackend, VisitorStats } from "@/types/scrapbook";

interface VisitTrackerSectionProps {
  activeRole: CoupleRole | null;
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
  onOpenModal,
}: VisitTrackerSectionProps) {
  const [stats, setStats] = useState<VisitorStats>({
    you: { visits: 0, totalTime: 0 },
    her: { visits: 0, totalTime: 0 },
  });
  const [syncMode, setSyncMode] = useState<SyncBackend>("local");

  useEffect(() => {
    const unsub = subscribeVisitorStats((nextStats, mode) => {
      setStats(nextStats);
      setSyncMode(mode);
    });
    return () => unsub();
  }, []);

  return (
    <section className="py-10">
      <div className="glass-card rounded-3xl p-8 max-w-lg mx-auto text-center shadow-xl">
        <div className="inline-flex items-center gap-2 text-[#9c27b0] font-hand font-bold text-4xl mb-1">
          <Users className="w-7 h-7 text-[#ff1493]" />
          Visit Tracker
        </div>
        <p className="text-rose-800/70 text-sm mb-2">
          Track visits &amp; time spent for Niraj &amp; Dikshika in real-time
        </p>
        <p className="text-[11px] uppercase tracking-wider text-[#ff1493] font-bold mb-6">
          {syncMode === "supabase"
            ? "Synced with Supabase"
            : syncMode === "firebase"
            ? "Synced with Firestore"
            : "Local device mode"}
        </p>

        <div className="grid grid-cols-2 gap-5 mb-6">
          <div className="bg-gradient-to-br from-[#ff6b6b] to-[#ff1493] rounded-2xl p-5 text-white shadow-md">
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
          className="text-sm font-bold text-[#9c27b0] hover:text-[#ff1493] underline underline-offset-4 transition"
        >
          {activeRole
            ? `Signed in as ${
                activeRole === "you" ? "Niraj" : "Dikshika"
              } — Replay welcome / Switch`
            : "Open Welcome Experience"}
        </button>
      </div>
    </section>
  );
}
