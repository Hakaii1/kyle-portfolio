import { experiencesData } from "@/data/experience";
import { projectsData } from "@/data/projects";
import { videoAdsData } from "@/data/videoAds";

export const siteConfig = {
  name: "Kyle Gulapa",
  initials: "KG",
  email: "kylegulapa06@gmail.com",
  location: "Pampanga, Philippines",
  timezone: "UTC+8",
  availability: "Available for ad projects",
  resumeUrl: "/assets/Resume/KyleGulapa_Resume.pdf",
  githubUrl: "https://github.com/Hakaii1",
  linkedinUrl: "https://www.linkedin.com/in/kyle-eurie-gulapa/",
} as const;

export const navigation = [
  { id: "films", label: "AI Ads" },
  { id: "capabilities", label: "Services" },
  { id: "work", label: "Development" },
  { id: "experience", label: "Experience" },
] as const;

export type ProjectFilter =
  | "selected"
  | "all"
  | "software"
  | "enterprise"
  | "automation";

export const projectFilters: ReadonlyArray<{
  id: ProjectFilter;
  label: string;
}> = [
  { id: "selected", label: "Selected" },
  { id: "all", label: "All work" },
  { id: "software", label: "Engineering" },
  { id: "enterprise", label: "Enterprise" },
  { id: "automation", label: "Automation" },
];

export const featuredProjectIds = [
  "ghl-crm-automation",
  "phishing-detector",
  "battle-chess",
  "lrn-secure-pass",
] as const;

const featuredRank = new Map<string, number>(
  featuredProjectIds.map((id, index) => [id, index]),
);

export const orderedProjects = [...projectsData].sort((a, b) => {
  const aRank = featuredRank.get(a.id) ?? Number.MAX_SAFE_INTEGER;
  const bRank = featuredRank.get(b.id) ?? Number.MAX_SAFE_INTEGER;
  return aRank - bRank;
});

// Latest and most diverse ad work first (10 UGC, 10 VSL, 10 Pixar & Animated, 10 AI Songs).
export const videoAdDisplayOrder = [
  "ugc-222-cortisol",
  "vsl-125-aged-garlic",
  "song-sd01-singing-drama",
  "ugc-224-bfcm-rework",
  "pixar-124-cartoon-story",
  "ugc-123-wife-testimonial",
  "vsl-229-two-oils",
  "pixar-121-bar-drama",
  "song-46-singing-foam",
  "ugc-115-dr-reinhardt-signs",
  "vsl-234-microscope",
  "pixar-122-doodle-explainer",
  "song-sd02-bed-singing-drama",
  "ugc-116-dr-reinhardt-teacher",
  "vsl-223-clean-rework",
  "pixar-104-talking-vessel",
  "song-156-ingredients-song",
  "ugc-237-healer-oils",
  "vsl-105-endothelial",
  "pixar-124-claymation",
  "song-32-beer-belly",
  "ugc-111-bfcm-testimonial",
  "vsl-bfcm06-scarcity",
  "pixar-155-cortisol-story",
  "song-28-arteries-song",
  "ugc-bfcm02-oregano",
  "vsl-bfcm07-urgency",
  "pixar-154-bathroom-story",
  "song-147-pixar-song",
  "ugc-200-healer-guide",
  "vsl-225-lowest-price",
  "pixar-141-pregnant-story",
  "song-135-shirt-song",
  "ugc-95-timeline",
  "vsl-192-two-oils-symptoms",
  "pixar-140-poolside-story",
  "song-136-comic-song",
  "vsl-196-hookworm-vsl",
  "pixar-129-exfrau",
  "song-134-hand-song",
] as const;

const videoAdRank = new Map<string, number>(
  videoAdDisplayOrder.map((id, index) => [id, index]),
);

export const orderedVideoAds = [...videoAdsData].sort(
  (a, b) =>
    (videoAdRank.get(a.id) ?? Number.MAX_SAFE_INTEGER) -
    (videoAdRank.get(b.id) ?? Number.MAX_SAFE_INTEGER),
);

export const projectPosters: Record<string, string> = {
  "ghl-crm-automation": "/assets/posters/projects/ghl-crm-automation.jpg",
  "battle-chess": "/assets/Projects/battle_chess.png",
  "lrn-secure-pass": "/assets/posters/projects/lrn-secure-pass.jpg",
  "lrn-mp3-streamer": "/assets/Projects/mp3-streamer.png",
  "lrn-genesis-erp": "/assets/posters/projects/lrn-genesis-erp.jpg",
  "lrn-uniform-inspection": "/assets/Projects/uni-ins.png",
  "lrn-survey-system": "/assets/posters/projects/lrn-survey-system.jpg",
  "lrn-driver-request": "/assets/posters/projects/lrn-driver-request.jpg",
  "lrn-benefits-form": "/assets/posters/projects/lrn-benefits-form.jpg",
};

export const impactMetrics = [
  {
    id: "advertising",
    eyebrow: "01 / AD PORTFOLIO",
    value: "100+",
    unit: "ad briefs delivered",
    description:
      "300+ Meta ad variations produced across direct-response DTC campaigns.",
    href: "#films",
    action: "Explore the ad portfolio",
  },
  {
    id: "formats",
    eyebrow: "02 / CREATIVE FORMATS",
    value: String(new Set(videoAdsData.map((ad) => ad.category)).size),
    unit: "ad formats",
    description:
      "UGC-style spokespersons, VSLs, stylized 3D & musical animation, and cinematic AI drama.",
    href: "#films",
    action: "Find your creative direction",
  },
  {
    id: "production",
    eyebrow: "03 / CREATIVE PRODUCTION",
    value: "Brief → Ad",
    unit: "visuals + editing",
    description:
      "AI scenes, product cutaways, captions, and sound built around your approved script.",
    href: "#capabilities",
    action: "See how I can help",
  },
] as const;

export const videoPosters: Record<string, string> = Object.fromEntries(
  videoAdsData.map((video) => [
    video.id,
    `/assets/posters/films/${video.id}.jpg`,
  ]),
);

export const mediaBehavior = {
  preload: "metadata" as const,
  mutedByDefault: true,
  playOnDemand: true,
};

export const capabilities = [
  {
    number: "01",
    title: "Creative direction",
    summary:
      "Translate your product brief and approved script into a visual direction, scene plan, and product story.",
    skills: [
      "Brief interpretation",
      "Storyboarding",
      "Visual references",
      "Product storytelling",
    ],
  },
  {
    number: "02",
    title: "AI video production",
    summary:
      "Create AI-led spokesperson scenes, product cutaways, and stylized animation for your chosen ad format.",
    skills: [
      "AI image direction",
      "Generative video",
      "UGC-style scenes",
      "Stylized 3D animation",
    ],
  },
  {
    number: "03",
    title: "Editing & delivery",
    summary:
      "Bring the scenes together with pacing, captions, voice, and sound, then export for the agreed placement.",
    skills: [
      "Video editing",
      "On-screen captions",
      "Voice & sound",
      "Vertical & landscape formats",
    ],
  },
] as const;

export { experiencesData, videoAdsData };
