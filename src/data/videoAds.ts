export interface VideoAdItem {
  id: string;
  title: string;
  brand: string;
  category: "ugc" | "vsl" | "pixar" | "drama";
  categoryLabel: "UGC-style Ad" | "VSL Ad" | "3D & Animated Ad" | "AI Story & Drama";
  videoUrl: string;
  description: string;
  aspect: "9:16 Vertical HD" | "16:9 Landscape HD";
  tags: string[];
  projectType?: string;
  role?: string;
}

export const videoAdsData: VideoAdItem[] = [
  // UGC-style & Spokesperson Ads (4)
  {
    id: "vitalira-ugc-wife-testimonial",
    title: "Wife Testimonial — New AI Visuals UGC",
    brand: "Vitalira",
    category: "ugc",
    categoryLabel: "UGC-style Ad",
    videoUrl: "/assets/video-web/films/vitalira-ugc-wife-testimonial.mp4",
    description:
      "A wife-perspective German UGC testimonial pairing voiceover storytelling with freshly generated AI lifestyle scenes and product shots (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["German Meta Ad", "UGC Testimonial", "Garlic + Q10"],
    projectType: "Client campaign · 3-hook delivery",
    role: "AI visual generation, product integration, pacing, editing, and German captions.",
  },
  {
    id: "vitalira-ugc-dr-reinhardt",
    title: "Dr. Reinhardt — 3 Blood Pressure Signs",
    brand: "Vitalira",
    category: "ugc",
    categoryLabel: "UGC-style Ad",
    videoUrl: "/assets/video-web/films/vitalira-ugc-dr-reinhardt.mp4",
    description:
      "A German-language doctor spokesperson ad pairing an AI-directed presenter with medical b-roll, voice cloning, and timed captions (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["German Meta Ad", "Doctor Presenter", "Garlic + Q10"],
    projectType: "Client campaign · 3-hook delivery",
    role: "AI presenter generation, b-roll direction, voice production, editing, and German captions.",
  },
  {
    id: "vitalira-ugc-cortisol-14d",
    title: "14-Day Cortisol & Gut Reset UGC",
    brand: "Vitalira",
    category: "ugc",
    categoryLabel: "UGC-style Ad",
    videoUrl: "/assets/video-web/films/vitalira-ugc-cortisol-14d.mp4",
    description:
      "A straight-to-camera UGC testimonial combining custom hook visuals, full-screen lifestyle b-roll, and product cutaways for Oregano & Black Seed Oil (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["German Meta Ad", "UGC Testimonial", "Oregano + Black Seed"],
    projectType: "Client campaign · 3-hook delivery",
    role: "AI UGC scenes, b-roll cutaways, voice alignment, editing, and captions.",
  },
  {
    id: "vitalira-ugc-oregano-bfcm",
    title: "Black Friday 70% Semi-UGC Rework",
    brand: "Vitalira",
    category: "ugc",
    categoryLabel: "UGC-style Ad",
    videoUrl: "/assets/video-web/films/vitalira-ugc-oregano-bfcm.mp4",
    description:
      "A high-converting Black Friday semi-UGC ad with direct-to-camera delivery, clean symptom b-roll, and offer-focused pacing (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["Black Friday", "Semi-UGC", "Direct Response"],
    projectType: "Client campaign · 3-hook delivery",
    role: "AI visuals, spokesperson editing, pacing, audio mix, and captions.",
  },
  {
    id: "vitalira-ugc-garlic-bfcm",
    title: "Black Friday Blood Pressure Testimonial",
    brand: "Vitalira",
    category: "ugc",
    categoryLabel: "UGC-style Ad",
    videoUrl: "/assets/video-web/films/vitalira-ugc-garlic-bfcm.mp4",
    description:
      "A punchy Black Friday customer-style testimonial built around a female presenter, product shots, and promotional callouts (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["Black Friday", "Spokesperson", "Health UGC"],
    projectType: "Client campaign · 3-hook delivery",
    role: "AI presenter clips, voice consistency pass, editing, and captions.",
  },

  // VSL Ads (4)
  {
    id: "vitalira-vsl-aged-garlic",
    title: "14-Day Aged Garlic Arteries VSL",
    brand: "Vitalira",
    category: "vsl",
    categoryLabel: "VSL Ad",
    videoUrl: "/assets/video-web/films/vitalira-vsl-aged-garlic.mp4",
    description:
      "A clean voiceover VSL for fermented aged garlic and Q10 combining medical artery visuals, custom product shots, and timed German captions (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["VSL", "Artery Health", "Garlic + Q10"],
    projectType: "Client campaign · 3-hook delivery",
    role: "AI product & medical visuals, voiceover pacing, editing, and captions.",
  },
  {
    id: "vitalira-vsl-two-oils",
    title: "Two Oils for Bloating VSL",
    brand: "Vitalira",
    category: "vsl",
    categoryLabel: "VSL Ad",
    videoUrl: "/assets/video-web/films/vitalira-vsl-two-oils.mp4",
    description:
      "A symptom-led German video sales letter combining voiceover narration with custom AI lifestyle scenes, ingredient visuals, and product packshots (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["VSL", "Symptom B-Roll", "Oregano + Black Seed"],
    projectType: "Client campaign · 3-hook delivery",
    role: "Scene mapping, AI b-roll generation, voiceover pacing, editing, and captions.",
  },
  {
    id: "vitalira-vsl-endothelial",
    title: "Endothelial Blood Flow Mechanism VSL",
    brand: "Vitalira",
    category: "vsl",
    categoryLabel: "VSL Ad",
    videoUrl: "/assets/video-web/films/vitalira-vsl-endothelial.mp4",
    description:
      "An educational VSL explaining vascular blood flow through 3D anatomical visuals, voiceover storytelling, and structured captions (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["VSL", "3D Medical Visuals", "Garlic + Q10"],
    projectType: "Client campaign · 3-hook delivery",
    role: "Visual direction, 3D/AI b-roll, voiceover editing, sound design, and captions.",
  },
  {
    id: "vitalira-vsl-microscope",
    title: "Oregano Oil Microscope Lab Ad",
    brand: "Vitalira",
    category: "vsl",
    categoryLabel: "VSL Ad",
    videoUrl: "/assets/video-web/films/vitalira-vsl-microscope.mp4",
    description:
      "A visual-first microscope lab ad pairing real capsule lab footage with timed German text reveals, countdown pacing, and music-driven storytelling (Version 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["Visual VSL", "Lab Footage", "Motion Typography"],
    projectType: "Client campaign · 3-version delivery",
    role: "Footage direction, pacing, motion typography, sound mix, and final assembly.",
  },
  {
    id: "vitalira-vsl-eye-health",
    title: "14-Day Eye Health VSL",
    brand: "Vitalira",
    category: "vsl",
    categoryLabel: "VSL Ad",
    videoUrl: "/assets/video-web/films/vitalira-vsl-eye-health.mp4",
    description:
      "A localized German VSL for Astaxanthin combining voiceover narration, daily progression scenes, custom product clips, and German offer graphics (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["VSL", "Localization", "Astaxanthin"],
    projectType: "Client campaign · 3-hook delivery",
    role: "Localization, AI product scenes, voiceover production, editing, and captions.",
  },

  // 3D & Animated Ads (4)
  {
    id: "vitalira-3d-cartoon-story",
    title: "Stylized Cartoon Story Ad",
    brand: "Vitalira",
    category: "pixar",
    categoryLabel: "3D & Animated Ad",
    videoUrl: "/assets/video-web/films/vitalira-3d-cartoon-story.mp4",
    description:
      "A fast-paced stylized cartoon & Pixar-inspired animated ad built from 2–4 second narrative clips, German voiceover, and crisp captions (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["Pixar / Cartoon", "Fast-Paced Edit", "Garlic + Q10"],
    projectType: "Client campaign · 3-hook delivery",
    role: "Animated scene generation, visual continuity, voiceover editing, and captions.",
  },
  {
    id: "vitalira-3d-talking-vessel",
    title: "Talking Blood Vessel Mascot Ad",
    brand: "Vitalira",
    category: "pixar",
    categoryLabel: "3D & Animated Ad",
    videoUrl: "/assets/video-web/films/vitalira-3d-talking-vessel.mp4",
    description:
      "A stylized 3D character ad starring a talking blood vessel mascot that explains circulation and supplement benefits with lip-synced German dialogue (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["3D Mascot", "Lip Sync", "Character Animation"],
    projectType: "Client campaign · 3-hook delivery",
    role: "3D character consistency, lip-synced AI video, voice cloning, editing, and captions.",
  },
  {
    id: "vitalira-3d-singing-foam",
    title: "Singing Foam Character Musical Ad",
    brand: "Vitalira",
    category: "pixar",
    categoryLabel: "3D & Animated Ad",
    videoUrl: "/assets/video-web/films/vitalira-3d-singing-foam.mp4",
    description:
      "A playful animated musical ad featuring a lip-synced singing foam character paired with custom music production and synchronized German lyrics (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["AI Song Ad", "Lip Sync", "3D Character"],
    projectType: "Client campaign · 3-hook delivery",
    role: "Character animation, lip-sync generation, music timing, editing, and lyric captions.",
  },
  {
    id: "vitalira-3d-singing-drama",
    title: "Pixar-Style Singing Drama Ad",
    brand: "Vitalira",
    category: "pixar",
    categoryLabel: "3D & Animated Ad",
    videoUrl: "/assets/video-web/films/vitalira-3d-singing-drama.mp4",
    description:
      "A full-length Pixar-style animated musical story combining an original German song, consistent 3D characters, and beat-matched scene transitions (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["Pixar Style", "Singing Drama", "Storyboarding"],
    projectType: "Client campaign · 3-hook delivery",
    role: "Storyboard direction, consistent 3D cast generation, beat-synced edit, and captions.",
  },
  {
    id: "vitalira-3d-beer-belly-song",
    title: "Stylized Musical Story Ad",
    brand: "Vitalira",
    category: "pixar",
    categoryLabel: "3D & Animated Ad",
    videoUrl: "/assets/video-web/films/vitalira-3d-beer-belly-song.mp4",
    description:
      "An animated German song ad retimed to custom vocals with localized product packshots, stylized character animation, and script-accurate captions (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["AI Song Ad", "Stylized 3D", "Product Packshots"],
    projectType: "Client campaign · 3-hook delivery",
    role: "AI music localization, animated scenes, packshot integration, editing, and captions.",
  },

  // AI Story & Drama Ads (4)
  {
    id: "vitalira-drama-bar-dialogue",
    title: "Bar Conversation Cinematic Drama Ad",
    brand: "Vitalira",
    category: "drama",
    categoryLabel: "AI Story & Drama",
    videoUrl: "/assets/video-web/films/vitalira-drama-bar-dialogue.mp4",
    description:
      "A cinematic multi-character bar dialogue ad with consistent AI actors, natural conversational pacing, dramatic lighting, and German subtitles (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["Cinematic Drama", "Multi-Character", "Dialogue Ad"],
    projectType: "Client campaign · 3-hook delivery",
    role: "Casting consistency, cinematic AI scene direction, dialogue editing, and captions.",
  },
  {
    id: "vitalira-drama-pregnant-story",
    title: "Multi-Character Relationship Drama Ad",
    brand: "Vitalira",
    category: "drama",
    categoryLabel: "AI Story & Drama",
    videoUrl: "/assets/video-web/films/vitalira-drama-pregnant-story.mp4",
    description:
      "A narrative AI drama featuring three recurring characters, emotional story beats, and a seamless transition into product explanation (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["AI Story", "Multi-Character", "Narrative Ad"],
    projectType: "Client campaign · 3-hook delivery",
    role: "Character continuity, dialogue generation, narrative editing, audio mix, and captions.",
  },
  {
    id: "vitalira-drama-poolside",
    title: "Poolside Story Dialogue Ad",
    brand: "Vitalira",
    category: "drama",
    categoryLabel: "AI Story & Drama",
    videoUrl: "/assets/video-web/films/vitalira-drama-poolside.mp4",
    description:
      "A dialogue-driven AI story remake set at a swimming pool, pairing relatable social tension with clear product storytelling (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["AI Story", "Dialogue Remake", "Oregano + Black Seed"],
    projectType: "Client campaign · 3-hook delivery",
    role: "AI video direction, lip-synced dialogue, sound design, editing, and captions.",
  },
  {
    id: "vitalira-drama-cortisol-story",
    title: "Cortisol Relationship Story Ad",
    brand: "Vitalira",
    category: "drama",
    categoryLabel: "AI Story & Drama",
    videoUrl: "/assets/video-web/films/vitalira-drama-cortisol-story.mp4",
    description:
      "An emotional AI story ad built around couple dialogue, consistent character staging, and a direct-response wellness narrative (Hook 1 of 3).",
    aspect: "9:16 Vertical HD",
    tags: ["AI Story", "Couple Dialogue", "Wellness Ad"],
    projectType: "Client campaign · 3-hook delivery",
    role: "Scene direction, character continuity, voice production, editing, and captions.",
  },
];
