"use client";

import { useState } from "react";
import Image from "next/image";
import { Mic, Search } from "lucide-react";
import {
  BackButton,
  PhotoBackHit,
  ScreenHeading,
  ScreenSubtext,
  SectionLabel,
  Chip,
  InfoCallout,
  Avatar,
  AvatarPhoto,
  PhotoBlock,
  Photo,
  HeroPhoto,
  Stars,
  StarPicker,
  ListRow,
  PriceCard,
  StatCols,
  TrustRow,
  PrimaryAction,
  SecondaryAction,
  CoralAction,
  OutlineAction,
  LangChip,
  ActionBar,
  BottomNav,
  GridTile,
  CameraGalleryRow,
} from "./blocks";

const P = "/images/products/buildora-proto/";

export type ScreenAction = { type: "navigate"; target: string } | { type: "back" };
export type OnAction = (action: ScreenAction) => void;
export type OverlayDef = { height: number; Render: React.ComponentType<{ onAction: OnAction }> };
export type CustomerScreenDef = {
  id: string;
  Content: React.ComponentType<{ onAction: OnAction }>;
  overlay?: OverlayDef;
};

const go = (target: string): ScreenAction => ({ type: "navigate", target });
const back: ScreenAction = { type: "back" };

const navTargets: Record<"home" | "jobs" | "shops" | "messages" | "account", string> = {
  home: "home",
  jobs: "my-jobs",
  shops: "shops",
  messages: "messages",
  account: "account",
};

function NavBar({ active, onAction }: { active: "home" | "jobs" | "shops" | "messages" | "account"; onAction: OnAction }) {
  return <BottomNav active={active} onNavigate={(tab) => onAction(go(navTargets[tab]))} />;
}

/* 1. Welcome ------------------------------------------------------------ */
function WelcomeContent({ onAction }: { onAction: OnAction }) {
  const [lang, setLang] = useState<"ml" | "en" | "hi">("en");
  return (
    <div className="flex h-full flex-col justify-end bg-[#07103a] px-5 pb-10">
      <div className="relative mb-6 h-[31px] w-[127px]">
        <Image src={P + "logo-lockup.png"} alt="Buildora — build, repair, renovate" fill sizes="127px" className="object-contain object-left" />
      </div>
      <h3 className="text-[22px] font-bold leading-tight text-white">Skilled people near you</h3>
      <p className="mt-1 text-[13px] text-white/65">Checked, rated and close to your home.</p>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={() => setLang("ml")}>
          <LangChip active={lang === "ml"}>മലയാളം</LangChip>
        </button>
        <button type="button" onClick={() => setLang("en")}>
          <LangChip active={lang === "en"}>English</LangChip>
        </button>
        <button type="button" onClick={() => setLang("hi")}>
          <LangChip active={lang === "hi"}>हिन्दी</LangChip>
        </button>
      </div>
      <div className="mt-8 flex flex-col gap-3">
        <CoralAction onClick={() => onAction(go("phone"))}>Log in</CoralAction>
        <OutlineAction onClick={() => onAction(go("home"))}>Look around first</OutlineAction>
      </div>
    </div>
  );
}

/* 2. Phone number --------------------------------------------------------*/
function PhoneContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Log in</ScreenHeading>
      <ScreenSubtext>New here? The same step makes your account.</ScreenSubtext>
      <p className="mt-6 text-[12px] font-semibold text-[#07103a]/60">Phone number</p>
      <div className="mt-2 flex items-center gap-2 rounded-xl border-2 border-[#07103a] px-4 py-3.5">
        <span className="text-[15px] text-[#07103a]/60">+91</span>
        <span className="text-[15px] font-bold text-[#07103a]">90000 00000</span>
      </div>
      <p className="mt-3 text-[13px] text-[#07103a]/55">We send a 6 digit code. There is no password to remember.</p>
      <p className="mt-4 text-[13px] font-bold text-[#3b5bdb]">Get help</p>
    </div>
  );
}
function PhoneOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("code"))}>Send code</PrimaryAction>
    </ActionBar>
  );
}

/* 3. Code ------------------------------------------------------------- */
function CodeContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Enter the code</ScreenHeading>
      <ScreenSubtext>Sent to +91 90000 00000</ScreenSubtext>
      <div className="mt-6 flex gap-2">
        {["4", "1", "7", "2", "0", "5"].map((d, i) => (
          <span key={i} className="flex h-11 flex-1 items-center justify-center rounded-lg border border-black/15 text-[17px] font-bold text-[#07103a]">
            {d}
          </span>
        ))}
      </div>
      <p className="mt-3 text-[13px] text-[#07103a]/55">
        New code in 0:24 <button type="button" onClick={() => onAction(back)} className="ml-2 font-bold text-[#3b5bdb]">Call me instead</button>
      </p>
      <p className="mt-4 text-[13px] font-bold text-[#3b5bdb]">
        <button type="button" onClick={() => onAction(go("phone"))}>Change number</button>
      </p>
      <InfoCallout title="Never share this code">Buildora will never call and ask for it.</InfoCallout>
    </div>
  );
}
function CodeOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("home"))}>Log in</PrimaryAction>
    </ActionBar>
  );
}

/* 4. Home --------------------------------------------------------------*/
const categories = [
  { title: "Painting", meta: "14 free today", target: "find-painter", photo: "cat-painting.jpg" },
  { title: "Plumbing", meta: "9 free today", target: "show-problem", photo: "cat-plumbing.jpg" },
  { title: "Electrical", meta: "11 free today", target: "show-problem", photo: "cat-electrical.jpg" },
  { title: "Plastering", meta: "6 free today", target: "show-problem", photo: "cat-plastering.jpg" },
  { title: "Masonry", meta: "", target: "show-problem", photo: "cat-masonry.jpg" },
  { title: "Gypsum ceiling", meta: "", target: "show-problem", photo: "cat-gypsum.jpg" },
];
function HomeContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14 pb-6">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold text-[#07103a]">Kakkanad, Kochi ▾</p>
      </div>
      <h3 className="mt-3 text-[24px] font-bold leading-tight text-[#07103a]">What do you need done?</h3>
      <button
        type="button"
        onClick={() => onAction(go("show-problem"))}
        className="mt-4 flex w-full items-center gap-2 rounded-xl border border-black/15 px-4 py-3.5 text-left text-[14px] text-[#07103a]/50"
      >
        <Search className="h-4 w-4" aria-hidden /> Search, or say what is wrong
      </button>
      <div className="mt-4 flex gap-2">
        <Chip active>Individuals</Chip>
        <Chip onClick={() => onAction(go("contractors"))}>Contractors</Chip>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-4">
        {categories.map((c) => (
          <GridTile key={c.title} title={c.title} meta={c.meta} photoSrc={P + c.photo} onClick={() => onAction(go(c.target))} />
        ))}
      </div>
      <button
        type="button"
        onClick={() => onAction(go("post-big-job"))}
        className="mt-5 block w-full rounded-xl bg-[#07103a] p-4 text-left text-white"
      >
        <p className="text-[15px] font-bold">Post a bigger job</p>
        <p className="text-[13px] text-white/70">Renovation, full home paint, or anything else — get 3 quotes</p>
      </button>
      <SectionLabel>What the job needs</SectionLabel>
      <div className="grid grid-cols-3 gap-3">
        <GridTile title="Rent tools" tint="#f0ece3" onClick={() => onAction(go("tool-shops"))} />
        <GridTile title="Buy materials" tint="#e9e3f4" onClick={() => onAction(go("material-shops"))} />
        <GridTile title="Gates, steel" tint="#e3edf4" onClick={() => onAction(go("workshops"))} />
      </div>
    </div>
  );
}

/* 5. Show the problem -----------------------------------------------------*/
function ShowProblemContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Show us the problem</ScreenHeading>
      <ScreenSubtext>Add a photo, then tell us in your own words</ScreenSubtext>
      <Photo src={P + "wall-damp-wide.jpg"} alt="Damp patch on a bedroom wall with plaster falling off" className="mt-4 h-56 w-full" />
      <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#07103a]/5 p-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#07103a] text-white">
          <Mic className="h-4 w-4" aria-hidden />
        </span>
        <div>
          <p className="text-[14px] font-semibold text-[#07103a]">&quot;The bedroom wall is damp and plaster is falling off.&quot;</p>
          <p className="text-[12px] text-[#07103a]/55">14 seconds, tap to say it again</p>
        </div>
      </div>
    </div>
  );
}
function ShowProblemOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("check-job"))}>Next</PrimaryAction>
    </ActionBar>
  );
}

/* 6. Check your job -------------------------------------------------------*/
function CheckJobContent({ onAction }: { onAction: OnAction }) {
  const rows = [
    ["Work", "Plaster repair and repaint"],
    ["Where", "Bedroom wall, Kakkanad"],
    ["When", "Any day this week"],
  ];
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Check your job</ScreenHeading>
      <Photo src={P + "wall-damp-wide.jpg"} alt="Damp patch on a bedroom wall" className="mt-4 h-40 w-full" />
      <div className="mt-5 divide-y divide-black/10 border-y border-black/10">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between py-3.5">
            <div>
              <p className="text-[12px] text-[#07103a]/55">{label}</p>
              <p className="text-[14px] font-bold text-[#07103a]">{value}</p>
            </div>
            <span className="text-[13px] font-bold text-[#3b5bdb]">Edit</span>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[12px] text-[#07103a]/55">Usual cost nearby</p>
      <p className="text-[22px] font-bold text-[#07103a]">₹2,800 to ₹3,600</p>
      <p className="text-[12px] text-[#07103a]/55">From 23 similar jobs in Kochi</p>
      <InfoCallout>Up to 3 people will reply with a price. They see your address only after you choose one.</InfoCallout>
    </div>
  );
}
function CheckJobOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("job-sent"))}>Send job</PrimaryAction>
    </ActionBar>
  );
}

/* 7. Job sent --------------------------------------------------------- */
function JobSentContent() {
  const people = [
    ["Arun Das", "Painter, 1.7 km"],
    ["Suresh Nair", "Painter, 2.4 km"],
    ["Vinod Pillai", "Painter, 0.9 km"],
  ];
  return (
    <div className="px-5 pt-14">
      <ScreenHeading>Your job is sent</ScreenHeading>
      <ScreenSubtext>3 people nearby are looking at it now</ScreenSubtext>
      <div className="mt-4 divide-y divide-black/10 border-y border-black/10">
        {people.map(([name, meta]) => (
          <div key={name} className="flex items-center gap-3 py-3.5">
            <Avatar initials={name.split(" ").map((w) => w[0]).join("")} />
            <div className="flex-1">
              <p className="text-[14px] font-bold text-[#07103a]">{name}</p>
              <p className="text-[12px] text-[#07103a]/55">{meta}</p>
            </div>
            <span className="text-[13px] text-[#07103a]/55">Looking</span>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[13px] text-[#07103a]/60">Most people get the first price within 2 hours. We send you a message.</p>
    </div>
  );
}
function JobSentOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("prices3"))}>See prices</PrimaryAction>
    </ActionBar>
  );
}

/* 8. 3 prices ------------------------------------------------------------*/
function Prices3Content({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>3 prices for your list</ScreenHeading>
      <ScreenSubtext>Everything on the list, delivery included</ScreenSubtext>
      <div className="mt-4">
        <PriceCard tagline="Lowest total" name="Metro Colours" meta="4.4 ★, 2.1 km" price="₹4,720" availability="Tomorrow" onChoose={() => onAction(go("arun"))} />
        <PriceCard tagline="Soonest" name="Kakkanad Paint House" meta="4.6 ★, 900 m" price="₹4,850" availability="Today by 5 pm" />
        <PriceCard tagline="Best rated" name="Jaya Hardware" meta="4.8 ★, 1.4 km" price="₹5,100" availability="Tomorrow" />
      </div>
      <p className="mt-2 text-[12px] text-[#07103a]/50">Shops cannot pay to be in this list of 3.</p>
    </div>
  );
}

/* 9. Arun --------------------------------------------------------------*/
function ArunContent({ onAction }: { onAction: OnAction }) {
  return (
    <div>
      <div className="relative h-56 w-full">
        <HeroPhoto src={P + "arun-hero.jpg"} alt="Arun Das's work — a living room ceiling with a fan" className="h-56" />
        <PhotoBackHit onBack={() => onAction(back)} />
      </div>
      <div className="px-5 pt-5">
        <ScreenHeading>Arun Das</ScreenHeading>
        <ScreenSubtext>Painter and plasterer, 5 to 10 years of work</ScreenSubtext>
        <SectionLabel>Checked by our Kochi team</SectionLabel>
        <TrustRow label="ID card" value="Seen" />
        <TrustRow label="Past customers" value="3 called" />
        <TrustRow label="Work photos" value="Checked" />
        <SectionLabel>His work</SectionLabel>
        <div className="grid grid-cols-2 gap-3 pb-6">
          <Photo src={P + "arun-work-1.jpg"} alt="A study desk Arun finished" className="aspect-square" />
          <Photo src={P + "arun-work-2.jpg"} alt="A bedroom Arun finished" className="aspect-square" />
        </div>
      </div>
    </div>
  );
}
function ArunOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("booked"))}>Choose Arun</PrimaryAction>
    </ActionBar>
  );
}

/* 10. Booked -------------------------------------------------------------*/
function BookedContent() {
  return (
    <div className="px-5 pt-14">
      <ScreenHeading>Arun is coming</ScreenHeading>
      <ScreenSubtext>Wednesday 30 Dec, 9 am</ScreenSubtext>
      <div className="mt-5 divide-y divide-black/10 rounded-xl border border-black/10 px-4">
        {[["Work", "Plaster repair and repaint"], ["Time", "2 days"], ["Agreed price", "₹3,200"]].map(([l, v]) => (
          <div key={l} className="flex items-center justify-between py-3.5">
            <span className="text-[13px] text-[#07103a]/60">{l}</span>
            <span className="text-[14px] font-bold text-[#07103a]">{v}</span>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[13px] text-[#07103a]/60">Pay Arun when the work is finished. If anything goes wrong, our Kochi team helps you.</p>
    </div>
  );
}
function BookedOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("my-jobs"))}>Done</PrimaryAction>
    </ActionBar>
  );
}

/* 11. My jobs --------------------------------------------------------- */
function MyJobsContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14 pb-6">
      <ScreenHeading>My jobs</ScreenHeading>
      <div className="mt-4 space-y-3">
        <button type="button" onClick={() => onAction(go("one-job"))} className="flex w-full items-center gap-3 rounded-xl border border-black/10 p-3 text-left">
          <Photo src={P + "wall-before.jpg"} alt="Bedroom wall before repair" className="h-14 w-14 shrink-0" />
          <div className="flex-1">
            <p className="text-[14px] font-bold text-[#07103a]">Bedroom wall</p>
            <p className="text-[12px] text-[#07103a]/55">Arun Das, Wed 30 Dec, 9 am</p>
            <p className="text-[12px] font-bold text-[#3b5bdb]">Booked, ₹3,200</p>
          </div>
        </button>
        <button type="button" onClick={() => onAction(go("quotes3"))} className="flex w-full items-center gap-3 rounded-xl border border-black/10 p-3 text-left">
          <Photo src={P + "greenline-bathroom.jpg"} alt="Bathroom being retiled" className="h-14 w-14 shrink-0" />
          <div className="flex-1">
            <p className="text-[14px] font-bold text-[#07103a]">Bathroom retiling</p>
            <p className="text-[12px] text-[#07103a]/55">Sent to 3 contractors</p>
            <p className="text-[12px] font-bold text-[#3b5bdb]">3 quotes came in</p>
          </div>
        </button>
      </div>
      <SectionLabel>Finished</SectionLabel>
      <button type="button" onClick={() => onAction(go("biju"))} className="flex w-full items-center gap-3 rounded-xl border border-black/10 p-3 text-left">
        <Photo src={P + "biju-hero.jpg"} alt="Living room wall Biju painted" className="h-14 w-14 shrink-0" />
        <div className="flex-1">
          <p className="text-[14px] font-bold text-[#07103a]">Living room wall</p>
          <p className="text-[12px] text-[#07103a]/55">Biju Mathew, October</p>
          <p className="text-[12px] font-bold text-[#3b5bdb]">You gave 5 stars</p>
        </div>
      </button>
    </div>
  );
}
function MyJobsOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="jobs" onAction={onAction} />;
}

/* 12. One job --------------------------------------------------------- */
function OneJobContent({ onAction }: { onAction: OnAction }) {
  const steps = [
    ["Booked", "Today", true],
    ["Arun is on the way", "Wed 30 Dec, 8:40 am", true],
    ["Work started", "9:05 am", true],
    ["Finished", "Arun says it is done", false],
  ] as const;
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Bedroom wall</ScreenHeading>
      <ScreenSubtext>Agreed price ₹3,200</ScreenSubtext>
      <button type="button" onClick={() => onAction(go("arun"))} className="mt-4 flex w-full items-center gap-3 rounded-xl border border-black/10 p-3 text-left">
        <Avatar initials="AD" />
        <div className="flex-1">
          <p className="text-[14px] font-bold text-[#07103a]">Arun Das</p>
          <p className="text-[12px] text-[#3b5bdb]">See his page</p>
        </div>
      </button>
      <div className="mt-5 space-y-4">
        {steps.map(([title, sub, done]) => (
          <div key={title} className="flex items-start gap-3">
            <span className={"mt-0.5 h-3 w-3 shrink-0 rounded-full " + (done ? "bg-[#07103a]" : "border-2 border-black/20")} />
            <div>
              <p className="text-[14px] font-bold text-[#07103a]">{title}</p>
              <p className="text-[12px] text-[#07103a]/55">{sub}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 space-y-3 text-[13px] font-bold text-[#3b5bdb]">
        <button type="button" className="block" onClick={() => onAction(go("job-needs"))}>Buy materials for this job</button>
        <button type="button" className="block" onClick={() => onAction(go("messages"))}>Message Arun</button>
        <button type="button" className="block" onClick={() => onAction(go("report"))}>Something is wrong</button>
      </div>
    </div>
  );
}
function OneJobOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("finished-q"))}>Check the work</PrimaryAction>
    </ActionBar>
  );
}

/* 13 / 14. Is it finished ------------------------------------------------*/
function FinishedQuestionContent({ onAction, answered }: { onAction: OnAction; answered: boolean }) {
  const [rating, setRating] = useState(answered ? 5 : 0);
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Is the work finished?</ScreenHeading>
      <ScreenSubtext>Arun says your bedroom wall is done</ScreenSubtext>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <Photo src={P + "wall-before.jpg"} alt="Bedroom wall before repair" className="aspect-square" />
          <p className="mt-1 text-[11px] font-semibold text-[#07103a]/60">Before</p>
        </div>
        <div>
          <Photo src={P + "wall-after.jpg"} alt="Bedroom wall after repair" className="aspect-square" />
          <p className="mt-1 text-[11px] font-semibold text-[#07103a]/60">After</p>
        </div>
      </div>
      <SectionLabel>How was Arun&rsquo;s work?</SectionLabel>
      <StarPicker
        value={rating}
        onRate={(n) => {
          setRating(n);
          onAction(go("finished-a"));
        }}
      />
      {answered ? (
        <>
          <SectionLabel>You paid ₹3,200. Is that right?</SectionLabel>
          <div className="flex flex-wrap gap-2">
            <Chip active>Yes, as agreed</Chip>
            <Chip>No, I paid more</Chip>
            <Chip>Not paid yet</Chip>
          </div>
          <SectionLabel>Can Arun show these photos?</SectionLabel>
          <div className="flex gap-2">
            <Chip active>Yes</Chip>
            <Chip>No</Chip>
          </div>
        </>
      ) : null}
    </div>
  );
}
function FinishedOverlay({ onAction, answered }: { onAction: OnAction; answered: boolean }) {
  return (
    <ActionBar>
      <SecondaryAction onClick={() => onAction(go("one-job"))}>Not yet</SecondaryAction>
      {answered ? <PrimaryAction onClick={() => onAction(go("thanks"))}>Yes, it is finished</PrimaryAction> : null}
    </ActionBar>
  );
}

/* 15. Thank you --------------------------------------------------------*/
function ThanksContent() {
  return (
    <div className="px-5 pt-14">
      <ScreenHeading>Thank you, Priya</ScreenHeading>
      <ScreenSubtext>Your stars help the next family choose well</ScreenSubtext>
      <p className="mt-4 text-[13px] text-[#07103a]/60">
        The job is saved in My jobs with its photos and price. If the damp comes back, open it and tap &quot;Something is wrong&quot;.
      </p>
    </div>
  );
}
function ThanksOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("home"))}>Done</PrimaryAction>
    </ActionBar>
  );
}

/* 16. Report a problem --------------------------------------------------*/
function ReportContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Tell us what went wrong</ScreenHeading>
      <ScreenSubtext>Bedroom wall by Arun Das</ScreenSubtext>
      <SectionLabel>What happened?</SectionLabel>
      <div className="flex flex-wrap gap-2">
        <Chip>Work not finished</Chip>
        <Chip active>Poor work</Chip>
        <Chip>Price went up</Chip>
        <Chip>Something damaged</Chip>
        <Chip>Did not come</Chip>
      </div>
      <SectionLabel>Show us</SectionLabel>
      <CameraGalleryRow />
      <SectionLabel>What would put it right?</SectionLabel>
      <div className="flex flex-wrap gap-2">
        <Chip active>Fix the work</Chip>
        <Chip>Money back</Chip>
        <Chip>Talk to Buildora</Chip>
      </div>
      <InfoCallout title="What happens next">
        Arun gets 2 days to put it right. Our Kochi team follows up with both of you.
      </InfoCallout>
    </div>
  );
}
function ReportOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("my-jobs"))}>Send</PrimaryAction>
    </ActionBar>
  );
}

/* 17. What the job needs -------------------------------------------------*/
function JobNeedsContent({ onAction }: { onAction: OnAction }) {
  const items = [
    ["Wall putty", "5 kg"],
    ["Primer", "4 litres"],
    ["Washable paint, blue", "10 litres"],
    ["Roller, tape and sheets", "1 set"],
    ["Ladder, 6 step", "Rent, 2 days"],
  ];
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>What your job needs</ScreenHeading>
      <ScreenSubtext>Arun made this list for your bedroom</ScreenSubtext>
      <div className="mt-4 divide-y divide-black/10 border-y border-black/10">
        {items.map(([name, qty]) => (
          <div key={name} className="flex items-center justify-between py-3.5">
            <span className="text-[14px] font-bold text-[#07103a]">{name}</span>
            <span className="text-[13px] text-[#07103a]/60">{qty}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[13px] font-bold text-[#3b5bdb]">Add something</p>
      <InfoCallout title="You choose the shop">Arun only makes the list. 3 shops send you a price for all of it.</InfoCallout>
    </div>
  );
}
function JobNeedsOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("shop-prices3"))}>Get prices from 3 shops</PrimaryAction>
    </ActionBar>
  );
}

/* 18. 3 shop prices -------------------------------------------------------*/
function ShopPrices3Content({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>3 prices for your list</ScreenHeading>
      <ScreenSubtext>Materials and tools, delivered to Kakkanad</ScreenSubtext>
      <div className="mt-4">
        <PriceCard tagline="Lowest total" name="Metro Colours" meta="4.4 ★, 2.1 km" price="₹3,180" availability="Tomorrow" onChoose={() => onAction(go("one-job"))} />
        <PriceCard tagline="Soonest" name="Kakkanad Paint House" meta="4.6 ★, 900 m" price="₹3,340" availability="Today by 5 pm" onChoose={() => onAction(go("material-shop"))} />
        <PriceCard tagline="Best rated" name="Jaya Hardware" meta="4.8 ★, 1.4 km" price="₹3,560" availability="Tomorrow" onChoose={() => onAction(go("one-job"))} />
      </div>
    </div>
  );
}

/* 19. Post a bigger job ----------------------------------------------- */
function PostBigJobContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14 pb-6">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Tell us about the job</ScreenHeading>
      <ScreenSubtext>We send it to 3 contractors who suit it</ScreenSubtext>
      <SectionLabel>What is it?</SectionLabel>
      <div className="flex flex-wrap gap-2">
        <Chip active>Bathroom</Chip>
        <Chip>Renovation</Chip>
        <Chip>Paint whole home</Chip>
        <Chip>False ceiling</Chip>
        <Chip>Other</Chip>
      </div>
      <SectionLabel>Add photos</SectionLabel>
      <div className="grid grid-cols-3 gap-3">
        <Photo src={P + "postbigjob-bathroom.jpg"} alt="Bathroom to be renovated" className="aspect-square" />
        <CameraGalleryRow />
      </div>
      <SectionLabel>In your words</SectionLabel>
      <p className="rounded-xl border border-black/15 p-4 text-[13px] text-[#07103a]/70">
        Retile floor and walls, new fittings, fix a leak near the shower. About 45 sq ft.
      </p>
      <SectionLabel>When do you want to start?</SectionLabel>
      <div className="flex flex-wrap gap-2">
        <Chip active>Within a month</Chip>
        <Chip>In 1 to 3 months</Chip>
        <Chip>Just checking prices</Chip>
      </div>
    </div>
  );
}
function PostBigJobOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("my-jobs"))}>Get my quotes</PrimaryAction>
    </ActionBar>
  );
}

/* 20. 3 quotes ---------------------------------------------------------*/
function Quotes3Content({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>3 quotes for your bathroom</ScreenHeading>
      <ScreenSubtext>The price includes materials and labour</ScreenSubtext>
      <div className="mt-4">
        <PriceCard tagline="Best match" name="Greenline Home Works" meta="4.8 ★, 64 projects, 0.6 km" price="₹92,000" availability="10 days, pay in 3 stages" onChoose={() => onAction(go("contractor-profile"))} />
        <PriceCard tagline="Plan member" name="Periyar Builders" meta="4.7 ★, 91 projects, 3.2 km" price="₹1,05,000" availability="8 days, pay in 3 stages" />
        <PriceCard tagline="New on Buildora" name="Vembanad Homes" meta="3 past clients called, 2.9 km" price="₹84,500" availability="12 days, half and half" />
      </div>
    </div>
  );
}
function Quotes3Overlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("contractor-profile"))}>Compare quotes</PrimaryAction>
    </ActionBar>
  );
}

/* 21. Find a painter -------------------------------------------------- */
function FindPainterContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <div className="flex items-center justify-between">
        <BackButton onBack={() => onAction(back)} />
        <button type="button" onClick={() => onAction(go("painters"))} className="text-[13px] font-bold text-[#3b5bdb]">
          Skip
        </button>
      </div>
      <ScreenHeading>Find the right painter</ScreenHeading>
      <ScreenSubtext>Three taps, and we pick your best 3 from 312</ScreenSubtext>
      <SectionLabel>What needs painting?</SectionLabel>
      <div className="flex flex-wrap gap-2">
        <Chip active>One room</Chip>
        <Chip>Whole home</Chip>
        <Chip>Outside walls</Chip>
        <Chip>Not sure</Chip>
      </div>
      <SectionLabel>When?</SectionLabel>
      <div className="flex flex-wrap gap-2">
        <Chip>Today</Chip>
        <Chip active>This week</Chip>
        <Chip>Any time</Chip>
      </div>
      <SectionLabel>What matters most to you?</SectionLabel>
      <div className="space-y-2.5 pb-4">
        {[
          ["Best rated", "Highest ratings from real customers"],
          ["Recommended nearby", "Hired by people in Kakkanad"],
          ["Lowest price", "Daily rate, low to high"],
          ["Closest to me", "Can come sooner"],
        ].map(([t, s], i) => (
          <div key={t} className={"flex items-center justify-between rounded-xl border p-4 " + (i === 1 ? "border-[#07103a]" : "border-black/15")}>
            <div>
              <p className="text-[14px] font-bold text-[#07103a]">{t}</p>
              <p className="text-[12px] text-[#07103a]/55">{s}</p>
            </div>
            <span className={"h-4 w-4 shrink-0 rounded-full border-2 " + (i === 1 ? "border-[#07103a] bg-[#07103a]" : "border-black/20")} />
          </div>
        ))}
      </div>
    </div>
  );
}
function FindPainterOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("painters"))}>Show my best 3</PrimaryAction>
    </ActionBar>
  );
}

/* 22. Painters ---------------------------------------------------------*/
function PaintersContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14 pb-6">
      <div className="flex items-center justify-between">
        <BackButton onBack={() => onAction(back)} />
      </div>
      <h3 className="text-[24px] font-bold text-[#07103a]">Painters</h3>
      <div className="mt-3 flex gap-2">
        <Chip active>Individuals · 312</Chip>
        <Chip onClick={() => onAction(go("contractors"))}>Contractors · 31</Chip>
      </div>
      <SectionLabel>Best 3 for you</SectionLabel>
      <button type="button" onClick={() => onAction(go("biju"))} className="block w-full text-left">
        <Photo src={P + "biju-card.jpg"} alt="Biju Mathew's work — a living room with a blue accent wall" className="h-44 w-full" />
        <p className="mt-2 text-[16px] font-bold text-[#07103a]">Biju Mathew ✓</p>
        <p className="text-[13px] text-[#07103a]/60">4.8 ★, 62 jobs, 1.2 km · ₹1,300 a day</p>
      </button>
      <div className="mt-4 space-y-3">
        <ListRow title="Suresh Nair" subtitle="4.6 ★, 19 jobs, 2.4 km" meta="₹1,000" photoSrc={P + "suresh-nair.jpg"} />
        <ListRow title="Mohan Rao" subtitle="4.9 ★, 48 jobs, 3.9 km" meta="₹1,450" photoSrc={P + "mohan-rao.jpg"} />
      </div>
      <button type="button" onClick={() => onAction(go("compare3"))} className="mt-5 block w-full rounded-xl border border-black/15 py-3.5 text-center text-[14px] font-bold text-[#07103a]">
        Compare these 3
      </button>
    </div>
  );
}

/* 23. Compare 3 ----------------------------------------------------------*/
function Compare3Content({ onAction }: { onAction: OnAction }) {
  const rows: [string, string[]][] = [
    ["Price a day", ["₹1,300", "₹1,000", "₹1,450"]],
    ["Rating", ["4.8", "4.6", "4.9"]],
    ["Jobs done", ["62", "19", "48"]],
    ["Kept to quoted price", ["94%", "89%", "96%"]],
    ["Distance", ["1.2 km", "2.4 km", "3.9 km"]],
  ];
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Compare your 3</ScreenHeading>
      <ScreenSubtext>The best value in each row is highlighted</ScreenSubtext>
      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        {["Biju Mathew", "Suresh Nair", "Mohan Rao"].map((n, i) => (
          <button key={n} type="button" onClick={() => i === 0 && onAction(go("biju"))} className="text-[12px] font-bold text-[#07103a]">
            <Photo src={P + ["biju-card.jpg", "suresh-nair.jpg", "mohan-rao.jpg"][i]} alt={n} className="mb-1 aspect-square" />
            {n}
          </button>
        ))}
      </div>
      <div className="mt-4 divide-y divide-black/10">
        {rows.map(([label, vals]) => (
          <div key={label} className="py-3">
            <p className="mb-2 text-[12px] text-[#07103a]/55">{label}</p>
            <div className="grid grid-cols-3 gap-3 text-center text-[13px] font-bold text-[#07103a]">
              {vals.map((v, i) => (
                <span key={i}>{v}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function Compare3Overlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("show-problem"))}>Ask all 3 for a price</PrimaryAction>
    </ActionBar>
  );
}

/* 24. Biju ---------------------------------------------------------------*/
function BijuContent({ onAction }: { onAction: OnAction }) {
  return (
    <div>
      <div className="relative h-56 w-full">
        <HeroPhoto src={P + "biju-hero.jpg"} alt="Biju Mathew's work — a living room with a blue accent wall, 1 of 24 photos" className="h-56" />
        <PhotoBackHit onBack={() => onAction(back)} />
        <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white">1 of 24</span>
      </div>
      <div className="px-5 pt-5">
        <div className="flex items-center gap-3">
          <AvatarPhoto src={P + "biju-avatar.jpg"} alt="Biju Mathew" />
          <div>
            <p className="text-[17px] font-bold text-[#07103a]">Biju Mathew ✓</p>
            <p className="text-[13px] text-[#07103a]/55">Painter for 15 years</p>
          </div>
        </div>
        <StatCols stats={[{ value: "62", label: "jobs done" }, { value: "9", label: "in Kakkanad" }, { value: "1.2 km", label: "from you" }]} />
        <button
          type="button"
          onClick={() => onAction(go("why-trusted"))}
          className="mt-5 flex w-full items-center justify-between rounded-xl bg-[#07103a]/5 p-4 text-left"
        >
          <span>
            <span className="block text-[14px] font-bold text-[#07103a]">Trusted by customers</span>
            <span className="block text-[12px] text-[#07103a]/60">See how Biju earned it</span>
          </span>
          <span className="text-[#07103a]">›</span>
        </button>
        <SectionLabel>He keeps to his price</SectionLabel>
        <p className="text-[13px] text-[#07103a]/70">58 of 62 jobs finished at the price he quoted</p>
        <div className="mt-2 h-2 w-full rounded-full bg-black/10">
          <div className="h-2 rounded-full bg-[#07103a]" style={{ width: "94%" }} />
        </div>
        <SectionLabel>Checked by our Kochi team</SectionLabel>
        <TrustRow label="ID card" value="Seen, 12 Nov 2026" />
        <TrustRow label="Past customers" value="6 called" />
        <TrustRow label="Work photos" value="24 checked" />
        <SectionLabel>His work</SectionLabel>
        <div className="grid grid-cols-2 gap-3">
          <Photo src={P + "biju-hero.jpg"} alt="Living room with a blue accent wall" className="aspect-square" />
          <PhotoBlock tint="#8a4b32" className="aspect-square" />
          <PhotoBlock tint="#5a7a4a" className="aspect-square" />
          <PhotoBlock tint="#dbe2ea" className="aspect-square" />
        </div>
        <SectionLabel>What customers say</SectionLabel>
        <div className="space-y-4 pb-28">
          <div>
            <Stars value={5} />
            <p className="mt-1 text-[13px] text-[#07103a]/70">&quot;Kept the price he quoted and cleaned up after. Would call him again.&quot;</p>
            <p className="text-[12px] text-[#07103a]/50">Priya Menon, Kakkanad</p>
          </div>
          <div>
            <Stars value={4} />
            <p className="mt-1 text-[13px] text-[#07103a]/70">&quot;A day later than planned but the finish was worth it.&quot;</p>
            <p className="text-[12px] text-[#07103a]/50">Sandeep Varma, Kakkanad</p>
          </div>
        </div>
      </div>
    </div>
  );
}
function BijuOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("show-problem"))}>Contact Biju</PrimaryAction>
    </ActionBar>
  );
}

/* 25. Why trusted ----------------------------------------------------- */
function WhyTrustedContent({ onAction }: { onAction: OnAction }) {
  const rows = [
    ["Confirmed jobs", "62", "Needs 10"],
    ["Rating", "4.8", "Needs 4.7"],
    ["Kept to his price", "58 of 62", "Needs 9 in 10"],
    ["Replied within a day", "47 of 49", "Needs 9 in 10"],
    ["Unsolved complaints", "0", "Must be none"],
  ];
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Biju is Trusted</ScreenHeading>
      <ScreenSubtext>Earned from real jobs in the last 12 months. No one can buy this badge.</ScreenSubtext>
      <div className="mt-4 divide-y divide-black/10 border-y border-black/10">
        {rows.map(([label, value, need]) => (
          <div key={label} className="flex items-center justify-between py-3.5">
            <div>
              <p className="text-[14px] font-bold text-[#07103a]">{label}</p>
              <p className="text-[12px] text-[#07103a]/55">{need}</p>
            </div>
            <span className="text-[15px] font-bold text-[#07103a]">{value}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[12px] text-[#07103a]/50">Checked every 3 months. Next check: 1 Jan 2027.</p>
      <button type="button" onClick={() => onAction(go("biju"))} className="mt-5 block w-full rounded-xl bg-[#07103a] py-4 text-center text-[14px] font-bold text-white">
        Got it
      </button>
    </div>
  );
}

/* 26. Contractors ------------------------------------------------------*/
function ContractorsContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14 pb-6">
      <BackButton onBack={() => onAction(back)} />
      <h3 className="text-[24px] font-bold text-[#07103a]">Bathroom work</h3>
      <div className="mt-3 flex gap-2">
        <Chip onClick={() => onAction(go("painters"))}>Individuals · 58</Chip>
        <Chip active>Contractors · 24</Chip>
      </div>
      <SectionLabel>Best 3 for you</SectionLabel>
      <button type="button" onClick={() => onAction(go("contractor-profile"))} className="block w-full text-left">
        <Photo src={P + "greenline-hero.jpg"} alt="A bathroom Greenline Home Works retiled" className="h-44 w-full" />
        <p className="mt-2 text-[16px] font-bold text-[#07103a]">Greenline Home Works ✓</p>
        <p className="text-[13px] text-[#07103a]/60">4.8 ★, 64 projects, 0.6 km, team of 14 · Free visit</p>
      </button>
      <div className="mt-4 space-y-3">
        <ListRow title="Periyar Builders" subtitle="4.7 ★, 91 projects, 3.2 km, team of 22" meta="Free visit" photoSrc={P + "periyar-builders.jpg"} />
        <ListRow title="Shaji Paul Interiors ✓" subtitle="4.9 ★, 37 projects, 1.1 km" meta="₹500" photoSrc={P + "shaji-paul.jpg"} />
      </div>
    </div>
  );
}

/* 27. Contractor profile -------------------------------------------------*/
function ContractorProfileContent({ onAction }: { onAction: OnAction }) {
  return (
    <div>
      <div className="relative h-56 w-full">
        <HeroPhoto src={P + "greenline-hero.jpg"} alt="A bathroom Greenline Home Works retiled, see 18 projects" className="h-56" />
        <PhotoBackHit onBack={() => onAction(back)} />
      </div>
      <div className="px-5 pt-5">
        <ScreenHeading>Greenline Home Works</ScreenHeading>
        <ScreenSubtext>Run by Thomas George, since 2012</ScreenSubtext>
        <StatCols stats={[{ value: "4.8", label: "rating" }, { value: "64", label: "projects" }, { value: "14", label: "in the team" }]} />
        <SectionLabel>Portfolio</SectionLabel>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Photo src={P + "greenline-bathroom.jpg"} alt="A bathroom Greenline finished" className="aspect-square" />
            <p className="mt-1 text-[12px] font-bold text-[#07103a]">Bathroom</p>
            <p className="text-[11px] text-[#07103a]/55">₹84,000, 9 days</p>
          </div>
          <div>
            <Photo src={P + "greenline-dining.jpg"} alt="A dining and kitchen Greenline finished" className="aspect-square" />
            <p className="mt-1 text-[12px] font-bold text-[#07103a]">Dining and kitchen</p>
            <p className="text-[11px] text-[#07103a]/55">₹3,20,000, 24 days</p>
          </div>
        </div>
        <SectionLabel>What they take on</SectionLabel>
        <p className="pb-24 text-[13px] text-[#07103a]/70">Bathrooms, tiling, painting, plastering, carpentry.</p>
      </div>
    </div>
  );
}
function ContractorProfileOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("my-jobs"))}>Book a visit</PrimaryAction>
    </ActionBar>
  );
}

/* 28. Shops --------------------------------------------------------------*/
function ShopsContent({ onAction }: { onAction: OnAction }) {
  const sections: [string, string, string, string, string?, string?][] = [
    ["Rent tools", "tool-shops", "Hammer drill", "Ladder, 6 step", "jaya-drill.jpg", "jaya-ladder.jpg"],
    ["Buy materials", "material-shops", "Paint and putty", "Tiles and cement", "paint-house-paint.jpg"],
    ["Gates, steel", "workshops", "Gates and grills", "Steel roofs", "gateworks-gate.jpg", "gateworks-roof.jpg"],
  ];
  return (
    <div className="px-5 pt-14 pb-6">
      <ScreenHeading>What does the job need?</ScreenHeading>
      <div className="mt-4 rounded-xl border border-black/15 px-4 py-3.5 text-[14px] text-[#07103a]/50">Drill, tiles, gate</div>
      {sections.map(([title, target, a, b, photoA, photoB]) => (
        <div key={title}>
          <button type="button" onClick={() => onAction(go(target))} className="mt-6 flex w-full items-center justify-between text-left">
            <span className="text-[16px] font-bold text-[#07103a]">{title}</span>
            <span className="text-[13px] font-bold text-[#3b5bdb]">See all</span>
          </button>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <GridTile title={a} photoSrc={photoA ? P + photoA : undefined} onClick={() => onAction(go(target))} />
            <GridTile title={b} photoSrc={photoB ? P + photoB : undefined} onClick={() => onAction(go(target))} />
          </div>
        </div>
      ))}
    </div>
  );
}
function ShopsOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="shops" onAction={onAction} />;
}

/* 29. Tool shops -----------------------------------------------------*/
function ToolShopsContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14 pb-6">
      <BackButton onBack={() => onAction(back)} />
      <h3 className="text-[24px] font-bold text-[#07103a]">Tool rental shops</h3>
      <div className="mt-3 flex gap-2">
        <Chip active>Rent tools</Chip>
        <Chip onClick={() => onAction(go("material-shops"))}>Materials</Chip>
        <Chip onClick={() => onAction(go("workshops"))}>Made to order</Chip>
      </div>
      <p className="mt-4 text-[13px] font-bold text-[#07103a]">11 shops</p>
      <div className="mt-2 space-y-3">
        <ListRow title="Jaya Tools" subtitle="4.8 ★, 340 rentals, 1.4 km" meta="₹150/day" photoSrc={P + "jaya-tools-hero.jpg"} onClick={() => onAction(go("tool-shop"))} />
        <ListRow title="Metro Rentals" subtitle="4.5 ★, 128 rentals, 2.3 km" meta="₹150/day" initials="MR" />
        <ListRow title="Periyar Equipment" subtitle="4.7 ★, 86 rentals, 3.1 km" meta="₹900/day" initials="PE" />
      </div>
    </div>
  );
}
function ToolShopsOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("job-sent"))}>Ask 3 shops</PrimaryAction>
    </ActionBar>
  );
}

/* 30. Tool shop ----------------------------------------------------------*/
function ToolShopContent({ onAction }: { onAction: OnAction }) {
  return (
    <div>
      <div className="relative h-44 w-full">
        <HeroPhoto src={P + "jaya-tools-hero.jpg"} alt="Jaya Tools — a wall of hand and power tools" className="h-44" />
        <PhotoBackHit onBack={() => onAction(back)} />
      </div>
      <div className="px-5 pt-5">
        <ScreenHeading>Jaya Tools</ScreenHeading>
        <ScreenSubtext>Tool rental in Kakkanad</ScreenSubtext>
        <StatCols stats={[{ value: "4.8", label: "rating" }, { value: "340", label: "rentals" }, { value: "1.4 km", label: "from you" }]} />
        <SectionLabel>Rent by the day</SectionLabel>
        <div className="space-y-1">
          <ListRow title="Hammer drill" subtitle="2 free today" meta="₹350" photoSrc={P + "jaya-drill.jpg"} onClick={() => onAction(go("rent-tool"))} />
          <ListRow title="Ladder, 6 step" subtitle="5 free today" meta="₹150" photoSrc={P + "jaya-ladder.jpg"} />
          <ListRow title="Concrete mixer" subtitle="Free from Wednesday" meta="₹900" photoSrc={P + "jaya-mixer.jpg"} />
        </div>
      </div>
    </div>
  );
}
function ToolShopOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("messages"))}>Message shop</PrimaryAction>
    </ActionBar>
  );
}

/* 31. Rent a tool ------------------------------------------------------- */
function RentToolContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <Photo src={P + "hammer-drill-detail.jpg"} alt="Hammer drill for rent" className="h-44 w-full" />
      <ScreenHeading>Hammer drill</ScreenHeading>
      <ScreenSubtext>₹350 a day from Jaya Tools, 1.4 km</ScreenSubtext>
      <SectionLabel>How long?</SectionLabel>
      <div className="flex gap-2">
        <Chip>1 day</Chip>
        <Chip active>2 days</Chip>
        <Chip>3 days</Chip>
        <Chip>1 week</Chip>
      </div>
      <SectionLabel>How do you want it?</SectionLabel>
      <div className="flex gap-2">
        <Chip active>Bring it to me</Chip>
        <Chip>I will collect it</Chip>
      </div>
      <div className="mt-6 divide-y divide-black/10 border-t border-black/10 text-[14px]">
        <div className="flex justify-between py-3"><span className="text-[#07103a]/60">Rent, 2 days</span><span className="font-bold text-[#07103a]">₹700</span></div>
        <div className="flex justify-between py-3"><span className="text-[#07103a]/60">Delivery and pick up</span><span className="font-bold text-[#07103a]">₹80</span></div>
        <div className="flex justify-between py-3"><span className="font-bold text-[#07103a]">Total</span><span className="font-bold text-[#07103a]">₹780</span></div>
      </div>
    </div>
  );
}
function RentToolOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("my-jobs"))}>Book it</PrimaryAction>
    </ActionBar>
  );
}

/* 32. Material shops ------------------------------------------------- */
function MaterialShopsContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14 pb-6">
      <BackButton onBack={() => onAction(back)} />
      <h3 className="text-[24px] font-bold text-[#07103a]">Material shops</h3>
      <div className="mt-3 flex gap-2">
        <Chip onClick={() => onAction(go("tool-shops"))}>Rent tools</Chip>
        <Chip active>Materials</Chip>
        <Chip onClick={() => onAction(go("workshops"))}>Made to order</Chip>
      </div>
      <p className="mt-4 text-[13px] font-bold text-[#07103a]">23 shops</p>
      <div className="mt-2 space-y-3">
        <ListRow title="Kakkanad Paint House" subtitle="4.6 ★, 212 orders, 900 m" meta="Today" photoSrc={P + "paint-house-hero.jpg"} onClick={() => onAction(go("material-shop"))} />
        <ListRow title="Jaya Hardware" subtitle="4.8 ★, 305 orders, 1.4 km" meta="Today" initials="JH" />
        <ListRow title="Kerala Cement Yard" subtitle="4.5 ★, 148 orders, 3.6 km" meta="Tomorrow" initials="KC" />
      </div>
    </div>
  );
}
function MaterialShopsOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("job-needs"))}>Send my list</PrimaryAction>
    </ActionBar>
  );
}

/* 33. Material shop -------------------------------------------------- */
function MaterialShopContent({ onAction }: { onAction: OnAction }) {
  return (
    <div>
      <div className="relative h-44 w-full">
        <HeroPhoto src={P + "paint-house-hero.jpg"} alt="Kakkanad Paint House — shelves of paint" className="h-44" />
        <PhotoBackHit onBack={() => onAction(back)} />
      </div>
      <div className="px-5 pt-5">
        <ScreenHeading>Kakkanad Paint House</ScreenHeading>
        <ScreenSubtext>Paint, putty and painting tools</ScreenSubtext>
        <StatCols stats={[{ value: "4.6", label: "rating" }, { value: "212", label: "orders" }, { value: "900 m", label: "from you" }]} />
        <SectionLabel>What they sell</SectionLabel>
        <div className="space-y-1 pb-6">
          <ListRow title="Wall paint" subtitle="Inside and outside, any colour" meta="₹240/litre" photoSrc={P + "paint-house-paint.jpg"} />
          <ListRow title="Putty and primer" subtitle="5 kg and 20 kg packs" meta="₹45/kg" photoSrc={P + "paint-house-putty.jpg"} />
          <ListRow title="Ladders to rent" subtitle="6 and 8 step" meta="₹150/day" photoSrc={P + "paint-house-ladder.jpg"} />
        </div>
      </div>
    </div>
  );
}
function MaterialShopOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("job-needs"))}>Send my list</PrimaryAction>
    </ActionBar>
  );
}

/* 34. Workshops -------------------------------------------------------- */
function WorkshopsContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14 pb-6">
      <BackButton onBack={() => onAction(back)} />
      <h3 className="text-[24px] font-bold text-[#07103a]">Gate and steel workshops</h3>
      <div className="mt-3 flex gap-2">
        <Chip onClick={() => onAction(go("tool-shops"))}>Rent tools</Chip>
        <Chip onClick={() => onAction(go("material-shops"))}>Materials</Chip>
        <Chip active>Made to order</Chip>
      </div>
      <p className="mt-4 text-[13px] font-bold text-[#07103a]">14 workshops</p>
      <div className="mt-2 space-y-3">
        <ListRow title="Vinayaka Welding" subtitle="4.5 ★, 57 fitted, 1.9 km" meta="₹300 visit" initials="VW" />
        <ListRow title="Safe Home Grills" subtitle="4.6 ★, 112 fitted, 2.7 km" meta="Free visit" initials="SG" />
        <ListRow title="Cochin Gate Works ✓" subtitle="4.8 ★, 41 fitted, 3.5 km" meta="Free visit" photoSrc={P + "gateworks-hero.jpg"} onClick={() => onAction(go("workshop"))} />
      </div>
    </div>
  );
}
function WorkshopsOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("post-big-job"))}>Post it</PrimaryAction>
    </ActionBar>
  );
}

/* 35. Workshop ----------------------------------------------------------*/
function WorkshopContent({ onAction }: { onAction: OnAction }) {
  return (
    <div>
      <div className="relative h-56 w-full">
        <HeroPhoto src={P + "gateworks-hero.jpg"} alt="A sliding steel gate fitted by Cochin Gate Works" className="h-56" />
        <PhotoBackHit onBack={() => onAction(back)} />
      </div>
      <div className="px-5 pt-5">
        <ScreenHeading>Cochin Gate Works ✓</ScreenHeading>
        <ScreenSubtext>Gates, grills and steel roofs</ScreenSubtext>
        <StatCols stats={[{ value: "4.8", label: "rating" }, { value: "41", label: "fitted" }, { value: "3.5 km", label: "from you" }]} />
        <SectionLabel>Finished work</SectionLabel>
        <div className="grid grid-cols-2 gap-3 pb-24">
          <div>
            <Photo src={P + "gateworks-gate.jpg"} alt="A sliding gate, 12 ft" className="aspect-square" />
            <p className="mt-1 text-[12px] font-bold text-[#07103a]">Sliding gate, 12 ft</p>
            <p className="text-[11px] text-[#07103a]/55">₹68,000, 9 days</p>
          </div>
          <div>
            <Photo src={P + "gateworks-roof.jpg"} alt="A terrace roof" className="aspect-square" />
            <p className="mt-1 text-[12px] font-bold text-[#07103a]">Terrace roof</p>
            <p className="text-[11px] text-[#07103a]/55">₹1,45,000, 12 days</p>
          </div>
        </div>
      </div>
    </div>
  );
}
function WorkshopOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("my-jobs"))}>Book a measuring visit</PrimaryAction>
    </ActionBar>
  );
}

/* 36. Messages ---------------------------------------------------------- */
function MessagesContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <ScreenHeading>Messages</ScreenHeading>
      <div className="mt-4 divide-y divide-black/10 border-y border-black/10">
        <button type="button" onClick={() => onAction(go("one-job"))} className="flex w-full items-center gap-3 py-3.5 text-left">
          <Avatar initials="AD" />
          <div className="flex-1">
            <p className="text-[14px] font-bold text-[#07103a]">Arun Das</p>
            <p className="truncate text-[12px] text-[#07103a]/55">Yes, I bring sheets and tape.</p>
          </div>
          <span className="text-[11px] text-[#07103a]/45">2 min</span>
        </button>
        <button type="button" onClick={() => onAction(go("contractor-profile"))} className="flex w-full items-center gap-3 py-3.5 text-left">
          <Avatar initials="GH" />
          <div className="flex-1">
            <p className="text-[14px] font-bold text-[#07103a]">Greenline Home Works</p>
            <p className="truncate text-[12px] text-[#07103a]/55">We can visit tomorrow at 10.</p>
          </div>
          <span className="text-[11px] text-[#07103a]/45">1 hr</span>
        </button>
        <div className="flex w-full items-center gap-3 py-3.5 text-left">
          <AvatarPhoto src={P + "biju-avatar.jpg"} alt="Biju Mathew" />
          <div className="flex-1">
            <p className="text-[14px] font-bold text-[#07103a]">Biju Mathew</p>
            <p className="truncate text-[12px] text-[#07103a]/55">Thank you</p>
          </div>
          <span className="text-[11px] text-[#07103a]/45">October</span>
        </div>
      </div>
    </div>
  );
}
function MessagesOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="messages" onAction={onAction} />;
}

/* 37. Account ------------------------------------------------------------*/
function AccountContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <div className="flex items-center gap-3">
        <Avatar initials="PM" />
        <div>
          <p className="text-[17px] font-bold text-[#07103a]">Priya Menon</p>
          <p className="text-[13px] text-[#07103a]/55">+91 90000 00000</p>
        </div>
      </div>
      <div className="mt-5 divide-y divide-black/10 border-y border-black/10">
        <button type="button" onClick={() => onAction(go("painters"))} className="flex w-full items-center justify-between py-4 text-left">
          <span className="text-[14px] text-[#07103a]">My addresses</span>
          <span className="text-[13px] text-[#07103a]/50">2 ›</span>
        </button>
        <button type="button" onClick={() => onAction(go("painters"))} className="flex w-full items-center justify-between py-4 text-left">
          <span className="text-[14px] text-[#07103a]">People I liked</span>
          <span className="text-[13px] text-[#07103a]/50">3 ›</span>
        </button>
        <button type="button" onClick={() => onAction(go("my-jobs"))} className="flex w-full items-center justify-between py-4 text-left">
          <span className="text-[14px] text-[#07103a]">My reviews</span>
          <span className="text-[13px] text-[#07103a]/50">4 ›</span>
        </button>
        <div className="flex w-full items-center justify-between py-4">
          <span className="text-[14px] text-[#07103a]">Language</span>
          <span className="text-[13px] text-[#07103a]/50">English ›</span>
        </div>
        <div className="flex w-full items-center justify-between py-4">
          <span className="text-[14px] text-[#07103a]">Help</span>
          <span className="text-[13px] text-[#07103a]/50">Call or message ›</span>
        </div>
        <button type="button" onClick={() => onAction(go("welcome"))} className="w-full py-4 text-left text-[14px] font-bold text-[#07103a]">
          Log out
        </button>
      </div>
    </div>
  );
}
function AccountOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="account" onAction={onAction} />;
}

export const customerScreens: CustomerScreenDef[] = [
  { id: "welcome", Content: WelcomeContent },
  { id: "phone", Content: PhoneContent, overlay: { height: 101, Render: PhoneOverlay } },
  { id: "code", Content: CodeContent, overlay: { height: 101, Render: CodeOverlay } },
  { id: "home", Content: HomeContent, overlay: { height: 81, Render: (p) => <NavBar active="home" onAction={p.onAction} /> } },
  { id: "show-problem", Content: ShowProblemContent, overlay: { height: 101, Render: ShowProblemOverlay } },
  { id: "check-job", Content: CheckJobContent, overlay: { height: 99, Render: CheckJobOverlay } },
  { id: "job-sent", Content: JobSentContent, overlay: { height: 101, Render: JobSentOverlay } },
  { id: "prices3", Content: Prices3Content },
  { id: "arun", Content: ArunContent, overlay: { height: 101, Render: ArunOverlay } },
  { id: "booked", Content: BookedContent, overlay: { height: 101, Render: BookedOverlay } },
  { id: "my-jobs", Content: MyJobsContent, overlay: { height: 81, Render: MyJobsOverlay } },
  { id: "one-job", Content: OneJobContent, overlay: { height: 101, Render: OneJobOverlay } },
  { id: "finished-q", Content: (p) => <FinishedQuestionContent {...p} answered={false} />, overlay: { height: 104, Render: (p) => <FinishedOverlay {...p} answered={false} /> } },
  { id: "finished-a", Content: (p) => <FinishedQuestionContent {...p} answered />, overlay: { height: 104, Render: (p) => <FinishedOverlay {...p} answered /> } },
  { id: "thanks", Content: ThanksContent, overlay: { height: 101, Render: ThanksOverlay } },
  { id: "report", Content: ReportContent, overlay: { height: 99, Render: ReportOverlay } },
  { id: "job-needs", Content: JobNeedsContent, overlay: { height: 99, Render: JobNeedsOverlay } },
  { id: "shop-prices3", Content: ShopPrices3Content },
  { id: "post-big-job", Content: PostBigJobContent, overlay: { height: 99, Render: PostBigJobOverlay } },
  { id: "quotes3", Content: Quotes3Content, overlay: { height: 99, Render: Quotes3Overlay } },
  { id: "find-painter", Content: FindPainterContent, overlay: { height: 99, Render: FindPainterOverlay } },
  { id: "painters", Content: PaintersContent },
  { id: "compare3", Content: Compare3Content, overlay: { height: 99, Render: Compare3Overlay } },
  { id: "biju", Content: BijuContent, overlay: { height: 99, Render: BijuOverlay } },
  { id: "why-trusted", Content: WhyTrustedContent },
  { id: "contractors", Content: ContractorsContent },
  { id: "contractor-profile", Content: ContractorProfileContent, overlay: { height: 99, Render: ContractorProfileOverlay } },
  { id: "shops", Content: ShopsContent, overlay: { height: 81, Render: ShopsOverlay } },
  { id: "tool-shops", Content: ToolShopsContent, overlay: { height: 99, Render: ToolShopsOverlay } },
  { id: "tool-shop", Content: ToolShopContent, overlay: { height: 99, Render: ToolShopOverlay } },
  { id: "rent-tool", Content: RentToolContent, overlay: { height: 99, Render: RentToolOverlay } },
  { id: "material-shops", Content: MaterialShopsContent, overlay: { height: 99, Render: MaterialShopsOverlay } },
  { id: "material-shop", Content: MaterialShopContent, overlay: { height: 99, Render: MaterialShopOverlay } },
  { id: "workshops", Content: WorkshopsContent, overlay: { height: 99, Render: WorkshopsOverlay } },
  { id: "workshop", Content: WorkshopContent, overlay: { height: 99, Render: WorkshopOverlay } },
  { id: "messages", Content: MessagesContent, overlay: { height: 81, Render: MessagesOverlay } },
  { id: "account", Content: AccountContent, overlay: { height: 81, Render: AccountOverlay } },
];

export const customerStartId = "welcome";
