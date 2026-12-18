import type { CategoryId } from "@/lib/taxonomy";

/**
 * Canonical project list — the single source for the home Stories rail, the
 * portfolio mega menu, the /portfolio index, and the /portfolio/[slug] case
 * studies.
 *
 * Card anatomy on /portfolio (Figma 935:1725): `name` is the headline,
 * `type` the line beneath it, with `year` and `location` set right. `category`
 * is separate from `type` — only `category` drives the filter row.
 *
 * `slug` is the /portfolio/<slug> URL segment and must stay stable; it is the
 * public link target from the menu, home, and the index.
 */

export type Project = {
  slug: string;
  /** Card headline — the project or client name (e.g. "KV Connect"). */
  name: string;
  /** Card sub-line — the kind of work (e.g. "MVP Development"). */
  type: string;
  /** Drives the /portfolio filter row, the case-study meta strip, and "same category" related work. */
  category: CategoryId;
  /**
   * Extra filter-tab categories this project should also appear under, beyond
   * `category` — e.g. a mobile app that's UI/UX-designed but is real
   * development work too, so it should surface under App Development as well.
   */
  filterCategories?: CategoryId[];
  /** Optional until the real project data lands — the card hides them when unset. */
  year?: number;
  location?: string;
  tags: string[];
  summary: string;
  thumb: { src: string; alt: string };
  /** Surfaced in the portfolio mega menu. */
  featured?: boolean;

  /* ---- case-study fields, all optional ----
   * The detail page renders each block only when it has content, so a project
   * with just a summary still produces a valid page. Fill these in as the real
   * project write-ups arrive. */

  /**
   * The write-up, as ordered blocks. Free-form rather than fixed
   * challenge/outcome slots so each project can tell its own story — one
   * project may want "The brief" and "Why it works", another a five-part
   * narrative. One string per paragraph.
   */
  narrative?: { title: string; body: string[] }[];

  /**
   * Showcase imagery. `span: "full"` runs the image across the content column
   * for hero-style shots; the default "half" pairs images two-up. `caption`
   * is rendered beneath when present.
   */
  gallery?: { src: string; alt: string; caption?: string; span?: "full" | "half" }[];

  /** Headline numbers, e.g. { value: "+38%", label: "Conversion rate" }. */
  results?: { value: string; label: string }[];

  /** Client words about the work. */
  quote?: { text: string; author: string; role?: string };

  /** How long the engagement ran, e.g. "12 weeks". */
  duration?: string;

  /** Live site, if it is public. */
  website?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    slug: "avis-chauffeur-app",
    name: "AVIS Chauffeur",
    type: "Mobile App Design",
    category: "ui-ux-design",
    filterCategories: ["app-development"],
    tags: ["UI/UX Design", "Mobile App", "Booking Flow", "+more"],
    summary:
      "A chauffeur-booking app built to feel like the cars it reserves — one unhurried screen instead of a five-step form.",
    thumb: {
      src: "/images/projects/avis-chauffeur-hero.jpg",
      alt: "The AVIS chauffeur app home screen, lit against dark volcanic sand",
    },
    featured: true,
    narrative: [
      {
        title: "Overview",
        body: [
          "AVIS came to us wanting a chauffeur-hire app that didn't read like ride-hailing. Someone booking a car by the hour isn't comparing ETAs against three competing drivers — they're expecting the same restraint they'd get from a concierge desk, just delivered from a phone instead of a phone call.",
          "We designed the booking flow around that expectation. One screen holds the entire reservation — trip type, pickup, drop-off, date and time — so a returning client gets from open to booked without a single screen change, and the interface around it carries the weight of the brand rather than a generic booking template.",
        ],
      },
      {
        title: "The Challenge",
        body: [
          "A dark, editorial interface photographs beautifully and reads poorly the moment real fields have to sit inside it. The brief needed the same near-black surface and the same car photography that makes AVIS's marketing work, but applied to a form people fill in under time pressure — at a gate, from a lobby, usually one-handed. Anything that made the booking fields harder to scan would have undone the reason for the dark treatment in the first place.",
        ],
      },
      {
        title: "Our Approach",
        body: [
          "We split the screen into two jobs and let each one do only that job. The top third carries the brand — full-bleed car photography, the AVIS mark, a greeting that makes the app feel like it recognizes the person opening it. Everything below is pure function: a segmented control for trip type, a pickup field that resolves itself from GPS by default, one swap icon between pickup and drop-off instead of two fields to re-key by hand, and date and time pickers that sit at the same visual weight as the rest of the form rather than interrupting it as a modal.",
          "Red is reserved for exactly one job — the primary action. Every other control stays within tones of the same near-black surface, so \"Search Chauffeur\" is the only thing competing for attention once the details are filled in. The vehicle-selection and preference screens that follow — chauffeur language, gender preference, child seat — carry the same restraint: one legible choice at a time, never a page of options presented at once.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/projects/avis-chauffeur-hero.jpg",
        alt: "The AVIS chauffeur app home screen tilted against dark volcanic sand, hero car photography lit in red",
        caption: "The brand carries the top third of the screen; the booking form carries the rest.",
        span: "full",
      },
      {
        src: "/images/projects/avis-chauffeur-booking-1.jpg",
        alt: "A hand holding the AVIS app open to the booking flow, showing trip type, pickup, and drop-off fields",
        caption: "One screen holds the whole reservation — no multi-step flow to lose people partway through.",
      },
      {
        src: "/images/projects/avis-chauffeur-booking-2.jpg",
        alt: "Two hands holding a phone showing the same AVIS booking flow, pickup location detected via GPS",
        caption: "Pickup resolves from GPS by default; a single swap icon replaces re-keying both fields.",
      },
      {
        src: "/images/projects/avis-chauffeur-home.jpg",
        alt: "The AVIS app home screen showing a destination search, brand carousel, and service shortcuts",
        caption: "Brand and vehicle browsing sit above the fold, service shortcuts below it.",
      },
      {
        src: "/images/projects/avis-chauffeur-vehicle.jpg",
        alt: "The AVIS vehicle selection screen for a Rolls-Royce Phantom with chauffeur preference toggles",
        caption: "Vehicle detail and chauffeur preferences — language, gender, child seat — kept to one decision at a time.",
      },
    ],
  },
  {
    slug: "aibo-voice-ai-banking",
    name: "Aibo",
    type: "AI Voice Platform",
    category: "ai-data-solutions",
    tags: ["AI & Data Science", "Voice AI", "FinTech", "+more"],
    summary:
      "A voice-first banking assistant, built as an MVP for a financial institution — ask for a balance or a statement the way you'd ask a person, and get an answer instead of a menu.",
    thumb: {
      src: "/images/projects/aibo-voice-banking-hero.jpg",
      alt: "A man in a dark suit holding a phone showing a voice-call style account balance screen against a glass office building",
    },
    featured: true,
    narrative: [
      {
        title: "Overview",
        body: [
          "Aibo is a voice-first banking assistant we built as an MVP for a financial institution — checking a balance, reviewing a transaction summary, downloading a statement, or confirming a deposit detail, all handled through a natural spoken or typed request instead of a multi-screen menu.",
          "It's built on natural language processing, speech recognition, and conversational AI, not a voice command layer bolted onto the existing app — the goal was something a customer could genuinely talk to, the way they'd talk to a human banking assistant.",
        ],
      },
      {
        title: "The Challenge",
        body: [
          "Traditional mobile banking apps ask a lot of someone who just wants one number or one document — several screens, deep navigation, menus organized around how the bank structures its own products rather than what a customer is actually trying to do in the moment. The brief was to make routine banking genuinely hands-free and quick to access, not add a voice button on top of the same navigation underneath.",
        ],
      },
      {
        title: "Our Approach",
        body: [
          "Aibo opens by greeting the customer by name and listening, not with a menu, and it understands the request itself rather than a fixed list of commands — \"What's my current balance?\", \"Send my February statement,\" and \"Check my fixed deposit maturity date\" are all handled as natural language, not phrases the customer has to memorize.",
          "Every request resolves the same way: an instant spoken or on-screen summary, plus a secure link when there's a document to hand over, so voice never becomes a dead end that still sends the customer back into the full app to finish the task. Authentication runs through Face ID before any account detail is spoken aloud, so a hands-free interface doesn't become a hands-free security gap.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/projects/aibo-voice-banking-hero.jpg",
        alt: "A man holding a phone showing a voice-call style account balance screen, ₹2,23,952.35, against a glass office building",
        caption: "The balance resolves like a call, not a dashboard — the number a customer actually asked for, front and center.",
        span: "full",
      },
      {
        src: "/images/projects/aibo-voice-banking-faceid.jpg",
        alt: "A phone showing a Face ID authentication screen with a red \"Authenticate Using Face ID\" button",
        caption: "Face ID gates every session before any account detail is spoken aloud.",
      },
      {
        src: "/images/projects/aibo-voice-banking-greeting.jpg",
        alt: "A phone showing a personalized \"Hello Harshika!\" greeting with a voice-input microphone button",
        caption: "Aibo opens by greeting the customer by name and listening — not with a menu.",
      },
    ],
  },
  {
    slug: "byoncare-health-ai",
    name: "ByonCare",
    type: "Healthcare AI Platform",
    category: "ai-data-solutions",
    tags: ["AI & Data Science", "Healthcare", "Mobile App", "+more"],
    summary:
      "An AI health companion for ByonCare — blood sugar, lipid, and hemoglobin readings come back auto-classified, with an in-app AI coach to ask about what they mean.",
    thumb: {
      src: "/images/projects/byoncare-health-ai-hero.jpg",
      alt: "A hand holding a phone showing the ByonCare app with blood sugar readings auto-classified by risk level",
    },
    featured: true,
    narrative: [
      {
        title: "Overview",
        body: [
          "ByonCare asked us to build the mobile companion for their healthcare platform — a way for patients to track blood sugar, lipid, and hemoglobin readings over time and understand what the numbers mean, instead of reading a lab report written for a clinician.",
          "The result pairs a periodic health-tracking dashboard with Zoi, an in-app AI health coach patients can ask to evaluate a result, get a diet or exercise suggestion, or flag what needs a doctor's attention next.",
        ],
      },
      {
        title: "The Challenge",
        body: [
          "A lab report is built to be filed, not read. A number like an HBA1C of 7.0 means little to most patients without a clinician to translate it, and a health app that just plots the same numbers on a chart doesn't close that gap — it makes the same report scrollable. The brief was to make a reading legible the moment it lands, and give patients somewhere to ask about it, without pretending an app replaces a doctor.",
        ],
      },
      {
        title: "Our Approach",
        body: [
          "Every reading is classified the moment it's logged — Normal, Low Risk, Pre-diabetic, Diabetic, High Risk — so a number carries its own context instead of waiting on an appointment to find out what it means. Fasting, random, and HBA1C readings sit side by side with their own colour-coded status, and a periodic chart tracks them by date so a trend is visible, not just a single result in isolation.",
          "Zoi, the in-app health coach, turns that dashboard into a conversation — evaluate a specific result, consult a doctor, get a diet or exercise suggestion, or read up on a condition, all from the same chat instead of a separate app or a web search.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/projects/byoncare-health-ai-hero.jpg",
        alt: "A hand holding a phone showing the ByonCare app with Blood Sugar, Lipid Level, and Hemoglobin tabs, and test results classified as Normal, Pre-diabetic, or Diabetic",
        caption: "Every reading is classified the moment it's logged — Normal, Pre-diabetic, Diabetic — not left as a bare number.",
        span: "full",
      },
      {
        src: "/images/projects/byoncare-health-ai-fasting.jpg",
        alt: "A hand holding a phone showing a fasting blood sugar chart over December, with readings listed by date",
        caption: "A periodic chart tracks each reading by date, so a trend is visible, not just a single result.",
      },
      {
        src: "/images/projects/byoncare-health-ai-zoi.jpg",
        alt: "A phone showing the Zoi AI health coach chat, with options to evaluate blood test results, consult a doctor, or get a diet or exercise suggestion",
        caption: "Zoi, the in-app health coach — the same report, now something a patient can ask about.",
      },
    ],
  },
  {
    slug: "music-catalogue-ai",
    name: "Catalogue AI",
    type: "AI Catalogue Management Platform",
    category: "ai-data-solutions",
    tags: ["AI & Data Science", "Music Tech", "Admin Platform", "+more"],
    summary:
      "An AI-assisted catalogue backend used by some of India's leading music brands — matching artist profiles and albums automatically to keep a growing catalogue deduplicated and fully credited.",
    thumb: {
      src: "/images/projects/music-catalogue-dashboard.jpg",
      alt: "A laptop showing a music catalogue admin dashboard with plays, revenue, and artist profile checks across the full roster",
    },
    featured: true,
    narrative: [
      {
        title: "Overview",
        body: [
          "Several of India's leading music brands run their catalogue through this backend — songs, albums, and artist credits managed from one admin console instead of spreadsheets split across teams. The brief didn't name a client, so neither do we, but the scale is real: thousands of tracks and hundreds of artists, all needing to stay consistent as the catalogue keeps growing.",
          "We built AI matching into the catalogue layer itself, reconciling artist names and album credits automatically so the same artist doesn't end up scattered across several partial profiles.",
        ],
      },
      {
        title: "The Challenge",
        body: [
          "The same artist gets credited slightly differently across thousands of uploads — a spelling variant, a missing initial, a different transliteration — and without something actively reconciling that, a catalogue ends up with several partial profiles for one artist instead of one complete record, each missing plays, credits, or a bio. That's not just untidy data: an artist's plays split across duplicate profiles look smaller than they actually are, which costs the catalogue real visibility.",
        ],
      },
      {
        title: "Our Approach",
        body: [
          "Matching happens where the catalogue is edited, not as a separate clean-up pass — a new song or album is checked against existing artist and album records, so a near-duplicate gets reconciled to the record that already exists instead of creating a new one. The dashboard surfaces what still needs a human decision: artist profile checks across the full roster (missing photo, missing bio, songs without a credit) and album checks (empty albums, missing covers, missing release dates), so the team works from a prioritized list instead of hunting for problems.",
          "The result is a catalogue the brand can actually trust — one artist, one profile, every song they're credited on linked to it, which is what makes an artist's full back-catalogue visible and streamable in the first place.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/projects/music-catalogue-dashboard.jpg",
        alt: "A music catalogue admin dashboard showing plays, unique listeners, revenue, songs needing attention, and artist profile checks across 618 artists",
        caption: "Catalogue health at a glance — plays, revenue, and artist profile checks across the full roster, in one dashboard.",
        span: "full",
      },
      {
        src: "/images/projects/music-catalogue-songs.jpg",
        alt: "A songs catalogue table showing 1,745 tracks with singer, composer, and lyricist credits, language, and album for each",
        caption: "Every song carries its singer, composer, and lyricist credits, matched to one consistent artist profile instead of several partial ones.",
      },
      {
        src: "/images/projects/music-catalogue-albums.jpg",
        alt: "An albums dashboard showing 285 albums, album checks for missing covers and release dates, and top albums by plays",
        caption: "Albums are checked the same way — missing covers, missing release dates, and tracks sitting outside any album, surfaced and fixed.",
      },
    ],
  },
  {
    slug: "bedia-prive",
    name: "Bedia Privé",
    type: "Website Design",
    category: "web-development",
    location: "Dubai, UAE",
    tags: ["Web Development", "UI/UX Design", "Booking Engine", "+more"],
    summary:
      "An invitation-only pottery-and-dining concept in Dubai, built with a custom booking engine that never breaks character between the first cinematic frame and \"Confirm & Pay.\"",
    thumb: {
      src: "/images/projects/bedia-prive-hero.jpg",
      alt: "The Bedia Privé homepage on a laptop, showing pottery photography and a VIP-access-only invitation",
    },
    featured: true,
    narrative: [
      {
        title: "Overview",
        body: [
          "Bedia Privé sells an experience that only works if it feels genuinely exclusive — a pottery-and-fine-dining concept positioned as invitation-only. That positioning has to survive contact with the least glamorous part of any hospitality site: the booking form. Most luxury sites keep two visual languages, an editorial homepage and then a generic third-party widget bolted on at checkout that looks like it belongs to a different company.",
          "We built the booking engine as a continuation of the brand rather than a payment form attached to it — same serif type, same near-black palette, same restraint — so choosing a package and paying for it never breaks the mood the opening photography sets.",
        ],
      },
      {
        title: "The Challenge",
        body: [
          "Real-time reservations need real functionality — a date picker, time slots, a guest count, three package tiers, a price that updates as those choices change — and that functionality tends to force default form fields and dropdowns into a page, exactly the kind of visual noise the rest of the site had been built to avoid. The brief was to keep the invitation-only feeling intact through the one screen where a guest is making a real financial decision, not just admiring photography.",
        ],
      },
      {
        title: "Our Approach",
        body: [
          "The homepage establishes exclusivity before a single word of body copy loads — a \"VIP Access Only\" eyebrow, the wordmark set in the same restrained serif italic throughout the site, and a framed \"limited availability, invitation-only\" note sitting over cinematic pottery-throwing photography instead of the stock table shots most hospitality sites default to.",
          "Package tiers repeat the same visual pattern everywhere they appear — a photograph, a name, a starting price, a short inclusions list — first on the Curated Packages page, then again inside the reservation flow, so a guest recognizes \"Signature\" as the same product rather than re-learning a new interface mid-booking. The reservation screen itself carries the identical typography and palette as the marketing pages around it, and the total price recalculates live as guests and package change, so the cost is visible before a guest ever reaches \"Confirm & Pay\" — no separate step where the number changes on them.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/projects/bedia-prive-hero.jpg",
        alt: "The Bedia Privé homepage showing cinematic pottery photography and a VIP-access-only invitation",
        caption: "VIP-only positioning starts on the first screen — eyebrow, wordmark, and a \"limited availability\" note before any navigation.",
        span: "full",
      },
      {
        src: "/images/projects/bedia-prive-packages.jpg",
        alt: "The Curated Packages page showing three package tiers with photography, pricing, and inclusions",
        caption: "Package tiers repeat the same pattern — photo, name, starting price, inclusions — so guests recognize them again inside the booking flow.",
      },
      {
        src: "/images/projects/bedia-prive-booking.jpg",
        alt: "The Reserve Your Experience booking engine showing date, time, guest count, package selection, and a live total price",
        caption: "The booking engine carries the same serif type and near-black palette as the rest of the site, with the total updating live as guests and package change.",
      },
    ],
  },
  {
    slug: "prime-promenade",
    name: "Prime Promenade",
    type: "Website & Booking Platform",
    category: "web-development",
    tags: ["Web Development", "UI/UX Design", "Booking Platform", "+more"],
    summary:
      "A mixed-use lifestyle destination — retail, business, and eight bookable amenities — presented as one address instead of a directory of separate offerings.",
    thumb: {
      src: "/images/projects/prime-promenade-hero.jpg",
      alt: "The Prime Promenade homepage showing visitors walking toward a glass-fronted lifestyle destination at dusk",
    },
    narrative: [
      {
        title: "Overview",
        body: [
          "Prime Promenade is genuinely several products sharing one address — a retail promenade, a commercial destination for business tenants, and eight separately bookable amenities including a pool and fitness facilities. The easy failure mode for a project like this is a stitched-together directory: one page per amenity, none of them feeling like they belong to the same place.",
          "We designed it as one destination with several rooms instead of several products sharing a logo. Every amenity landing moment carries the same photographic treatment and typographic system as the retail homepage, so a visitor exploring one experience recognizes the others as part of the same place rather than a separate microsite.",
        ],
      },
      {
        title: "The Challenge",
        body: [
          "A mixed-use development like this has two audiences reading at completely different speeds: a visitor scanning quickly for what's on-site and how to book it, and a prospective tenant or business partner reading slowly for credibility — architecture, positioning, the kind of language that signals a serious commercial address rather than a shopping mall. Design purely for one and the other reads as an afterthought.",
        ],
      },
      {
        title: "Our Approach",
        body: [
          "The homepage opens at the pace of the first audience — full-bleed lifestyle photography and two clearly separated actions, \"Explore Amenities\" for a visitor and \"Partner With Us\" for a business audience, so neither has to wade through the other's content to find their own path in. The About section deliberately slows down for the second audience: architecture-forward photography, a repositioned voice around modern commercial living, and none of the walk-in urgency of the page above it.",
          "Each of the eight amenities gets its own full-bleed landing moment — its own hero photograph and headline, like the underwater shot behind the pool's \"Dive into Luxury\" — but every one of them books through the same consistent flow, so learning to reserve one amenity means already knowing how to reserve the rest.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/projects/prime-promenade-hero.jpg",
        alt: "The Prime Promenade homepage on a laptop, showing visitors walking toward the destination at dusk",
        caption: "Two clearly separated calls to action — one for a visitor, one for a business audience — from the very first screen.",
        span: "full",
      },
      {
        src: "/images/projects/prime-promenade-about.jpg",
        alt: "The Prime Promenade About section on a large display, reading \"Prime destination. Multiple experiences.\"",
        caption: "The About section slows down on purpose: architecture-forward photography and positioning language for a tenant or partner reading for credibility.",
      },
      {
        src: "/images/projects/prime-promenade-amenities.jpg",
        alt: "A laptop showing one of the eight amenity landing pages, an underwater swimming pool shot behind \"Dive into Luxury\"",
        caption: "Each of the eight amenities gets its own full-bleed landing moment, all booking through the same consistent flow.",
      },
    ],
  },
  {
    slug: "prime-promenade-brand-identity",
    name: "Prime Promenade",
    type: "Logo Design & Brand Identity",
    category: "brand-design",
    tags: ["Brand Design", "Logo Design", "Environmental Branding", "+more"],
    summary:
      "A colorful, faceted mark built to hold up everywhere the destination shows up — a corridor of digital screens, an indoor display, an illuminated sign after dark.",
    thumb: {
      src: "/images/projects/prime-promenade-brand-screen.jpg",
      alt: "A wide illuminated corridor leading to a large digital screen showing three women shopping, the Prime Promenade logo top left",
    },
    narrative: [
      {
        title: "Overview",
        body: [
          "Prime Promenade needed a mark that could do more than sit well on a business card — it had to survive filling a corridor-length digital screen, sit inside a smaller indoor display, and still read cleanly on an illuminated sign after dark. We designed the identity — mark, wordmark, and a single-line tagline — as a system built for that range of formats from the start, not a logo adapted to it afterward.",
        ],
      },
      {
        title: "The Challenge",
        body: [
          "A retail-and-lifestyle destination lives across dramatically different surfaces: a sequence of hallway screens seen up close while walking through, a smaller framed display inside one of its venues, and static signage that has to hold its own at night with no motion to carry it. A mark that only worked in one of those contexts — sharp at scale but muddy reduced down, or vivid lit up but flat in static form — would have undercut the destination everywhere else it appeared.",
        ],
      },
      {
        title: "Our Approach",
        body: [
          "The faceted, multi-color mark stays legible reduced onto a static sign or filling an entire corridor screen, because the geometry and color separation were built to hold at both extremes rather than optimized for one. The same lockup — mark, wordmark, tagline — repeats identically across the corridor screens, the indoor display, and the illuminated signage, so the brand reads as one consistent presence rather than a different logo treatment for every surface it happens to land on.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/projects/prime-promenade-brand-screen.jpg",
        alt: "A wide illuminated corridor leading to a large digital screen showing three women shopping, the Prime Promenade logo top left",
        caption: "The mark filling a corridor-length screen, alive with movement rather than a static board.",
        span: "full",
      },
      {
        src: "/images/projects/prime-promenade-brand-gym.jpg",
        alt: "A framed indoor display showing the Prime Promenade logo above a woman resting during a workout",
        caption: "The same lockup, scaled down for a smaller indoor display — legible without the corridor screen's size to lean on.",
      },
      {
        src: "/images/projects/prime-promenade-brand-signage.jpg",
        alt: "An illuminated Prime Promenade sign mounted on a building corner at night, lit from below",
        caption: "And on static signage after dark — the identity has to hold up with no motion or screen sequence to carry it.",
      },
    ],
  },
  {
    slug: "eduplan-ecommerce-migration",
    name: "Eduplan",
    type: "E-commerce Migration",
    category: "web-development",
    location: "UAE",
    tags: ["Web Development", "E-commerce", "Platform Migration", "+more"],
    summary:
      "A 100,000-line-item, multi-vendor school-supplies marketplace, migrated off legacy PHP onto Shopify with zero downtime.",
    thumb: {
      src: "/images/projects/eduplan-hero.jpg",
      alt: "The Eduplan homepage on a laptop, showing the Classroom Resources banner and a Shop By Brand row",
    },
    narrative: [
      {
        title: "Overview",
        body: [
          "Eduplan supplies schools across the UAE, the UK, and the wider Middle East with everything from classroom furniture to coding kits — a multi-vendor catalogue running past 100,000 line items across dozens of brands. The site exists to do one job well: let a school's procurement team find and order the right SKU, at institutional pricing, without wading through a directory built for a fraction of that scale.",
          "Adpedia migrated Eduplan's entire storefront off a legacy PHP e-commerce platform onto Shopify, rebuilding the storefront and vendor-management layer around what Shopify actually does well rather than porting the old site's structure across unchanged.",
        ],
      },
      {
        title: "The Challenge",
        body: [
          "A migration at this scale carries a risk most redesigns don't: 100,000-plus SKUs across a multi-vendor catalogue, live institutional accounts placing recurring orders, and a business that couldn't afford to go dark — or even slow down — while the switch happened. The brief wasn't just moving the data across; it was doing it without a single day of downtime or a delayed order in transit.",
        ],
      },
      {
        title: "Our Approach",
        body: [
          "We treated the migration itself as the deliverable, not a footnote before a redesign. Every vendor, product, price tier, and institutional account was mapped and moved onto Shopify's multi-vendor infrastructure in a sequence built to keep the storefront live and orders flowing throughout — no maintenance-mode window, no gap where a school couldn't check out.",
          "The rebuilt storefront leans on what that infrastructure is actually good at: faceted brand and price filtering that holds up across a six-figure catalogue, a \"Shop By Brand\" and \"Shop By Collections\" structure schools can browse instead of search blindly through, and institutional pricing surfaced right on the homepage instead of buried behind an account login.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/projects/eduplan-hero.jpg",
        alt: "The Eduplan homepage on a laptop, showing the Classroom Resources banner and a Shop By Brand row",
        caption: "Shop By Brand and Shop By Collections replace a flat category list — how a six-figure catalogue stays browsable.",
        span: "full",
      },
      {
        src: "/images/projects/eduplan-catalogue.jpg",
        alt: "A monitor showing the Eduplan Featured Products carousel and a row of vendor catalogue brand tiles",
        caption: "Institutional pricing and delivery windows sit directly on the product card, not behind a login.",
      },
      {
        src: "/images/projects/eduplan-filters.jpg",
        alt: "The Eduplan Coding Accessories category page on a laptop, showing brand and price filters over a large catalogue",
        caption: "Faceted brand and price filtering holds up at scale, whether a category has twenty products or two thousand.",
      },
    ],
  },
  {
    slug: "ma-auction",
    name: "MA Auction",
    type: "Mobile App Design & Development",
    category: "app-development",
    filterCategories: ["ui-ux-design"],
    tags: ["UI/UX Design", "Mobile App", "KYC & Verification", "Bidding Flow"],
    summary:
      "A gold-auction bidder app: registered bidders verify their identity, browse scheduled auctions, and bid on gold lots by weight — all from one phone screen.",
    thumb: {
      src: "/images/projects/ma-auction-hero.jpg",
      alt: "Two phones showing the MA Auction home screen with the current gold rate and an announcements feed",
    },
    narrative: [
      {
        title: "Overview",
        body: [
          "MA Auction asked us to design and build the bidder-facing app for their gold auction platform — registered bidders complete identity verification once, then browse scheduled auctions and place bids on gold lots by weight, each auction tied to a fixed date, time window and location.",
          "The real-time gold rate, the bidder's own ID, and their upcoming and in-progress auctions sit on the home screen the moment the app opens, so a bidder never has to hunt for the number that actually decides whether a lot is worth bidding on.",
        ],
      },
      {
        title: "The Challenge",
        body: [
          "A gold auction can't skip verification — Aadhaar, PAN, a bank account and a personal profile all have to be confirmed before anyone can bid, for the same reason any high-value, cash-settled auction needs real KYC. The brief was to get a bidder through five separate verification steps without the process reading like a stack of government forms, since that's exactly what causes people to abandon sign-up halfway through.",
        ],
      },
      {
        title: "Our Approach",
        body: [
          "Verification is broken into five clearly ordered steps — email, Aadhaar, PAN, photo, account and personal details — each shown with its own status (verified, in progress, pending, locked) so a bidder always knows exactly where they stand and what's next, instead of facing one long form with no sense of progress.",
          "Once verified, the experience simplifies deliberately: a dashboard built around the one number that matters (today's gold rate), a clean auction list with date, time and location up front, and an auction-detail screen that states its outcome plainly the moment bidding closes.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/projects/ma-auction-hero.jpg",
        alt: "Two phones showing the MA Auction home screen with the current gold rate and an announcements feed",
        caption: "Today's gold rate, bidder ID and upcoming auctions on Home, announcements kept in their own feed.",
        span: "full",
      },
      {
        src: "/images/projects/ma-auction-help-center.jpg",
        alt: "A hand holding a phone showing the MA Auction help centre screen with call and email support options",
        caption: "A help centre with a direct line to support — no ticket form standing between a bidder and a real answer.",
      },
      {
        src: "/images/projects/ma-auction-onboarding-auctions.jpg",
        alt: "Two phones showing the MA Auction onboarding verified-and-secure screen and the upcoming auctions list",
        caption: "Onboarding sets expectations before verification; the auctions list puts date, time and location up front.",
      },
      {
        src: "/images/projects/ma-auction-signup-verification.jpg",
        alt: "Two phones showing the MA Auction sign-up screen with bidder type selection and the five-step document verification list",
        caption: "Sign-up asks once whether you're bidding as an auctioneer, bidder or proxy; verification tracks all five steps at a glance, including the ones still locked.",
        span: "full",
      },
    ],
  },
  // "etern-learning-app" — temporarily hidden from the portfolio at the
  // client's request. All copy and imagery are unchanged and still in the
  // repo (public/images/projects/etern-*.jpg); re-add the entry here (see
  // git history for the exact block) to bring the page, thumbnail, and mega
  // menu listing back — everything that lists projects reads this array
  // directly, so restoring the entry is enough.
  //
  // "sifat-lms-app" — temporarily hidden from the portfolio at the client's
  // request. All copy and imagery are unchanged and still in the repo
  // (public/images/projects/sifat-lms-*.jpg); re-add the entry here (see git
  // history for the exact block, e.g. the commit before this one) to bring
  // the page, thumbnail, and mega menu listing back.
  {
    slug: "relitix-real-estate-intelligence",
    name: "Relitix",
    type: "Real-Estate Intelligence Platform",
    category: "ai-data-solutions",
    filterCategories: ["web-development"],
    location: "USA",
    tags: ["AI & Data Science", "Web Application", "Real Estate", "+more"],
    summary:
      "A real-estate intelligence platform for Relitix — brokerage and agent performance, revenue, and retention risk, turned from scattered data into one dashboard a broker can actually read.",
    thumb: {
      src: "/images/projects/relitix-dashboard-admin-mockup.jpg",
      alt: "A laptop showing the Relitix admin dashboard with total active accounts, franchise accounts, and revenue and contracts summary",
    },
    featured: true,
    narrative: [
      {
        title: "Overview",
        body: [
          "Relitix builds data intelligence for the US real-estate industry, and brought us in to design and build the platform itself — an Angular front end backed by Python data services, running on Azure, that turns a brokerage's raw numbers into something an owner or team lead can actually act on.",
          "It's not a reporting tool bolted onto a spreadsheet export. Listings, transactions, market trends and agent activity feed one system built to answer a specific question brokerages ask every month: who on this team is winning, who's at risk of leaving, and where is the business actually growing.",
        ],
      },
      {
        title: "The Challenge",
        body: [
          "A brokerage's data lives everywhere — MLS feeds, transaction records, market comps, agent-by-agent activity — and none of it was built to talk to the rest. Spotting a rookie agent who's about to take off, or a top performer who's quietly cooling down, usually means someone manually cross-referencing spreadsheets, which means it usually doesn't happen until the numbers have already moved. The brief was to replace that guesswork with a system that surfaces the pattern before a broker has to go looking for it.",
        ],
      },
      {
        title: "Our Approach",
        body: [
          "We built Relitix around the metrics a broker actually tracks — active accounts, revenue by franchise, rookie potential, retention risk, year-over-year close rates — and gave each one its own read at a glance instead of burying it in a table. Agent-level and office-level views sit side by side, so a brokerage can move from \"how is the whole office doing\" to \"what is this one agent doing\" without leaving the dashboard.",
          "Python services handle the data modelling underneath — normalising MLS and transaction data into the metrics the UI surfaces — while Angular drives a front end built to stay fast as that dataset grows across thousands of agents and offices. Azure hosts the whole platform, giving Relitix the headroom to onboard new brokerages without re-architecting.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/projects/relitix-dashboard-admin-mockup.jpg",
        alt: "A laptop showing the Relitix admin dashboard with total active, inactive, and new accounts, plus danger accounts and top MLS accounts",
        caption: "The admin view: active accounts, franchise breakdown, and revenue and contracts at a glance.",
      },
      {
        src: "/images/projects/relitix-dashboard-agent-performance-mockup.jpg",
        alt: "A laptop showing the Relitix agent-performance dashboard with switch risk, rookie potential, and year-over-year change by agent",
        caption: "Agent performance: switch risk, rookie potential, and retention risk surfaced per agent, not buried in a table.",
      },
      {
        src: "/images/projects/relitix-agent-report-mockup.jpg",
        alt: "A laptop showing a single agent's Relitix report with closed volume, year-over-year change, and monthly active transactions",
        caption: "Drilling into one agent still shows the same metrics the brokerage view leads with — closed volume, YoY change, and activity over time.",
        span: "full",
      },
    ],
  },
  {
    slug: "tyco-india-website",
    name: "Tyco India",
    type: "Corporate Website Development",
    category: "web-development",
    location: "India",
    tags: ["Web Development", "Enterprise", "ExpressionEngine", "+more"],
    summary:
      "Tyco India's corporate and security-products websites, built on ExpressionEngine — the exact CMS backbone running Tyco's global sites, because that's what their team required.",
    thumb: {
      src: "/images/projects/tyco-india-website-mockup.jpg",
      alt: "A laptop showing the Tyco India homepage, with its fire-protection hero banner and partner-brand logo row",
    },
    featured: true,
    narrative: [
      {
        title: "Overview",
        body: [
          "Tyco runs its worldwide web presence on ExpressionEngine, and when it came time to build the India business unit's two public sites — the Tyco India corporate site and the Tyco Security Products site — the brief wasn't just \"build a website.\" It was \"build it on exactly the CMS our global team already standardizes on,\" so India's properties could be maintained, updated, and governed the same way as every other Tyco market.",
          "That ruled out the stack most agencies would reach for by default. Adpedia brought the ExpressionEngine expertise the brief actually required and delivered both properties to spec.",
        ],
      },
      {
        title: "The Challenge",
        body: [
          "A global company the size of Tyco — tens of thousands of people, operating across dozens of countries — doesn't let a regional team pick its own CMS. Every market's site has to fit the same platform their central web team already knows how to maintain, secure, and govern. For India, that meant finding a partner who could deliver real ExpressionEngine work, not a WordPress or custom build dressed up to look compliant.",
        ],
      },
      {
        title: "Our Approach",
        body: [
          "We built both the Tyco India corporate site and the Tyco Security Products site natively on ExpressionEngine, structured the way Tyco's global web team expects: solutions organized by product line (Fire Detection, Fire Suppression, Access Control, Video Surveillance, Monitoring), content organized by industry vertical (Commercial, Government, Healthcare, Marine, Oil & Gas, and more), and the full partner-brand roster (ADT, Simplex, Sensormatic, and others) represented the way a global security brand expects to see itself presented.",
          "The result is a site Tyco's own team can run exactly like every other market they operate — same CMS, same conventions, same governance — while still speaking directly to the India market it was built for.",
        ],
      },
    ],
  },
];

/** Cards per page on /portfolio — the Figma grid is 2 columns x 4 rows. */
export const PROJECTS_PER_PAGE = 8;

export const featuredProjects = projects.filter((p) => p.featured);

/** All categories a project should surface under in the /portfolio filter — `category` plus any `filterCategories`. */
export function projectCategories(project: Project): CategoryId[] {
  return [project.category, ...(project.filterCategories ?? [])];
}

export function projectHref(slug: string): string {
  return `/portfolio/${slug}`;
}

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}


/**
 * Other work to show at the foot of a case study: same category first, topped
 * up with the most recent others so the rail is never empty or near-empty.
 */
export function relatedProjects(slug: string, limit = 3): Project[] {
  const current = projectBySlug(slug);
  if (!current) return [];
  const sameCategory = projects.filter((p) => p.slug !== slug && p.category === current.category);
  const rest = projects.filter((p) => p.slug !== slug && p.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
