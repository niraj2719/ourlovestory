"use client";

import { useEffect, useRef, useState } from "react";
import {
  Calendar,
  Film,
  MapPin,
  Play,
  Plus,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import {
  MEMORY_CATEGORIES,
  MEMORY_JAR_ITEMS,
  SPECIAL_YOUTUBE_EMBED,
  VIDEO_MEMORIES,
} from "@/data/scrapbook";
import {
  createSharedMemory,
  subscribeSharedMemories,
} from "@/lib/coupleService";
import { compressImageToDataUrl, spawnHearts } from "@/lib/hearts";
import { uploadMemoryImage } from "@/lib/supabase";
import type { CoupleRole, MemoryItem, SyncBackend } from "@/types/scrapbook";

interface SpecialMemoriesSectionProps {
  activeRole: CoupleRole | null;
  onOpenImage: (item: {
    src: string;
    caption: string;
    date?: string;
    location?: string;
  }) => void;
  onStartSlideshow: () => void;
}

type FilterTab = "all" | "beautiful-moments" | "together-forever";

export function SpecialMemoriesSection({
  activeRole,
  onOpenImage,
  onStartSlideshow,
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

  // Shared user-added memories (Supabase / Firebase / local fallback)
  const [sharedMemories, setSharedMemories] = useState<MemoryItem[]>([]);
  const [syncMode, setSyncMode] = useState<SyncBackend>("local");
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newCaption, setNewCaption] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newCategory, setNewCategory] = useState<
    "beautiful-moments" | "together-forever"
  >("beautiful-moments");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const memoryFileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const unsub = subscribeSharedMemories((items, mode) => {
      setSharedMemories(items);
      setSyncMode(mode);
    });
    return () => unsub();
  }, []);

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

  const handlePickMemoryPhoto = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    setFormError(null);
    try {
      const cloudUrl = await uploadMemoryImage(file);
      if (cloudUrl) {
        setNewImageUrl(cloudUrl);
      } else {
        const dataUrl = await compressImageToDataUrl(file, 960, 0.8);
        setNewImageUrl(dataUrl);
      }
    } catch {
      setFormError("Could not process image. Try pasting an image URL.");
    } finally {
      setUploading(false);
    }
  };

  const handleAddMemorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCaption.trim() || !newImageUrl.trim()) {
      setFormError("Please add a photo and caption.");
      return;
    }

    setUploading(true);
    setFormError(null);
    try {
      await createSharedMemory(
        {
          url: newImageUrl.trim(),
          caption: newCaption.trim(),
          date: newDate.trim() || "Special Day",
          location: newLocation.trim() || "Together",
          category: newCategory,
        },
        activeRole ?? "you"
      );
      setNewCaption("");
      setNewDate("");
      setNewLocation("");
      setNewImageUrl("");
      setAddModalOpen(false);
      spawnHearts(10);
    } catch {
      setFormError("Could not save memory. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const builtInCards: (MemoryItem & { tag: string; tilt: string })[] = [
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
  ];

  const userCards: (MemoryItem & { tag: string; tilt: string })[] =
    sharedMemories.map((item, i) => ({
      ...item,
      tag:
        item.category === "together-forever"
          ? "Together Forever"
          : "Beautiful Moments",
      tilt: i % 2 === 0 ? "rotate-1" : "-rotate-1",
    }));

  const polaroidCards = [...userCards, ...builtInCards].filter(
    (c) => filter === "all" || c.category === filter
  );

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
        <p className="text-xs text-[#9c27b0]/75 mt-2 font-semibold">
          {syncMode === "supabase"
            ? "Synced with Supabase Cloud"
            : syncMode === "firebase"
            ? "Synced with Firebase Cloud"
            : "Local device mode — connect Supabase for cross-phone sharing"}
        </p>
      </div>

      {/* Filter Pills + Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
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

        <button
          type="button"
          onClick={onStartSlideshow}
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-bold bg-[#9c27b0] hover:bg-[#821e93] text-white shadow-md transition"
        >
          <Play className="w-3.5 h-3.5 fill-white" />
          Full-Screen Slideshow
        </button>

        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-bold bg-[#ff6b6b] hover:bg-[#ff5252] text-white shadow-md transition"
        >
          <Plus className="w-4 h-4" />
          Add Memory
        </button>
      </div>

      {/* Polaroid Grid with Dates, Captions & Locations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {polaroidCards.map((card, idx) => (
          <button
            type="button"
            key={card.id ?? `${card.url}-${idx}`}
            onClick={() =>
              onOpenImage({
                src: card.url,
                caption: card.caption,
                date: card.date,
                location: card.location,
              })
            }
            className={`polaroid-card text-left ${card.tilt}`}
          >
            <div className="aspect-[4/5] overflow-hidden rounded-xl bg-rose-50 relative">
              <img
                src={card.url}
                onError={(e) => {
                  e.currentTarget.src = card.fallbackUrl;
                }}
                alt={card.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#ff1493] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                {card.tag}
              </span>
            </div>

            <div className="pt-4 px-1">
              <p className="font-hand text-2xl font-bold text-[#9c27b0] leading-snug">
                {card.caption}
              </p>
              <div className="mt-2 flex items-center justify-between text-xs text-rose-800/75 font-semibold">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#ff1493]" />
                  {card.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#ff1493]" />
                  {card.location}
                </span>
              </div>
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
                  <div
                    key={vid.objectUrl}
                    className="rounded-xl overflow-hidden bg-black"
                  >
                    <video
                      src={vid.objectUrl}
                      controls
                      className="w-full max-h-48"
                    />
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

      {/* Add Shared Memory Modal */}
      {addModalOpen && (
        <div
          onClick={() => setAddModalOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAddMemorySubmit}
            className="bg-white rounded-3xl p-6 md:p-7 max-w-md w-full shadow-2xl border border-pink-100 relative"
          >
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              aria-label="Close add memory modal"
              className="absolute top-4 right-4 text-rose-400 hover:text-rose-700"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-hand text-3xl font-bold text-[#9c27b0] mb-1">
              Add a New Memory
            </h3>
            <p className="text-xs text-rose-700/70 mb-5">
              Include a photo, date, location &amp; caption to save to your
              scrapbook.
            </p>

            <div className="space-y-3.5 text-left">
              <div>
                <label className="block text-xs font-bold text-rose-900 mb-1">
                  Photo (Upload or Paste URL)
                </label>
                <div className="flex gap-2">
                  <input
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="https://... or click Upload"
                    className="flex-1 px-3 py-2 text-sm border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ff1493]"
                  />
                  <button
                    type="button"
                    onClick={() => memoryFileRef.current?.click()}
                    disabled={uploading}
                    className="inline-flex items-center gap-1 px-3.5 py-2 bg-[#f8bbd0]/45 hover:bg-[#f8bbd0]/70 text-[#9c27b0] text-xs font-bold rounded-xl transition"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    {uploading ? "..." : "Upload"}
                  </button>
                  <input
                    ref={memoryFileRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePickMemoryPhoto}
                    className="hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-rose-900 mb-1">
                  Caption
                </label>
                <input
                  value={newCaption}
                  onChange={(e) => setNewCaption(e.target.value)}
                  placeholder="e.g. Coffee date in the rain"
                  className="w-full px-3 py-2 text-sm border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ff1493]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-rose-900 mb-1">
                    Date
                  </label>
                  <input
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    placeholder="e.g. Dec 5, 2026"
                    className="w-full px-3 py-2 text-sm border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ff1493]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-rose-900 mb-1">
                    Location
                  </label>
                  <input
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="e.g. Marine Drive"
                    className="w-full px-3 py-2 text-sm border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ff1493]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-rose-900 mb-1">
                  Collection
                </label>
                <select
                  value={newCategory}
                  onChange={(e) =>
                    setNewCategory(
                      e.target.value === "together-forever"
                        ? "together-forever"
                        : "beautiful-moments"
                    )
                  }
                  className="w-full px-3 py-2 text-sm border border-pink-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#ff1493]"
                >
                  <option value="beautiful-moments">Beautiful Moments ❤️</option>
                  <option value="together-forever">Together Forever 💕</option>
                </select>
              </div>
            </div>

            {formError && (
              <p className="text-xs text-red-600 mt-3">{formError}</p>
            )}

            <button
              type="submit"
              disabled={uploading}
              className="mt-5 w-full py-3 rounded-full bg-gradient-to-r from-[#ff6b6b] via-[#ff1493] to-[#9c27b0] text-white font-bold shadow-lg hover:opacity-95 transition disabled:opacity-60"
            >
              {uploading ? "Saving..." : "Save Memory ❤️"}
            </button>
          </form>
        </div>
      )}

      {/* Video Gallery Modal */}
      {videoGalleryOpen && (
        <div
          onClick={() => setVideoGalleryOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/92 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex flex-wrap gap-2">
                {VIDEO_MEMORIES.map((v, idx) => (
                  <button
                    key={v.title}
                    type="button"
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
              <button
                type="button"
                onClick={() => setVideoGalleryOpen(false)}
                aria-label="Close video gallery"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-lg transition"
              >
                <X className="w-4 h-4" />
                Close
              </button>
            </div>

            <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
              {VIDEO_MEMORIES[videoIndex].kind === "mp4" ? (
                <video
                  key={VIDEO_MEMORIES[videoIndex].url}
                  src={VIDEO_MEMORIES[videoIndex].url}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                />
              ) : (
                <iframe
                  src={VIDEO_MEMORIES[videoIndex].url}
                  title={VIDEO_MEMORIES[videoIndex].title}
                  className="w-full h-full"
                  allowFullScreen
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Special YouTube Video Modal */}
      {youtubeOpen && (
        <div
          onClick={() => setYoutubeOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/92 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl"
          >
            <div className="flex justify-end mb-3">
              <button
                type="button"
                onClick={() => setYoutubeOpen(false)}
                aria-label="Close special video"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-lg transition"
              >
                <X className="w-4 h-4" />
                Close
              </button>
            </div>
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
