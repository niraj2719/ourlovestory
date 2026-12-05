"use client";

const BURST_EMOJIS = ["💖", "💕", "💞", "✨", "❤️", "🌹"];

export function spawnHearts(count = 8, customEmojis?: string[]) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const palette = customEmojis && customEmojis.length > 0 ? customEmojis : BURST_EMOJIS;

  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "burst-particle";
    el.textContent = palette[Math.floor(Math.random() * palette.length)];
    el.style.left = `${10 + Math.random() * 80}vw`;
    el.style.bottom = `${8 + Math.random() * 22}vh`;
    el.style.fontSize = `${18 + Math.random() * 18}px`;
    const duration = 2.6 + Math.random() * 2.2;
    el.style.animationDuration = `${duration}s`;
    document.body.appendChild(el);

    window.setTimeout(() => {
      el.remove();
    }, duration * 1000 + 200);
  }
}

export async function compressImageToDataUrl(
  file: File,
  maxWidth = 900,
  quality = 0.78
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file"));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
