// Shared site content. Draft copy: edit freely. SEO, schema, sitemap and llms.txt all read from here.

export const site = {
  name: "Createflowz",
  // Override with NEXT_PUBLIC_SITE_URL (e.g. https://createflowz.com once the domain is live).
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://createflowz.vercel.app").replace(/\/$/, ""),
  email: "hello@createflowz.com",
  title: "Createflowz | Social media that brings you clients",
  description:
    "We plan, shoot, edit and post your reels, run your ads and automate your DMs, so your followers turn into paying customers.",
  // Bump when page content changes: it is the sitemap's lastModified for pages without their own date.
  updated: "2026-12-02",
  // Add real profile URLs here (e.g. instagram: "https://www.instagram.com/yourhandle"). They appear in the footer and in the schema's sameAs.
  social: {} as Partial<Record<"Instagram" | "LinkedIn" | "YouTube" | "Behance", string>>,
};

// The round brand badges next to "35+ brands" in the hero. A brand appears once it has a `logo`
// (a square image in /public/brands that shows only the brand's name); brands without one are skipped.
export const proofBrands: { name: string; logo?: string }[] = [
  { name: "Aram", logo: "/brands/aram.webp" },
  { name: "Alt" }, // add logo: "/brands/alt.webp" once the image file is available
  { name: "Burger Nook" }, // add logo: "/brands/burger-nook.webp" once the image file is available
  { name: "Melt Pizza Co.", logo: "/brands/melt.webp" },
];

export const chips = ["Social media management", "Reels & video editing", "DM automation", "Meta & Google ads", "Branding", "Websites"];

export const services = [
  { slug: "social", short: "Social media", name: "Social Media Management", text: "Strategy, calendars, posting and community, handled end to end.", points: ["Content strategy", "Monthly calendar", "Community replies"], icon: "share" },
  { slug: "reels", short: "Reels & video", name: "Reels & Video Editing", text: "Scroll-stopping short-form video with hooks built for retention.", points: ["Scripts & hooks", "Editing & captions", "Motion graphics"], icon: "video", dark: true },
  { slug: "automation", short: "Automation", name: "Automation & DM Funnels", text: "Comment-to-DM flows that capture and follow up leads 24/7.", points: ["Keyword DM flows", "Lead capture", "Auto follow-ups"], icon: "bolt" },
  { slug: "ads", short: "Paid ads", name: "Paid Ads", text: "Meta and Google campaigns built on content that already works.", points: ["Campaign setup", "Creative testing", "Revenue tracking"], icon: "target" },
  { slug: "branding", short: "Branding", name: "Branding & Design", text: "Identity, templates and carousels people recognise instantly.", points: ["Logo & identity", "Post templates", "Carousels"], icon: "pen" },
  { slug: "websites", short: "Websites", name: "Websites & Landing Pages", text: "Fast sites designed in Figma and built to book calls.", points: ["UI/UX design", "Development", "Conversion copy"], icon: "monitor" },
] as const;

export type Case = {
  slug: string;
  name: string;
  client: string;
  tags: string;
  img: string;
  alt: string;
  metric: string;
  metricLabel: string;
  challenge: string;
  did: string[];
  result: string;
  /** Extra images for the case-study gallery (the main image is shown separately). */
  gallery?: { src: string; alt: string }[];
};

export const cases: Case[] = [
  {
    slug: "cafe",
    name: "Café brand — Instagram growth",
    client: "Neighbourhood café",
    tags: "Social Media · Reels",
    img: "/images/work-cafe.jpg",
    alt: "A barista pouring latte art while a phone on a tripod films him",
    metric: "+412%",
    metricLabel: "Instagram reach",
    challenge: "Great coffee, a loyal morning crowd and an Instagram account that only regulars ever saw. Posts went out when someone remembered.",
    did: ["A weekly reel plan built around the counter: latte art, new bakes, the team", "Monthly shoot days so content never ran dry", "Local hashtags, collabs with nearby food pages and story polls"],
    result: "Reach grew 412% and the account became the café’s top source of new walk-ins and table bookings.",
  },
  {
    slug: "fitness",
    name: "Fitness coach — Reels series",
    client: "Independent fitness coach",
    tags: "Video Editing",
    img: "/images/work-fitness.jpg",
    alt: "A coach filmed mid-squat with a kettlebell",
    metric: "2.1M",
    metricLabel: "Views on the series",
    challenge: "Plenty of training knowledge, but long talking-head videos that people skipped in the first two seconds.",
    did: ["A repeatable series format: one mistake, one fix, under 30 seconds", "Hooks written and tested before every shoot", "Fast cuts, captions and on-screen counters for silent viewing"],
    result: "The series passed 2.1M views and filled the coach’s online programme waitlist.",
  },
  {
    slug: "real-estate",
    name: "Real estate — DM automation",
    client: "Real-estate agency",
    tags: "Automation · Paid Ads",
    img: "/images/work-real-estate.jpg",
    alt: "Three agents talking in a bright apartment",
    metric: "850",
    metricLabel: "Leads a month",
    challenge: "Property reels got comments like “price?” and “location?” that sat unanswered for hours, by which time buyers had moved on.",
    did: ["Comment-to-DM flows that send price, location and a brochure instantly", "Lead capture that qualifies budget and timeline", "Meta ads behind the best-performing listings"],
    result: "Around 850 qualified leads a month, answered within seconds and handed to agents ready to call.",
  },
  {
    slug: "skincare",
    name: "Skincare startup — Brand & website",
    client: "D2C skincare startup",
    tags: "Branding · Web",
    img: "/images/work-skincare.jpg",
    alt: "Skincare bottles and packaging laid out on stone",
    metric: "New",
    metricLabel: "Identity and website",
    challenge: "A strong product launching with a borrowed look: a stock logo, mismatched posts and no website to send buyers to.",
    did: ["A full identity: logo, colours, type and packaging direction", "Post and carousel templates the team can reuse", "A fast product website designed in Figma and built to sell"],
    result: "A brand that looks as good as the product, and one place to send every ad, reel and bio link.",
  },
];

// Stats shown on the homepage and About page: [number, unit, label]
export const stats: [number, string, string][] = [
  [35, "+", "Brands grown"],
  [45, "M+", "Traffic handled"],
  [3, "x", "Average lead growth"],
  [98, "%", "Client retention"],
];

export const steps = [
  { n: "01", title: "Discover", text: "A free call to understand your business, audience and goals." },
  { n: "02", title: "Strategy", text: "We audit your accounts and competitors, then build a 90-day plan." },
  { n: "03", title: "Create & launch", text: "We script, shoot, edit and publish. Automations and ads go live." },
  { n: "04", title: "Grow & optimise", text: "Monthly reports on what works, and the next moves to scale." },
];

// How each service is run, step by step. Used by the Process page and the service pages.
export type Flow = {
  id: string;
  icon: string;
  title: string;
  intro: string;
  get: string[];
  stages: { title: string; text: string; when?: string }[];
};

export const flows: Flow[] = [
  {
    id: "social",
    icon: "share",
    title: "How we manage your social media",
    intro: "One plan, one calendar and one team looking after your accounts every day, so posting never depends on someone remembering.",
    get: ["90-day content strategy", "Monthly content calendar", "Daily community replies", "Monthly growth report"],
    stages: [
      { title: "Audit your accounts", text: "We study your profile, past posts, competitors and what your buyers actually search and watch, then tell you what to keep, fix and stop.", when: "Week 1" },
      { title: "Build the content plan", text: "Content pillars, post mix, posting days and the one goal every post serves: enquiries, bookings or sales.", when: "Week 2" },
      { title: "Fill the monthly calendar", text: "Every reel, carousel and story is planned a month ahead, with captions and hooks written. You approve it in one go." },
      { title: "Run the community", text: "We reply to comments and DMs in your brand’s voice, flag hot leads to you and keep the conversation going." },
      { title: "Report and improve", text: "A short monthly report: what grew, what flopped, what we change next month. No vanity numbers." },
    ],
  },
  {
    id: "branding",
    icon: "pen",
    title: "How we represent your brand",
    intro: "Before we post anything, we make sure your brand looks and sounds the same everywhere, so people recognise you before they read your name.",
    get: ["Logo and identity refresh", "Colours, fonts and tone of voice", "Reusable post and carousel templates", "A one-page brand guide"],
    stages: [
      { title: "Find what makes you different", text: "A workshop on your story, your customers and your competitors. We pin down the one thing you want to be known for." },
      { title: "Define the look and voice", text: "Logo, colours, type and photo style, plus how you talk: the words you use, the ones you never use, and how you reply." },
      { title: "Design the templates", text: "Post, story, carousel and highlight-cover templates, so every piece of content feels like it came from one brand." },
      { title: "Hand over a brand guide", text: "Everything in one simple guide your team, printers and future hires can follow without asking us." },
    ],
  },
  {
    id: "reels",
    icon: "video",
    title: "How we shoot and edit your reels",
    intro: "Short-form video is planned like a mini production: ideas first, a tight shoot day, then edits built to stop the scroll and hold attention.",
    get: ["Monthly reel ideas and scripts", "Shoot day with our crew", "Edited reels with captions", "Covers and on-screen text"],
    stages: [
      { title: "Ideas and hooks", text: "We pull ideas from trends, your customers’ questions and what already works in your niche. Every reel gets a hook written for the first two seconds." },
      { title: "Scripts and shot list", text: "Simple scripts, a shot list and a plan for the location, so the shoot day runs fast and nobody stands around." },
      { title: "Shoot day", text: "Our crew comes to you with phones, gimbals, lights and mics. One half-day usually covers a month of reels.", when: "Once a month" },
      { title: "Edit for retention", text: "Fast cuts, captions for silent viewing, sound design and motion graphics. We cut for the people who swipe away, not the people who stay." },
      { title: "Review and refine", text: "You see every reel before it goes out and get two rounds of changes, included." },
    ],
  },
  {
    id: "posting",
    icon: "send",
    title: "How we post and publish",
    intro: "Great content still flops if it goes out at the wrong time with the wrong caption. Publishing is its own step, not an afterthought.",
    get: ["Scheduled posts, reels and stories", "Captions, hashtags and tags", "Best-time posting", "First-hour engagement"],
    stages: [
      { title: "Approve once a month", text: "You get the month’s content in one shared board. Approve, comment or ask for changes from your phone." },
      { title: "Schedule at the best times", text: "We post when your audience is online, based on your own account data, not a generic chart." },
      { title: "Write captions that sell", text: "Captions, calls to action, hashtags, location tags and collab tags, written for each post." },
      { title: "Stay live in the first hour", text: "We reply to early comments, share to stories and pin the best ones while the post is still being pushed." },
    ],
  },
  {
    id: "ads",
    icon: "target",
    title: "How we run your ads",
    intro: "We put money behind content that has already proven itself organically, so your budget scales what works instead of guessing.",
    get: ["Meta and Google ad setup", "Audience and creative testing", "Pixel and conversion tracking", "Weekly spend reports"],
    stages: [
      { title: "Set up tracking", text: "Pixel, conversion events and lead forms, so we can see exactly which ad brought which enquiry." },
      { title: "Pick the winners", text: "We choose reels and posts that already performed well organically and turn them into ads." },
      { title: "Test and scale", text: "Small tests across audiences and creatives first, then budget moves to the combinations that bring leads at the lowest cost." },
      { title: "Report on revenue", text: "Weekly numbers on spend, leads and cost per lead, not just reach and clicks." },
    ],
  },
  {
    id: "automation",
    icon: "bolt",
    title: "How we set up your automations",
    intro: "Every comment like “price?” or “details?” is a lead. Automations answer them in seconds, day and night, and pass the warm ones to you.",
    get: ["Comment-to-DM keyword flows", "Lead capture and qualification", "Auto follow-ups", "Leads sent to your sheet or CRM"],
    stages: [
      { title: "Map the questions", text: "We list what people ask you most in comments and DMs, and what you need to know before you call them back." },
      { title: "Build the flows", text: "Keyword triggers on posts and reels send an instant DM with prices, a brochure or a booking link." },
      { title: "Qualify the lead", text: "A few quick questions in the DM (budget, location, timeline) so you only spend time on serious buyers." },
      { title: "Follow up and hand over", text: "Automatic reminders for people who go quiet, and every lead sent to your WhatsApp, Google Sheet or CRM." },
      { title: "Test and tune", text: "We test every flow before launch and adjust messages each month based on reply rates." },
    ],
  },
  {
    id: "websites",
    icon: "monitor",
    title: "How we build your website",
    intro: "Your website is where social media traffic turns into enquiries. We design it in Figma first, then build it fast, clean and easy to update.",
    get: ["Sitemap and page copy", "Figma design you approve", "Fast, mobile-first build", "Launch, SEO basics and training"],
    stages: [
      { title: "Plan the pages", text: "What visitors need to see, in what order, to trust you and get in touch. We write the copy alongside the structure." },
      { title: "Design in Figma", text: "You see every page, on desktop and phone, before a line of code is written. Two rounds of changes included." },
      { title: "Build and connect", text: "A fast, mobile-first build with forms, WhatsApp, booking and analytics wired in." },
      { title: "Launch and hand over", text: "Domain, hosting, SEO basics and a short walkthrough so your team can update text and images themselves." },
    ],
  },
];

// ---------- FAQs (homepage + service pages). Answers render in the HTML and feed FAQPage schema. ----------
export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  { q: "What is the free Instagram audit?", a: "A short video review of your Instagram account, sent within 24 hours of your request, followed by a 20-minute call where we walk you through what to fix first. There’s no cost and no obligation." },
  { q: "Do I have to sign a long contract?", a: "No. We work month to month, so if we’re not moving your numbers you don’t have to stay." },
  { q: "What services do you offer?", a: "Social media management, reels and video editing, DM automation, Meta and Google ads, branding and design, and websites. You can hire us for one service or let us run the whole engine." },
  { q: "How will I know what’s working?", a: "We build a 90-day content strategy and send a plain-language report every month on what worked and what we’re changing. We’ll set expectations for your account on the audit call." },
  { q: "How much does it cost?", a: "It depends on which services you need and how many accounts we manage. Book a free audit and we’ll recommend a plan and share pricing after the call." },
  { q: "What do you need from me?", a: "A 30-minute kickoff call and access to your accounts, about 20 minutes a month to approve content, one shoot day a month, and a callback to the leads we send you. We handle the rest." },
  { q: "Which kinds of businesses do you work with?", a: "Cafés, coaches, clinics, real-estate teams and D2C brands, among others. If your customers use Instagram, we can help." },
];

export const serviceFaqs: Record<string, Faq[]> = {
  social: [
    { q: "Will I approve content before it goes live?", a: "Yes. We plan the month’s content together and you approve it in one go, so you see every piece before it’s posted." },
    { q: "Who replies to comments and DMs?", a: "We do, in your brand’s voice. We flag hot leads to you so you can follow up quickly." },
  ],
  reels: [
    { q: "Who shoots the reels?", a: "Our crew comes to you with phones, gimbals, lights and mics. One half-day shoot usually covers a month of reels." },
    { q: "Can I ask for changes to an edit?", a: "Yes. You see every reel before it goes out, and two rounds of changes are included." },
  ],
  automation: [
    { q: "What is comment-to-DM automation?", a: "When someone comments a keyword such as “price” on a post or reel, a flow instantly sends them a DM with the details you choose, such as prices, a brochure or a booking link, and captures their details." },
    { q: "Where do the leads go?", a: "To your WhatsApp, a Google Sheet or your CRM, so you can call back the people who are ready to buy." },
  ],
  ads: [
    { q: "Do you run both Meta and Google ads?", a: "Yes. We set up Meta and Google campaigns, test audiences and creatives, and put the budget behind content that already performs organically." },
    { q: "How do you report ad results?", a: "Weekly numbers on spend, leads and cost per lead, not just reach and clicks." },
  ],
  branding: [
    { q: "What do I get from a branding project?", a: "A logo and visual identity, colours, fonts and tone of voice, reusable post and carousel templates, and a one-page brand guide." },
    { q: "Can my team use the templates ourselves?", a: "Yes. The brand guide is written so your team, printers and future hires can follow it without asking us." },
  ],
  websites: [
    { q: "Do I see the design before it’s built?", a: "Yes. We design every page in Figma for desktop and phone first, and two rounds of changes are included before we build." },
    { q: "Can we update the site ourselves?", a: "Yes. At launch we walk your team through updating text and images themselves." },
  ],
};

// ---------- Blog. Add posts here (newest first). Swap for a CMS later. ----------
export type PostBlock = { h: string } | { p: string } | { ul: string[] };
export type Post = {
  slug: string;
  title: string;
  description: string;
  author: string;
  published: string; // YYYY-MM-DD
  updated: string; // YYYY-MM-DD
  body: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "what-is-in-a-free-instagram-audit",
    title: "What’s in a free Instagram audit?",
    description: "What we look at in a free Instagram audit, what you get back within 24 hours, and what happens on the 20-minute call.",
    author: "Createflowz Team",
    published: "2026-12-02",
    updated: "2026-12-02",
    body: [
      { p: "A free Instagram audit is the quickest way to find out why an account posts regularly but doesn’t bring in customers. Here’s exactly what ours covers, so you know what to expect before you book." },
      { h: "What we look at" },
      { ul: ["Your profile: name, bio, link and highlights, and whether a new visitor knows what you sell in five seconds", "Your recent posts and reels: what gets watched, what gets skipped and why", "Your competitors: what similar brands post and what their audience responds to", "What your buyers actually search and watch, so the plan matches real demand"] },
      { h: "What you get back" },
      { p: "Within 24 hours of your request we send a short video audit, recorded for your account specifically. It tells you what to keep, what to fix and what to stop doing." },
      { h: "The 20-minute call" },
      { p: "After you’ve watched the video, we book a 20-minute call to walk through it together, answer your questions and show what a 90-day plan for your account would look like. There’s no cost and no obligation, and there are no long contracts if you decide to work with us." },
      { h: "Who it’s for" },
      { p: "Cafés, coaches, clinics, real-estate teams, D2C brands and any business whose customers are on Instagram. If you post but aren’t getting enquiries, the audit will show you where the gap is." },
    ],
  },
];

// ---------- Legal pages (draft text: have it reviewed before relying on it) ----------
export type LegalDoc = { title: string; description: string; updated: string; intro: string; sections: { h: string; p: string[] }[] };

export const legal: Record<"privacy" | "terms", LegalDoc> = {
  privacy: {
    title: "Privacy Policy",
    description: "How Createflowz collects, uses and protects the information you share when you use this website or request a free Instagram audit.",
    updated: "2026-12-02",
    intro: "This policy explains what information Createflowz collects through this website, why, and the choices you have.",
    sections: [
      { h: "Who we are", p: ["Createflowz is a branding & web studio that runs social media, content, ads, automation and websites for growing brands. You can reach us at hello@createflowz.com."] },
      { h: "What we collect", p: ["When you request a free Instagram audit or contact us, we collect the details you enter: your name, email address, the service you’re interested in, your Instagram handle or website, and anything else you choose to write.", "Our hosting provider also keeps standard server logs, such as IP address, browser type and the pages requested, for security and reliability. We do not currently use advertising or analytics cookies on this website."] },
      { h: "How we use it", p: ["We use your details to reply to your enquiry, prepare your audit and arrange a call. We do not sell your information."] },
      { h: "Who can see it", p: ["Our team, and the service providers that host this website or deliver email on our behalf, can access the information you send us, only as needed to provide those services."] },
      { h: "Your choices", p: ["You can ask us to show you, correct or delete the information we hold about you by emailing hello@createflowz.com."] },
      { h: "Changes to this policy", p: ["We may update this policy from time to time. The date at the top of the page shows when it last changed."] },
    ],
  },
  terms: {
    title: "Terms of Use",
    description: "The terms for using the Createflowz website and what to expect from the information and case studies published on it.",
    updated: "2026-12-02",
    intro: "By using this website you agree to these terms. If you don’t agree, please don’t use the site.",
    sections: [
      { h: "About this website", p: ["This website is run by Createflowz. It describes our services and shares examples of our work. It is not an offer of a contract."] },
      { h: "Our services", p: ["Any work we do for you is covered by a separate written agreement or proposal. Where that agreement differs from this website, the agreement applies."] },
      { h: "Results and case studies", p: ["Results shown on this website are examples from past work. Outcomes depend on your business, market and budget, so we can’t guarantee similar results."] },
      { h: "Content and ownership", p: ["The text, design, images and logos on this website belong to Createflowz or its clients and are shared with permission. Please don’t copy or reuse them without asking us first."] },
      { h: "Using the site", p: ["Please use this website lawfully and don’t try to disrupt it, misuse the contact form or send spam through it."] },
      { h: "Liability", p: ["We take care to keep this website accurate and available, but we provide it as is and aren’t responsible for losses from relying on it or from links to other websites."] },
      { h: "Contact", p: ["Questions about these terms? Email hello@createflowz.com."] },
    ],
  },
};