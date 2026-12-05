"use client";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  increment,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase";
import { getSupabaseClient } from "@/lib/supabase";
import type {
  CallSession,
  ChatMessage,
  CoupleRole,
  MemoryItem,
  SyncBackend,
  VisitorStats,
} from "@/types/scrapbook";

const KISS_KEY = "osm_kiss_total";
const MESSAGES_KEY = "osm_chat_messages";
const VISITS_KEY = "osm_visitor_stats";
const MEMORIES_KEY = "osm_shared_memories";
const CHANNEL_NAME = "osm_couple_sync";

function broadcast(type: string) {
  if (typeof window === "undefined" || !("BroadcastChannel" in window)) return;
  try {
    const ch = new BroadcastChannel(CHANNEL_NAME);
    ch.postMessage({ type });
    ch.close();
  } catch {
    // Ignore broadcast failures
  }
}

function readLocalJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocalJson<T>(key: string, value: T, eventType: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    broadcast(eventType);
  } catch {
    // Ignore quota errors
  }
}

export function getActiveCloudBackend(): SyncBackend {
  if (getSupabaseClient()) return "supabase";
  if (getFirebaseDb()) return "firebase";
  return "local";
}

// ==========================================
// 1. KISS COUNTER
// ==========================================
export function subscribeKissCount(
  onUpdate: (total: number, mode: SyncBackend) => void
): () => void {
  const supabase = getSupabaseClient();
  if (supabase) {
    let active = true;
    const loadInitial = async () => {
      const { data, error } = await supabase
        .from("couple_stats")
        .select("total_kisses")
        .eq("id", "main")
        .maybeSingle();
      if (!active) return;
      if (!error && data) {
        onUpdate(Number(data.total_kisses ?? 0), "supabase");
      } else {
        onUpdate(readLocalJson<number>(KISS_KEY, 0), "local");
      }
    };
    loadInitial();

    const channel = supabase
      .channel("osm-kisses-sync")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "couple_stats", filter: "id=eq.main" },
        (payload) => {
          const row = payload.new as { total_kisses?: number } | null;
          if (row && typeof row.total_kisses === "number") {
            onUpdate(row.total_kisses, "supabase");
          }
        }
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }

  const db = getFirebaseDb();
  if (db) {
    const ref = doc(db, "couple_stats", "kisses");
    return onSnapshot(
      ref,
      (snap) => {
        const data = snap.data();
        const total = typeof data?.total === "number" ? data.total : 0;
        onUpdate(total, "firebase");
      },
      () => {
        onUpdate(readLocalJson<number>(KISS_KEY, 0), "local");
      }
    );
  }

  onUpdate(readLocalJson<number>(KISS_KEY, 0), "local");
  const ch =
    typeof window !== "undefined" && "BroadcastChannel" in window
      ? new BroadcastChannel(CHANNEL_NAME)
      : null;
  if (ch) {
    ch.onmessage = (ev) => {
      if (ev.data?.type === "kisses") {
        onUpdate(readLocalJson<number>(KISS_KEY, 0), "local");
      }
    };
  }
  return () => ch?.close();
}

export async function incrementKissCount(): Promise<number> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase.rpc("increment_kiss_count");
      if (!error && typeof data === "number") {
        return data;
      }
    } catch {
      // Fallback below
    }
  }

  const db = getFirebaseDb();
  if (db) {
    try {
      const ref = doc(db, "couple_stats", "kisses");
      await setDoc(ref, { total: increment(1) }, { merge: true });
      const snap = await getDoc(ref);
      return typeof snap.data()?.total === "number" ? snap.data()?.total : 1;
    } catch {
      // Fallback to local
    }
  }

  const next = readLocalJson<number>(KISS_KEY, 0) + 1;
  writeLocalJson(KISS_KEY, next, "kisses");
  return next;
}

// ==========================================
// 2. VISIT TRACKER
// ==========================================
const DEFAULT_STATS: VisitorStats = {
  you: { visits: 0, totalTime: 0 },
  her: { visits: 0, totalTime: 0 },
};

export function subscribeVisitorStats(
  onUpdate: (stats: VisitorStats, mode: SyncBackend) => void
): () => void {
  const supabase = getSupabaseClient();
  if (supabase) {
    let active = true;
    const mapRow = (row: Record<string, unknown>): VisitorStats => ({
      you: {
        visits: Number(row.you_visits ?? 0),
        totalTime: Number(row.you_time ?? 0),
      },
      her: {
        visits: Number(row.her_visits ?? 0),
        totalTime: Number(row.her_time ?? 0),
      },
    });

    const loadInitial = async () => {
      const { data, error } = await supabase
        .from("couple_stats")
        .select("you_visits, you_time, her_visits, her_time")
        .eq("id", "main")
        .maybeSingle();
      if (!active) return;
      if (!error && data) {
        onUpdate(mapRow(data as Record<string, unknown>), "supabase");
      } else {
        onUpdate(readLocalJson<VisitorStats>(VISITS_KEY, DEFAULT_STATS), "local");
      }
    };
    loadInitial();

    const channel = supabase
      .channel("osm-visitors-sync")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "couple_stats", filter: "id=eq.main" },
        (payload) => {
          if (payload.new) {
            onUpdate(mapRow(payload.new as Record<string, unknown>), "supabase");
          }
        }
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }

  const db = getFirebaseDb();
  if (db) {
    const ref = doc(db, "couple_stats", "visitors");
    return onSnapshot(
      ref,
      (snap) => {
        const d = snap.data();
        onUpdate(
          {
            you: {
              visits: Number(d?.youVisits ?? 0),
              totalTime: Number(d?.youTime ?? 0),
            },
            her: {
              visits: Number(d?.herVisits ?? 0),
              totalTime: Number(d?.herTime ?? 0),
            },
          },
          "firebase"
        );
      },
      () => {
        onUpdate(readLocalJson<VisitorStats>(VISITS_KEY, DEFAULT_STATS), "local");
      }
    );
  }

  onUpdate(readLocalJson<VisitorStats>(VISITS_KEY, DEFAULT_STATS), "local");
  const ch =
    typeof window !== "undefined" && "BroadcastChannel" in window
      ? new BroadcastChannel(CHANNEL_NAME)
      : null;
  if (ch) {
    ch.onmessage = (ev) => {
      if (ev.data?.type === "visits") {
        onUpdate(readLocalJson<VisitorStats>(VISITS_KEY, DEFAULT_STATS), "local");
      }
    };
  }
  return () => ch?.close();
}

export async function recordVisitStart(role: CoupleRole): Promise<string> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("couple_visits")
        .insert({ role, duration_seconds: 0 })
        .select("id")
        .single();
      await supabase.rpc("increment_visit_start", { p_role: role });
      if (!error && data?.id) {
        return String(data.id);
      }
    } catch {
      // Fallback below
    }
  }

  const db = getFirebaseDb();
  if (db) {
    try {
      const visitDoc = await addDoc(collection(db, "couple_visits"), {
        role,
        startedAt: Date.now(),
        durationSeconds: 0,
      });
      const statsRef = doc(db, "couple_stats", "visitors");
      const field = role === "you" ? "youVisits" : "herVisits";
      await setDoc(statsRef, { [field]: increment(1) }, { merge: true });
      return visitDoc.id;
    } catch {
      // Fallback
    }
  }

  const stats = readLocalJson<VisitorStats>(VISITS_KEY, DEFAULT_STATS);
  stats[role].visits += 1;
  writeLocalJson(VISITS_KEY, stats, "visits");
  return `local-${Date.now()}`;
}

export async function recordVisitHeartbeat(
  role: CoupleRole,
  visitId: string,
  deltaSeconds: number
): Promise<void> {
  if (deltaSeconds <= 0) return;

  const supabase = getSupabaseClient();
  if (supabase && !visitId.startsWith("local-")) {
    try {
      await supabase.rpc("increment_visit_time", {
        p_role: role,
        p_delta: deltaSeconds,
      });
      await supabase
        .from("couple_visits")
        .update({ last_seen_at: new Date().toISOString() })
        .eq("id", visitId);
      return;
    } catch {
      // Fallback below
    }
  }

  const db = getFirebaseDb();
  if (db && !visitId.startsWith("local-")) {
    try {
      const statsRef = doc(db, "couple_stats", "visitors");
      const field = role === "you" ? "youTime" : "herTime";
      await setDoc(
        statsRef,
        { [field]: increment(deltaSeconds) },
        { merge: true }
      );
      await updateDoc(doc(db, "couple_visits", visitId), {
        durationSeconds: increment(deltaSeconds),
        lastSeenAt: Date.now(),
      });
      return;
    } catch {
      // Fallback
    }
  }

  const stats = readLocalJson<VisitorStats>(VISITS_KEY, DEFAULT_STATS);
  stats[role].totalTime += deltaSeconds;
  writeLocalJson(VISITS_KEY, stats, "visits");
}

// ==========================================
// 3. SHARED MEMORIES (DATES, CAPTIONS, LOCATIONS)
// ==========================================
export function subscribeSharedMemories(
  onUpdate: (items: MemoryItem[], mode: SyncBackend) => void
): () => void {
  const supabase = getSupabaseClient();
  if (supabase) {
    let active = true;
    const fetchAll = async () => {
      const { data, error } = await supabase
        .from("couple_memories")
        .select("*")
        .order("created_at", { ascending: false });
      if (!active) return;
      if (!error && data) {
        const mapped: MemoryItem[] = data.map((row) => ({
          id: String(row.id),
          url: String(row.image_url),
          fallbackUrl: "/images/IMG-20250215-WA0017.jpg",
          caption: String(row.caption),
          date: String(row.memory_date),
          location: String(row.location),
          category:
            row.category === "together-forever"
              ? "together-forever"
              : "beautiful-moments",
          isUserCreated: true,
        }));
        onUpdate(mapped, "supabase");
      } else {
        onUpdate(readLocalJson<MemoryItem[]>(MEMORIES_KEY, []), "local");
      }
    };
    fetchAll();

    const channel = supabase
      .channel("osm-memories-sync")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "couple_memories" },
        () => {
          fetchAll();
        }
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }

  const db = getFirebaseDb();
  if (db) {
    const q = query(
      collection(db, "couple_memories"),
      orderBy("createdAt", "desc")
    );
    return onSnapshot(
      q,
      (snap) => {
        const items: MemoryItem[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            url: String(data.url ?? ""),
            fallbackUrl: "/images/IMG-20250215-WA0017.jpg",
            caption: String(data.caption ?? ""),
            date: String(data.date ?? ""),
            location: String(data.location ?? ""),
            category:
              data.category === "together-forever"
                ? "together-forever"
                : "beautiful-moments",
            isUserCreated: true,
          };
        });
        onUpdate(items, "firebase");
      },
      () => {
        onUpdate(readLocalJson<MemoryItem[]>(MEMORIES_KEY, []), "local");
      }
    );
  }

  onUpdate(readLocalJson<MemoryItem[]>(MEMORIES_KEY, []), "local");
  const ch =
    typeof window !== "undefined" && "BroadcastChannel" in window
      ? new BroadcastChannel(CHANNEL_NAME)
      : null;
  if (ch) {
    ch.onmessage = (ev) => {
      if (ev.data?.type === "memories") {
        onUpdate(readLocalJson<MemoryItem[]>(MEMORIES_KEY, []), "local");
      }
    };
  }
  return () => ch?.close();
}

export async function createSharedMemory(
  memory: Omit<MemoryItem, "id" | "fallbackUrl" | "isUserCreated">,
  createdBy: CoupleRole
): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { error } = await supabase.from("couple_memories").insert({
        title: memory.caption,
        caption: memory.caption,
        memory_date: memory.date,
        location: memory.location,
        image_url: memory.url,
        category: memory.category,
        created_by: createdBy,
      });
      if (!error) return;
    } catch {
      // Fallback below
    }
  }

  const db = getFirebaseDb();
  if (db) {
    try {
      await addDoc(collection(db, "couple_memories"), {
        ...memory,
        createdBy,
        createdAt: Date.now(),
      });
      return;
    } catch {
      // Fallback below
    }
  }

  const current = readLocalJson<MemoryItem[]>(MEMORIES_KEY, []);
  current.unshift({
    ...memory,
    id: `local-${Date.now()}`,
    fallbackUrl: "/images/IMG-20250215-WA0017.jpg",
    isUserCreated: true,
  });
  writeLocalJson(MEMORIES_KEY, current, "memories");
}

// ==========================================
// 4. SECRET CHAT
// ==========================================
export function subscribeChatMessages(
  onUpdate: (messages: ChatMessage[], mode: SyncBackend) => void
): () => void {
  const supabase = getSupabaseClient();
  if (supabase) {
    let active = true;
    const fetchMsgs = async () => {
      const { data, error } = await supabase
        .from("couple_messages")
        .select("*")
        .order("created_at", { ascending: true });
      if (!active) return;
      if (!error && data) {
        onUpdate(
          data.map((m) => ({
            id: String(m.id),
            sender: m.sender === "her" ? "her" : "you",
            content: String(m.content),
            type: m.type === "photo" ? "photo" : "text",
            createdAt: Number(m.created_at),
          })),
          "supabase"
        );
      } else {
        onUpdate(readLocalJson<ChatMessage[]>(MESSAGES_KEY, []), "local");
      }
    };
    fetchMsgs();

    const channel = supabase
      .channel("osm-messages-sync")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "couple_messages" },
        () => {
          fetchMsgs();
        }
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }

  const db = getFirebaseDb();
  if (db) {
    const q = query(
      collection(db, "couple_messages"),
      orderBy("createdAt", "asc")
    );
    return onSnapshot(
      q,
      (snap) => {
        const items: ChatMessage[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            sender: data.sender === "her" ? "her" : "you",
            content: String(data.content ?? ""),
            type: data.type === "photo" ? "photo" : "text",
            createdAt: Number(data.createdAt ?? Date.now()),
          };
        });
        onUpdate(items, "firebase");
      },
      () => {
        onUpdate(readLocalJson<ChatMessage[]>(MESSAGES_KEY, []), "local");
      }
    );
  }

  onUpdate(readLocalJson<ChatMessage[]>(MESSAGES_KEY, []), "local");
  const ch =
    typeof window !== "undefined" && "BroadcastChannel" in window
      ? new BroadcastChannel(CHANNEL_NAME)
      : null;
  if (ch) {
    ch.onmessage = (ev) => {
      if (ev.data?.type === "messages") {
        onUpdate(readLocalJson<ChatMessage[]>(MESSAGES_KEY, []), "local");
      }
    };
  }
  return () => ch?.close();
}

export async function sendChatMessage(
  sender: CoupleRole,
  content: string,
  type: "text" | "photo"
): Promise<void> {
  const createdAt = Date.now();
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { error } = await supabase
        .from("couple_messages")
        .insert({ sender, content, type, created_at: createdAt });
      if (!error) return;
    } catch {
      // Fallback below
    }
  }

  const db = getFirebaseDb();
  if (db) {
    try {
      await addDoc(collection(db, "couple_messages"), {
        sender,
        content,
        type,
        createdAt,
      });
      return;
    } catch {
      // Fallback
    }
  }

  const current = readLocalJson<ChatMessage[]>(MESSAGES_KEY, []);
  current.push({
    id: `local-${createdAt}-${Math.random().toString(36).slice(2, 7)}`,
    sender,
    content,
    type,
    createdAt,
  });
  writeLocalJson(MESSAGES_KEY, current, "messages");
}

export async function deleteChatMessage(id: string): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase && !id.startsWith("local-")) {
    try {
      const { error } = await supabase
        .from("couple_messages")
        .delete()
        .eq("id", id);
      if (!error) return;
    } catch {
      // Fallback below
    }
  }

  const db = getFirebaseDb();
  if (db && !id.startsWith("local-")) {
    try {
      await deleteDoc(doc(db, "couple_messages", id));
      return;
    } catch {
      // Fallback
    }
  }

  const current = readLocalJson<ChatMessage[]>(MESSAGES_KEY, []).filter(
    (m) => m.id !== id
  );
  writeLocalJson(MESSAGES_KEY, current, "messages");
}

// ==========================================
// 5. WEBRTC CALL SIGNALING (FIRESTORE)
// ==========================================
export function subscribeIncomingCalls(
  callee: CoupleRole,
  onCall: (call: CallSession | null) => void
): () => void {
  const db = getFirebaseDb();
  if (!db) return () => {};

  const q = query(
    collection(db, "couple_calls"),
    where("callee", "==", callee),
    where("status", "==", "ringing")
  );

  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        onCall(null);
        return;
      }
      const sorted = snap.docs
        .map((d) => ({
          id: d.id,
          ...(d.data() as Omit<CallSession, "id">),
        }))
        .sort((a, b) => b.createdAt - a.createdAt);
      onCall(sorted[0] ?? null);
    },
    () => onCall(null)
  );
}

export async function createCallDoc(
  caller: CoupleRole,
  callee: CoupleRole,
  mode: "voice" | "video",
  offerSdp: string
): Promise<string | null> {
  const db = getFirebaseDb();
  if (!db) return null;
  const created = await addDoc(collection(db, "couple_calls"), {
    caller,
    callee,
    mode,
    offerSdp,
    status: "ringing",
    createdAt: Date.now(),
  });
  return created.id;
}

export async function answerCallDoc(
  callId: string,
  answerSdp: string
): Promise<void> {
  const db = getFirebaseDb();
  if (!db) return;
  await updateDoc(doc(db, "couple_calls", callId), {
    answerSdp,
    status: "answered",
  });
}

export async function endCallDoc(callId: string): Promise<void> {
  const db = getFirebaseDb();
  if (!db) return;
  await updateDoc(doc(db, "couple_calls", callId), {
    status: "ended",
  });
}

export function subscribeCallDoc(
  callId: string,
  onUpdate: (call: CallSession | null) => void
): () => void {
  const db = getFirebaseDb();
  if (!db) return () => {};
  return onSnapshot(doc(db, "couple_calls", callId), (snap) => {
    if (!snap.exists()) {
      onUpdate(null);
      return;
    }
    onUpdate({
      id: snap.id,
      ...(snap.data() as Omit<CallSession, "id">),
    });
  });
}

export async function addIceCandidateDoc(
  callId: string,
  roleSubcollection: "callerCandidates" | "calleeCandidates",
  candidate: RTCIceCandidateInit
): Promise<void> {
  const db = getFirebaseDb();
  if (!db) return;
  await addDoc(
    collection(db, "couple_calls", callId, roleSubcollection),
    candidate
  );
}

export function subscribeIceCandidates(
  callId: string,
  roleSubcollection: "callerCandidates" | "calleeCandidates",
  onCandidate: (candidate: RTCIceCandidateInit) => void
): () => void {
  const db = getFirebaseDb();
  if (!db) return () => {};
  return onSnapshot(
    collection(db, "couple_calls", callId, roleSubcollection),
    (snap) => {
      snap.docChanges().forEach((change) => {
        if (change.type === "added") {
          onCandidate(change.doc.data() as RTCIceCandidateInit);
        }
      });
    }
  );
}
