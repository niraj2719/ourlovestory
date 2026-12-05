import type {
  EnvelopeNote,
  GalleryPhoto,
  MemoryCategory,
  SongTrack,
  TimelineMilestone,
} from "@/types/scrapbook";

export const ANNIVERSARY_DATE = new Date(2021, 4, 1); // May 1, 2021

export const HERO_IMAGE = "/images/new-memory-40.jpeg";
export const HERO_PORTRAIT_IMAGES = [
  {
    src: "/images/new-memory-14.jpeg",
    caption: "Together Always ❤️",
    date: "Latest Memories",
    location: "Mirror Selfie",
  },
  {
    src: "/images/new-memory-40.jpeg",
    caption: "Hills, Smiles & Us",
    date: "Latest Memories",
    location: "Trip Together",
  },
  {
    src: "/images/new-memory-01.jpeg",
    caption: "Coffee Date Moments ☕",
    date: "Latest Memories",
    location: "Our Café Spot",
  },
  {
    src: "/images/IMG-20250215-WA0017.jpg",
    caption: "Forever & Always 💕",
    date: "Feb 2025",
    location: "Together",
  },
];

export const HERO_BOTTLE_MESSAGE =
  "If you were a star, you'd be the brightest one in my sky. ⭐";

export const ENVELOPE_NOTES: EnvelopeNote[] = [
  {
    id: 1,
    title: "Click to Open",
    icon: "envelope",
    message:
      "My love, you make every day brighter just by being in it. Your smile is my favorite sight, and your laugh is my favorite sound.",
  },
  {
    id: 2,
    title: "My Feelings",
    icon: "heart",
    message:
      "Being with you feels like home. No matter where we are, as long as we're together, I'm exactly where I want to be.",
  },
  {
    id: 3,
    title: "Why You're Special",
    icon: "star",
    message:
      "Your kindness, your strength, your beautiful soul - everything about you amazes me every single day.",
  },
];

export const SURPRISE_MESSAGES: string[] = [
  "Aaj ka surprise: Tum meri duniya ho! ❤️",
  "Tum meri life ki sabse sundar baat ho! 💖",
  "Har din tumse pyar aur badhta hai! 💘",
  "Tumhare bina mera har din adhura hai! 🌹",
  "Aaj hum saath me kuch special karenge! 🎉",
  "Tumhare liye special dinner plan kiya hai! 🍽️",
  "Aaj hum movie dekhne ja rahe hai! 🎬",
  "Tumhare liye ek romantic date plan kiya hai! 💑",
  "Aaj hum dono ke liye spa session book kiya hai! 💆‍♀️",
  "Tumhare liye ek special gift hai! 🎁",
];

export const DAILY_CHALLENGES: string[] = [
  "Send a voice note saying 'I love you' in a funny voice!",
  "Share your favorite memory of us today.",
  "Plan a virtual date night this weekend.",
  "Compliment each other 3 times today.",
];

export const SONG_LYRICS: string[] = [
  "Tum hi ho... meri zindagi ke har pal me...",
  "Chhode na chhute kabhi, tode na toote kabhi, jo dhaaga tumse jud gaya wafa ka... Mein tera sarmaya hoon, jo bhi mein ban paya hoon, Tum Se Hi...",
  "Chaahe tum kuchh na kaho, maine sun liya, ke saathi pyaar ka mujhe chun liya... Pehla nasha, pehla khumaar, naya pyaar hai naya intjaar...",
  "Tere sang yaara, khush rang bahara, tu raat deewani, main zard sitara... O karam khudaya hai, tujhe mujhse milaya hai...",
  "Main tenu samjhawan ki, na tere bina lagda jee...",
];

export const MEMORY_JAR_ITEMS: string[] = [
  "Our first date at Café Coffee Day",
  "That time we got caught in the rain",
  "When you surprised me with breakfast in bed",
  "Our late-night movie marathons",
  "Like the time we ate ice cream at 2AM!",
];

export const LOVE_REASONS_CAROUSEL: string[] = [
  "Your smile isn't just beautiful—it's the light that chases away my darkness, the sunrise that begins and ends every perfect day in my world.",
  "Even in silence, you hear the whispers of my soul. It's as if our hearts speak a language only we know, and in that quiet connection, I find peace.",
  "There's a gentle grace in the way you treat the world—your kindness wraps around others like warm sunlight, leaving beauty wherever you go.",
  "You carry storms with such calm, your quiet resilience gives me courage. Watching you rise each day reminds me what true strength really looks like.",
  "A walk, a laugh, a shared look—when I'm with you, even the smallest moments feel like chapters in the greatest love story ever told.",
  "That laugh—joyful, genuine, alive—it's music to my soul, a melody I want to hear for the rest of my life.",
  "You love me not in pieces, but whole—without conditions, without hesitation. In your love, I have found home, healing, and forever.",
];

export const TEN_REASONS: string[] = [
  "Your smile lights up my darkest days.",
  "You have the most beautiful heart.",
  "Your laughter is my favorite sound.",
  "You make ordinary moments feel special.",
  "Your intelligence impresses me.",
  "You understand me like no one else.",
  "Your strength inspires me.",
  "You make me want to be better.",
  "Your love completes me.",
  "You're perfect to me.",
];

export const LOVE_FORECASTS: string[] = [
  "☀️ Sunny with a 100% chance of kisses",
  "🌙 Moonlit night perfect for cuddles",
  "🌈 Rainbow of love appearing this afternoon",
  "⛅ Partly cloudy with occasional hugs",
  "🌧️ Rainy day - perfect for movie snuggles",
  "❄️ Cold front coming - stay warm in my arms",
  "🌪️ Tornado of passion expected tonight",
  "🌤️ Clearing skies with sunset romance ahead",
  "✨ Starlit sky perfect for slow dancing",
  "🍂 Autumn breeze bringing cozy moments",
  "🌹 Rose petals falling gently around us",
  "💞 Heart-shaped clouds in the sky today",
];

export const SONGS: SongTrack[] = [
  {
    id: "raabta",
    src: "/audio/128-Raabta.mp3",
    title: "Raabta - Agent Vinod",
    subtitle: "Kehte hain khuda ne iss jahan mein sabhi ke liye...",
  },
  {
    id: "tum-mile",
    src: "/audio/128-Tum Mile.mp3",
    title: "Tum Mile - Tum Mile",
    subtitle: "Tu hi meri har subah, tu hi har shaam",
  },
  {
    id: "perfect",
    src: "/audio/Perfect.mp3",
    title: "Perfect",
    subtitle: "For moments when you miss me",
  },
  {
    id: "saiyaara",
    src: "/audio/Track Saiyaara.mp3",
    title: "Title Track Saiyaara",
    subtitle: "Endless melodies for us",
  },
  {
    id: "love-you",
    src: "/audio/love you.mp3",
    title: "Special Audio",
    subtitle: "Recorded with love",
  },
];

export const MEMORY_CATEGORIES: Record<MemoryCategory["id"], MemoryCategory> = {
  "beautiful-moments": {
    id: "beautiful-moments",
    title: "Beautiful Moments ❤️",
    coverUrl: "/images/new-memory-01.jpeg",
    fallbackCoverUrl: "/images/IMG-20250215-WA0020.jpg",
    items: [
      {
        url: "/images/new-memory-01.jpeg",
        fallbackUrl: "/images/IMG-20250215-WA0020.jpg",
        caption: "Coffee Date & Warm Smiles",
        date: "2026 Memories",
        location: "Our Café Spot",
      },
      {
        url: "/images/new-memory-40.jpeg",
        fallbackUrl: "/images/IMG-20250215-WA0021.jpg",
        caption: "Breezy Mountain Views With You",
        date: "2026 Memories",
        location: "Hillside Trip",
      },
      {
        url: "/images/IMG-20250215-WA0012.jpg",
        fallbackUrl: "/images/IMG-20250215-WA0012.jpg",
        caption: "Pure Joy in One Frame",
        date: "Feb 15, 2025",
        location: "Our Favorite Spot",
      },
    ],
  },
  "together-forever": {
    id: "together-forever",
    title: "Together Forever 💕",
    coverUrl: "/images/new-memory-14.jpeg",
    fallbackCoverUrl: "/images/IMG-20250215-WA0017.jpg",
    items: [
      {
        url: "/images/new-memory-14.jpeg",
        fallbackUrl: "/images/IMG-20250215-WA0017.jpg",
        caption: "Hand in Hand, Always",
        date: "2026 Memories",
        location: "Mirror Selfie",
      },
      {
        url: "/images/IMG-20250215-WA0017.jpg",
        fallbackUrl: "/images/IMG-20250215-WA0018.jpg",
        caption: "Always My Favorite View",
        date: "Feb 15, 2025",
        location: "Together",
      },
      {
        url: "/images/IMG_6712.jpg",
        fallbackUrl: "/images/IMG-20250215-WA0019.jpg",
        caption: "Forever Starts With Us",
        date: "2025 Memories",
        location: "Under the Stars",
      },
    ],
  },
};

export interface VideoMemoryItem {
  title: string;
  url: string;
  kind: "mp4" | "embed";
}

export const VIDEO_MEMORIES: VideoMemoryItem[] = [
  {
    title: "Our Moment 1",
    url: "/videos/memory-video-01.mp4",
    kind: "mp4",
  },
  {
    title: "Our Moment 2",
    url: "/videos/memory-video-02.mp4",
    kind: "mp4",
  },
  {
    title: "Our Moment 3",
    url: "/videos/memory-video-03.mp4",
    kind: "mp4",
  },
  {
    title: "Throwback Clip 1",
    url: "https://go.screenpal.com/player/cTi2o2nlmmm?embed=true",
    kind: "embed",
  },
  {
    title: "Throwback Clip 2",
    url: "https://go.screenpal.com/player/cTitbynI3T5?embed=true",
    kind: "embed",
  },
];

export const SPECIAL_YOUTUBE_EMBED = "https://www.youtube.com/embed/814YNWWuBEw";

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: "first-met",
    title: "First Met",
    date: "June 2021",
    description: "The day my life changed forever",
    side: "left",
  },
  {
    id: "first-date",
    title: "First Date",
    date: "Jan 2025",
    description: "Coffee turned into endless conversations",
    side: "right",
  },
  {
    id: "first-trip",
    title: "First Trip Together",
    date: "October 2025",
    description: "Creating unforgettable memories together",
    side: "left",
  },
];

const NEW_PHOTO_FILENAMES = Array.from(
  { length: 52 },
  (_, i) => `new-memory-${String(i + 1).padStart(2, "0")}.jpeg`
);

const EXISTING_PHOTO_FILENAMES = [
  "IMG-20250215-WA0049.jpg",
  "IMG-20250215-WA0048.jpg",
  "IMG-20250215-WA0047.jpg",
  "IMG-20250215-WA0046.jpg",
  "IMG-20250215-WA0045.jpg",
  "IMG-20250215-WA0044.jpg",
  "IMG-20250215-WA0043.jpg",
  "IMG-20250215-WA0042.jpg",
  "IMG-20250215-WA0041.jpg",
  "IMG-20250215-WA0040.jpg",
  "IMG-20250215-WA0039.jpg",
  "IMG-20250215-WA0038.jpg",
  "IMG-20250215-WA0037.jpg",
  "IMG-20250215-WA0036.jpg",
  "IMG-20250215-WA0035.jpg",
  "IMG-20250215-WA0034.jpg",
  "IMG-20250215-WA0033.jpg",
  "IMG-20250215-WA0032.jpg",
  "IMG-20250215-WA0031.jpg",
  "IMG-20250215-WA0030.jpg",
  "IMG-20250215-WA0029.jpg",
  "IMG-20250215-WA0028.jpg",
  "IMG-20250215-WA0027.jpg",
  "IMG-20250215-WA0026.jpg",
  "IMG-20250215-WA0025.jpg",
  "IMG-20250215-WA0024.jpg",
  "IMG-20250215-WA0023.jpg",
  "IMG-20250215-WA0022.jpg",
  "IMG-20250215-WA0021.jpg",
  "IMG-20250215-WA0020.jpg",
  "IMG-20250215-WA0019.jpg",
  "IMG-20250215-WA0018.jpg",
  "IMG-20250215-WA0017.jpg",
  "IMG-20250215-WA0016.jpg",
  "IMG-20250215-WA0015.jpg",
  "IMG-20250215-WA0014.jpg",
  "IMG-20250215-WA0013.jpg",
  "IMG-20250215-WA0012.jpg",
  "IMG_6712.jpg",
  "IMG_6714.jpg",
  "IMG_6717.jpg",
  "IMG_6718.jpg",
  "IMG_6725.jpg",
  "IMG_7436.jpg",
  "IMG_7437.jpg",
];

const ALL_PHOTO_FILENAMES = [
  ...NEW_PHOTO_FILENAMES,
  ...EXISTING_PHOTO_FILENAMES,
];

const PHOTO_CAPTIONS = [
  "A moment frozen in time",
  "Your smile makes everything brighter",
  "My favorite view is always you",
  "Golden memories together",
  "Just us being silly and happy",
  "Holding onto this feeling forever",
  "Sunshine on a cloudy day",
  "Every second with you counts",
  "Laughter we never want to forget",
  "Our little piece of heaven",
];

const PHOTO_LOCATIONS = [
  "Coffee Date",
  "Evening Walk",
  "Weekend Getaway",
  "Our Favorite Café",
  "Sunset Point",
  "City Drive",
  "Cozy Hangout",
];

export const GALLERY_PHOTOS: GalleryPhoto[] = ALL_PHOTO_FILENAMES.map(
  (filename, index) => {
    const isNew = filename.startsWith("new-memory-");
    const isFeb = filename.includes("20250215");
    return {
      id: `photo-${index + 1}`,
      src: `/images/${filename}`,
      caption: `${PHOTO_CAPTIONS[index % PHOTO_CAPTIONS.length]} (#${index + 1})`,
      date: isNew ? "New Memories" : isFeb ? "Feb 15, 2025" : "2025 Memories",
      location: PHOTO_LOCATIONS[index % PHOTO_LOCATIONS.length],
    };
  }
);
