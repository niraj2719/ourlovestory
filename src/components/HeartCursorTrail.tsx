"use client";

import { useEffect, useRef } from "react";

const HEART_ICONS = [
  "❤️",
  "🧡",
  "💛",
  "💚",
  "💙",
  "💜",
  "💕",
  "💞",
  "💓",
  "💗",
  "💖",
  "💘",
];

interface HeartCursorTrailProps {
  enabled: boolean;
}

export function HeartCursorTrail({ enabled }: HeartCursorTrailProps) {
  const lastSpawnRef = useRef(0);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastSpawnRef.current < 45) return;
      lastSpawnRef.current = now;

      const heart = document.createElement("div");
      heart.className = "heart-trail-particle";
      heart.textContent =
        HEART_ICONS[Math.floor(Math.random() * HEART_ICONS.length)];
      heart.style.left = `${e.clientX}px`;
      heart.style.top = `${e.clientY}px`;
      document.body.appendChild(heart);

      window.setTimeout(() => heart.remove(), 950);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [enabled]);

  return null;
}
