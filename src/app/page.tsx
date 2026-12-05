"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Heart } from "lucide-react";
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
  const [authState, setAuthState] = useState<
    "checking" | "locked" | "unlocked"
  >("checking");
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
    setAuthState("unlocked");
    setWelcomeOpen(false);
    const visitId = await recordVisitStart(role);
    visitIdRef.current = visitId;
    lastFlushRef.current = Date.now();
  }, []);

  const handleLock = useCallback(async () => {
    if (activeRole && visitIdRef.current) {
      const delta = Math.floor((Date.now() - lastFlushRef.current) / 1000);
      if (delta > 0) {
        await recordVisitHeartbeat(activeRole, visitIdRef.current, delta);
      }
    }
    visitIdRef.current = null;
    try {
      await fetch("/api/verify-access", { method: "DELETE" });
    } catch {
      // Ignore
    }
    setActiveRole(null);
    setAuthState("locked");
    setWelcomeOpen(true);
  }, [activeRole]);

  // Check server-signed httpOnly access cookie on load
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/verify-access", { cache: "no-store" });
        const data = (await res.json()) as {
          verified?: boolean;
          role?: CoupleRole;
        };
        if (!active) return;
        if (data.verified && (data.role === "you" || data.role === "her")) {
          await startSessionForRole(data.role);
          return;
        }
      } catch {
        // Treat fetch error as locked
      }
      if (!active) return;
      setAuthState("locked");
      setWelcomeOpen(true);
    })();
    return () => {
      active = false;
    };
  }, [startSessionForRole]);

  // Flush visit duration every 15s and on hide/unload
  useEffect(() => {
    if (!activeRole || authState !== "unlocked") return;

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
  }, [activeRole, authState]);

  if (authState === "checking") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-rose-950 via-[#4a0e36] to-purple-950 text-white">
        <Heart className="w-12 h-12 text-[#ff1493] fill-[#ff1493] animate-pulse mb-4" />
        <p className="font-hand text-3xl text-pink-200">
          Unlocking our memories...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <HeartCursorTrail enabled={heartTrailEnabled && authState === "unlocked"} />

      <OpeningExperience
        open={welcomeOpen || authState === "locked"}
        activeRole={activeRole}
        onComplete={startSessionForRole}
        onLock={handleLock}
        onDismiss={
          authState === "unlocked" ? () => setWelcomeOpen(false) : undefined
        }
      />

      {authState === "unlocked" && activeRole ? (
        <>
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
        </>
      ) : (
        <div className="min-h-screen bg-gradient-to-br from-rose-950 via-[#4a0e36] to-purple-950" />
      )}
    </div>
  );
}
