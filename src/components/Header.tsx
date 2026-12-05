"use client";

import { useState } from "react";
import { Heart, Menu, Share2, Sparkles, X } from "lucide-react";
import type { CoupleRole } from "@/types/scrapbook";
import { spawnHearts } from "@/lib/hearts";

interface HeaderProps {
  activeRole: CoupleRole | null;
  heartTrailEnabled: boolean;
  onToggleHeartTrail: () => void;
  onSwitchUser: () => void;
}

const NAV_LINKS = [
  { href: "#memories", label: "Our Memories", emoji: "🌸" },
  { href: "#gallery", label: "Photo Gallery", emoji: "📷" },
  { href: "#surprises", label: "Daily Surprises", emoji: "🎁" },
  { href: "#messages", label: "Love Notes", emoji: "💌" },
];

export function Header({
  activeRole,
  heartTrailEnabled,
  onToggleHeartTrail,
  onSwitchUser,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shareToast, setShareToast] = useState<string | null>(null);

  const handleShare = async () => {
    spawnHearts(8);
    try {
      if (navigator.share) {
        await navigator.share({
          title: document.title,
          text: "Check out this lovely scrapbook I made!",
          url: window.location.href,
        });
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setShareToast("Link copied to clipboard! ❤️");
        window.setTimeout(() => setShareToast(null), 2600);
      }
    } catch {
      // Ignore user cancellation
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#ff1493]/95 backdrop-blur-md text-white shadow-lg border-b border-white/15">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-2xl md:text-3xl font-hand select-none tracking-wide hover:opacity-95 transition"
          >
            <Heart className="w-5 h-5 fill-white shrink-0" />
            For My Love
          </a>
          <span className="hidden lg:inline-block text-xs border-l border-white/30 pl-3 text-white/90">
            A playful scrapbook of our moments
          </span>
        </div>

        <nav className="hidden md:flex gap-6 items-center text-sm font-semibold">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white/95 hover:text-pink-100 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {activeRole && (
            <button
              onClick={onSwitchUser}
              title="Switch active profile"
              className="hidden sm:inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-full text-xs font-semibold transition"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
              {activeRole === "you" ? "Niraj" : "Dikshika"}
            </button>
          )}

          <button
            onClick={onToggleHeartTrail}
            title={heartTrailEnabled ? "Disable heart trail" : "Enable heart trail"}
            aria-label="Toggle cursor heart trail"
            className={`p-2 rounded-full transition ${
              heartTrailEnabled
                ? "bg-white/25 text-white"
                : "bg-white/10 text-white/65 hover:bg-white/20"
            }`}
          >
            <Sparkles className="w-4 h-4" />
          </button>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 bg-white/20 hover:bg-white/30 px-3.5 py-1.5 rounded-full text-sm font-semibold transition active:scale-95"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Share</span>
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg hover:bg-white/15 transition"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#d8117c] border-t border-white/15 px-5 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 px-3 rounded-lg hover:bg-white/10 font-medium transition"
            >
              {link.emoji} {link.label}
            </a>
          ))}
          {activeRole && (
            <button
              onClick={() => {
                setMobileOpen(false);
                onSwitchUser();
              }}
              className="w-full text-left py-2 px-3 rounded-lg bg-white/10 text-sm font-semibold"
            >
              Active: {activeRole === "you" ? "Niraj" : "Dikshika"} (Tap to switch)
            </button>
          )}
          <p className="text-xs text-pink-100 pt-1 px-3">
            P.S. You&apos;re cute when you explore menus 😘
          </p>
        </div>
      )}

      {shareToast && (
        <div className="fixed top-16 right-4 z-50 bg-[#9c27b0] text-white text-sm px-4 py-2 rounded-full shadow-xl border border-pink-200/40">
          {shareToast}
        </div>
      )}
    </header>
  );
}
