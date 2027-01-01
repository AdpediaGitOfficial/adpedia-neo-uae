/** All Home-page content, transcribed from the Figma design. */

import { projects } from "@/lib/projects";

export const heroContent = {
  title: ["Engineering the backbone", "of the digital age"],
  subtitle:
    "Transforming manual processes into intelligent systems — through custom software, automation, AI, and DevOps excellence, for enterprise teams across the USA, UAE and the Middle East.",
  cta: { label: "Explore our work", href: "/portfolio" },
};

/** Marquee of showcase mockups beneath the hero. */
export const heroShowcase = [
  { src: "/images/projects/avis-chauffeur-hero.jpg", alt: "The AVIS chauffeur app home screen, lit against dark volcanic sand" },
  { src: "/images/projects/bedia-prive-hero.jpg", alt: "The Bedia Privé homepage on a laptop, cinematic pottery photography" },
  { src: "/images/projects/prime-promenade-hero.jpg", alt: "The Prime Promenade homepage on a laptop at dusk" },
  { src: "/images/projects/avis-chauffeur-vehicle.jpg", alt: "The AVIS vehicle selection screen for a Rolls-Royce Phantom" },
  { src: "/images/projects/prime-promenade-amenities.jpg", alt: "One of the Prime Promenade amenity landing pages" },
];

export const trustedLogos = [
  { name: "Ahura International", src: "/images/logos/ahura.png" },
  { name: "Tyco", src: "/images/logos/tyco.png" },
  { name: "Ntigra", src: "/images/logos/ntigra.png" },
  { name: "Medsmart", src: "/images/logos/medsmart.png" },
  { name: "Relitix", src: "/images/logos/relitix.png" },
  { name: "Manappuram Finance Limited", src: "/images/logos/manappuram.png" },
  { name: "Jyothy Labs", src: "/images/logos/jyothylabs.png" },
  { name: "EduPlan", src: "/images/logos/eduplan.png" },
  { name: "NADEC", src: "/images/logos/nadec.png" },
  { name: "Tania", src: "/images/logos/tania.png" },
  { name: "NADA", src: "/images/logos/nada.png" },
  { name: "View", src: "/images/logos/view.png" },
  { name: "GlobeOne", src: "/images/logos/globeone.png" },
];

export const statsIntro = {
  title: "We architect, automate, and build the systems of tomorrow.",
  body: "Since 2012, we've built websites, apps, and platforms for clients who needed more than a vendor — strategy and execution from the same team, so nothing gets lost in a handoff.",
  cta: { label: "About us", href: "/about" },
};

export const stats = [
  {
    value: "12",
    suffix: "+",
    unit: "Years",
    title: "Industry Experience",
    body: "Twelve years in, across industries with genuinely different constraints — what a fintech launch needs looks nothing like what a retail brand does.",
  },
  {
    value: "200",
    suffix: "+",
    unit: "Projects",
    title: "Delivered Successfully",
    body: "200+ projects shipped, from single-page brand sites to multi-year platform builds — each one held to the same bar regardless of size.",
  },
  {
    value: "50",
    suffix: "+",
    unit: "Brands",
    title: "Trusted Worldwide",
    body: "Clients across India, the UAE, Singapore, and beyond — most come back for a second project once the first one ships.",
  },
  {
    value: "100",
    suffix: "%",
    unit: "Focus",
    title: "On Quality & Performance",
    body: "Every build gets the same scrutiny on load speed and code quality — not just the ones the client happens to be watching closely.",
  },
];

export const aiContent = {
  title: "Smarter Solutions with AI",
  subtitle:
    "Intelligent systems built to drive clarity, improve performance, and accelerate sustainable business growth through data-driven decisions.",
  cta: { label: "View AI capabilities", href: "/services/ai-data-science" },
};

export type AiAgentPillar = { icon: string; title: string; body: string };

/**
 * Six broad automation categories we train agents for. Only two
 * (Voice & Chat, via Aibo; healthcare monitoring, via ByonCare) have a
 * shipped proof point today — `aiAgentsProofs` below carries those, and
 * `AiAgentsSection`'s proof copy deliberately frames them as "the same
 * process applies" rather than implying six finished case studies.
 */
export const aiAgentsContent = {
  eyebrow: "AI Agents",
  title: ["Agents trained for your workflow —", "and ready to plug in."],
  subtitle:
    "We build and train AI agents around the systems you already run on, not a generic chatbot bolted on top — from customer-facing voice and chat to the automation behind the scenes.",
  cta: { label: "Talk to our AI team" },
};

export const aiAgentsPillars: AiAgentPillar[] = [
  {
    icon: "Mic",
    title: "Voice & Chat Support",
    body: "Phone and chat agents that resolve a request directly — a balance check, a booking, a support ticket — instead of routing through a menu.",
  },
  {
    icon: "Users",
    title: "CRM Automation",
    body: "Agents that work inside your CRM — qualifying leads, logging activity, triggering follow-ups — so reps spend time on the conversation, not the data entry.",
  },
  {
    icon: "ShoppingCart",
    title: "E-commerce Agents",
    body: "Order status, inventory checks, and product questions handled automatically, plugged into the storefront and catalogue you already run.",
  },
  {
    icon: "LineChart",
    title: "Data & Analytics",
    body: "Agents that sit on top of your dashboards and answer questions in plain language instead of someone building a new report.",
  },
  {
    icon: "Workflow",
    title: "DevOps Automation",
    body: "Agents that watch deployments and infrastructure, flag what needs attention, and handle the routine response themselves.",
  },
  {
    icon: "Code2",
    title: "Development Agents",
    body: "Agents trained on your codebase and conventions to assist with the repetitive parts of a build, under your team's review.",
  },
];

export type AiAgentProof = {
  /** Resolved to a real href via `projectHref` — keeps `projects.ts` the one source for the URL. */
  slug: string;
  tag: string;
  title: string;
  body: string;
  image: { src: string; alt: string };
};

export const aiAgentsProofs: AiAgentProof[] = [
  {
    slug: "aibo-voice-ai-banking",
    tag: "Case study",
    title: "Aibo — a voice-first banking agent, built and shipped",
    body: "Checking a balance, reviewing a transaction summary, or confirming a deposit — handled through a natural spoken request instead of a multi-screen menu. Built on NLP, speech recognition, and conversational AI for a real financial institution, with Face ID gating every session before any account detail is spoken aloud. The same process — discovery, a working prototype, then production — applies whichever of the above we're building.",
    image: {
      src: "/images/projects/aibo-voice-banking-greeting.jpg",
      alt: "A phone showing a personalized \"Hello Harshika!\" greeting with a voice-input microphone button",
    },
  },
  {
    slug: "byoncare-health-ai",
    tag: "Case study",
    title: "ByonCare — an AI that reads the numbers so patients don't have to",
    body: "Blood sugar, lipid, and hemoglobin readings come back auto-classified — normal, pre-diabetic, high risk — instead of a raw number with no context. Zoi, the in-app health coach, turns that report into a conversation: evaluate a result, flag what needs a doctor's attention, or suggest a next step, the same periodic-monitoring-and-alert pattern behind any health or wellness agent we build.",
    image: {
      src: "/images/projects/byoncare-health-ai-hero.jpg",
      alt: "A hand holding a phone showing the ByonCare app with blood sugar readings auto-classified by risk level",
    },
  },
];

export const clarityContent = {
  eyebrow: "Digital growth starts with clarity, not noise.",
  lead: "Progress doesn't come from chasing the newest tool or trend. It comes from being specific about what's actually holding a brand back, then bringing strategy, design, and engineering to bear on that one problem instead of a generic checklist.",
  leadSecondary:
    "That's why every project starts with a real conversation about what's actually broken, not a discovery deck. The work that follows gets scoped around that one answer, not a menu of services we'd like to sell you.",
  cta: { label: "Let's build something meaningful", href: "/contact" },
  // Card order top→bottom. The middle (Technology) is the anchor; Conversion spreads
  // up and Creativity spreads down from it on scroll.
  cards: [
    {
      title: "Conversion",
      body: "Results are intentional. Through thoughtful design and smart user journeys, we turn attention into action and experiences into measurable outcomes.",
      image: "/images/clarity/conversion.jpg",
    },
    {
      title: "Technology",
      body: "Technology should simplify, not complicate. We build scalable, future-ready digital foundations that work seamlessly, adapt quickly, and support long-term growth.",
      image: "/images/clarity/technology.jpg",
    },
    {
      title: "Creativity",
      body: "Creativity isn't decoration—it's direction. We turn ideas into compelling brand stories that communicate clearly, connect emotionally, and shape every experience that follows.",
      image: "/images/clarity/creativity.jpg",
    },
  ],
} as const;

export const servicesSection = {
  eyebrow: "Service",
  title: "What We Do Best",
  subtitle:
    "Seven services, one team — so a project doesn't lose momentum moving from strategy to design to build.",
  cta: { label: "Schedule a call", href: "/contact" },
};

export type ServiceItem = {
  id: string;
  title: string;
  body: string;
  tags: string[];
};

export const serviceItems: ServiceItem[] = [
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    body: "We turn complex ideas into intuitive, accessible interfaces — from wireframes and prototypes to polished, production-ready design systems.",
    tags: ["Wireframes", "Prototyping", "Design Systems"],
  },
  {
    id: "web-development",
    title: "Web Development",
    body: "We build fast, scalable, and secure websites and web apps engineered for performance, maintainability, and long-term growth.",
    tags: ["Next.js", "Headless CMS", "E-commerce"],
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    body: "We create scalable mobile apps focused on clarity, usability, and seamless interaction across iOS and Android platforms.",
    tags: ["iOS", "Android", "Cross-platform"],
  },
  {
    id: "product-development",
    title: "Product Development",
    body: "We help teams validate ideas fast with lean, research-driven MVPs — built to launch quickly and scale confidently.",
    tags: ["Discovery", "Rapid Build", "Iteration"],
  },
  {
    id: "ai-data-science",
    title: "AI & Data Science",
    body: "We build intelligent systems and data pipelines that unlock insights, automate processes, and drive smarter decisions.",
    tags: ["Machine Learning", "Analytics", "Automation"],
  },
  {
    id: "devops-services",
    title: "DevOps Services",
    body: "We set up reliable delivery pipelines, cloud infrastructure, and automation so your teams ship faster with confidence.",
    tags: ["CI/CD", "Cloud", "Monitoring"],
  },
];

export const storiesSection = {
  eyebrow: "Projects",
  title: "Stories We've Built",
  subtitle: "Every project is a collaboration—designed to solve problems, create impact, and elevate brands.",
  cta: { label: "Explore projects", href: "/portfolio" },
};

export type ProjectStory = {
  slug: string;
  brand: string;
  title: string;
  body: string;
  tags: string[];
  image: { src: string; alt: string };
};

/**
 * Derived from the canonical list in `lib/projects.ts` — add or edit a project
 * there, not here. Shape is preserved for the Stories rail.
 */
export const projectStories: ProjectStory[] = projects.map((project) => ({
  slug: project.slug,
  brand: project.name,
  title: project.type,
  body: project.summary,
  tags: project.tags,
  image: project.thumb,
}));

export const industriesSection = {
  eyebrow: "Industries",
  title: "Impact Across Industries",
  subtitle:
    "Different sectors bring different constraints. Here's where we've built enough of a track record to know what actually matters in each.",
};

export const industries = [
  { name: "EdTech", body: "Intuitive learning platforms designed to engage users and enhance digital education experiences." },
  { name: "Fintech", body: "Compliance-heavy products where a single broken flow costs real trust, not just a bad review." },
  { name: "Fashion", body: "Fast-moving storefronts and lookbooks that keep pace with a season's release schedule without a redesign each time." },
  { name: "Logistics", body: "Tracking and fulfillment systems that stay accurate when order volume spikes without warning." },
  { name: "Hospitality", body: "Booking and guest experiences that hold up across every device, language, and time zone." },
  { name: "Real Estate", body: "Clean, UI-friendly platforms for each market—consistent tone, premium feel, and easy to scan." },
  {
    name: "Healthcare",
    body: "Patient-facing platforms built with accessibility and data compliance as requirements from day one, not an afterthought.",
    wide: true,
  },
  {
    name: "E-commerce",
    body: "Storefronts built to convert under real traffic — fast checkout, clean navigation, and infrastructure that holds during a sale.",
    wide: true,
  },
];

export const testimonialsSection = {
  eyebrow: "Testimonial",
  title: "Voices That Matter",
  subtitle:
    "Stories and experiences shared by clients who trusted us with their vision and partnered with us to turn ideas into meaningful results.",
};

export const featuredTestimonial = {
  quote:
    `هذه الشركة تقدم افضل لتطوير المواقع الإلكترونية!💥

أنا سعيد جدًا بتطوير موقعي الإلكتروني الذي قدمته لي شركة *أدبيديا*. فريقهم سريع الاستجابة و موثوق، و يستوعب بدقة دائمًا جميع طلباتنا. يفهمون احتياجاتنا جيدًا ويقدمون حلولًا فورية دون تأخير. كانت تجربتي معهم سلسة واحترافية للغاية. شخصيا انا أوصي بشدة بشركة *أدبيديا* لكل من يبحث عن خدمات تطوير مواقع إلكترونية ودعم فني موثوق و نتيجة مرضية.`,
  quoteDir: "rtl" as const,
  name: "Mansour Aljundi",
  role: "Product Strategy Director",
  image: "/images/testimonials/mansour-aljundi.jpg",
};

export const testimonials = [
  {
    quote: "Shinelal and the team at Adpedia got what we needed right away, and didn't stop until it actually worked the way we wanted — not just the way it looked on paper. Every time we reached out, someone got back to us fast. We're looking forward to doing more with them.",
    name: "Gopidas Nair",
    role: "Founder & CEO, Eduplan UAE",
    avatar: "/images/testimonials/gopidas-nair.jpg",
  },
  {
    quote: "Adpedia built our corporate website, and it was a genuinely easy process from start to finish. They listened to what we actually wanted instead of pushing their own template, and were always around when we needed help. The site looks sharp and feels like it really represents Afrizon. Happy to recommend them to anyone.",
    name: "Tabi Samuel Olickal",
    role: "Director, Afrizon Pte Ltd",
    avatar: "/images/testimonials/tabi-samuel-olickal.jpg",
  },
  {
    quote: "They delivered exactly what was promised, on schedule, with none of the usual project back-and-forth.",
    name: "Barry Aspi",
    role: "CEO, Ahura International Co. Ltd",
    avatar: "/images/testimonials/barry-aspi.png",
  },
  {
    quote: "Every detail was handled with care, and the final result exceeded what we expected going in.",
    name: "Praveen Panakkal",
    role: "Director, Formosa International",
    avatar: "/images/testimonials/praveen-panakkal.jpg",
  },
];

export const closingCta = {
  title: ["Every Great Brand Begins", "with a Great Conversation."],
  subtitle: "We listen, collaborate, and uncover insights that turn ideas into meaningful brand experiences.",
  cta: { label: "Schedule a call", href: "/contact" },
};
