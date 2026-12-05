"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DailySurprisesSection } from "@/components/DailySurprisesSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeartCursorTrail } from "@/components/HeartCursorTrail";
import { HeroSection } from "@/components/HeroSection";
import { JourneyAndDreamsSection } from "@/components/JourneyAndDreamsSection";
import { KissSection } from "@/components/KissSection";
import { LoveCounter } from "@/components/LoveCounter";
import { LoveNotesSection } from "@/components/LoveNotesSection";
import { MusicAndForecastSection } from "@/components/MusicAndForecastSection";
import { OpeningExperience } from "@/components/OpeningExperience";
import { PhotoGallerySection } from "@/components/PhotoGallerySection";
import { SecretChatWidget } from "@/components/SecretChatWidget";
import { SpecialMemoriesSection } from "@/components/SpecialMemoriesSection";
import { VisitTrackerSection } from "@/components/VisitTrackerSection";
import { recordVisitHeartbeat, recordVisitStart } from "@/lib/coupleService";
import type { CoupleRole } from "@/types/scrapbook";

export default function HomePage() {
  const [activeRole, setActiveRole] = useState<CoupleRole | null>(null);
  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const [heartTrailEnabled, setHeartTrailEnabled] = useState(true);
  const [slideshowSignal, setSlideshowSignal] = useState(0);
  const [externalLightbox, setExternalLightbox] = useState<{
    src: string;
    caption: string;
    date?: string;
    location?: string;
  } | null>(null);

  const visitIdRef = useRef<string | null>(null);
  const lastFlushRef = useRef<number>(Date.now());

  const startSessionForRole = useCallback(async (role: CoupleRole) => {
    setActiveRole(role);
    setWelcomeOpen(false);
    try {
      window.sessionStorage.setItem("osm_role", role);
    } catch {
      // Ignore
    }
    const visitId = await recordVisitStart(role);
    visitIdRef.current = visitId;
    lastFlushRef.current = Date.now();
  }, []);

  // Show personalized Opening Experience on initial visit unless already chosen this session
  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem("osm_role");
      if (saved === "you" || saved === "her") {
        startSessionForRole(saved);
        return;
      }
    } catch {
      // Ignore
    }
    setWelcomeOpen(true);
  }, [startSessionForRole]);

  // Flush visit duration every 15s and on hide/unload
  useEffect(() => {
    if (!activeRole) return;

    const flush = () => {
      if (!visitIdRef.current) return;
      const now = Date.now();
      const delta = Math.floor((now - lastFlushRef.current) / 1000);
      if (delta > 0) {
        lastFlushRef.current = now;
        recordVisitHeartbeat(activeRole, visitIdRef.current, delta);
      }
    };

    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        flush();
      } else {
        lastFlushRef.current = Date.now();
      }
    }, 15_000);

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        flush();
      } else {
        lastFlushRef.current = Date.now();
      }
    };

    window.addEventListener("beforeunload", flush);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      flush();
      window.clearInterval(interval);
      window.removeEventListener("beforeunload", flush);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [activeRole]);

  return (
    <div className="min-h-screen flex flex-col">
      <HeartCursorTrail enabled={heartTrailEnabled} />

      <OpeningExperience
        open={welcomeOpen}
        onComplete={startSessionForRole}
        onDismiss={activeRole ? () => setWelcomeOpen(false) : undefined}
      />

      <Header
        activeRole={activeRole}
        heartTrailEnabled={heartTrailEnabled}
        onToggleHeartTrail={() => setHeartTrailEnabled((prev) => !prev)}
        onSwitchUser={() => setWelcomeOpen(true)}
      />

      <HeroSection />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 md:px-6 -mt-12 relative z-20">
        <LoveCounter />
        <LoveNotesSection />
        <DailySurprisesSection />
        <MusicAndForecastSection />
        <SpecialMemoriesSection
          activeRole={activeRole}
          onOpenImage={(item) => setExternalLightbox(item)}
          onStartSlideshow={() => setSlideshowSignal((prev) => prev + 1)}
        />
        <PhotoGallerySection
          externalLightbox={externalLightbox}
          slideshowSignal={slideshowSignal}
          onCloseExternalLightbox={() => setExternalLightbox(null)}
        />
        <JourneyAndDreamsSection />
        <KissSection />
        <VisitTrackerSection
          activeRole={activeRole}
          onOpenModal={() => setWelcomeOpen(true)}
        />
      </main>

      <Footer />

      <SecretChatWidget
        activeRole={activeRole}
        onAssignRole={(role) => {
          if (role !== activeRole) {
            startSessionForRole(role);
          }
        }}
      />
    </div>
  );
}
