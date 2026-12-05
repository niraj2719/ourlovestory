export type CoupleRole = "you" | "her";

export interface SongTrack {
  id: string;
  src: string;
  title: string;
  subtitle: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  fallbackSrc?: string;
  caption: string;
}

export interface MemoryCategory {
  id: "beautiful-moments" | "together-forever";
  title: string;
  coverUrl: string;
  fallbackCoverUrl: string;
  items: {
    url: string;
    fallbackUrl: string;
    caption: string;
  }[];
}

export interface EnvelopeNote {
  id: number;
  title: string;
  icon: "envelope" | "heart" | "star";
  message: string;
}

export interface TimelineMilestone {
  id: string;
  title: string;
  date: string;
  description: string;
  side: "left" | "right";
}

export interface ChatMessage {
  id: string;
  sender: CoupleRole;
  content: string;
  type: "text" | "photo";
  createdAt: number;
}

export interface VisitorStats {
  you: { visits: number; totalTime: number };
  her: { visits: number; totalTime: number };
}

export interface CallSession {
  id: string;
  caller: CoupleRole;
  callee: CoupleRole;
  mode: "voice" | "video";
  status: "ringing" | "answered" | "ended";
  offerSdp?: string;
  answerSdp?: string;
  createdAt: number;
}
