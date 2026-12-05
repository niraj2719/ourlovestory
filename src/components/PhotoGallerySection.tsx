"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  Images,
  MapPin,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  X,
} from "lucide-react";
import { GALLERY_PHOTOS } from "@/data/scrapbook";
import { spawnHearts } from "@/lib/hearts";

interface PhotoGallerySectionProps {
  externalLightbox: {
    src: string;
    caption: string;
    date?: string;
    location?: string;
  } | null;
  slideshowSignal: number;
  onCloseExternalLightbox: () => void;
}

export function PhotoGallerySection({
  externalLightbox,
  slideshowSignal,
  onCloseExternalLightbox,
}: PhotoGallerySectionProps) {
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isSlideshow, setIsSlideshow] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const modalRef = useRef<HTMLDivElement | null>(null);

  const isModalOpen = lightboxIndex !== null || externalLightbox !== null;

  // Trigger full-screen slideshow when clicked from SpecialMemoriesSection
  useEffect(() => {
    if (slideshowSignal > 0) {
      setLightboxIndex(0);
      setIsSlideshow(true);
      spawnHearts(8);
    }
  }, [slideshowSignal]);

  useEffect(() => {
    if (!isSlideshow || lightboxIndex === null) return;
    const id = window.setInterval(() => {
      setLightboxIndex((prev) =>
        prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
      );
    }, 3500);
    return () => window.clearInterval(id);
  }, [isSlideshow, lightboxIndex]);

  const closeModal = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setIsFullscreen(false);
    setLightboxIndex(null);
    setIsSlideshow(false);
    onCloseExternalLightbox();
  }, [onCloseExternalLightbox]);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowRight" && lightboxIndex !== null) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (e.key === "ArrowLeft" && lightboxIndex !== null) {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      } else if (e.key === " " && lightboxIndex !== null) {
        e.preventDefault();
        setIsSlideshow((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isModalOpen, lightboxIndex, closeModal]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!modalRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await modalRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked in some embedded webviews
    }
  };

  const openPhoto = (index: number) => {
    setLightboxIndex(index);
    spawnHearts(6);
  };

  const activePhoto =
    externalLightbox ??
    (lightboxIndex !== null
      ? {
          src: GALLERY_PHOTOS[lightboxIndex].src,
          caption: GALLERY_PHOTOS[lightboxIndex].caption,
          date: GALLERY_PHOTOS[lightboxIndex].date,
          location: GALLERY_PHOTOS[lightboxIndex].location,
          counter: `${lightboxIndex + 1} / ${GALLERY_PHOTOS.length}`,
        }
      : null);

  return (
    <section id="gallery" className="py-12">
      <div className="text-center mb-8">
        <p className="eyebrow-label mb-1">EVERY PICTURE TELLS A STORY</p>
        <h2 className="text-4xl sm:text-5xl font-hand font-bold text-[#9c27b0] mb-5">
          Our Special Moments
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#ff6b6b] via-[#ff1493] to-[#9c27b0] text-white font-bold shadow-lg hover:shadow-xl hover:scale-105 transition"
          >
            <Images className="w-5 h-5" />
            {showAll
              ? "Hide Photos"
              : `Show All Photos (${GALLERY_PHOTOS.length})`}
          </button>

          <button
            onClick={() => {
              setLightboxIndex(0);
              setIsSlideshow(true);
              spawnHearts(8);
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#9c27b0] border border-pink-200 font-bold shadow hover:bg-pink-50 transition"
          >
            <Play className="w-4 h-4 fill-[#9c27b0]" />
            Watch Slideshow
          </button>
        </div>
      </div>

      {showAll && (
        <div className="columns-2 sm:columns-3 md:columns-4 gap-4 space-y-4">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              type="button"
              key={photo.id}
              onClick={() => openPhoto(index)}
              className="group relative block w-full break-inside-avoid rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition transform hover:scale-[1.02] bg-white"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="w-full h-auto object-cover"
              />
              <div className="p-2.5 text-left bg-white">
                <p className="text-xs font-bold text-[#9c27b0] truncate">
                  {photo.caption}
                </p>
                <div className="mt-1 flex items-center justify-between text-[10px] text-rose-700/75 font-semibold">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#ff1493]" />
                    {photo.date}
                  </span>
                  <span className="inline-flex items-center gap-1 truncate max-w-[90px]">
                    <MapPin className="w-3 h-3 text-[#ff1493] shrink-0" />
                    {photo.location}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Full-Screen Lightbox & Slideshow Modal */}
      {activePhoto && (
        <div
          ref={modalRef}
          onClick={closeModal}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-black/95 backdrop-blur-md p-4 md:p-6"
        >
          {/* Top bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between text-white/90 z-10"
          >
            <div className="flex items-center gap-3 text-xs md:text-sm font-semibold">
              {"counter" in activePhoto && activePhoto.counter && (
                <span className="bg-white/15 px-3 py-1 rounded-full">
                  {activePhoto.counter}
                </span>
              )}
              {activePhoto.date && (
                <span className="inline-flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full">
                  <Calendar className="w-3.5 h-3.5 text-pink-400" />
                  {activePhoto.date}
                </span>
              )}
              {activePhoto.location && (
                <span className="hidden sm:inline-flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full">
                  <MapPin className="w-3.5 h-3.5 text-pink-400" />
                  {activePhoto.location}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label="Toggle browser fullscreen"
                className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-5 h-5" />
                ) : (
                  <Maximize2 className="w-5 h-5" />
                )}
              </button>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close lightbox"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs md:text-sm shadow-lg transition"
              >
                <X className="w-4 h-4" />
                Close
              </button>
            </div>
          </div>

          {/* Main photo + left/right controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 flex items-center justify-center my-3 min-h-0"
          >
            {lightboxIndex !== null && (
              <>
                <button
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + GALLERY_PHOTOS.length) %
                        GALLERY_PHOTOS.length
                    )
                  }
                  aria-label="Previous photo"
                  className="absolute left-1 md:left-4 text-white/85 hover:text-pink-400 p-3 rounded-full bg-white/10 hover:bg-white/20 transition z-10"
                >
                  <ChevronLeft className="w-7 h-7" />
                </button>
                <button
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length)
                  }
                  aria-label="Next photo"
                  className="absolute right-1 md:right-4 text-white/85 hover:text-pink-400 p-3 rounded-full bg-white/10 hover:bg-white/20 transition z-10"
                >
                  <ChevronRight className="w-7 h-7" />
                </button>
              </>
            )}

            <AnimatePresence mode="wait">
              <motion.img
                key={activePhoto.src}
                src={activePhoto.src}
                alt={activePhoto.caption}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="max-h-full max-w-full rounded-2xl shadow-2xl object-contain"
              />
            </AnimatePresence>
          </div>

          {/* Bottom caption & slideshow controls */}
          <div className="text-center z-10">
            <p className="font-hand text-2xl md:text-3xl text-pink-200 mb-3">
              {activePhoto.caption}
            </p>

            {isSlideshow && (
              <div className="max-w-xs mx-auto h-1 bg-white/15 rounded-full overflow-hidden mb-3">
                <motion.div
                  key={`bar-${lightboxIndex}`}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 3.5, ease: "linear" }}
                  className="h-full bg-gradient-to-r from-[#ff6b6b] to-[#ff1493]"
                />
              </div>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              className="flex flex-wrap justify-center gap-3"
            >
              <a
                href={activePhoto.src}
                download
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white text-[#ff1493] font-bold shadow hover:scale-105 transition text-sm"
              >
                <Download className="w-4 h-4" />
                Download
              </a>
              {lightboxIndex !== null && (
                <button
                  type="button"
                  onClick={() => setIsSlideshow((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#ff1493] to-[#9c27b0] text-white font-bold shadow hover:scale-105 transition text-sm"
                >
                  {isSlideshow ? (
                    <>
                      <Pause className="w-4 h-4" /> Pause Slideshow
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" /> Play Slideshow
                    </>
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={closeModal}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white/15 hover:bg-rose-600 text-white font-bold shadow transition text-sm"
              >
                <X className="w-4 h-4" />
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
