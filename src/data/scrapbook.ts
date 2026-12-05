import type {
  EnvelopeNote,
  GalleryPhoto,
  MemoryCategory,
  SongTrack,
  TimelineMilestone,
} from "@/types/scrapbook";

export const ANNIVERSARY_DATE = new Date(2021, 4, 1); // May 1, 2021

export const HERO_IMAGE = "/images/IMG-20250215-WA0017.jpg";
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
    coverUrl: "/images/IMG-20250215-WA0020.jpg",
    fallbackCoverUrl: "https://i.ibb.co/MkvnVnDg/IMG-20250215-WA0020.jpg",
    items: [
      {
        url: "https://i.ibb.co/zTwdhF4L/IMG-20250714-WA0086.jpg",
        fallbackUrl: "/images/IMG-20250215-WA0020.jpg",
        caption: "Shravan Days",
      },
      {
        url: "https://i.ibb.co/v4VbWs7C/IMG-20250714-WA0057.jpg",
        fallbackUrl: "/images/IMG-20250215-WA0021.jpg",
        caption: "Shravan Days",
      },
      {
        url: "/images/IMG-20250215-WA0012.jpg",
        fallbackUrl: "https://i.ibb.co/8D7TLcB6/IMG-20250215-WA0012.jpg",
        caption: "Shravan Days",
      },
    ],
  },
  "together-forever": {
    id: "together-forever",
    title: "Together Forever 💕",
    coverUrl: "/images/IMG-20250215-WA0017.jpg",
    fallbackCoverUrl: "https://i.ibb.co/8Lxyj2FH/IMG-20250215-WA0017.jpg",
    items: [
      {
        url: "https://i.postimg.cc/9QW62BP4/Whats-App-Image-2025-07-27-at-11-47-34-PM.jpg",
        fallbackUrl: "/images/IMG-20250215-WA0017.jpg",
        caption: "Love U",
      },
      {
        url: "https://i.postimg.cc/FzNZSTH3/Whats-App-Image-2025-07-27-at-11-24-39-PM-1.jpg",
        fallbackUrl: "/images/IMG-20250215-WA0018.jpg",
        caption: "Love U",
      },
      {
        url: "https://i.postimg.cc/Fsx6TLth/Whats-App-Image-2025-07-27-at-11-47-33-PM.jpg",
        fallbackUrl: "/images/IMG-20250215-WA0019.jpg",
        caption: "I Love You",
      },
    ],
  },
};

export const VIDEO_MEMORIES: { title: string; url: string }[] = [
  {
    title: "Video 1",
    url: "https://go.screenpal.com/player/cTi2o2nlmmm?embed=true",
  },
  {
    title: "Video 2",
    url: "https://go.screenpal.com/player/cTitbynI3T5?embed=true",
  },
  {
    title: "Video 3",
    url: "https://go.screenpal.com/player/cTi2o2nlmmm?embed=true",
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

const LOCAL_PHOTO_FILENAMES = [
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

export const GALLERY_PHOTOS: GalleryPhoto[] = LOCAL_PHOTO_FILENAMES.map(
  (filename, index) => ({
    id: `photo-${index + 1}`,
    src: `/images/${filename}`,
    caption: `Our Moment #${index + 1}`,
  })
);
