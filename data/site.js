// =====================================================================
//  YOUR WEBSITE CONTENT — EDIT ONLY THIS FILE
//  Sab kuch (naam, videos, links, stats) yahin se change hota hai.
//  Components ko touch karne ki zaroorat nahi hai.
//  Rule: text ko hamesha "quotes" ke andar rakho, aur har item ke baad comma (,) lagao.
// =====================================================================

// ---------- YOUR EMAIL (used everywhere: Email Me, Gmail, Copy, footer, social icon) ----------
const EMAIL = "anshsrivastavaedit3@gmail.com"; //          <-- change it here only
const EMAIL_SUBJECT = "Video editing project enquiry"; // subject for Email Me / Gmail

export const site = {
  // ---------- BASIC INFO ----------
  name: "Ansh Srivastava",
  initials: "AS",
  role: "3D Product Ads & Motion Graphics",
  // Your live address, used for Google / WhatsApp link previews.
  // On Vercel it is filled in automatically; set NEXT_PUBLIC_SITE_URL in Vercel to use a custom domain.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),

  // SEO (Google search + WhatsApp/Instagram link previews)
  seo: {
    title: "Ansh Srivastava — 3D Product Ads & Motion Graphics",
    description:
      "3D product ads for D2C brands, plus motion-graphics promos for SaaS and AI apps. Built for Reels and Meta ads. Ads start at ₹8,000.", // <-- EDIT
  },

  // ---------- HERO ----------
  hero: {
    label: "3D product ads for D2C brands",
    heading: ["3D Ads", "& Motion"], // big heading, one word per line
    subtext:
      "I make scroll-stopping 3D product ads for D2C brands, and motion-graphics promos for SaaS and AI apps. Built for Reels and Meta ads.",
    photo: "/profile.jpg", // to change the photo, overwrite public/profile.jpg (same name)
    photoAlt: "Ansh Srivastava, 3D and motion-graphics ad editor",
    badgeTop: "Available for",
    badgeMain: "Freelance",
    badgeBottom: "Projects",
  },

  // ---------- STATS (honest numbers only) ----------
  stats: [
    { value: "5+", label: "Years Editing", icon: "sparkle" },
    { value: "3D", label: "Product Ads + Motion", icon: "layers" },
    { value: "Mobile", label: "First Workflow", icon: "phone" },
    { value: "₹8,000", label: "Starting Price per Ad", icon: "globe" },
  ],

  // ---------- WORK / VIDEOS ----------
  // category: any name, e.g. "Motion Graphics", "Documentary", "Others".
  //   Filter tabs are built automatically: a tab only appears if it has at least one video.
  // videoUrl supports:
  //   YouTube:  https://www.youtube.com/watch?v=XXXX  or  https://youtu.be/XXXX  or  /shorts/XXXX
  //   Google Drive: https://drive.google.com/file/d/FILE_ID/view?usp=sharing
  //     (Drive file ko "Anyone with the link → Viewer" share karna zaroori hai)
  //   Your own file: put the .mp4 in /public/videos/ and write "/videos/my-video.mp4"
  // orientation: "horizontal" (16:9, default) or "vertical" (9:16 shorts/reels)
  // short: 1 line shown on the card · description: full text shown under the player
  // credit: OPTIONAL small credit line (card + under the player). A credit starting with
  //   "Re-edit" also shows a small "Re-edit" tag on the card.
  // Full videos in /public/videos/ are NEVER loaded on the card — only when the video is opened
  //   (cards autoplay only a short "preview" clip, if you add one).
  // preview: OPTIONAL short silent clip that autoplays on the card while you scroll,
  //   e.g. "/previews/my-video.mp4" (put the file in /public/previews/, 10-15 sec, 720p, under 4 MB).
  //   The full video (videoUrl — Drive, YouTube or .mp4) still opens with sound when the card is tapped.
  //   No preview → the card shows the thumbnail (+ a Play button for Drive).
  // thumbnail: optional. Leave "" for YouTube = auto thumbnail.
  //   Your own image: put it in /public/thumbs/ and write "/thumbs/my-image.jpg"
  videos: [
    {
      title: "PULSE — 3D Controller Ad",
      category: "3D",
      orientation: "vertical",
      short: "Vertical 3D product ad: a game controller in blue neon light.",
      description:
        "A 30-second vertical 3D product ad for a game controller called PULSE. The controller floats and turns through beams of blue neon light on a dark stage, with slow, dramatic camera moves built for Reels and Shorts.",
      credit: "Own 3D animation.",
      videoUrl: "https://drive.google.com/file/d/16wKqg0UZRiyUAbl7d1KQ2pgJjxtzuhOf/view",
      thumbnail: "/thumbs/pulse-3d-ad.jpg",
    },
    {
      title: "Velvo Chocolate Cola — 3D Product Ad",
      category: "3D",
      orientation: "horizontal",
      short: "3D product ad for a chocolate cola: bottle reveal, liquid chocolate and fizz.",
      description:
        "A 30-second 3D product ad for a chocolate cola called Velvo: a dark bottle reveal, flowing liquid chocolate, falling cocoa beans and rising bubbles, ending on the logo. Warm, premium and cinematic, with smooth camera moves and elegant text.",
      credit: "Own 3D animation. Concept ad, not a client project.",
      videoUrl: "/videos/3d-chocolate-ad.mp4",
      thumbnail: "/posters/3d-chocolate-ad.jpg",
    },
    {
      title: "Flow Music: A Song from One Prompt — Hinglish Reel",
      category: "Motion Graphics",
      orientation: "vertical",
      short: "Hinglish face-cam reel with purple motion graphics on making a song with Flow Music.",
      description:
        "A Hinglish face-cam reel showing how I made a full song from a single prompt with Flow Music, step by step. Purple motion graphics throughout: toggle cards, a prompt bar, lyrics/beat/style panels, step trackers and music-app icons, with kinetic captions.",
      credit: "Own edit.",
      videoUrl: "/videos/flow-music-reel.mp4",
      thumbnail: "/posters/flow-music-reel.jpg",
    },
    {
      title: "Orbit — AI App Promo",
      category: "Motion Graphics",
      orientation: "horizontal",
      short: "Motion-graphics promo for an AI app called Orbit.",
      description:
        "A 40-second motion-graphics promo for an AI app called Orbit, showing it answer questions, reply by voice in Hindi and English, and run deep research. Dark, glossy and smooth, with soft 3D icons and clean UI animations.",
      videoUrl: "/videos/orbit-promo.mp4",
      preview: "/previews/orbit.mp4",
      thumbnail: "/thumbs/orbit-promo.jpg",
    },
    {
      title: "Aster — AI Assistant Ad",
      category: "Motion Graphics",
      orientation: "horizontal",
      short: "30-second ad: glass chat UI over a sunset flower field.",
      description:
        "A 30-second ad with full sound design and SFX for an AI assistant called Aster. A café owner asks why sales dropped 30%, Aster thinks it through on frosted glass cards set over a live-action sunset flower field, and it ends on a glowing logo reveal.",
      credit: "Own edit.",
      videoUrl: "https://drive.google.com/file/d/1siZJb91w-6d0dU14xO93VPZBcX41mDVG/view",
      thumbnail: "/thumbs/aster-ad.jpg",
    },
    {
      title: "Ember — AI Assistant Promo",
      category: "Motion Graphics",
      orientation: "horizontal",
      short: "Warm, cinematic promo for an AI assistant called Ember.",
      description:
        "A 30-second motion-graphics promo for an AI assistant called Ember, following a Diwali launch plan from idea to research to code. Warm amber tones and cinematic camera moves give it a premium, glowing feel.",
      videoUrl: "/videos/ember-promo.mp4",
      preview: "/previews/ember.mp4",
      thumbnail: "/thumbs/ember-promo.jpg",
    },
    {
      title: "Nod — Personal Agent Explainer",
      category: "Motion Graphics",
      orientation: "horizontal",
      short: "SaaS product explainer for a personal AI agent, with sound design.",
      description:
        "A sound-designed SaaS explainer for a personal AI agent called Nod that books tables, replies to client emails and orders groceries on your behalf. Soft lavender 3D scenes, glass UI cards and clear step-by-step setup options.",
      credit: "Own edit.",
      videoUrl: "https://drive.google.com/file/d/1GcAzZGcrSeGGAk4jhalGcO1DX8yhc7ro/view",
      thumbnail: "/thumbs/nod-explainer.jpg",
    },
    {
      title: "Gemini — Glass UI Spec Ad",
      category: "Motion Graphics",
      orientation: "horizontal",
      short: "Sound-designed glass-UI promo: one prompt becomes a 30-day launch plan.",
      description:
        "A 30-second sound-designed motion promo in a glass-UI style. A typed prompt turns into a 30-day side-business launch plan, then the piece tours images, code, files and research on frosted glass cards with floating 3D orbs, and ends on the logo and a call to action.",
      credit: "Own edit. Unofficial spec ad for Google Gemini, not affiliated.",
      videoUrl: "/videos/gemini-glass-spec-ad.mp4",
      preview: "/previews/gemini-glass.mp4",
      thumbnail: "/thumbs/gemini-glass-spec-ad.jpg",
    },
    {
      title: "ROAM — SaaS Motion Promo",
      category: "Motion Graphics",
      orientation: "horizontal",
      short: "SaaS-style motion-graphics promo for a product called ROAM.",
      description:
        "A SaaS-style motion-graphics promo for a product called ROAM, built with UI animation and smooth transitions.",
      videoUrl: "https://drive.google.com/file/d/1lugyuEZuwWe9XrHTStsaeX5AC1kF8-v4/view",
      thumbnail: "",
    },
    {
      title: "Wispr Flow — Unofficial Spec Ad",
      category: "Motion Graphics",
      orientation: "horizontal",
      short: "Spec ad for a voice-typing app, made as a practice project.",
      description:
        "An unofficial 30-second spec ad for the voice-typing app Wispr Flow, showing spoken words turning into clean, edited text. Bright, minimal and smooth, with floating 3D shapes and crisp kinetic typography.",
      videoUrl: "/videos/wispr-flow-spec-ad.mp4",
      preview: "/previews/wispr-flow.mp4",
      thumbnail: "/thumbs/wispr-flow-spec-ad.jpg",
    },
    {
      title: "SaaS Product Launch Motion",
      category: "Motion Graphics",
      orientation: "horizontal",
      description:
        "A dark, cinematic product-launch motion piece with 3D object reveals, UI screen animations and kinetic text. Style study inspired by modern AI product ads.",
      credit: "Own edit. Unofficial spec ad for Google Gemini, not affiliated.",
      videoUrl: "/videos/saas-motion.mp4",
      thumbnail: "/posters/saas-motion.jpg",
    },
    {
      title: "AI Agents Explained — Hinglish Reel",
      category: "Motion Graphics",
      orientation: "vertical",
      short: "Hinglish tech explainer reel with animated captions.",
      description:
        "A 90-second Hinglish talking-head reel explaining what an AI agent is and how people use it for AI automation, custom bots and lead generation. Fast-paced and clean, with animated captions, pop-up UI cards and soft pastel backgrounds.",
      videoUrl: "/videos/ai-agent-reel.mp4",
      preview: "/previews/ai-agent-reel.mp4",
      thumbnail: "/thumbs/ai-agent-reel.jpg",
    },
    {
      title: "Podcast Re-edit",
      category: "Podcast",
      orientation: "horizontal",
      short: "A podcast episode re-edited with tighter pacing and cleaner cuts.",
      description:
        "A re-edit of a podcast episode, cutting it into a tighter, easier-to-watch version.",
      credit: "Re-edit.",
      videoUrl: "https://drive.google.com/file/d/1nAtKIRIGwsePikB9cmv1tReC-12XcJan/view",
      thumbnail: "",
    },
    {
      title: "Podcast Intro — Hinglish Motion Edit",
      category: "Podcast",
      orientation: "horizontal",
      short: "Hinglish podcast intro with counters, a growth chart and gadget motion graphics.",
      description:
        "A 64-second Hinglish podcast intro built with motion graphics: animated number counters, a subscriber growth chart, gadget product shots and clean caption cards around clips of the speakers. Bright, minimal and fast-paced, with smooth transitions.",
      credit: "Own edit. Practice podcast intro, not a client project.",
      videoUrl: "/videos/podcast-intro.mp4",
      thumbnail: "/posters/podcast-intro.jpg",
    },
    {
      title: "Royal Palace Courtyard — 3D Cinematic",
      category: "3D",
      orientation: "horizontal",
      short: "Cinematic 3D flythrough of a Rajasthani-style palace courtyard in golden light.",
      description:
        "A 10-second cinematic 3D flythrough of a Rajasthani-style palace courtyard: domed pavilions, arches, carved balconies and hanging vines. Warm golden sunlight, soft haze and slow, smooth camera moves.",
      credit: "Own 3D animation.",
      videoUrl: "/videos/3d-palace.mp4",
      thumbnail: "/posters/3d-palace.jpg",
    },
  ],

  // ---------- WEB PROJECTS ----------
  // url: your live site (https:// is added automatically if missing)
  // description: 1 short line about what the site is (leave "" to hide)
  // screenshot: OPTIONAL image in /public/sites/, e.g. "/sites/kaashi-weaves.jpg"
  //   (shown on the card, and in the viewer if the site can't be embedded)
  websites: [
    {
      title: "Clothes Web",
      url: "https://kaashi-weaves.vercel.app",
      description: "", // <-- EDIT: 1 line about what the site is
      screenshot: "",
    },
    {
      title: "3D Showcase",
      url: "https://ansh-3d-showcase.vercel.app",
      description: "", // <-- EDIT: 1 line about what the site is
      screenshot: "",
    },
    {
      title: "Arum",
      url: "https://ansh-cloth.vercel.app",
      description: "", // <-- EDIT: 1 line about what the site is
      screenshot: "",
    },
  ],

  // ---------- CAPABILITIES ----------
  capabilities: [
    { title: "3D Product Ads", text: "Product reveals, liquids, light and camera moves that make D2C products look premium.", icon: "layers" },
    { title: "Video Editing", text: "Clean, engaging edits for ads, Reels, Shorts and YouTube.", icon: "film" },
    { title: "Motion Graphics & Keyframes", text: "Animated text, smooth keyframes and transitions that guide the eye.", icon: "motion" },
    { title: "Storytelling & Pacing", text: "Strong hooks and rhythm that keep viewers watching till the end.", icon: "story" },
    { title: "Sound Design & Colour Grading", text: "Music, SFX and colour that set the right mood.", icon: "sound" },
    { title: "Web Design", text: "Modern, responsive layouts that look great on every phone.", icon: "monitor" },
    { title: "Web Development", text: "Fast websites built with React and Next.js, deployed on Vercel.", icon: "code" },
    { title: "AI-assisted Workflows", text: "Using AI tools to research, script and edit faster without losing quality.", icon: "ai" },
  ],

  // ---------- TOOLS ----------
  // short = 1–2 letters shown in the icon box
  tools: [
    { name: "Alight Motion", short: "Am" },
    { name: "React", short: "Re" },
    { name: "Next.js", short: "N" },
    { name: "Tailwind CSS", short: "Tw" },
    { name: "Vercel", short: "▲" },
    { name: "AI Tools", short: "AI" },
  ],

  // ---------- PROCESS ----------
  process: [
    { title: "Understand", text: "Goals, audience and the story you want to tell.", icon: "search" },
    { title: "Script / Plan", text: "Hook, structure, shot list and references.", icon: "target" },
    { title: "Edit", text: "Cutting, pacing, motion graphics and transitions.", icon: "scissors" },
    { title: "Polish", text: "Sound design, music and colour grading.", icon: "sparkle" },
    { title: "Deliver", text: "Export in the right format, on time, with revisions.", icon: "rocket" },
  ],

  // ---------- ABOUT ----------
  about: {
    heading: "About Me",
    paragraphs: [
      // <-- EDIT these lines in your own words
      "Hi, I'm Ansh Srivastava. I've been editing videos for 5+ years.",
      "I also do web design and web development, and I use AI tools to work faster.",
      "I make 3D product ads and motion-graphics promos for brands and apps. Ads start at ₹8,000. If you need ads for your brand, let's talk.",
    ],
  },

  // ---------- CONTACT ----------
  contact: {
    heading: ["Let's create", "something", "extraordinary"],
    text: "I'm available for 3D product ads and motion-graphics projects. Ads start at ₹8,000 per ad, and new clients can start with one small paid ad.",
    email: EMAIL, //                            (set at the top of this file)
    emailSubject: EMAIL_SUBJECT,
    location: "", //                            <-- optional: your city (leave "" to hide)
    // Free key from https://web3forms.com — create it with anshsrivastavaedit3@gmail.com,
    // because form messages go to the email the key was created with (not set in code).
    // This key is meant to be public, it only lets people SEND you messages.
    web3formsKey: "YOUR_WEB3FORMS_KEY", //      <-- EDIT: paste your key
  },

  // ---------- SOCIAL LINKS ----------
  // Shown in the navbar, contact/CTA box and footer. Leave url "" to hide one.
  // icon must be one of: "instagram", "youtube", "x"
  socials: [
    { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/ansh.ai01" },
    { name: "YouTube", icon: "youtube", url: "https://www.youtube.com/@Ansh.Ai0lk" },
    { name: "X", icon: "x", url: "https://x.com/Ansh_9h" },
  ],

  footerYear: 2026,
};
