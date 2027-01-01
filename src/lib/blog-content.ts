/** Copy and posts for /blog and /blog/[slug] (Figma 935-4663 and 935-5114). */

export const blogHero = {
  title: "Expert Insights.",
  intro: "From design principles to technical optimizations—everything you need for digital success.",
  lead: "Expert insights on web design, branding, and digital strategy to help your business stand out.",
};

export const blogLabels = {
  search: "search...",
  category: "category",
  allCategories: "All categories",
  related: "Related blogs",
  empty: "No posts match that search yet.",
  readPost: "Read post",
};

export type PostCategoryId = "design" | "development" | "strategy";

export const postCategories: { id: PostCategoryId; label: string }[] = [
  { id: "design", label: "Design" },
  { id: "development", label: "Development" },
  { id: "strategy", label: "Strategy" },
];

/**
 * Article body as typed blocks rather than a markdown string.
 *
 * This keeps the repo dependency-free and consistent with `projects.ts`, and
 * renders the exact structures the design uses — h2, h3, paragraphs, lists.
 * If posts start being written by someone who does not work in the codebase,
 * migrate to MDX: the block union maps onto it cleanly. See NOTES.md.
 */
export type Block =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  /** Shorter <title>-tag variant for posts whose full title overflows ~60 chars once " | Adpedia Neo" is appended. Falls back to `title` when unset. */
  seoTitle?: string;
  excerpt: string;
  category: PostCategoryId;
  /** ISO date — formatted for display at render time. */
  date: string;
  cover: { src: string; alt: string };
  author?: { name: string; role: string };
  /** Standfirst under the title. */
  lead?: string;
  /** Empty until the article is written; the page renders what exists. */
  body: Block[];
  featured?: boolean;
};

/** Declared in authoring order; `posts` below is the display-ready, date-sorted view. */
const postsData: Post[] = [
  {
    slug: "web-development-meets-ai",
    title: "Web Development Meets AI: Building Smarter Digital Experiences",
    seoTitle: "Web Development Meets AI: What's Changing",
    excerpt:
      "How artificial intelligence is reshaping the way websites are built, experienced, and improved.",
    category: "development",
    date: "2026-01-22",
    cover: {
      src: "/images/blog/ai-web-development.jpg",
      alt: "Abstract visual representing AI-assisted web development",
    },
    author: { name: "Rohan Dev", role: "Client Success Manager" },
    lead: "Most articles about AI in web development list the same five bullet points — chatbots, personalization, faster coding. Here's what we've actually noticed building with these tools day to day: some of it lives up to the hype, and some of it is still slower than doing it by hand.",
    featured: true,
    body: [
      { type: "heading", level: 2, text: "Where AI Genuinely Speeds Up Development" },
      {
        type: "paragraph",
        text: "Code-completion tools have changed the boring parts of the job — boilerplate, repetitive component structures, first-draft test cases. The gain isn't that AI writes better code than a senior developer; it's that it removes the friction of writing code a developer already knows how to write. That time goes back into the parts that actually need a person: architecture decisions, edge cases, the interface details a generated component always gets slightly wrong.",
      },
      { type: "heading", level: 2, text: "Where It Still Falls Short" },
      {
        type: "paragraph",
        text: "The same tools struggle with anything that depends on context outside the file they're looking at — a design system's actual conventions, a legacy API's undocumented quirks, the reason a piece of business logic exists in the first place. We've seen AI-generated code that's syntactically perfect and functionally wrong, because it optimised for the pattern it was trained on rather than the constraint that was actually in play. Treating AI output as a first draft, not a finished feature, is the difference between it saving time and costing it.",
      },
      { type: "heading", level: 2, text: "Personalisation Without the Uncanny Valley" },
      {
        type: "paragraph",
        text: "Recommendation engines and adaptive interfaces are real and useful, but the failure mode is obvious the moment a user notices they're being profiled. The sites that get this right personalise the small, useful things — remembering a filter, surfacing a relevant product — rather than trying to make the site feel like it \"knows\" the user. Subtlety is the actual hard part, not the machine learning.",
      },
      { type: "heading", level: 2, text: "Where We're Actually Using It on Client Projects" },
      {
        type: "list",
        items: [
          "Search and content discovery, where relevance genuinely improves the experience instead of just adding a feature",
          "Internal tooling that summarises or triages content, where speed matters more than polish",
          "Automated testing, where AI catches regressions a manual pass would miss",
          "Accessibility auditing, flagging issues before they reach a real user",
        ],
      },
      { type: "heading", level: 2, text: "What We'd Tell a Client Considering This" },
      {
        type: "paragraph",
        text: "Don't build \"an AI feature\" because the roadmap has a slot for one. Start with a workflow that's genuinely slow or error-prone today, and ask whether a model actually improves it — sometimes the honest answer is a better search index or a simpler form, not a chatbot. The projects that work are the ones where AI solves a real bottleneck, not the ones decorating a product with a feature that reads well in a pitch deck.",
      },
      { type: "heading", level: 2, text: "The Short Version" },
      {
        type: "paragraph",
        text: "AI in web development isn't one trend — it's several unrelated capabilities (code generation, personalisation, search, automation) that happen to share a name. Some of them will change how you build software. Others are still better solved the old way. Knowing which is which, for your specific product, is most of the actual work.",
      },
    ],
  },
  {
    slug: "mvp-ready-products-launch-your-app-fast",
    title: "MVP-Ready Products: Launch Your App Fast With an Already-Built Foundation",
    seoTitle: "MVP-Ready Products: Launch Your App Fast",
    excerpt:
      "Why starting from an already-built, proven app — not a blank canvas — is the fastest, lowest-risk way to launch your product, and how to tell if it fits your business.",
    category: "strategy",
    date: "2026-12-15",
    cover: {
      src: "/images/blog/mvp-ready-launch.png",
      alt: "A diagram of scattered app-screen blocks in the lower corner connected by a rising line to a single bold highlighted block, representing an already-built product customised and launched fast",
    },
    author: { name: "Karthik Iyer", role: "Product Strategy Lead" },
    lead: "Every founder we talk to wants the same two things: launch fast, and launch something real. Usually those pull against each other — fast means cutting corners, real means months of development. MVP-Ready products exist to break that trade-off: instead of building your app from a blank canvas, you start from one we've already built, already launched for other clients, and already proven in production, then customise it to your brand and requirements. Here's what that actually changes, and when it's the right call.",
    featured: false,
    body: [
      { type: "heading", level: 2, text: "This Is Not the Same \"MVP\" You've Heard Of" },
      {
        type: "paragraph",
        text: "Worth separating these up front, because the terms sound alike and mean opposite things. A traditional MVP is something you build from scratch, narrow on purpose, to test a single assumption about an idea nobody has validated yet — we've written about why that version should stay small and rough around the edges by design. An MVP-Ready product is the other direction entirely: a full, working application we've already built and launched for a client, with the proven flows, the real screens and the production-tested logic already done. You're not testing whether the idea works — you're customising something that's already working, for your brand.",
      },
      { type: "heading", level: 2, text: "Why \"Building From Scratch\" Is the Slow, Expensive Default" },
      {
        type: "paragraph",
        text: "Most app timelines aren't slow because any single step is hard — they're slow because of everything that has to happen before a single customer-facing screen exists: discovery, information architecture, a design system built from nothing, backend architecture decisions made and then re-made once real constraints surface. None of that is wasted work, but all of it is work your competitors with an MVP-Ready head start simply skip. When the foundation — the core flows, the data model, the edge cases a team only learns about after a few months in production — already exists and already works, what's left is the part that actually makes the product yours: your brand, your content, your specific business rules.",
      },
      { type: "heading", level: 2, text: "Already Built Doesn't Mean Generic" },
      {
        type: "paragraph",
        text: "The reasonable worry here is ending up with a reskinned template that feels like everyone else's app. That's a fair concern about white-label software in general, and it's exactly what customisation is meant to prevent. Your logo, colours and content go into the same proven screens so the product reads as yours from the first screenshot, and the features, flows and integrations get adapted to your specific business rather than left as-is. The underlying product stays the same proven, live codebase — what changes is everything a customer actually experiences as \"your app,\" not a theoretical architecture diagram they'll never see.",
      },
      { type: "heading", level: 2, text: "What Actually Happens During Customisation" },
      {
        type: "paragraph",
        text: "Four things, roughly in order: your brand and content replace the placeholder brand throughout every screen; the features and flows get adapted to match your specific rules — pricing, categories, the exact steps your business actually needs, not a generic approximation of them; the backend and admin tooling get configured around your operational reality, from payments to who can see what; and the whole thing goes through the same store-submission and go-to-market steps as any app we launch, because being MVP-Ready shortens the build, not the quality bar.",
      },
      { type: "heading", level: 2, text: "Where This Fits Best" },
      {
        type: "list",
        items: [
          "You know the category you're entering — food delivery, music streaming, a social app — and need a credible version live fast, not a slow exploration of whether the category works at all",
          "Speed to market matters more than a fully bespoke architecture, because a competitor or a seasonal window won't wait for a from-scratch build",
          "Your differentiation is your brand, content, audience or go-to-market — not a feature nobody has ever built before",
          "You want to see your own brand in a real, working product before committing a full custom-build budget to it",
        ],
      },
      { type: "heading", level: 2, text: "Where a From-Scratch Build Is Still the Right Call" },
      {
        type: "paragraph",
        text: "If the whole point of your product is a workflow or an interaction nobody has built before, starting from an existing app works against you — you'd spend more time working around a foundation that doesn't fit than building the right one from zero. MVP-Ready makes the most sense when the category itself is proven and the differentiation is everything layered on top of it: your brand, your content, your market. When the product's core bet is the novel part, that's a from-scratch build and, usually, a narrow traditional MVP first.",
      },
      { type: "heading", level: 2, text: "What to Ask Before You Commit to an MVP-Ready Build" },
      {
        type: "list",
        items: [
          "Is the category genuinely proven, or is the hard part of my idea the exact thing an existing product doesn't do?",
          "Can I picture my own brand and content in the screens I've been shown, or am I hoping it'll look different once it's \"customised\"?",
          "Does the team own the product end to end, including the backend, so customisation isn't limited to a theme layer?",
          "What's actually included in go-to-market — store listing, admin training, launch support — versus left for me to figure out after handover?",
          "Who owns the final product once it ships under my brand?",
        ],
      },
      { type: "heading", level: 2, text: "The Short Version" },
      {
        type: "paragraph",
        text: "An MVP-Ready product trades the slowest, least differentiated part of building an app — the proven foundation — for speed, and spends the time you save on the part that actually matters to your customers: your brand, your content, your specific business. It's not a shortcut that cuts corners; it's a different starting point for the same quality bar. If your category is proven and speed matters, start from something that already works. If your idea's whole bet is something nobody's built yet, that's still a from-scratch build.",
      },
    ],
  },
  {
    slug: "dark-patterns-in-ux-design",
    title: "Dark Patterns in UX Design: Where Persuasion Turns Manipulative",
    seoTitle: "Dark Patterns in UX Design Explained",
    excerpt:
      "The line between persuasive design and manipulation, the patterns that cross it most often, and why ethical UX is the better business decision.",
    category: "design",
    date: "2026-08-12",
    cover: {
      src: "/images/blog/dark-patterns-ux.png",
      alt: "Grid of dark UI tiles with two highlighted in accent purple, standing out from the rest",
    },
    author: { name: "Priya Nair", role: "Lead UI/UX Designer" },
    lead: "Dark patterns aren't a design mistake — they're a design decision. Somewhere in every checkout flow that hides its fees or subscription that resists cancellation, someone chose conversion over honesty. Here's what that choice actually costs, and where the line sits.",
    body: [
      { type: "heading", level: 2, text: "What Actually Counts as a Dark Pattern" },
      {
        type: "paragraph",
        text: "Persuasive design and deceptive design get lumped together constantly, and they aren't the same thing. A well-placed testimonial or a genuinely limited launch discount is persuasion — it gives someone a real reason to act. A dark pattern is different: it steers someone toward an outcome they wouldn't choose if they had the full picture, and it usually works by hiding information, adding friction selectively, or borrowing urgency that isn't real. The test we use internally is simple: if the user noticed exactly what the interface just did, would they feel tricked? If yes, it doesn't ship, no matter what it does for the conversion number.",
      },
      { type: "heading", level: 2, text: "The Patterns We See Most Often" },
      {
        type: "paragraph",
        text: "A few of these show up in almost every audit we run, across industries that have nothing else in common:",
      },
      {
        type: "list",
        items: [
          "Confirmshaming — guilt-tripping the decline option instead of just offering it (\"No thanks, I don't want to save money\")",
          "Roach motel — a one-click signup paired with a cancellation flow that requires a phone call, a support ticket, or five extra screens",
          "Drip pricing — the real total only appears on the last step of checkout, after delivery fees, service charges, and taxes get added one at a time",
          "Forced continuity — a free trial that converts to a paid plan silently, with no reminder email before the first charge",
          "Pre-checked boxes — marketing consent or add-ons opted in by default, so declining takes active effort instead of being the neutral choice",
          "Fake urgency — countdown timers that reset on refresh, or \"12 people are viewing this\" counters with no real data behind them",
        ],
      },
      { type: "heading", level: 2, text: "Why They Work Short-Term and Fail Long-Term" },
      {
        type: "paragraph",
        text: "Dark patterns exploit the fact that most interface decisions get made fast and without much thought — that's exactly the moment they're designed for. Judged by a single session's conversion rate, they often work. Judged by anything longer, they don't: churn goes up once the trick is noticed, support tickets and refund disputes climb, and the brand takes the kind of reputational hit that's expensive to undo. It's not just a reputational risk anymore either — the FTC's 2022 enforcement report specifically targeted dark patterns in subscription cancellation flows, and the EU's Digital Services Act now prohibits manipulative interface design outright. What used to be a UX ethics debate is increasingly a compliance question with real penalties attached.",
      },
      { type: "heading", level: 2, text: "How We Draw the Line on Our Own Projects" },
      {
        type: "paragraph",
        text: "A cancellation flow should never take more steps than the signup flow that created the account — if signing up is one click, cancelling doesn't get to be four. A trial that's about to convert to paid gets an email before the charge, not after. Required fields look required; nothing is disguised as decorative to sneak past attention. None of this is about being nice for its own sake — it's that support tickets, chargebacks, and churn cost more than the extra conversion points a dark pattern buys, and we'd rather build something a client isn't quietly worried will get them a regulator's letter.",
      },
      { type: "heading", level: 2, text: "A Practical Checklist Before You Ship" },
      {
        type: "list",
        items: [
          "Can the user complete the \"no\" path in exactly as many steps as the \"yes\" path?",
          "Is every fee visible before the final step, not revealed there?",
          "Does cancelling take the same number of steps as signing up?",
          "Would the copy still make sense with the urgency or guilt language removed?",
          "Are opt-ins actually opt-in, rather than a pre-checked default?",
        ],
      },
      { type: "heading", level: 2, text: "The Short Version" },
      {
        type: "paragraph",
        text: "Ethical UX isn't a constraint on good design — it's a bet that trust compounds and deception doesn't. The interfaces that hold up over years are the ones that were honest on day one, not the ones that squeezed out an extra half-point of conversion by hiding what they were actually asking for.",
      },
    ],
  },
  {
    slug: "ai-agents-transforming-healthcare",
    title: "How AI Agents Are Transforming Healthcare and Improving Patient Outcomes",
    seoTitle: "AI Agents in Healthcare: Patient Outcomes",
    excerpt:
      "How AI agents actually change clinical workflows, where they genuinely help patient outcomes, and where human judgment still has to stay in the loop.",
    category: "strategy",
    date: "2026-08-17",
    cover: {
      src: "/images/blog/ai-agents-healthcare.jpg",
      alt: "A network of connected nodes on black, five highlighted in accent purple, representing coordinated AI agents",
    },
    author: { name: "Anand Menon", role: "AI & Data Science Lead" },
    lead: "Most \"AI in healthcare\" coverage still means a chatbot answering symptom questions. Agents are a different thing: software that takes a multi-step action across real systems — pulling a chart, cross-checking a drug list, drafting a note — instead of just answering one question and stopping. That distinction is where the actual patient-outcome case lives.",
    body: [
      { type: "heading", level: 2, text: "What \"Agent\" Actually Means in a Clinical Setting" },
      {
        type: "paragraph",
        text: "A chatbot answers a question. An agent completes a task that spans several steps and several systems on its own — checking a patient's history, cross-referencing it against a new prescription, flagging a conflict, and drafting the note that explains why, all before a clinician looks at it. The difference matters because the failure modes are different too: a chatbot that gets a fact wrong gives a bad answer, but an agent that acts on a wrong assumption can carry that error through several downstream steps before anyone notices. That's the real reason healthcare has been slower to adopt agentic AI than, say, retail or logistics — not caution for its own sake, but a correctly higher bar for what \"good enough\" means when the output touches a chart.",
      },
      { type: "heading", level: 2, text: "Where Agents Are Already Producing Real Outcomes" },
      {
        type: "paragraph",
        text: "The deployments that are actually working share a common shape: narrow scope, a clear point where a clinician reviews the output, and a task that was genuinely eating clinical time before automation touched it.",
      },
      {
        type: "list",
        items: [
          "Ambient documentation — an agent listens to a visit and drafts the clinical note, so the clinician edits and signs instead of typing from scratch after hours",
          "Intake and triage — symptom and history intake structured and prioritized before a clinician sees the patient, so the most urgent cases surface first",
          "Prior authorization and claims — the paperwork that used to take a staff member 20 minutes per request, filled and submitted correctly the first time",
          "Medication cross-checks — a full interaction check against a patient's actual current prescriptions, not just the one being written",
          "Remote monitoring — an agent watching a continuous stream of vitals or wearable data that only escalates when a pattern is genuinely abnormal, instead of alarm-fatiguing a nurse with every blip",
        ],
      },
      { type: "heading", level: 2, text: "The Outcome Case, Not Just the Efficiency Case" },
      {
        type: "paragraph",
        text: "It's easy to justify this purely on hours saved, but the outcome case is the stronger one. A clinician who isn't spending forty minutes a day on notes has more attention left for the patient in front of them. A triage system that surfaces the urgent case first means intervention happens sooner, not after a queue. A medication check that catches an interaction a busy shift might have missed prevents an adverse event, not just a delay. None of that shows up as a productivity metric — it shows up as fewer things going wrong.",
      },
      { type: "heading", level: 2, text: "Where Human Judgment Still Has to Stay in the Loop" },
      {
        type: "paragraph",
        text: "Every deployment worth trusting has a clinician reviewing the agent's output before it reaches a patient or becomes part of the permanent record — the agent drafts and flags, it doesn't decide. That's not overcaution; a model that's right 98% of the time is still wrong often enough to matter when the output is a diagnosis note or a medication change. There's a regulatory dimension too: anything that functions as clinical decision support usually needs to be built and documented with an actual approval pathway in mind (FDA clearance in the US, equivalent frameworks elsewhere), and patient data has to move through the same access controls and audit requirements as the rest of the clinical record — not a separate, looser pipeline because it's \"just the AI system.\"",
      },
      { type: "heading", level: 2, text: "What We Check Before Building One" },
      {
        type: "list",
        items: [
          "Is there a licensed clinician who reviews every output before it reaches a patient or a chart?",
          "Does the system log a complete, reviewable audit trail of what the agent did and why?",
          "Is patient data handled under the same access controls as the rest of the clinical record?",
          "Can the agent explain the reason it flagged something, not just that it flagged it?",
          "Does the task the agent is automating actually eat real clinical time today, or is this AI for its own sake?",
        ],
      },
      { type: "heading", level: 2, text: "The Short Version" },
      {
        type: "paragraph",
        text: "AI agents earn a place in healthcare by removing the repetitive burden that pulls attention away from patients, and by catching the pattern a busy shift can miss — not by replacing clinical judgment. The systems worth building are the ones a clinician would actually trust enough to leave turned on.",
      },
    ],
  },
  {
    slug: "conversational-ai-how-chatbots-understand-language",
    title: "Conversational AI: How Chatbots and Virtual Assistants Understand Language",
    seoTitle: "How Chatbots Understand Language",
    excerpt:
      "How tokenization, embeddings, and attention actually let a chatbot follow a conversation, and where that process still breaks down.",
    category: "development",
    date: "2026-08-18",
    cover: {
      src: "/images/blog/conversational-ai.png",
      alt: "Rows of variable-width bars resembling tokenized text, several highlighted in accent purple",
    },
    author: { name: "Divya Krishnan", role: "AI & Data Science Engineer" },
    lead: "\"Understand\" is doing a lot of work in that sentence. A chatbot doesn't read your message the way a person does — it breaks it into pieces, converts those pieces into numbers, and predicts what should come next based on patterns learned from an enormous amount of text. That process is genuinely clever. It is not comprehension, and the difference matters for what you should trust it to do.",
    body: [
      { type: "heading", level: 2, text: "It Starts by Breaking Your Sentence Apart" },
      {
        type: "paragraph",
        text: "Before a model can do anything with \"what's my order status,\" it splits that sentence into tokens — not always whole words, often word fragments, so \"status\" might become two or three pieces the model has seen thousands of times across its training data. Every token gets mapped to a vector: a long list of numbers that encodes how that piece of text tends to relate to others. Words that show up in similar contexts end up with similar vectors, which is why a model can treat \"cancel\" and \"refund\" as related concepts without ever being told they're related — it picked that up from how often those words appeared near each other across everything it read.",
      },
      { type: "heading", level: 2, text: "Attention Is Why It Remembers What You Said Three Messages Ago" },
      {
        type: "paragraph",
        text: "The mechanism that actually makes modern chatbots feel coherent across a conversation is attention — at each step, the model weighs every earlier token to decide which ones matter most for predicting the next one. That's how a reply can correctly reference something you mentioned several turns back: the model isn't \"remembering\" in the way a person does, it's re-weighing the entire visible conversation every single time it generates a new token. That also explains the limits: once a conversation runs past the model's context window, the earliest parts genuinely fall out of view, and it will confidently continue as though they were never said.",
      },
      { type: "heading", level: 2, text: "Two Different Tools Get Called \"Chatbots\"" },
      {
        type: "paragraph",
        text: "It's worth separating two approaches that get lumped under the same word, because the right choice depends entirely on the task:",
      },
      {
        type: "list",
        items: [
          "Intent classification — the message gets matched against a fixed set of known intents (\"check order status,\" \"reset password\"), each routed to a specific, predictable action. Narrow, boring, and reliable — the right tool for a structured, high-volume support flow.",
          "Generative response — the model produces open-ended text token by token, which handles genuinely novel questions well but is harder to constrain, because there's no fixed list of \"allowed\" answers to fall back on.",
        ],
      },
      {
        type: "paragraph",
        text: "Most systems worth building are a mix: intent classification for the handful of tasks that happen constantly and need to be exact, a generative layer for everything that doesn't fit a known pattern.",
      },
      { type: "heading", level: 2, text: "Where the Illusion of Understanding Breaks" },
      {
        type: "paragraph",
        text: "Fluency and accuracy are separate properties, and a model that's confidently wrong reads exactly the same as one that's confidently right — that's the core of the hallucination problem. Ambiguous or very short input (\"cancel it\" with no earlier context) forces the model to guess at what \"it\" refers to, and it will guess smoothly rather than ask for clarification unless it's specifically built to. And because the model has no persistent memory outside its context window, a long conversation can drift: it isn't tracking state the way a form or a database would, it's re-deriving its best guess from whatever text is currently in view.",
      },
      { type: "heading", level: 2, text: "What We Actually Build Around That" },
      {
        type: "paragraph",
        text: "We ground answers in real data instead of trusting the model's training knowledge alone — retrieving the actual order record or policy document and having the model summarize that, not recall it from memory. High-stakes actions (refunds, account changes) go through explicit confirmation steps or a rules layer, not a generative reply alone. And every conversation gets logged in a way a human can review, because the failure mode that matters isn't the assistant sounding robotic — it's the assistant sounding confident while being wrong, unnoticed.",
      },
      { type: "heading", level: 2, text: "The Short Version" },
      {
        type: "paragraph",
        text: "A chatbot is a very capable pattern-matcher operating at enormous scale, not a system that comprehends what you're asking. Built with that distinction in mind — grounded in real data, scoped to what it can actually get right, reviewed rather than trusted blindly — it's a genuinely useful tool. Built on the assumption that it \"understands,\" it's a liability wearing a friendly interface.",
      },
    ],
  },
  {
    slug: "myths-about-developing-your-startups-mvp",
    title: "Myths About Developing Your Startup's MVP",
    seoTitle: "MVP Myths Every Startup Believes",
    excerpt:
      "Why 'cheaper,' 'rougher,' and 'build it all so we're ready to scale' are the three ideas about MVPs that waste the most founder runway.",
    category: "strategy",
    date: "2026-08-18",
    cover: {
      src: "/images/blog/mvp-myths.png",
      alt: "A pyramid of stacked outlined rectangles narrowing to one solid filled block at the top, representing a small validated core beneath a larger hollow scope",
    },
    author: { name: "Karthik Iyer", role: "Product Strategy Lead" },
    lead: "Most founders who tell us their MVP \"failed\" didn't actually test anything — they built a smaller, buggier version of their full product and were surprised when a small, buggy product didn't convert. An MVP isn't a discount version of the real thing. It's a specific question, built just far enough to get a real answer. Here's what gets that confused most often.",
    body: [
      { type: "heading", level: 2, text: "Myth: MVP Means \"Fewer Features, Same Product\"" },
      {
        type: "paragraph",
        text: "The most common failure mode is treating the MVP as the full product with items removed from a checklist — same number of user flows, same ambition, just thinner. That isn't minimal, it's incomplete, and users can tell the difference. A real MVP starts from the other direction: pick the one assumption your business actually depends on — that people will pay for this, that this workflow saves real time, that this audience wants it at all — and build only enough to test that assumption honestly. Everything else, including features you're confident about, waits. The scope question isn't \"what can we cut,\" it's \"what's the smallest thing that would prove or kill this idea.\"",
      },
      { type: "heading", level: 2, text: "Myth: It's Supposed to Look Rough" },
      {
        type: "paragraph",
        text: "\"Minimal\" gets read as permission to skip design and usability, and that reasoning backfires specifically because of what an MVP is for. You're not asking people to tolerate a rough interface out of goodwill — you're trying to measure whether they'd actually use and pay for this, and a confusing flow or a broken-feeling interaction contaminates that measurement. A user who bounces because the checkout looked untrustworthy isn't telling you your idea is wrong; they're telling you your prototype looked unfinished, which is a different and much less useful signal. Minimal scope and careless execution are not the same decision — you can and should ship a narrow MVP that still feels considered.",
      },
      { type: "heading", level: 2, text: "Myth: Build for Scale Now So You Don't Have to Rebuild Later" },
      {
        type: "paragraph",
        text: "We get asked to architect for a million users before there's a validated reason to expect a thousand. That instinct is understandable and almost always wrong at MVP stage — infrastructure sized for hypothetical scale is budget and calendar time spent on a problem you don't have yet, taken directly from the budget and time you need to find out if you have a product at all. The teams that scale smoothly aren't the ones who over-built early; they're the ones who kept the early system simple enough to move fast, then rebuilt the specific piece that actually hit a real limit, with real usage data telling them exactly what to fix.",
      },
      { type: "heading", level: 2, text: "Myth: More Features Give You a Better Read on the Market" },
      {
        type: "paragraph",
        text: "It feels safer to ship five features than to bet everything on one, but a five-feature MVP doesn't give you five times the signal — it gives you a blurred average. When usage is mixed, you can't tell whether people came for feature two and tolerated the rest, or whether nothing landed and the numbers are just noise. A narrow MVP produces a sharp result: people either did the one thing you built it for, or they didn't. That's a founder decision you can actually act on, which a spread-thin dashboard usually isn't.",
      },
      { type: "heading", level: 2, text: "Myth: You Ship the MVP Once, Then Move on to \"the Real Product\"" },
      {
        type: "paragraph",
        text: "An MVP isn't a milestone you pass through on the way to the actual build — it's the first iteration of a loop you should stay in. Ship the narrow version, watch what real users actually do with it (not what they said they'd do in a discovery call), and let that behavior decide what gets built next. Teams that treat the MVP as a one-time gate tend to disband the fast, cheap testing process right when it would matter most — for the second and third features, which need exactly the same validation the first one did.",
      },
      { type: "heading", level: 2, text: "Myth: Skipping Discovery Gets You to Market Faster" },
      {
        type: "paragraph",
        text: "Cutting research to save a week or two at the start is the most expensive shortcut on this list, because it doesn't remove the work — it moves it later and adds interest. A week of talking to prospective users and mapping the actual workflow you're replacing usually changes what gets built. Skip it, and that same correction happens after launch, as a rebuild, informed by users who already formed a first impression and churned before you got the chance to fix it.",
      },
      { type: "heading", level: 2, text: "What We Check Before Scoping an MVP" },
      {
        type: "list",
        items: [
          "Is there one specific assumption this version is meant to test — not a general sense that \"we'll learn a lot\"?",
          "Would a clear no from real users actually change what we build next, or are we planning to ship it regardless?",
          "Does the scope fit inside weeks, not a quarter — if not, it's not minimal yet?",
          "Is the core flow polished enough that a bad result reflects the idea, not a broken interaction?",
          "Have we talked to the people we're building for before writing any code, not just after?",
        ],
      },
      { type: "heading", level: 2, text: "The Short Version" },
      {
        type: "paragraph",
        text: "An MVP is a test, not a smaller product — built to answer one real question as cheaply and honestly as possible, then iterated based on what actual users do with it. Treat it like a stripped-down version of your final vision and you'll spend your runway building the wrong thing more slowly. Treat it like an experiment and you'll spend that same runway finding out what's actually worth building.",
      },
    ],
  },
  {
    slug: "accessibility-beyond-the-checklist",
    title: "Accessibility in Web Design: Why Checklists Aren't Enough",
    seoTitle: "Accessibility in Web Design: Beyond Checklists",
    excerpt:
      "Passing an automated accessibility scan isn't the same as being usable. Where WCAG compliance falls short, and what actually makes an interface accessible.",
    category: "design",
    date: "2026-09-10",
    cover: {
      src: "/images/blog/accessibility-design.png",
      alt: "A grid of dark UI tiles connected by a path, three highlighted in accent purple to represent a keyboard focus order",
    },
    author: { name: "Priya Nair", role: "Lead UI/UX Designer" },
    lead: "A site can pass an automated accessibility scan at 100% and still be unusable with a screen reader. That gap is the whole problem with treating accessibility as a compliance checkbox — the checker verifies what's easy to measure, not what's actually true for the person using the keyboard instead of a mouse, or the screen reader instead of their eyes.",
    body: [
      { type: "heading", level: 2, text: "What an Automated Scanner Actually Checks" },
      {
        type: "paragraph",
        text: "Tools like axe or Lighthouse are genuinely useful, and we run them on everything — but they can only catch what's structurally detectable: missing alt text, insufficient color contrast, a form input with no associated label, heading levels that skip a step. That's real value, and it catches the mistakes that are easiest to make by accident. It's also a minority of what WCAG actually requires, because most of the standard depends on judgment a script can't make: whether the alt text that exists describes the image usefully, whether the tab order follows the visual flow a sighted user assumes, whether an error message tells someone what to do next or just that something went wrong.",
      },
      { type: "heading", level: 2, text: "Where the Real Barriers Hide" },
      {
        type: "paragraph",
        text: "The failures that actually stop someone from completing a task are almost always behavioral, not structural — a modal that opens but doesn't trap focus, so a keyboard user tabs straight through it into the page behind; a custom dropdown built from styled divs that a screen reader announces as nothing at all; a focus outline removed for looking \"cleaner\" with no visible replacement, so a sighted keyboard user loses track of where they are entirely. None of that trips an automated scanner, because none of it is a missing attribute — it's an interaction that was never tested with anything other than a mouse and a pair of eyes.",
      },
      {
        type: "list",
        items: [
          "Focus traps — a modal, dropdown, or date picker that keyboard focus can enter but not logically exit",
          "Screen reader mismatches — a button that reads as \"clickable element\" instead of what it actually does",
          "Motion that can't be turned off — autoplaying carousels and parallax with no respect for reduced-motion settings",
          "Color as the only signal — an error state or a required field marked by red alone, invisible to colorblind users",
          "Reflow that breaks at 200% zoom — content overlapping or cut off instead of reflowing, which low-vision users rely on daily",
        ],
      },
      { type: "heading", level: 2, text: "Accessibility Is a Design Decision, Not a QA Pass" },
      {
        type: "paragraph",
        text: "The cost of accessibility goes up the later it enters the process, and most of that cost comes from retrofitting a visual design that was never built with it in mind — a focus state added after launch because the first version removed the default outline, a keyboard flow reconstructed because the component library used div soup instead of semantic elements. Caught at the design stage, the same decisions cost almost nothing: using a real button element instead of a styled span is free until something has already shipped without it.",
      },
      { type: "heading", level: 2, text: "What We Actually Test" },
      {
        type: "paragraph",
        text: "Automated scanning runs first because it's fast and catches the obvious cases, but it's the starting point, not the result. After that, we unplug the mouse and complete the core flows using only a keyboard — if something can't be reached, activated, and exited without one, it fails, regardless of what the scanner said. We run the same flows with a screen reader (VoiceOver or NVDA) listening for what actually gets announced, not what the markup implies it should announce. And we check the interface at 200% zoom and with reduced-motion enabled, because both are real settings real users have turned on, not edge cases.",
      },
      { type: "heading", level: 2, text: "What We Check Before Calling Something Accessible" },
      {
        type: "list",
        items: [
          "Can every interactive element be reached, operated, and exited using only a keyboard?",
          "Does a screen reader announce what an element does, not just that it exists?",
          "Is every state — error, required, selected — signaled by more than color alone?",
          "Does the layout still work, unbroken, at 200% browser zoom?",
          "Does anything move, flash, or autoplay without a way to turn it off?",
        ],
      },
      { type: "heading", level: 2, text: "The Short Version" },
      {
        type: "paragraph",
        text: "An automated scan tells you whether the markup is technically correct. It can't tell you whether a real person using a keyboard or a screen reader can actually get through the flow you built. Treat the checklist as the floor, test with the tools your users actually rely on, and accessibility stops being a compliance exercise and starts being what it was supposed to be — a product that works for the person actually using it.",
      },
    ],
  },
  {
    slug: "what-a-reliable-release-pipeline-actually-looks-like",
    title: "What a Reliable Release Pipeline Actually Looks Like",
    seoTitle: "Building a Reliable Release Pipeline",
    excerpt:
      "CI/CD that runs green is not the same as a pipeline you can trust. What actually has to be true before \"deploy on merge\" is safe, not just fast.",
    category: "development",
    date: "2026-10-05",
    cover: {
      src: "/images/blog/devops-release-pipeline.png",
      alt: "A vertical release pipeline of connected stages, two highlighted in accent purple as automated gates, with a rollback loop back to the first stage",
    },
    author: { name: "Nikhil Varma", role: "DevOps Engineer" },
    lead: "Most teams that tell us they \"have CI/CD\" mean they have a pipeline that builds, tests, and deploys when the tests pass. That's real automation, and it's also only the forward path. A pipeline is reliable when the parts nobody wants to think about — rollback, observability, a bad deploy at 2am — have been built and tested with the same care as the happy path, not bolted on after the first outage proves they were missing.",
    body: [
      { type: "heading", level: 2, text: "\"CI/CD\" Is the Easy 80%" },
      {
        type: "paragraph",
        text: "Wiring a pipeline that builds on push, runs a test suite, and deploys on green is a well-solved problem — every major CI provider gets you there in an afternoon. That's genuinely valuable, and it's also the part that was never the hard part. The hard part is everything that only matters when something goes wrong: can this deploy be undone in minutes instead of hours, will anyone notice before a customer does, and does the person on call at 2am have anything better to work from than raw logs and a guess.",
      },
      { type: "heading", level: 2, text: "What \"Reliable\" Actually Requires" },
      {
        type: "paragraph",
        text: "A pipeline earns the word \"reliable\" when a bad deploy is a known, rehearsed procedure instead of an incident. That means a rollback path that's been exercised recently, not just written down; deploys that ship to a small slice of traffic before everyone, so a bad release affects a fraction of users instead of all of them; and metrics wired into the deploy itself, so a spike in errors right after a release is flagged automatically instead of discovered from a support ticket an hour later. None of that is exotic tooling — it's deciding, before the first production incident forces the decision, what \"something went wrong\" actually triggers.",
      },
      {
        type: "list",
        items: [
          "No tested rollback — the pipeline can deploy forward in minutes and backward only by manually reverting and redeploying from scratch",
          "No gradual rollout — every deploy goes to 100% of traffic at once, so a bad release is a full outage, not a contained one",
          "No deploy-linked monitoring — error rates and latency aren't checked against the moment of release, so a regression gets found by a user, not a dashboard",
          "No migration safety — a database migration ships in the same step as the code that depends on it, with no path to roll back one without the other",
          "Tests that only cover the happy path — the suite goes green on every PR but has never once simulated the failure it will eventually need to catch",
        ],
      },
      { type: "heading", level: 2, text: "The Rollback Test Most Teams Fail" },
      {
        type: "paragraph",
        text: "Ask a team when they last rolled back a production deploy on purpose, outside of a real incident, and most go quiet — which means the first real test of their rollback procedure happens during an outage, under pressure, with customers already affected. A rollback path that's never been exercised isn't a safety net, it's an assumption. We run it as a drill on a regular cadence specifically so the first time it matters isn't also the first time anyone's tried it.",
      },
      { type: "heading", level: 2, text: "Monitoring Is Part of the Pipeline, Not a Separate Tool" },
      {
        type: "paragraph",
        text: "Treating observability as a dashboard someone checks occasionally misses the point — the moment that actually matters is the few minutes right after a deploy ships, when a regression is cheapest to catch and easiest to attribute to a specific change. A pipeline that's actually reliable watches its own deploys: error rate, latency, and the one or two business metrics that matter most, compared against the pre-deploy baseline automatically, with a rollback triggered or at minimum flagged the moment they move the wrong way.",
      },
      { type: "heading", level: 2, text: "What We Check Before Calling a Pipeline \"Done\"" },
      {
        type: "list",
        items: [
          "Has the rollback path been exercised recently, not just written in a runbook?",
          "Does a deploy ship to a limited slice of traffic before reaching everyone?",
          "Are error rate and latency checked against a pre-deploy baseline automatically?",
          "Can a database migration be rolled back independently of the code that depends on it?",
          "Does the on-call engineer have more to work from at 2am than raw logs and a guess?",
        ],
      },
      { type: "heading", level: 2, text: "The Short Version" },
      {
        type: "paragraph",
        text: "A green pipeline proves the forward path works. It says nothing about what happens when a deploy goes wrong, which is the only time a release pipeline actually earns its keep. Build and rehearse the rollback with the same effort as the deploy itself, and \"ship on merge\" stops being a risk the team is quietly carrying and starts being what it was supposed to be — genuinely safe to do without thinking twice.",
      },
    ],
  },
  {
    slug: "ai-quality-control-pharmaceutical-manufacturing",
    title: "How AI Is Transforming Quality Control in Pharmaceutical Manufacturing",
    seoTitle: "AI Quality Control in Pharmaceutical Manufacturing",
    excerpt:
      "Why pharma and chemical manufacturers are moving fast on AI quality control, what it actually catches that manual inspection misses, and where GMP reality sets the real limits.",
    category: "strategy",
    date: "2027-01-01",
    cover: {
      src: "/images/blog/ai-quality-control-pharma-manufacturing.jpg",
      alt: "A field of molecular diagrams — benzene rings and branching compounds — with a highlighted diagonal path of four nodes in accent purple, representing an AI system tracing a quality signal through a production line",
    },
    author: { name: "Anand Menon", role: "AI & Data Science Lead" },
    lead: "Every pharma and chemical manufacturer we talk to this year is running the same pilot: a vision model on the line, a model on the batch records, or both. Not because AI suddenly got interesting to this industry — because the backlog of manual inspection and paperwork finally got expensive enough that the regulatory caution started losing the argument. Here's what's actually shipping, and what still needs a person in the loop.",
    body: [
      { type: "heading", level: 2, text: "Why This Industry Moved Later, and Why That's Changing" },
      {
        type: "paragraph",
        text: "Pharma and chemical manufacturing had good reasons to be the last regulated industries to adopt AI at scale — a wrong call on a production line isn't a bad recommendation, it's a batch that can't ship or a product that shouldn't have. That caution hasn't gone away, but the economics underneath it have shifted. Inspection backlogs, ageing QA headcount, and tighter margins on generics have made the cost of staying manual more visible than the cost of validating a new system. The result is a real wave of deployments, not a pilot program nobody expects to finish.",
      },
      { type: "heading", level: 2, text: "What \"AI Quality Control\" Actually Means on a Line" },
      {
        type: "paragraph",
        text: "It's worth being specific, because the phrase covers several unrelated systems that get lumped together. On a physical production line, it's almost always computer vision: a camera and a model trained on what a good unit looks like, flagging the ones that deviate — a tablet with an irregular coating, a vial with a fill-level out of range, a label printed slightly off-register. In a chemical plant, the same idea applies to continuous process data — temperature, pressure, and flow-rate signals feeding a model trained to recognise the signature of a batch drifting out of spec before a human operator would notice the trend on a dashboard.",
      },
      { type: "heading", level: 2, text: "Computer Vision Catches What a Human Inspector Misses — and the Reverse Is True Too" },
      {
        type: "paragraph",
        text: "A trained inspector gets faster and less consistent over an eight-hour shift; a model doesn't get tired, but it also doesn't know when something looks wrong in a way it's never been trained to recognise. The deployments that actually work pair the two rather than replacing one with the other: the model runs on every unit at line speed, catching the high-volume, well-defined defects a human would eventually miss from fatigue, and routes anything ambiguous to a person instead of guessing. The defect types that tend to go to a model first:",
      },
      {
        type: "list",
        items: [
          "Surface and coating defects — cracks, chips, discoloration, irregular coating thickness on tablets and capsules",
          "Fill-level and seal integrity — under-fill, over-fill, and incomplete seals on vials, blister packs, and ampoules",
          "Label and print verification — text, batch codes, and barcodes checked against the approved artwork, not just \"present or absent\"",
          "Particulate detection in injectables — foreign matter in a liquid that a camera can catch more reliably than an eye, at far higher throughput",
          "Dimensional and count checks — tablet count per blister, cap torque, fill weight consistency across a run",
        ],
      },
      { type: "heading", level: 2, text: "Batch Record Review Is the Unglamorous Place AI Pays for Itself First" },
      {
        type: "paragraph",
        text: "Line inspection gets the demo, but batch record review is where the ROI case is easiest to make, because the task was never really about expertise — it was about a QA reviewer reading hundreds of pages per batch to confirm every required entry is present, in range, and signed off correctly. A model trained on what a complete, compliant batch record looks like can pre-screen that same document in minutes, flagging missing signatures, out-of-range values, and inconsistencies between linked entries, and handing a reviewer a shortlist instead of a stack. The review still happens — nothing here skips the human sign-off a regulator expects — but the reviewer is checking a flagged list, not reading cover to cover every time.",
      },
      { type: "heading", level: 2, text: "Where Regulatory Reality Sets the Real Constraints" },
      {
        type: "paragraph",
        text: "This is the part generic \"AI for manufacturing\" advice usually skips, and it's the part that actually determines whether a deployment survives an audit. A model making a quality decision in a GMP environment needs to be validated the way any other piece of equipment does — documented, tested against known-good and known-bad samples, and re-validated when it's retrained, not treated as a black box that improves itself quietly in production. It also needs to be explainable enough that a QA team can say why a unit was flagged, not just that it was, because \"the model said so\" doesn't hold up in front of an FDA inspector or an internal audit. And a model that makes the final accept/reject call without a human able to override it is a much harder thing to validate than one that flags for review — most deployments that actually ship keep the human decision in the loop for exactly that reason.",
      },
      { type: "heading", level: 2, text: "What We Check Before Recommending a Deployment" },
      {
        type: "list",
        items: [
          "Is there a specific, high-volume inspection or review task that's genuinely a bottleneck today, not a general sense that \"AI would help\"?",
          "Can the model's flag be explained in terms a QA reviewer and an auditor would both accept?",
          "Is there a documented validation plan — known-good and known-bad samples, a defined accuracy threshold — before this touches a real batch?",
          "Does a person still make the final accept, reject, or escalate decision, with the model providing a flag rather than a verdict?",
          "What happens when the model is retrained — is there a re-validation step, or does accuracy drift silently in production?",
        ],
      },
      { type: "heading", level: 2, text: "The Short Version" },
      {
        type: "paragraph",
        text: "AI quality control in pharma and chemical manufacturing isn't one system — it's computer vision on the line, anomaly detection on process data, and document review on batch records, each solving a genuinely different bottleneck. The deployments that pass an audit and actually stay in production are the ones built around validation and human sign-off from day one, not retrofitted once a regulator asks how the model reached its decision.",
      },
    ],
  },
  {
    slug: "predictive-maintenance-ai-chemical-plants",
    title: "Predictive Maintenance AI: Cutting Unplanned Downtime in Chemical Plants",
    seoTitle: "Predictive Maintenance AI for Chemical Plants",
    excerpt:
      "What predictive maintenance AI actually predicts, which sensor signals are worth the retrofit, and how one multi-site chemical producer cut unplanned downtime without chasing every false alarm.",
    category: "strategy",
    date: "2027-01-01",
    cover: {
      src: "/images/blog/predictive-maintenance-ai-chemical-plants.jpg",
      alt: "A field of gear and vibration-waveform motifs with a highlighted diagonal path of four nodes in accent purple, representing an AI system tracing an anomaly signal through rotating equipment",
    },
    author: { name: "Anand Menon", role: "AI & Data Science Lead" },
    lead: "Unplanned downtime in a chemical plant is never just the broken pump. It's the batch that has to be dumped, the downstream unit that idles waiting for it, and the overtime crew called in to catch up. We keep getting the same question from plant engineering leads: can a model actually tell us a failure is coming, or is this just vibration monitoring with a new name on it? Here's the honest answer, and where it's actually paid off.",
    body: [
      { type: "heading", level: 2, text: "The 3 A.M. Call This Was Supposed to Prevent" },
      {
        type: "paragraph",
        text: "Every plant engineering lead has a version of the same story: a critical pump or compressor fails mid-shift, production stops, and the post-mortem finds a bearing that had been degrading for weeks — visible in the vibration data, if anyone had been watching it closely enough, often enough. Calendar-based preventive maintenance doesn't fix this; it just trades unplanned downtime for unnecessary teardowns on equipment that was running fine, while the asset that was actually about to fail sits untouched until its scheduled turn. Predictive maintenance AI exists to close that specific gap — not to replace maintenance schedules, but to tell you which asset actually needs attention before it tells you itself.",
      },
      { type: "heading", level: 2, text: "What \"Predictive\" Actually Means, Versus Preventive" },
      {
        type: "paragraph",
        text: "Preventive maintenance acts on a calendar or a run-hour count — service the compressor every 2,000 hours, regardless of its actual condition. Predictive maintenance acts on condition: a model trained on sensor data learns what \"normal\" looks like for a specific asset, and flags a deviation from that pattern early enough for maintenance to be scheduled on a plant's own terms, during a planned shutdown window, with the right part already on hand. The distinction matters for the business case — you're not buying fewer failures in the abstract, you're buying the ability to choose when a repair happens instead of reacting to when it forces itself on you.",
      },
      { type: "heading", level: 2, text: "The Signals That Actually Predict Failure" },
      {
        type: "paragraph",
        text: "Most of the useful signal is mechanical, not exotic. The sensor types that show up in nearly every deployment we've built or reviewed:",
      },
      {
        type: "list",
        items: [
          "Vibration analysis — the core signal for rotating equipment; a model trained on frequency-domain data can isolate bearing fault frequencies, shaft misalignment, and impeller imbalance weeks before they're audible to a technician",
          "Thermal imaging — catches overheating bearings, failing electrical connections, and insulation breakdown on motors and switchgear, often before a vibration signature changes at all",
          "Oil and lubricant analysis — particle counts and viscosity drift flag internal wear on gearboxes and compressors long before a vibration sensor would notice anything",
          "Motor current signature analysis — reads electrical current on a motor to detect rotor bar damage and bearing wear without installing a single new sensor on the equipment itself",
          "Acoustic emission — picks up the high-frequency signature of cavitation in pumps and early-stage cracking in pressure vessels that slower-sampling vibration sensors miss",
          "Process parameter drift — pressure, flow, and temperature trends on the process side that indicate fouling, seal wear, or a control valve losing its range, independent of any vibration or thermal signal",
        ],
      },
      { type: "heading", level: 2, text: "Retrofitting Sensors Onto Equipment That Was Never Built to Report" },
      {
        type: "paragraph",
        text: "The asset that most needs predictive maintenance is usually the one installed before anyone planned to monitor it this way — a 15-year-old compressor with no onboard telemetry beyond a local gauge. Wireless vibration and temperature sensors that clamp onto the housing, rather than requiring a shutdown to wire in, have made this retrofit far cheaper than it used to be, but it's still a real project: sensor placement has to be validated against where the actual failure modes originate, not just bolted to whatever surface is convenient, or the model ends up trained on noise instead of signal.",
      },
      { type: "heading", level: 2, text: "The False-Positive Problem Is Worse Here Than on a QC Line" },
      {
        type: "paragraph",
        text: "A false alarm on an inspection line costs a few seconds of a reviewer's attention. A false alarm on a predictive maintenance system costs a planned shutdown, a crew pulled off other work, and a maintenance team that starts ignoring the next alert because the last three were nothing. This is the failure mode that kills more deployments than any modeling problem — not the model being wrong, but the model crying wolf often enough that the people it's meant to help stop trusting it. The fix isn't a cleverer threshold; it's treating the alert severity levels themselves as a design decision — a low-confidence deviation gets logged and watched, not escalated to a work order, and only a flag that clears a validated confidence bar with a defined time-to-failure window triggers an actual maintenance call.",
      },
      { type: "heading", level: 2, text: "Where the ROI Case Actually Closes" },
      {
        type: "paragraph",
        text: "One multi-site specialty chemical producer we supported had a specific, recurring problem: reciprocating compressors failing hard enough to take a production line down for 18 to 36 hours at a time, several times a year, across their plants. The fix wasn't a single dramatic save — it was vibration and motor-current sensors on the dozen compressors with the worst failure history, a model trained on eight months of run-to-failure data from the sites' own maintenance logs, and a rule that only a sustained, high-confidence deviation generated a work order. In the first year, the flagged failures were caught with a median of 11 days of warning — enough to schedule the repair into an existing planned stop rather than forcing an unplanned one. The number that actually got the project funded wasn't \"AI prevents failures\"; it was the reduction in emergency parts freight and overtime labor tied to unplanned stops, which is the line item a plant controller can see move.",
      },
      { type: "heading", level: 2, text: "What We Check Before Recommending a Deployment" },
      {
        type: "list",
        items: [
          "Is there a specific asset class with a documented, recurring failure history — not a general sense that \"predictive maintenance would help\" across the whole plant?",
          "Is there enough historical run-to-failure or maintenance-log data to train against, or does the project need a data-collection phase before a model is even possible?",
          "Does the alert design separate a logged, low-confidence deviation from an escalated work order, so the maintenance team isn't flooded with noise in month one?",
          "Is there a defined time-to-failure window attached to each alert tier, so \"11 days of warning\" is a number the team can actually plan a shutdown around?",
          "Who owns retraining the model as the asset ages or a component gets replaced, so the baseline of \"normal\" doesn't quietly go stale?",
        ],
      },
      { type: "heading", level: 2, text: "The Short Version" },
      {
        type: "paragraph",
        text: "Predictive maintenance AI earns its keep on equipment with a documented failure history and a genuine cost to unplanned downtime — not because the sensors are new, but because a model trained on the right signal can turn \"it failed at 3 a.m.\" into \"schedule it for the maintenance window in eleven days.\" The deployments that survive past the pilot are the ones designed around alert discipline from the start, so the team that's supposed to act on the warning still trusts it by the time it matters.",
      },
    ],
  },
  // "the-rise-of-edge-computing" — title, excerpt, and date came from the index
  // comp, but the article itself was never written (body: []). Publishing an
  // indexed, sitemap-listed page with no body is a thin-content SEO risk, so
  // the entry is removed rather than shipped empty. Re-add it here (with a
  // written body) once the article exists — everything that lists posts
  // (sitemap, blog index, the blog mega menu, related-posts) reads this array
  // directly, so restoring the entry is enough to bring the page back.
];

/**
 * Newest first. Two posts dated the same day (e.g. both published at launch)
 * break the tie by `postsData` position — the one declared later, i.e. the
 * more recently written/updated entry, sorts first — rather than by
 * whichever happened to be typed first in the file.
 */
export const posts: Post[] = [...postsData].sort((a, b) => {
  const byDate = b.date.localeCompare(a.date);
  if (byDate !== 0) return byDate;
  return postsData.indexOf(b) - postsData.indexOf(a);
});

export const POSTS_PER_PAGE = 6;

export function postHref(slug: string): string {
  return `/blog/${slug}`;
}

export function postBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function relatedPosts(slug: string, limit = 4): Post[] {
  const current = postBySlug(slug);
  if (!current) return [];
  const sameCategory = posts.filter((p) => p.slug !== slug && p.category === current.category);
  const rest = posts.filter((p) => p.slug !== slug && p.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

/** Stable across server and client — avoids a locale-dependent hydration mismatch. */
export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
