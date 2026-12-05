import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cachedClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function getSupabaseClient(): SupabaseClient | null {
  if (typeof window === "undefined" || !isSupabaseConfigured()) {
    return null;
  }

  if (cachedClient) return cachedClient;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  cachedClient = createClient(url, key);
  return cachedClient;
}

export async function uploadMemoryImage(file: File): Promise<string | null> {
  // 1. Prefer Cloudinary unsigned upload if configured
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
  if (cloudName && uploadPreset) {
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("upload_preset", uploadPreset);
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        { method: "POST", body: form }
      );
      if (res.ok) {
        const json = (await res.json()) as { secure_url?: string };
        if (json.secure_url) return json.secure_url;
      }
    } catch {
      // Fallback below
    }
  }

  // 2. Otherwise try Supabase Storage bucket "memories"
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const ext = file.name.split(".").pop() || "jpg";
      const filePath = `uploads/${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage
        .from("memories")
        .upload(filePath, file, { upsert: false });
      if (!error) {
        const { data } = supabase.storage.from("memories").getPublicUrl(filePath);
        if (data?.publicUrl) return data.publicUrl;
      }
    } catch {
      // Fallback below
    }
  }

  return null;
}
