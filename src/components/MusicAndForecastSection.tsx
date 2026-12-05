"use client";

import { useEffect, useRef, useState } from "react";
import {
  Music2,
  Pause,
  Play,
  Plus,
  RefreshCw,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { LOVE_FORECASTS, SONGS } from "@/data/scrapbook";
import type { SongTrack } from "@/types/scrapbook";

function formatDuration(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function MusicAndForecastSection() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [tracks, setTracks] = useState<SongTrack[]>(SONGS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState<string | null>(null);

  const [forecast, setForecast] = useState(LOVE_FORECASTS[0]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("lastForecast");
      if (saved) {
        setForecast(saved);
      } else {
        const pick =
          LOVE_FORECASTS[Math.floor(Math.random() * LOVE_FORECASTS.length)];
        setForecast(pick);
        window.localStorage.setItem("lastForecast", pick);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const refreshForecast = () => {
    const pick =
      LOVE_FORECASTS[Math.floor(Math.random() * LOVE_FORECASTS.length)];
    setForecast(pick);
    try {
      window.localStorage.setItem("lastForecast", pick);
    } catch {
      // Ignore
    }
  };

  const selectTrack = (index: number, autoPlay = true) => {
    setCurrentIndex(index);
    setAudioError(null);
    setCurrentTime(0);

    window.setTimeout(() => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.load();
      if (autoPlay) {
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }, 30);
  };

  const handleUploadSongs = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const uploaded: SongTrack[] = Array.from(files).map((file, i) => ({
      id: `local-${Date.now()}-${i}`,
      src: URL.createObjectURL(file),
      title: file.name.replace(/\.[^/.]+$/, ""),
      subtitle: "Added from this device",
    }));

    setTracks((prev) => {
      const next = [...prev, ...uploaded];
      selectTrack(prev.length, true);
      return next;
    });
    e.target.value = "";
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setAudioError("Tap Play again to enable audio."));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const prevTrack = () => {
    selectTrack((currentIndex - 1 + tracks.length) % tracks.length, true);
  };

  const nextTrack = () => {
    selectTrack((currentIndex + 1) % tracks.length, true);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
  };

  const currentSong = tracks[currentIndex] ?? tracks[0];

  return (
    <section id="music" className="py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Music Player */}
        <div className="glass-card rounded-3xl p-6 md:p-8 text-center">
          <div className="flex items-center justify-between mb-3">
            <span className="eyebrow-label">SOUNDTRACK OF US</span>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-full bg-[#f8bbd0]/40 hover:bg-[#f8bbd0]/70 text-[#9c27b0] transition"
            >
              <Plus className="w-3.5 h-3.5" />
              Add songs
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              multiple
              onChange={handleUploadSongs}
              className="hidden"
            />
          </div>

          <h2 className="text-4xl section-script-title font-bold mb-4">
            Our Songs
          </h2>

          <div
            className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#ff1493] to-[#9c27b0] text-white flex items-center justify-center shadow-lg mb-4 ${
              isPlaying ? "animate-bounce" : ""
            }`}
          >
            <Music2 className="w-8 h-8" />
          </div>

          <h3 className="text-xl font-bold text-rose-950">
            {currentSong.title}
          </h3>
          <p className="text-sm text-[#ff1493] mb-5">{currentSong.subtitle}</p>

          <audio
            ref={audioRef}
            src={currentSong.src}
            preload="metadata"
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onEnded={nextTrack}
            onError={() =>
              setAudioError("Could not load this track. Try the next song.")
            }
          />

          <div className="mb-4">
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={handleSeek}
              aria-label="Audio progress"
              className="w-full accent-[#ff1493] cursor-pointer"
            />
            <div className="flex justify-between text-xs text-rose-800/70 font-mono mt-1">
              <span>{formatDuration(currentTime)}</span>
              <span>{formatDuration(duration)}</span>
            </div>
          </div>

          {audioError && (
            <p className="text-xs text-red-600 mb-3">{audioError}</p>
          )}

          <div className="flex justify-center items-center gap-4 mb-5">
            <button
              onClick={prevTrack}
              aria-label="Previous song"
              className="p-3 rounded-full bg-[#ff1493] hover:bg-[#e01182] text-white shadow-md transition hover:scale-105"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause song" : "Play song"}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#9c27b0] to-[#ff1493] hover:opacity-95 text-white font-semibold shadow-lg transition hover:scale-105 inline-flex items-center gap-2"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-5 h-5" /> Pause
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" /> Play
                </>
              )}
            </button>
            <button
              onClick={nextTrack}
              aria-label="Next song"
              className="p-3 rounded-full bg-[#ff1493] hover:bg-[#e01182] text-white shadow-md transition hover:scale-105"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {tracks.map((song, idx) => (
              <button
                key={song.id}
                onClick={() => selectTrack(idx, true)}
                className={`text-xs px-3 py-1.5 rounded-full font-semibold transition ${
                  idx === currentIndex
                    ? "bg-[#ff1493] text-white shadow"
                    : "bg-[#f8bbd0]/35 text-[#9c27b0] hover:bg-[#f8bbd0]/65"
                }`}
              >
                {song.title}
              </button>
            ))}
          </div>
        </div>

        {/* Purple Love Forecast Highlight Card */}
        <div className="rounded-3xl p-6 md:p-8 shadow-xl text-center flex flex-col justify-between bg-[#9c27b0] text-white relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-xs font-extrabold tracking-[0.22em] uppercase text-pink-200 mb-1">
              DAILY ROMANCE WEATHER
            </p>
            <h2 className="text-4xl font-hand font-bold text-white">
              Our Love Forecast
            </h2>
          </div>

          <div className="relative z-10 my-8 p-6 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20">
            <p className="text-2xl md:text-3xl font-bold text-white leading-snug">
              {forecast}
            </p>
          </div>

          <div className="relative z-10">
            <button
              onClick={refreshForecast}
              className="inline-flex items-center gap-2 bg-white text-[#9c27b0] hover:bg-pink-50 font-bold px-6 py-2.5 rounded-full shadow-lg transition"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh Forecast
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
