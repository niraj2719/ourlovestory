"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ANNIVERSARY_DATE, GALLERY_PHOTOS } from "@/data/scrapbook";

interface TimeMetrics {
  daysTogether: number;
  nextAnniversaryDays: number;
}

function computeMetrics(): TimeMetrics {
  const today = new Date();
  const diffMs = Math.abs(today.getTime() - ANNIVERSARY_DATE.getTime());
  const daysTogether = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  const next = new Date(
    today.getFullYear(),
    ANNIVERSARY_DATE.getMonth(),
    ANNIVERSARY_DATE.getDate()
  );
  if (today > next) {
    next.setFullYear(next.getFullYear() + 1);
  }
  const nextAnniversaryDays = Math.ceil(
    (next.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  return { daysTogether, nextAnniversaryDays };
}

export function LoveCounter() {
  const [metrics, setMetrics] = useState<TimeMetrics>({
    daysTogether: 0,
    nextAnniversaryDays: 0,
  });

  useEffect(() => {
    setMetrics(computeMetrics());
    const id = window.setInterval(() => setMetrics(computeMetrics()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const cards = [
    {
      value: metrics.daysTogether.toLocaleString(),
      label: "Days Together",
      accent: "text-rose-600",
    },
    { value: "24", label: "Special Memories", accent: "text-rose-600" },
    {
      value: `${GALLERY_PHOTOS.length}+`,
      label: "Shared Photos",
      accent: "text-rose-600",
    },
    { value: "∞", label: "Love For You", accent: "text-pink-600" },
    {
      value: `${metrics.nextAnniversaryDays}d`,
      label: "Next Anniversary",
      accent: "text-indigo-600",
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      className="relative z-20 glass-card rounded-3xl p-5 md:p-7 shadow-xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-10"
    >
      {cards.map((card) => (
        <div
          key={card.label}
          className="p-4 rounded-2xl bg-white/60 text-center shadow-sm hover:shadow-md transition"
        >
          <div className={`text-3xl font-extrabold ${card.accent}`}>
            {card.value}
          </div>
          <div className="text-xs md:text-sm font-medium text-rose-800/80 mt-1">
            {card.label}
          </div>
        </div>
      ))}
    </motion.section>
  );
}
