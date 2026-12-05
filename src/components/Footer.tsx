"use client";

import { useEffect, useState } from "react";
import { Heart, Instagram } from "lucide-react";
import { ANNIVERSARY_DATE } from "@/data/scrapbook";

function getTogetherBreakdown() {
  const today = new Date();
  let years = today.getFullYear() - ANNIVERSARY_DATE.getFullYear();
  let months = today.getMonth() - ANNIVERSARY_DATE.getMonth();
  let days = today.getDate() - ANNIVERSARY_DATE.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

export function Footer() {
  const [duration, setDuration] = useState({ years: 0, months: 0, days: 0 });

  useEffect(() => {
    setDuration(getTogetherBreakdown());
  }, []);

  return (
    <footer className="bg-[#9c27b0] text-white py-14 mt-16">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <p className="mb-8 text-lg md:text-xl font-light flex items-center justify-center gap-2 flex-wrap">
          <span>Created with</span>
          <span className="relative group inline-flex items-center cursor-pointer">
            <Heart className="w-5 h-5 text-pink-200 fill-pink-200 animate-pulse" />
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition bg-white text-[#9c27b0] px-3 py-2 rounded-xl text-xs font-bold shadow-xl absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
              Like the time we ate ice cream at 2AM! 🍨
            </span>
          </span>
          <span>for the most special person in my life</span>
        </p>

        <div className="mb-8">
          <h3 className="text-xs font-extrabold tracking-widest text-pink-200 uppercase mb-4">
            Our Socials
          </h3>
          <div className="flex justify-center items-center gap-6">
            <a
              href="https://www.instagram.com/_nirajkrishu"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 px-4 py-2 rounded-full text-sm transition"
            >
              <Instagram className="w-4 h-4" />
              Niraj
            </a>
            <span className="text-pink-200 animate-pulse">❤️</span>
            <a
              href="https://www.instagram.com/dikshika_rajput_63"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 px-4 py-2 rounded-full text-sm transition"
            >
              <Instagram className="w-4 h-4" />
              Dikshika
            </a>
          </div>
        </div>

        <div className="mx-auto max-w-sm p-5 bg-white/15 rounded-2xl backdrop-blur-md border border-white/20">
          <p className="text-xs uppercase tracking-wider text-pink-100 mb-3 font-bold">
            Together since May 2021
          </p>
          <div className="flex justify-center items-center gap-3 font-mono text-lg">
            <div className="bg-white/20 px-3 py-1.5 rounded-xl">
              <span className="font-bold">{duration.years}</span>{" "}
              <span className="text-xs text-pink-100">yrs</span>
            </div>
            <div className="bg-white/20 px-3 py-1.5 rounded-xl">
              <span className="font-bold">{duration.months}</span>{" "}
              <span className="text-xs text-pink-100">mos</span>
            </div>
            <div className="bg-white/20 px-3 py-1.5 rounded-xl">
              <span className="font-bold">{duration.days}</span>{" "}
              <span className="text-xs text-pink-100">days</span>
            </div>
          </div>
        </div>

        <p className="mt-8 text-xs font-hand text-2xl text-pink-100">
          Made with love that grows every day
        </p>
      </div>
    </footer>
  );
}
