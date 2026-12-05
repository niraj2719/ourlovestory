"use client";

import { useRef, useState } from "react";
import { Film, Play, Plus, Sparkles, X } from "lucide-react";
import {
  MEMORY_CATEGORIES,
  MEMORY_JAR_ITEMS,
  SPECIAL_YOUTUBE_EMBED,
  VIDEO_MEMORIES,
} from "@/data/scrapbook";
import { spawnHearts } from "@/lib/hearts";

interface SpecialMemoriesSectionProps {
  onOpenImage: (url: string, caption: string) => void;
}

type FilterTab = "all" | "beautiful-moments" | "together-forever";

export function SpecialMemoriesSection({
  onOpenImage,
}: SpecialMemoriesSectionProps) {
  const [filter, setFilter] = useState<FilterTab>("all");
  const [memoryJarText, setMemoryJarText] = useState(
    "Click above to reveal a memory!"
  );
  const [videoGalleryOpen, setVideoGalleryOpen] = useState(false);
  const [videoIndex, setVideoIndex] = useState(0);
  const [youtubeOpen, setYoutubeOpen] = useState(false);
  const [localVideos, setLocalVideos] = useState<
    { title: string; objectUrl: string }[]
  >([]);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  const pickMemory = () => {
    const pick =
      MEMORY_JAR_ITEMS[Math.floor(Math.random() * MEMORY_JAR_ITEMS.length)];
    setMemoryJarText(pick);
    spawnHearts(5);
  };

  const handleLocalVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const added = Array.from(files).map((f) => ({
      title: f.name.replace(/\.[^/.]+$/, ""),
      objectUrl: URL.createObjectURL(f),
    }));
    setLocalVideos((prev) => [...prev, ...added]);
    e.target.value = "";
  };

  const polaroidCards = [
    ...MEMORY_CATEGORIES["beautiful-moments"].items.map((item, i) => ({
      ...item,
      category: "beautiful-moments" as const,
      tag: "Beautiful Moments",
      tilt: i % 2 === 0 ? "-rotate-2" : "rotate-2",
    })),
    ...MEMORY_CATEGORIES["together-forever"].items.map((item, i) => ({
      ...item,
      category: "together-forever" as const,
      tag: "Together Forever",
      tilt: i % 2 === 0 ? "rotate-1" : "-rotate-1",
    })),
  ].filter((c) => filter === "all" || c.category === filter);

  return (
    <section
      id="memories"
      className="py-14 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-3xl bg-[#f8bbd0]/18 my-4"
    >
      <div className="text-center mb-7">
        <p className="eyebrow-label mb-1">LITTLE MOMENTS, KEPT CLOSE</p>
        <h2 className="text-4xl md:text-5xl section-script-title font-bold">
          Our Special Memories
        </h2>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {[
          { id: "all" as const, label: "All moments" },
          { id: "beautiful-moments" as const, label: "Beautiful moments" },
          { id: "together-forever" as const, label: "Together forever" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-5 py-2 rounded-full text-sm font-bold transition shadow-sm ${
              filter === tab.id
                ? "bg-[#ff1493] text-white shadow-md"
                : "bg-white text-rose-900 hover:bg-pink-50 border border-pink-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Polaroid Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {polaroidCards.map((card, idx) => (
          <button
            type="button"
            key={`${card.url}-${idx}`}
            onClick={() => onOpenImage(card.url, `${card.caption} — ${card.tag}`)}
            className={`polaroid-card text-left ${card.tilt}`}
          >
            <div className="aspect-[4/5] overflow-hidden rounded-xl bg-rose-50">
              <img
                src={card.url}
                onError={(e) => {
                  e.currentTarget.src = card.fallbackUrl;
                }}
                alt={card.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="pt-4 px-1 flex items-center justify-between">
              <span className="font-hand text-2xl font-bold text-[#9c27b0]">
                {card.caption}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#ff1493]">
                {card.tag}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Memory Jar + Video Memories Row */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card rounded-3xl p-6 text-center flex flex-col justify-between">
          <div>
            <h3 className="font-hand text-3xl font-bold text-[#9c27b0] mb-3">
              Memory Jar
            </h3>
            <p className="bg-white/85 px-5 py-4 rounded-2xl italic text-rose-950 border border-pink-100 min-h-[76px] flex items-center justify-center">
              {memoryJarText}
            </p>
          </div>
          <div className="mt-5">
            <button
              onClick={pickMemory}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#ff6b6b] hover:bg-[#ff5252] text-white font-bold rounded-full shadow-lg transition hover:scale-105"
            >
              <Sparkles className="w-4 h-4" />
              🫙 Pick a Memory
            </button>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6 text-center flex flex-col justify-between">
          <div>
            <h3 className="font-hand text-3xl font-bold text-[#9c27b0] mb-3">
              Video Memories
            </h3>
            <p className="text-sm text-rose-900/75 mb-4">
              Watch our saved video moments, special YouTube surprise, or add a
              video from this device.
            </p>
            {localVideos.length > 0 && (
              <div className="grid grid-cols-1 gap-3 mb-4">
                {localVideos.map((vid) => (
                  <div key={vid.objectUrl} className="rounded-xl overflow-hidden bg-black">
                    <video src={vid.objectUrl} controls className="w-full max-h-48" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => {
                setVideoIndex(0);
                setVideoGalleryOpen(true);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ff1493] hover:bg-[#e01182] text-white text-sm font-bold rounded-full shadow transition"
            >
              <Play className="w-4 h-4 fill-white" />
              Video Gallery ({VIDEO_MEMORIES.length})
            </button>
            <button
              onClick={() => setYoutubeOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#9c27b0] hover:bg-[#821e93] text-white text-sm font-bold rounded-full shadow transition"
            >
              <Film className="w-4 h-4" />
              Special Video
            </button>
            <button
              type="button"
              onClick={() => videoInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white border border-pink-200 text-[#9c27b0] hover:bg-pink-50 text-sm font-bold rounded-full transition"
            >
              <Plus className="w-4 h-4" />
              Add a video
            </button>
            <input
              ref={videoInputRef}
              type="file"
              accept="video/*"
              onChange={handleLocalVideoUpload}
              className="hidden"
            />
          </div>
        </div>
      </div>

      {/* Video Gallery Modal */}
      {videoGalleryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setVideoGalleryOpen(false)}
              aria-label="Close video gallery"
              className="absolute -top-11 right-0 text-white hover:text-rose-300 transition"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="flex flex-wrap gap-2 mb-4">
              {VIDEO_MEMORIES.map((v, idx) => (
                <button
                  key={v.title}
                  onClick={() => setVideoIndex(idx)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition ${
                    idx === videoIndex
                      ? "bg-[#ff1493] text-white"
                      : "bg-white/15 text-white hover:bg-white/25"
                  }`}
                >
                  {v.title}
                </button>
              ))}
            </div>

            <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src={VIDEO_MEMORIES[videoIndex].url}
                title={VIDEO_MEMORIES[videoIndex].title}
                className="w-full h-full"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* Special YouTube Video Modal */}
      {youtubeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setYoutubeOpen(false)}
              aria-label="Close special video"
              className="absolute -top-11 right-0 text-white hover:text-rose-300 transition"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src={SPECIAL_YOUTUBE_EMBED}
                title="Special Video"
                className="w-full h-full"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
