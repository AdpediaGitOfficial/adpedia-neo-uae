/**
 * MVP-Ready products — real products Adpedia has already built and launched
 * for clients, and can customise around a new client's brand and
 * requirements, distinct from `lib/projects.ts` (the Portfolio's own case
 * studies). Most products only ever have one status — "mvp-ready" — but a
 * product can also already be live for its original client, in which case it
 * should surface under both filter tabs; see `additionalStatuses` below.
 */

export type ProductStatus = "mvp-ready" | "live" | "available";

/**
 * Which half of the Products page a product belongs to. Defaults to "mvp"
 * when unset — see `productGroup()` — so none of the existing MVP-Ready
 * entries need to be touched. "enterprise" is for real business-software
 * products (ERP, CRM, and anything else of that kind) rather than a
 * customisable mobile-app concept.
 */
export type ProductGroup = "mvp" | "enterprise";

export type EnterpriseModuleGroup = { title: string; modules: string[] };

export type EnterpriseScreen = {
  src: string;
  alt: string;
  /** Short screen name, e.g. "Dashboard". */
  label: string;
  /** What this screen actually shows, using real figures — shown under the label. */
  caption: string;
  /** Groups screens into sections in the gallery, e.g. "Run production". */
  section: string;
  /** Pixel coordinates (in this screen's own native size — see `nativeWidth`/`nativeHeight`) of a real button this screen's one-shot cursor animation clicks, plus the label shown beside it. Omit for screens with no animation. */
  cursorTarget?: { x: number; y: number; label: string };
  /** This screen image's real pixel dimensions, for `cursorTarget` math. Omit to fall back to 1500×1080 (NioERP's convention). */
  nativeWidth?: number;
  nativeHeight?: number;
};

/** A capability row in the AI "what it can and cannot do" trust panel. */
export type AiCapability = { label: string; allowed: boolean; detail: string };

/** Content for an enterprise product's dedicated AI highlight section. */
export type AiHighlight = {
  eyebrow: string;
  title: string;
  subtitle: string;
  /** Shown as a static grid alongside the trust panel — not part of the rotating `screens` carousel. */
  screens: EnterpriseScreen[];
  capabilities: AiCapability[];
};

/** Extra content a `group: "enterprise"` product renders through its own page template instead of the MVP-app one. */
export type EnterpriseDetail = {
  tagline: string;
  heroImage: { src: string; alt: string };
  /** Supporting device shots (tablet, desk, TV) shown further down the page. */
  deviceImages: { src: string; alt: string; label: string }[];
  moduleGroups: EnterpriseModuleGroup[];
  screens: EnterpriseScreen[];
  /** CSS aspect-ratio value (e.g. "1500/1080") for the screens carousel's device window — matches these screens' own shape. */
  screensAspect: string;
  /** Heading copy and closing note for the screens carousel — product-specific since each product names its own module count. */
  screensHeading: { eyebrow: string; title: string; subtitle: string; closingNote: string };
  /** The product's dedicated AI features section, when it has a distinct AI layer worth its own treatment. */
  aiHighlight?: AiHighlight;
  industries: string[];
  seo: { title: string; description: string };
};

export type ProductScreen = {
  src: string;
  alt: string;
  label: string;
  /** Overrides `screenAspect` for this one screen — for a product whose real
   * screens aren't all one shape (e.g. Etern Learning mixes landscape app
   * screens with portrait onboarding screens). */
  aspect?: string;
};

/** True for a "W/H" aspect string wider than it is tall (e.g. Etern Learning's landscape app screens). */
export function isLandscapeAspect(aspect: string): boolean {
  const [w, h] = aspect.split("/").map(Number);
  return w > h;
}

export type ProductJourneyStep = { title: string; body: string };

export type ProductFeature = { title: string; body: string };

export type Product = {
  slug: string;
  /** The concept name shown everywhere — card, nav, detail page. */
  name: string;
  /** Category shown next to the status pill, e.g. "Food Delivery App". */
  category: string;
  status: ProductStatus;
  /** Extra filter tabs this product should also surface under, beyond `status` — e.g. an MVP-Ready product that's also already live for a client. */
  additionalStatuses?: ProductStatus[];
  /** Defaults to "mvp" — see `productGroup()`. */
  group?: ProductGroup;
  /** One-line pitch, used as the card/meta description. */
  summary: string;
  tags: string[];
  thumb: { src: string; alt: string };
  /** CSS aspect-ratio value for every screen image in this product (e.g. "804/1714"). Not used by `group: "enterprise"` products, which bring their own imagery. */
  screenAspect?: string;
  screens?: ProductScreen[];
  journey?: ProductJourneyStep[];
  /** Three screens reused in the "see it as your product" rebrand strip. */
  rebrandScreens?: ProductScreen[];
  features?: ProductFeature[];
  /** Set only for `group: "enterprise"` products — read by their own page template. */
  enterprise?: EnterpriseDetail;
};

/** Which half of the Products page a product belongs to — see `ProductGroup`. */
export function productGroup(product: Product): ProductGroup {
  return product.group ?? "mvp";
}

export const products: Product[] = [
  {
    slug: "food-pappa",
    name: "Food Pappa",
    category: "Food Delivery App",
    status: "mvp-ready",
    summary:
      "A home-chef marketplace: neighbours cook small batches, customers order by delivery date. Already built and launched for clients, covering the full journey from onboarding to checkout and live delivery tracking — ready to be customised to your brand and requirements.",
    tags: ["iOS & Android", "Customer app", "Home chef flow", "Payments", "Order tracking"],
    thumb: {
      src: "/images/products/food-pappa-card.jpg",
      alt: "A collage of Food Pappa screens — dish details, Pappa Plus membership, and order tracking",
    },
    screenAspect: "804/1714",
    screens: [
      { src: "/images/products/food-pappa-onboarding.jpg", alt: "Food Pappa onboarding screen", label: "Onboarding" },
      { src: "/images/products/food-pappa-home.jpg", alt: "Food Pappa home screen", label: "Home" },
      { src: "/images/products/food-pappa-dish.jpg", alt: "Food Pappa dish detail screen", label: "Dish details" },
      { src: "/images/products/food-pappa-tracking.jpg", alt: "Food Pappa order tracking screen", label: "Order tracking" },
      { src: "/images/products/food-pappa-orders.jpg", alt: "Food Pappa my orders screen", label: "My orders" },
      { src: "/images/products/food-pappa-plus.jpg", alt: "Food Pappa Plus membership screen", label: "Pappa Plus" },
    ],
    journey: [
      { title: "Concept", body: "Problem, users and home-chef model defined." },
      { title: "Built & proven", body: "Every flow, from onboarding to checkout and delivery tracking, already built and running in production." },
      { title: "Your requirements", body: "Branding, features and flows adapted." },
      { title: "Build", body: "Mobile apps and admin portal customised to your brand." },
      { title: "Go to market", body: "Store launch, ads and onboarding." },
    ],
    rebrandScreens: [
      { src: "/images/products/food-pappa-mealplan.jpg", alt: "Food Pappa weekly meal plan teaser screen", label: "" },
      { src: "/images/products/food-pappa-home.jpg", alt: "Food Pappa home screen", label: "" },
      { src: "/images/products/food-pappa-placed.jpg", alt: "Food Pappa order placed confirmation screen", label: "" },
    ],
    features: [
      { title: "Cross-platform mobile app", body: "One codebase for iOS and Android with a native-quality feel." },
      { title: "Secure payments", body: "Card and wallet payments with encrypted checkout." },
      { title: "Maps & live tracking", body: "Delivery location and ETA shown in real time." },
      { title: "Push notifications", body: "Order updates and offers delivered instantly." },
      { title: "Admin portal", body: "Manage chefs, dishes, orders and payouts in one place." },
      { title: "Analytics-ready", body: "Track orders, retention and growth from launch." },
    ],
  },
  {
    slug: "musica",
    name: "Music Streaming App",
    category: "Music & Entertainment",
    status: "mvp-ready",
    summary:
      "A premium music streaming app: discover fresh picks, play in a full-screen player, download for offline and upgrade with simple plans. Already built and launched for clients, covering the full journey from onboarding to playback, downloads and subscriptions — ready to be customised to your brand and requirements.",
    tags: ["iOS & Android", "Music streaming", "Offline downloads", "Subscriptions", "Playlists"],
    thumb: {
      src: "/images/products/musica-card.jpg",
      alt: "A collage of Music Streaming App screens — the full-screen player, explore by mood, and library",
    },
    screenAspect: "804/1660",
    screens: [
      { src: "/images/products/musica-welcome.jpg", alt: "Music Streaming App welcome / sign-in screen", label: "Welcome" },
      { src: "/images/products/musica-player.jpg", alt: "Music Streaming App full-screen player", label: "Player" },
      { src: "/images/products/musica-library.jpg", alt: "Music Streaming App library and downloads screen", label: "Library" },
      { src: "/images/products/musica-explore.jpg", alt: "Music Streaming App explore by mood screen", label: "Explore" },
      { src: "/images/products/musica-premium.jpg", alt: "Music Streaming App premium plans screen", label: "Premium plans" },
      { src: "/images/products/musica-artist.jpg", alt: "Music Streaming App artist profile screen", label: "Artist profile" },
    ],
    journey: [
      { title: "Concept", body: "Problem, listeners and music experience defined." },
      { title: "Built & proven", body: "Every flow, from onboarding to playback, downloads and subscriptions, already built and running in production." },
      { title: "Your requirements", body: "Branding, features and flows adapted." },
      { title: "Build", body: "Mobile apps, streaming backend and admin panel customised to your brand." },
      { title: "Go to market", body: "Store launch, ads and onboarding." },
    ],
    rebrandScreens: [
      { src: "/images/products/musica-playlist.jpg", alt: "Music Streaming App playlist detail screen", label: "" },
      { src: "/images/products/musica-explore.jpg", alt: "Music Streaming App explore screen", label: "" },
      { src: "/images/products/musica-artist.jpg", alt: "Music Streaming App artist profile screen", label: "" },
    ],
    features: [
      { title: "Smart Player", body: "Full-screen player with queue, sleep timer and smooth controls." },
      { title: "Artist & Album Pages", body: "Rich artist and album pages with popular tracks and follow." },
      { title: "Playlists & Library", body: "Create playlists and keep saved music in one tidy library." },
      { title: "Offline Downloads", body: "Download songs and albums to listen without a connection." },
      { title: "Search & Browse", body: "Fast search across songs, artists and albums with filters." },
      { title: "Discover & Explore", body: "Curated picks, moods and genres made for each listener." },
      { title: "Premium Plans", body: "Free, monthly and yearly plans with simple upgrades." },
      { title: "Secure Payments", body: "Quick, secure payment flow with a clear confirmation." },
    ],
  },
  {
    slug: "kinly",
    name: "Kinly",
    category: "Social Media App",
    status: "mvp-ready",
    summary:
      "A modern social app: a stories-and-feed home, search & explore, posting flows for photos, Reels and stories, direct messages and a full profile system. Already built and launched for clients, covering the full journey from onboarding to posting, messaging and profiles — ready to be customised to your brand and requirements.",
    tags: ["iOS & Android", "Social feed", "Reels & Stories", "Messaging", "Profiles"],
    thumb: {
      src: "/images/products/kinly-card.jpg",
      alt: "A collage of Kinly screens — profile, explore, home feed, and direct messages",
    },
    screenAspect: "393/852",
    screens: [
      { src: "/images/products/kinly-onboarding.jpg", alt: "Kinly onboarding screen", label: "Onboarding" },
      { src: "/images/products/kinly-home.jpg", alt: "Kinly home feed screen", label: "Home" },
      { src: "/images/products/kinly-explore.jpg", alt: "Kinly search and explore screen", label: "Explore" },
      { src: "/images/products/kinly-newpost.jpg", alt: "Kinly new post privacy settings screen", label: "New post" },
      { src: "/images/products/kinly-chat.jpg", alt: "Kinly direct message chat thread", label: "Messages" },
      { src: "/images/products/kinly-profile.jpg", alt: "Kinly profile screen", label: "Profile" },
    ],
    journey: [
      { title: "Concept", body: "Problem, audience and content model defined." },
      { title: "Built & proven", body: "Every flow, from onboarding to posting, messaging and profiles, already built and running in production." },
      { title: "Your requirements", body: "Branding, features and flows adapted." },
      { title: "Build", body: "Mobile apps and moderation tools customised to your brand." },
      { title: "Go to market", body: "Store launch, ads and onboarding." },
    ],
    rebrandScreens: [
      { src: "/images/products/kinly-home.jpg", alt: "Kinly home feed screen", label: "" },
      { src: "/images/products/kinly-explore.jpg", alt: "Kinly search and explore screen", label: "" },
      { src: "/images/products/kinly-profile.jpg", alt: "Kinly profile screen", label: "" },
    ],
    features: [
      { title: "Cross-platform mobile app", body: "One codebase for iOS and Android with a native-quality feel." },
      { title: "Stories & feed", body: "A home feed with a stories rail, photo, Reels and trending tabs." },
      { title: "Search & Explore", body: "A masonry explore grid with trending tags and people suggestions." },
      { title: "Posting & Reels", body: "Photo, Reels and story creation with per-post privacy controls." },
      { title: "Direct messages", body: "Real-time chat, notes and a full notifications centre." },
      { title: "Profiles & social", body: "Profiles, followers, following and follow requests." },
    ],
  },
  {
    slug: "etern-learning",
    name: "Etern Learning",
    category: "E-Learning App",
    status: "mvp-ready",
    additionalStatuses: ["live"],
    summary:
      "A playful e-learning app for kids: pick a learning buddy, explore story-based lessons, complete daily tasks and games, and track progress by child profile. Already built and launched for clients, covering the full journey from onboarding to stories, tasks and performance tracking — ready to be customised to your brand and requirements.",
    tags: ["iOS, Android & Tablet", "Learning buddy", "Stories & games", "Multiple child profiles", "Progress tracking"],
    thumb: {
      src: "/images/products/etern-card.jpg",
      alt: "A collage of Etern Learning screens — choosing a learning buddy, onboarding, child profiles and login",
    },
    // The real app's main screens are landscape (900/402); the onboarding
    // screens reused in the rebrand strip are portrait, set per-screen below.
    screenAspect: "900/402",
    screens: [
      { src: "/images/products/etern-home.jpg", alt: "Etern Learning home screen with activity choices", label: "Home" },
      {
        src: "/images/products/etern-continue-learning.jpg",
        alt: "Etern Learning dashboard with streak and continue-learning progress",
        label: "Continue learning",
      },
      { src: "/images/products/etern-stories.jpg", alt: "Etern Learning stories library screen", label: "Stories" },
      {
        src: "/images/products/etern-story-reader.jpg",
        alt: "Etern Learning story reader screen",
        label: "Story reader",
      },
      { src: "/images/products/etern-tasks.jpg", alt: "Etern Learning daily tasks screen", label: "Tasks" },
      { src: "/images/products/etern-games.jpg", alt: "Etern Learning games screen", label: "Games" },
    ],
    journey: [
      { title: "Concept", body: "Problem, learners and the buddy-led model defined." },
      {
        title: "Built & proven",
        body: "Every flow, from onboarding to stories, tasks and games, already built and running in production.",
      },
      { title: "Your requirements", body: "Branding, features and flows adapted." },
      { title: "Build", body: "Mobile and tablet apps customised to your brand." },
      { title: "Go to market", body: "Store launch, ads and onboarding." },
    ],
    rebrandScreens: [
      { src: "/images/products/etern-home.jpg", alt: "Etern Learning home screen with activity choices", label: "" },
      { src: "/images/products/etern-stories.jpg", alt: "Etern Learning stories library screen", label: "" },
      { src: "/images/products/etern-tasks.jpg", alt: "Etern Learning daily tasks screen", label: "" },
      {
        src: "/images/products/etern-onboarding.jpg",
        alt: "Etern Learning onboarding welcome screen",
        label: "",
        aspect: "402/900",
      },
      {
        src: "/images/products/etern-buddy.jpg",
        alt: "Etern Learning choose-your-learning-buddy screen",
        label: "",
        aspect: "402/900",
      },
    ],
    features: [
      { title: "Cross-platform app", body: "One codebase for iOS, Android and tablet with a native-quality feel." },
      { title: "Learning buddy companion", body: "Kids pick a character who guides them through every lesson." },
      { title: "Multiple child profiles", body: "Separate profiles per child, each with its own level and progress." },
      { title: "Stories & story reader", body: "A story library with a guided, page-by-page reading experience." },
      { title: "Daily tasks & games", body: "Short tasks and games that turn a learning streak into a habit." },
      { title: "Progress & subscriptions", body: "Performance tracking for parents, with simple subscription plans." },
    ],
  },
  {
    slug: "rider-app",
    name: "Rider App",
    category: "Mobility",
    status: "mvp-ready",
    summary:
      "A premium ride-booking app: book a ride in seconds, track it live on the map, manage upcoming and past rides, and rate every trip. Already built and launched for clients, covering the full journey from booking to live tracking, ride history and ratings — ready to be customised to your brand and requirements.",
    tags: ["iOS & Android", "Live ride tracking", "Ride history", "In-app ratings"],
    thumb: {
      src: "/images/products/rider-app-card.jpg",
      alt: "A collage of Rider App screens — onboarding, active ride tracking, upcoming and past rides",
    },
    screenAspect: "402/898",
    screens: [
      { src: "/images/products/rider-app-onboarding.jpg", alt: "Rider App onboarding screen", label: "Onboarding" },
      { src: "/images/products/rider-app-active-ride.jpg", alt: "Rider App active ride live tracking screen", label: "Active ride" },
      { src: "/images/products/rider-app-upcoming-ride.jpg", alt: "Rider App upcoming ride screen", label: "Upcoming ride" },
      { src: "/images/products/rider-app-past-rides.jpg", alt: "Rider App past rides screen", label: "Past rides" },
      { src: "/images/products/rider-app-rate-trip.jpg", alt: "Rider App rate your trip screen", label: "Rate trip" },
      { src: "/images/products/rider-app-profile.jpg", alt: "Rider App profile screen", label: "Profile" },
    ],
    journey: [
      { title: "Concept", body: "Problem, riders and the booking model defined." },
      {
        title: "Built & proven",
        body: "Every flow, from booking to live tracking, ride history and ratings, already built and running in production.",
      },
      { title: "Your requirements", body: "Branding, features and flows adapted." },
      { title: "Build", body: "Mobile apps and driver tooling customised to your brand." },
      { title: "Go to market", body: "Store launch, ads and onboarding." },
    ],
    rebrandScreens: [
      { src: "/images/products/rider-app-onboarding.jpg", alt: "Rider App onboarding screen", label: "" },
      { src: "/images/products/rider-app-active-ride.jpg", alt: "Rider App active ride live tracking screen", label: "" },
      { src: "/images/products/rider-app-profile.jpg", alt: "Rider App profile screen", label: "" },
    ],
    features: [
      { title: "Instant booking", body: "Book a ride in seconds with verified drivers and secure payments." },
      { title: "Live ride tracking", body: "Track pickup and route live on the map, with an ETA to the minute." },
      { title: "Upcoming ride management", body: "Edit or cancel a scheduled ride right up until pickup." },
      { title: "Past rides & rebooking", body: "Rebook a past trip or pull up the full ride history in one tap." },
      { title: "In-app ratings", body: "Rate the driver and the ride, with quick tags and a comment." },
      { title: "Profile & saved addresses", body: "Manage contact details and saved pickup and drop-off addresses." },
    ],
  },
  {
    slug: "ecommerce-app",
    name: "Ecommerce App",
    category: "E-commerce",
    status: "mvp-ready",
    summary:
      "A premium quick-commerce app: browse by category, catch lightning deals, check out in a tap and track the rider live to the door. Already built and launched for clients, covering the full journey from browsing to checkout, payment and live delivery tracking — ready to be customised to your brand and requirements.",
    tags: ["iOS & Android", "10-minute delivery", "Live rider tracking", "Wallet & cashback"],
    thumb: {
      src: "/images/products/ecommerce-app-card.jpg",
      alt: "A collage of Ecommerce App screens — home, product detail, cart, payment and live rider tracking",
    },
    screenAspect: "390/960",
    screens: [
      { src: "/images/products/ecommerce-app-home.jpg", alt: "Ecommerce App home screen", label: "Home" },
      { src: "/images/products/ecommerce-app-category.jpg", alt: "Ecommerce App category listing screen", label: "Category listing" },
      { src: "/images/products/ecommerce-app-product-detail.jpg", alt: "Ecommerce App product detail screen", label: "Product detail" },
      { src: "/images/products/ecommerce-app-cart.jpg", alt: "Ecommerce App cart screen", label: "Cart" },
      { src: "/images/products/ecommerce-app-payment.jpg", alt: "Ecommerce App payment screen", label: "Payment" },
      { src: "/images/products/ecommerce-app-live-tracking.jpg", alt: "Ecommerce App live rider tracking screen", label: "Live tracking" },
    ],
    journey: [
      { title: "Concept", body: "Problem, shoppers and the quick-delivery model defined." },
      {
        title: "Built & proven",
        body: "Every flow, from browsing to checkout, payment and live delivery tracking, already built and running in production.",
      },
      { title: "Your requirements", body: "Branding, features and flows adapted." },
      { title: "Build", body: "Mobile apps and rider/admin tooling customised to your brand." },
      { title: "Go to market", body: "Store launch, ads and onboarding." },
    ],
    rebrandScreens: [
      { src: "/images/products/ecommerce-app-home.jpg", alt: "Ecommerce App home screen", label: "" },
      { src: "/images/products/ecommerce-app-product-detail.jpg", alt: "Ecommerce App product detail screen", label: "" },
      { src: "/images/products/ecommerce-app-live-tracking.jpg", alt: "Ecommerce App live rider tracking screen", label: "" },
    ],
    features: [
      { title: "10-minute delivery", body: "Orders picked, packed and on the way inside minutes." },
      { title: "Lightning deals", body: "Time-boxed discounts with a live countdown to drive urgency." },
      { title: "Live rider tracking", body: "Watch the rider's route and ETA live on the map, door to door." },
      { title: "Wallet & cashback", body: "In-app wallet with cashback on every order, alongside card and cash on delivery." },
      { title: "Smart categories & search", body: "Browse by category or search by product, with instant suggestions." },
      { title: "Coupons & bill breakdown", body: "Apply coupons and see a clear, itemised bill before checkout." },
    ],
  },
  {
    slug: "dating-app",
    name: "Dating App",
    category: "Dating",
    status: "mvp-ready",
    summary:
      "A premium dating app built around calling, not just swiping: match, then break the ice with a blind \"Spark call\" before photos even unlock. Already built and launched for clients, covering the full journey from discovery to matching, voice and video calls, and chat — ready to be customised to your brand and requirements.",
    tags: ["iOS & Android", "Voice & video calling", "Blind \"Spark\" calls", "Verified profiles"],
    thumb: {
      src: "/images/products/dating-app-card.jpg",
      alt: "A collage of Dating App screens — a video date, discover, it's a match, incoming call and chat thread",
    },
    // Profile detail is naturally taller (390/1180) than the other five
    // (390/844) — it's genuinely longer content (bio, interests, "ideal
    // Sunday") with real action buttons at the very bottom, so it keeps its
    // own aspect via the per-screen override rather than being cropped.
    screenAspect: "390/844",
    screens: [
      { src: "/images/products/dating-app-discover.jpg", alt: "Dating App discover screen", label: "Discover" },
      { src: "/images/products/dating-app-match.jpg", alt: "Dating App it's a match screen", label: "It's a match" },
      { src: "/images/products/dating-app-incoming-call.jpg", alt: "Dating App incoming call screen", label: "Incoming call" },
      { src: "/images/products/dating-app-video-date.jpg", alt: "Dating App video date screen", label: "Video date" },
      { src: "/images/products/dating-app-chat-thread.jpg", alt: "Dating App chat thread screen", label: "Chat thread" },
      {
        src: "/images/products/dating-app-profile-detail.jpg",
        alt: "Dating App profile detail screen",
        label: "Profile detail",
        aspect: "390/1180",
      },
    ],
    journey: [
      { title: "Concept", body: "Problem, daters and the calling-first model defined." },
      {
        title: "Built & proven",
        body: "Every flow, from discovery to matching, calling and chat, already built and running in production.",
      },
      { title: "Your requirements", body: "Branding, features and flows adapted." },
      { title: "Build", body: "Mobile apps and moderation/safety tooling customised to your brand." },
      { title: "Go to market", body: "Store launch, ads and onboarding." },
    ],
    rebrandScreens: [
      { src: "/images/products/dating-app-discover.jpg", alt: "Dating App discover screen", label: "" },
      { src: "/images/products/dating-app-video-date.jpg", alt: "Dating App video date screen", label: "" },
      {
        src: "/images/products/dating-app-profile-detail.jpg",
        alt: "Dating App profile detail screen",
        label: "",
        aspect: "390/1180",
      },
    ],
    features: [
      { title: "Spark calls", body: "A timed, blind voice call on every match — photos only unlock if you both keep the vibe." },
      { title: "Voice & video dates", body: "Move from a voice call to video, in one tap, once you're both ready." },
      { title: "Verified profiles", body: "Voice-intro and ID-style verification badges build trust before the first call." },
      { title: "Smart discovery", body: "Filter by interests and availability, with an online-now and nearby feed." },
      { title: "Chat & shared sparks", body: "Chat threads, shared interests, and games to break the ice before a call." },
      { title: "Safety-first design", body: "Hidden photos by default, consent-based unlocks, and an easy end-anytime call." },
    ],
  },
  {
    slug: "buildora",
    name: "Buildora",
    category: "Home Services Marketplace",
    status: "mvp-ready",
    summary:
      "A home-services marketplace built around three user roles, not one: homeowners post a job, contractors run crews and quote on leads, and independent workers pick up jobs solo — all matched by real GPS distance, with every pro compared side-by-side before anyone commits. Already built and launched, covering the full journey from \"what do you need done\" to a finished, rated job — ready to be customised to your brand and requirements.",
    tags: ["iOS & Android", "3 user roles", "GPS-based matching", "Verified pros"],
    thumb: {
      src: "/images/products/buildora-card.jpg",
      alt: "A collage of Buildora screens — the painters comparison screen, home screen, and contractor job requests",
    },
    screenAspect: "390/844",
    screens: [
      {
        src: "/images/products/buildora-customer-home.jpg",
        alt: "Buildora customer home screen with location, search, and service categories",
        label: "Customer · Home",
      },
      {
        src: "/images/products/buildora-customer-painters.jpg",
        alt: "Buildora painters listing with Individuals and Contractors tabs, ratings, and distance",
        label: "Customer · Painters nearby",
      },
      {
        src: "/images/products/buildora-customer-compare3.jpg",
        alt: "Buildora compare 3 painters screen with price, rating, jobs done, and price reliability",
        label: "Customer · Compare 3",
      },
      {
        src: "/images/products/buildora-customer-3prices.jpg",
        alt: "Buildora screen showing 3 prices returned for a job, each with distance and availability",
        label: "Customer · 3 prices back",
      },
      {
        src: "/images/products/buildora-contractor-requests.jpg",
        alt: "Buildora contractor requests screen with new leads, quoted jobs, and visits by distance",
        label: "Contractor · Requests",
      },
      {
        src: "/images/products/buildora-contractor-nearby.jpg",
        alt: "Buildora contractor nearby screen listing workers and sub-contractors by distance, plus nearby shops",
        label: "Contractor · Nearby",
      },
      {
        src: "/images/products/buildora-worker-today.jpg",
        alt: "Buildora worker home screen with an availability toggle and new job offers by distance",
        label: "Worker · Today",
      },
      {
        src: "/images/products/buildora-worker-nearby.jpg",
        alt: "Buildora worker nearby screen listing contractors who need people and nearby tool and material shops",
        label: "Worker · Nearby",
      },
    ],
    journey: [
      { title: "Concept", body: "Problem, the three user roles, and the GPS-matching model defined." },
      {
        title: "Built & proven",
        body: "Every flow, from posting a job to quoting, comparing, booking and rating, already built and running in production.",
      },
      { title: "Your requirements", body: "Branding, service categories and flows adapted." },
      { title: "Build", body: "Customer, Contractor and Worker apps customised to your brand." },
      { title: "Go to market", body: "Store launch, local pro onboarding and ads." },
    ],
    rebrandScreens: [
      {
        src: "/images/products/buildora-customer-home.jpg",
        alt: "Buildora customer home screen with location, search, and service categories",
        label: "",
      },
      {
        src: "/images/products/buildora-customer-painters.jpg",
        alt: "Buildora painters listing with Individuals and Contractors tabs, ratings, and distance",
        label: "",
      },
      {
        src: "/images/products/buildora-contractor-nearby.jpg",
        alt: "Buildora contractor nearby screen listing workers and sub-contractors by distance, plus nearby shops",
        label: "",
      },
    ],
    features: [
      {
        title: "Three user roles, one platform",
        body: "Homeowners post jobs, contractors run crews and quote on leads, and independent workers take jobs solo — each with their own purpose-built app.",
      },
      {
        title: "GPS-based matching",
        body: "Every pro, job, worker and shop is surfaced by real distance from the user — 1.2 km, 2.4 km, 17 km — not a static directory.",
      },
      {
        title: "Service-provider listing & compare",
        body: "Browse individuals and contractors side-by-side, then compare a shortlist of 3 on price, rating, jobs done and how often they kept to their quoted price.",
      },
      {
        title: "Fast, real quotes",
        body: "Homeowners get 3 real prices back on a job; workers and contractors can accept, quote or pass on a lead with one tap.",
      },
      {
        title: "Trust built into every profile",
        body: "Ratings, verified badges, job history and price-reliability percentages travel with every pro, not just a star rating.",
      },
      {
        title: "Tools, materials & shops",
        body: "Rent a tool, order materials or book a workshop from local shops, without leaving the app.",
      },
    ],
  },
  {
    slug: "nioerp",
    name: "NioERP",
    category: "Enterprise ERP",
    status: "available",
    group: "enterprise",
    summary:
      "A real ERP for manufacturers and multi-plant businesses — stock, purchase, production, sales and cash in one system, with AI forecasting built in rather than bolted on. Already running in production for a multi-plant manufacturer, ready to be configured to your business.",
    tags: ["Manufacturing ERP", "Multi-plant", "AI forecasting", "Real-time control tower", "Cloud & mobile"],
    thumb: {
      src: "/images/products/nioerp/nioerp-laptop-dashboard-mockup.jpg",
      alt: "NioERP dashboard on a laptop screen, showing sales, cash position, stock value and top customers for a multi-plant manufacturer",
    },
    enterprise: {
      tagline: "The whole business in one place.",
      heroImage: {
        src: "/images/products/nioerp/nioerp-laptop-dashboard-mockup.jpg",
        alt: "NioERP dashboard on a laptop screen, showing sales, cash position, stock value and top customers for a multi-plant manufacturer",
      },
      deviceImages: [
        {
          src: "/images/products/nioerp/nioerp-laptop-desk-mockup.jpg",
          alt: "NioERP production orders list open on a laptop on a desk",
          label: "Plan the week from a laptop",
        },
        {
          src: "/images/products/nioerp/nioerp-tablet-mockup.jpg",
          alt: "NioERP production order record open on a tablet",
          label: "Check a job from a tablet on the floor",
        },
        {
          src: "/images/products/nioerp/nioerp-tv-mockup.jpg",
          alt: "NioERP production order record shown on a wall-mounted screen",
          label: "Put the control tower on a shop-floor screen",
        },
      ],
      moduleGroups: [
        {
          title: "Inventory & warehouse",
          modules: ["Inventory management", "Warehouse management", "Stock counts & accuracy tracking"],
        },
        {
          title: "Purchasing & vendors",
          modules: ["Vendor management", "Purchase management", "Supplier on-time-delivery tracking"],
        },
        {
          title: "Manufacturing & quality",
          modules: [
            "Manufacturing management",
            "Bill of materials (BOM)",
            "Work orders & job cards",
            "Quality checking",
            "Manufacturing outsourcing",
          ],
        },
        {
          title: "Sales & invoicing",
          modules: [
            "Sales order management",
            "Sales quotation & estimation",
            "Invoicing & billing",
            "Delivery management",
            "Return & replacement",
          ],
        },
        {
          title: "Projects & teams",
          modules: ["Project management", "Project overheads", "Employee management"],
        },
        {
          title: "AI forecasting & integrations",
          modules: [
            "AI-forecasted delivery dates",
            "Raw-material usage analysis",
            "Production effectiveness via analytical AI",
            "Payment, logistics, ecommerce, mobile & IoT integrations",
          ],
        },
      ],
      screens: [
        {
          src: "/images/products/nioerp/nioerp-dashboard.jpg",
          alt: "NioERP dashboard showing sales, profit margin, cash in bank, stock value and top customers",
          label: "Dashboard",
          caption: "Sales ₹132.4 Cr, cash in bank ₹64.2 Cr, stock value ₹214 Cr and overdue ₹21.4 Cr — the whole business on one screen.",
          section: "Run the business",
          cursorTarget: { x: 1407, y: 79, label: "Share dashboard" },
        },
        {
          src: "/images/products/nioerp/nioerp-control-tower.jpg",
          alt: "NioERP control tower showing output, OEE, on-time delivery and machines running across 4 plants",
          label: "Control tower",
          caption: "Output of 11,450 units today, 77.8% OEE across 4 plants, and a live \"needs a decision\" queue ranked by value at risk.",
          section: "Run the business",
          cursorTarget: { x: 1407, y: 79, label: "Start shift review" },
        },
        {
          src: "/images/products/nioerp/nioerp-stock.jpg",
          alt: "NioERP stock screen showing 18,420 items across 4 plants with a run-out-first list",
          label: "Stock",
          caption: "18,420 items across 4 plants, 98.7% count accuracy, and a \"runs out first\" list so nothing stops a line by surprise.",
          section: "Supply chain",
          cursorTarget: { x: 1410, y: 79, label: "New stock entry" },
        },
        {
          src: "/images/products/nioerp/nioerp-production-board.jpg",
          alt: "NioERP production orders board view with Planned, Released, Running, Quality check and Ready to send columns",
          label: "Production orders — board",
          caption: "64 of 1,284 orders moving through Planned → Released → Running → Quality check → Ready to send, as real job cards.",
          section: "Run production",
          cursorTarget: { x: 1396, y: 78, label: "New order" },
        },
        {
          src: "/images/products/nioerp/nioerp-invoices.jpg",
          alt: "NioERP invoices screen showing amounts to collect, overdue invoices by age, and a collect-first list",
          label: "Invoices",
          caption: "₹96.8 Cr to collect across 218 invoices, aged so you see what's overdue, and a \"collect first\" list with a next action per customer.",
          section: "Sell & collect",
          cursorTarget: { x: 1424, y: 79, label: "New invoice" },
        },
      ],
      screensAspect: "1500/1080",
      screensHeading: {
        eyebrow: "The real product",
        title: "A look at the real interface.",
        subtitle:
          "A handful of real screens, running real data for a multi-plant manufacturer — enough to see the system, not a catalogue of every screen. The 22 modules above are what actually ships.",
        closingNote:
          "These 5 cover dashboard, control tower, supply, production and collections — the other 17 modules (purchasing, BOM, quality, projects, HR, returns and more) run in the same interface.",
      },
      industries: [
        "Manufacturing",
        "MSME",
        "Retail",
        "Textile & garment",
        "Construction",
        "Hospitality",
        "Education",
        "Automobile",
        "Healthcare",
        "Banking",
      ],
      seo: {
        title: "NioERP — Manufacturing ERP Software with Built-In AI Forecasting",
        description:
          "NioERP is a multi-plant manufacturing ERP covering stock, purchase, production, sales and invoicing in one system, with AI-driven forecasting and a real-time control tower. See the real product and what it actually tracks.",
      },
    },
  },
  {
    slug: "niocrm",
    name: "NioCRM",
    category: "Enterprise CRM",
    status: "available",
    group: "enterprise",
    summary:
      "A real CRM for chemical, pharmaceutical and industrial distributors — quotes, orders, samples, pricing and safety compliance in one system, with an AI layer that forecasts, flags risk and reads inbound orders rather than just logging them. Already running in production for a multi-customer chemical distributor, ready to be configured to your business.",
    tags: ["Enterprise CRM", "Chemical & pharma distribution", "AI forecasting", "Safety compliance", "ERP-connected"],
    thumb: {
      src: "/images/products/niocrm/niocrm-laptop-quote-mockup.jpg",
      alt: "NioCRM quote screen on a laptop, showing an AI pricing suggestion and live price, stock, credit and safety-sheet checks",
    },
    enterprise: {
      tagline: "Runs the sales, service and pricing desk — with an AI layer that actually does the analysis.",
      heroImage: {
        src: "/images/products/niocrm/niocrm-laptop-quote-mockup.jpg",
        alt: "NioCRM quote screen on a laptop, showing an AI pricing suggestion and live price, stock, credit and safety-sheet checks",
      },
      deviceImages: [
        {
          src: "/images/products/niocrm/niocrm-tablet-calendar-mockup.jpg",
          alt: "NioCRM calendar open on a tablet, with AI-planned visit notes for the week",
          label: "Plan today's visits from a tablet in the car",
        },
        {
          src: "/images/products/niocrm/niocrm-dual-laptop-forecast-insights-mockup.jpg",
          alt: "NioCRM forecast and insights screens side by side on two laptops",
          label: "Check the forecast and the risk list side by side",
        },
        {
          src: "/images/products/niocrm/niocrm-wall-tv-team-report-mockup.jpg",
          alt: "NioCRM team report shown on a wall-mounted screen in an office",
          label: "Put the team's numbers on the office screen",
        },
      ],
      moduleGroups: [
        {
          title: "Sales & Pipeline",
          modules: [
            "Lead and prospect capture",
            "Quote builder with pack sizes, pricing and margin checks",
            "One-click quote-to-order conversion",
            "Customer credit limits and payment terms enforced automatically",
            "Sample requests tracked through to the order they convert",
          ],
        },
        {
          title: "AI",
          modules: [
            "Assistant — ask a question in plain language, get a ranked, sourced answer",
            "Sales, stock and team forecasting",
            "Automatic risk and opportunity detection across customers, prices and quotes",
            "Order reader — turns emailed purchase orders into checked draft orders",
          ],
        },
        {
          title: "Catalogue & Compliance",
          modules: [
            "Product and stock catalogue with live availability",
            "Safety data sheets sent automatically with every relevant quote",
            "Hazard classification and transport codes on every order",
            "Certificate and test-result tracking per batch",
          ],
        },
        {
          title: "Operations",
          modules: [
            "Sales, team and customer reporting",
            "Calendar and visit planning",
            "Notifications and task queues",
            "Customer activity history and contacts",
          ],
        },
        {
          title: "Security & Settings",
          modules: [
            "Role-based access control",
            "Price-rule governance and approval thresholds",
            "Audit trail on every price and credit override",
            "Two-way ERP connection for stock, customers, orders and invoices",
          ],
        },
      ],
      screens: [
        {
          src: "/images/products/niocrm/niocrm-home.jpg",
          alt: "NioCRM home dashboard showing booked sales, open quotes, late payments and an AI suggestion to call a customer first",
          label: "Home",
          caption: "38% of the month's $310,000 target booked, $41,586 in open quotes, and an AI suggestion naming the one call worth making first.",
          section: "Run the desk",
          cursorTarget: { x: 1292, y: 112, label: "New quote" },
          nativeWidth: 1364,
          nativeHeight: 1500,
        },
        {
          src: "/images/products/niocrm/niocrm-customer.jpg",
          alt: "NioCRM customer record for Halden Coatings, showing sales, credit, an AI suggestion and products bought",
          label: "Customer",
          caption: "A single customer's full picture — $1,135,770 sold in 2026, credit $12,400 over limit, and an AI suggestion on exactly what to ask for on the next call.",
          section: "Sales & Pipeline",
        },
        {
          src: "/images/products/niocrm/niocrm-quote.jpg",
          alt: "NioCRM quote Q-2051 with an AI pricing suggestion and checks for price, stock, credit and safety sheets",
          label: "Quote",
          caption: "Quote Q-2051 at $21,276, with an AI pricing suggestion that adds $288 in profit without needing approval, and live checks on margin, stock, credit and safety sheets.",
          section: "Sales & Pipeline",
          cursorTarget: { x: 1340, y: 315, label: "Use $1.05" },
          nativeWidth: 1440,
          nativeHeight: 1088,
        },
        {
          src: "/images/products/niocrm/niocrm-orders.jpg",
          alt: "NioCRM orders screen showing 5 orders this month with AI checks on delivery and an order held for credit",
          label: "Orders",
          caption: "5 orders worth $118,000 this month, one held for credit, with AI flagging what ships on time and what needs a person.",
          section: "Operations",
          cursorTarget: { x: 1364, y: 112, label: "New quote" },
          nativeWidth: 1440,
          nativeHeight: 987,
        },
        {
          src: "/images/products/niocrm/niocrm-safety-documents.jpg",
          alt: "NioCRM safety documents screen with CAS numbers, transport classes and an AI check on an out-of-date sheet",
          label: "Safety documents",
          caption: "Real hazard data — CAS numbers, transport classes and renewal dates for every product, with AI catching an out-of-date sheet before a customer does.",
          section: "Catalogue & Compliance",
          cursorTarget: { x: 1344, y: 112, label: "Send documents" },
          nativeWidth: 1440,
          nativeHeight: 1254,
        },
        {
          src: "/images/products/niocrm/niocrm-products-stock.jpg",
          alt: "NioCRM products and stock screen showing 7 products, 3 running low, with AI predicting run-out dates",
          label: "Products and stock",
          caption: "7 products, 3 running low, with AI predicting exactly which day each one runs out.",
          section: "Catalogue & Compliance",
          cursorTarget: { x: 1364, y: 112, label: "New quote" },
          nativeWidth: 1440,
          nativeHeight: 973,
        },
        {
          src: "/images/products/niocrm/niocrm-reports.jpg",
          alt: "NioCRM reports screen showing sales in 2026, quotes won, and AI explaining why quotes were lost",
          label: "Reports",
          caption: "$2,837,100 sold in 2026 across 5 customers, 64% of quotes won, and AI explaining why the other 36% were lost.",
          section: "Operations",
          nativeWidth: 1440,
          nativeHeight: 1405,
        },
        {
          src: "/images/products/niocrm/niocrm-settings-erp-connection.jpg",
          alt: "NioCRM settings screen showing a live ERP connection and an AI suggestion catching a duplicate customer record",
          label: "Settings",
          caption: "A live, two-way link to the ERP — 1,284 records updated since midnight, with AI catching a duplicate customer record before it causes a pricing mistake.",
          section: "Security & Settings",
          nativeWidth: 1440,
          nativeHeight: 976,
        },
      ],
      screensAspect: "1440/1150",
      screensHeading: {
        eyebrow: "The real product",
        title: "A look at the real interface.",
        subtitle: "A handful of real screens, running real data for a chemical distributor — enough to see the system, not a catalogue of every screen. The 22 modules above are what actually ships.",
        closingNote: "These 8 cover the sales desk, orders, catalogue, compliance and reporting — the AI layer behind all of them gets its own look just below.",
      },
      aiHighlight: {
        eyebrow: "The AI layer",
        title: "An AI that actually runs the desk, not a chatbot bolted on the side.",
        subtitle: "Every screen above already has it working quietly in the background — these four are where it does its clearest work.",
        screens: [
          {
            src: "/images/products/niocrm/niocrm-ai-assistant.jpg",
            alt: "NioCRM AI Assistant answering \"who should I call today\" with 3 ranked customers and a what-it-can-and-cannot-do panel",
            label: "Assistant",
            caption: "Ask \"who should I call today, and why\" — the Assistant answers with 3 ranked customers worth $67,600 this month, each with its reason and a one-click action.",
            section: "AI",
          },
          {
            src: "/images/products/niocrm/niocrm-ai-forecast.jpg",
            alt: "NioCRM AI sales forecast showing expected sales and the specific quotes and orders that close the gap to target",
            label: "Forecast",
            caption: "Expects $750,000 in the next 3 months, 22% more than last year, and lists the exact quotes and orders that close the gap to target.",
            section: "AI",
          },
          {
            src: "/images/products/niocrm/niocrm-ai-insights.jpg",
            alt: "NioCRM AI insights screen flagging at-risk sales, under-market prices and quote win probability",
            label: "Insights",
            caption: "Flags $412,600 in yearly sales at high risk from one customer, 3 prices running below market, and the real reason behind each — checked again every morning.",
            section: "AI",
          },
          {
            src: "/images/products/niocrm/niocrm-ai-order-reader.jpg",
            alt: "NioCRM AI order reader turning an emailed purchase order into a draft order, flagging a price mismatch",
            label: "Order reader",
            caption: "Turns an emailed purchase order into a checked draft order in seconds — and catches when a customer's $0.29/lb doesn't match their agreed $0.30/lb, before anything ships.",
            section: "AI",
          },
        ],
        capabilities: [
          { label: "Read your data", allowed: true, detail: "Only the customers you can already see." },
          { label: "Draft emails and quotes", allowed: true, detail: "You read them before they go out." },
          { label: "Send, order or change prices", allowed: false, detail: "A person always does this." },
        ],
      },
      industries: [
        "Chemical distribution",
        "Pharmaceutical & life-sciences distribution",
        "Industrial & specialty chemicals",
        "Agrochemicals",
        "Paints, coatings & resins",
        "Building materials",
        "Food & beverage ingredients",
        "Manufacturing",
        "Wholesale distribution",
        "Field service & equipment dealers",
      ],
      seo: {
        title: "NioCRM — Enterprise CRM for Chemical & Pharma Distribution",
        description:
          "NioCRM is an enterprise CRM for chemical, pharmaceutical and industrial distributors — quotes, orders, samples, safety compliance and pricing in one system, with an AI layer that forecasts, flags risk and reads inbound orders. See the real product.",
      },
    },
  },
];

/** Shared FAQ for every MVP-Ready product page. */
export const mvpFaq: { question: string; answer: string }[] = [
  {
    question: "How fast can we launch from an MVP-Ready concept?",
    answer:
      "Because the product is already built and proven in production, most launches move from kick-off to store submission in weeks rather than months. Exact timing depends on how much you customise.",
  },
  {
    question: "Can the concept be re-branded and customised?",
    answer:
      "Yes — your logo, colours, content and feature set are customised to your brand. The underlying product stays the same proven, live codebase; everything you see and touch becomes yours.",
  },
  {
    question: "Which platforms are supported?",
    answer:
      "Every concept ships as a single cross-platform codebase for iOS and Android. A web app or admin portal can be added where the concept already includes one.",
  },
  {
    question: "What do you need from us to start?",
    answer:
      "Your brand assets — logo, colours and any existing content — plus a short call to confirm which features to keep, change or drop. We handle the rest.",
  },
  {
    question: "Do you help with go-to-market?",
    answer:
      "Yes — app store listings, launch assets and onboarding support are included, the same as with any product we launch for you.",
  },
  {
    question: "Who owns the final product?",
    answer: "You do. Once it's built and launched, the app, its source code and everything in it belong to you outright.",
  },
];

export function productHref(slug: string): string {
  return `/products/${slug}`;
}

/** All filter tabs a product should surface under — `status` plus any `additionalStatuses`. */
export function productStatuses(product: Product): ProductStatus[] {
  return [product.status, ...(product.additionalStatuses ?? [])];
}

const statusLabels: Record<ProductStatus, string> = {
  "mvp-ready": "MVP-Ready",
  live: "Live",
  available: "Available",
};

/** Badge text for a product's card/detail page, e.g. "MVP-Ready" or "MVP-Ready · Live". */
export function productStatusLabel(product: Product): string {
  return productStatuses(product)
    .map((status) => statusLabels[status])
    .join(" · ");
}

export function productBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Other MVP-Ready concepts to cross-link from a product's own page, excluding itself and any enterprise products. */
export function otherProducts(slug: string): Product[] {
  return products.filter((p) => p.slug !== slug && productGroup(p) === "mvp");
}
