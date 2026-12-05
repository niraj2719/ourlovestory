"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Images,
  Pause,
  Play,
  X,
} from "lucide-react";
import { GALLERY_PHOTOS } from "@/data/scrapbook";
import { spawnHearts } from "@/lib/hearts";

interface PhotoGallerySectionProps {
  externalLightbox: { src: string; caption: string } | null;
  onCloseExternalLightbox: () => void;
}

export function PhotoGallerySection({
  externalLightbox,
  onCloseExternalLightbox,
}: PhotoGallerySectionProps) {
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isSlideshow, setIsSlideshow] = useState(false);

  const isModalOpen = lightboxIndex !== null || externalLightbox !== null;

  useEffect(() => {
    if (!isSlideshow || lightboxIndex === null) return;
    const id = window.setInterval(() => {
      setLightboxIndex((prev) =>
        prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
      );
    }, 3000);
    return () => window.clearInterval(id);
  }, [isSlideshow, lightboxIndex]);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
        setIsSlideshow(false);
        onCloseExternalLightbox();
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
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isModalOpen, lightboxIndex, onCloseExternalLightbox]);

  const openPhoto = (index: number) => {
    setLightboxIndex(index);
    spawnHearts(6);
  };

  const closeModal = () => {
    setLightboxIndex(null);
    setIsSlideshow(false);
    onCloseExternalLightbox();
  };

  const activePhoto =
    externalLightbox ??
    (lightboxIndex !== null
      ? {
          src: GALLERY_PHOTOS[lightboxIndex].src,
          caption: `Photo ${lightboxIndex + 1} of ${GALLERY_PHOTOS.length}`,
        }
      : null);

  return (
    <section id="gallery" className="py-12">
      <div className="text-center mb-8">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600 mb-4">
          Our Special Moments
        </h2>
        <button
          onClick={() => setShowAll((prev) => !prev)}
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition"
        >
          <Images className="w-5 h-5" />
          {showAll
            ? "Hide Photos"
            : `Show All Photos (${GALLERY_PHOTOS.length})`}
        </button>
      </div>

      {showAll && (
        <div className="columns-2 sm:columns-3 md:columns-4 gap-4 space-y-4">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              type="button"
              key={photo.id}
              onClick={() => openPhoto(index)}
              className="block w-full break-inside-avoid rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition transform hover:scale-[1.02]"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Unified Lightbox Modal */}
      {activePhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-sm p-4">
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
                className="absolute left-3 md:left-6 text-white/80 hover:text-rose-400 p-2 rounded-full bg-black/30 transition z-10"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length)
                }
                aria-label="Next photo"
                className="absolute right-3 md:right-6 text-white/80 hover:text-rose-400 p-2 rounded-full bg-black/30 transition z-10"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </>
          )}

          <div className="relative max-w-4xl w-full text-center">
            <button
              onClick={closeModal}
              aria-label="Close lightbox"
              className="absolute -top-11 right-0 text-white hover:text-rose-400 transition"
            >
              <X className="w-8 h-8" />
            </button>

            <img
              src={activePhoto.src}
              alt={activePhoto.caption}
              className="max-h-[78vh] max-w-full rounded-2xl shadow-2xl mx-auto object-contain"
            />
            <p className="mt-4 text-rose-100 text-base font-medium">
              {activePhoto.caption}
            </p>

            <div className="mt-4 flex justify-center gap-3">
              <a
                href={activePhoto.src}
                download
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white text-rose-600 font-semibold shadow hover:scale-105 transition text-sm"
              >
                <Download className="w-4 h-4" />
                Download
              </a>
              {lightboxIndex !== null && (
                <button
                  onClick={() => setIsSlideshow((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold shadow hover:scale-105 transition text-sm"
                >
                  {isSlideshow ? (
                    <>
                      <Pause className="w-4 h-4" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" /> Slideshow
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
