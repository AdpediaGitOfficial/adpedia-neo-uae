"use client";

import {
  BackButton,
  ScreenHeading,
  ScreenSubtext,
  SectionLabel,
  Chip,
  InfoCallout,
  Avatar,
  Photo,
  HeroPhoto,
  ListRow,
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
  ProgressDots,
  Stepper,
  ToggleRow,
} from "./blocks";

const P = "/images/products/buildora-proto/";

export type ScreenAction = { type: "navigate"; target: string } | { type: "back" };
export type OnAction = (action: ScreenAction) => void;
export type OverlayDef = { height: number; Render: React.ComponentType<{ onAction: OnAction }> };
export type WorkerScreenDef = {
  id: string;
  Content: React.ComponentType<{ onAction: OnAction }>;
  overlay?: OverlayDef;
};

const go = (target: string): ScreenAction => ({ type: "navigate", target });
const back: ScreenAction = { type: "back" };

type Tab = "today" | "jobs" | "nearby" | "messages" | "page";
const navTargets: Record<Tab, string> = {
  today: "today",
  jobs: "my-jobs",
  nearby: "nearby",
  messages: "messages",
  page: "my-page",
};
const navTabs = [
  { id: "today" as Tab, label: "Today", icon: "Home" as const },
  { id: "jobs" as Tab, label: "My jobs", icon: "Briefcase" as const },
  { id: "nearby" as Tab, label: "Nearby", icon: "Store" as const },
  { id: "messages" as Tab, label: "Messages", icon: "MessageCircle" as const },
  { id: "page" as Tab, label: "My page", icon: "User" as const },
];
function NavBar({ active, onAction }: { active: Tab; onAction: OnAction }) {
  return <BottomNav active={active} onNavigate={(tab) => onAction(go(navTargets[tab]))} tabs={navTabs} />;
}

/* 1. Welcome ---------------------------------------------------------- */
function WelcomeContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="flex h-full flex-col justify-end px-5 pb-10">
      <Photo src={P + "logo-lockup.png"} alt="Buildora" className="mb-6 h-14 w-[250px] !rounded-none bg-transparent" />
      <ScreenHeading>Get work near you</ScreenHeading>
      <ScreenSubtext>For contractors, workers, shops and workshops</ScreenSubtext>
      <div className="mt-4 flex gap-2">
        <LangChip>മലയാളം</LangChip>
        <LangChip active>English</LangChip>
        <LangChip>हिन्दी</LangChip>
      </div>
      <div className="mt-10 flex flex-col gap-3">
        <CoralAction onClick={() => onAction(go("phone"))}>Log in</CoralAction>
        <OutlineAction onClick={() => onAction(go("join-work"))}>Join Buildora, free</OutlineAction>
      </div>
    </div>
  );
}

/* 2. Phone number ------------------------------------------------------*/
function PhoneContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Log in</ScreenHeading>
      <ScreenSubtext>Use the number you joined with</ScreenSubtext>
      <p className="mt-6 text-[12px] font-semibold text-[#07103a]/60">Phone number</p>
      <div className="mt-2 flex items-center gap-2 rounded-xl border-2 border-[#07103a] px-4 py-3.5">
        <span className="text-[15px] text-[#07103a]/60">+91</span>
        <span className="text-[15px] font-bold text-[#07103a]">90000 00000</span>
      </div>
      <p className="mt-3 text-[13px] text-[#07103a]/55">We send a 6 digit code. There is no password to remember.</p>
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

/* 3. Code ----------------------------------------------------------------*/
function CodeContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Enter the code</ScreenHeading>
      <ScreenSubtext>Sent to +91 90000 00000</ScreenSubtext>
      <div className="mt-6 flex gap-2">
        {["4", "1", "7", "2", "0", "5"].map((d, i) => (
          <span key={i} className="flex h-14 flex-1 items-center justify-center rounded-xl border border-black/15 text-[18px] font-bold text-[#07103a]">
            {d}
          </span>
        ))}
      </div>
      <p className="mt-3 text-[13px] text-[#07103a]/55">
        New code in 0:24 <span className="font-bold text-[#3b5bdb]">Call me instead</span>
      </p>
      <button type="button" onClick={() => onAction(go("phone"))} className="mt-3 text-[13px] font-bold text-[#3b5bdb]">
        Change number
      </button>
      <InfoCallout title="Never share this code">Buildora will never call and ask for it.</InfoCallout>
    </div>
  );
}
function CodeOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("today"))}>Log in</PrimaryAction>
    </ActionBar>
  );
}

/* 4. Join: your work (1 of 4) ------------------------------------------- */
function JoinWorkContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-10">
      <BackButton onBack={() => onAction(back)} />
      <ProgressDots step={1} total={4} />
      <ScreenHeading>What work do you do?</ScreenHeading>
      <ScreenSubtext>Choose up to 3</ScreenSubtext>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <GridTile title="Painting" meta="Chosen" photoSrc={P + "cat-painting.jpg"} />
        <GridTile title="Plumbing" photoSrc={P + "cat-plumbing.jpg"} />
        <GridTile title="Electrical" photoSrc={P + "cat-electrical.jpg"} />
        <GridTile title="Plastering" meta="Chosen" photoSrc={P + "cat-plastering.jpg"} />
        <GridTile title="Masonry" photoSrc={P + "cat-masonry.jpg"} />
        <GridTile title="Gypsum ceiling" photoSrc={P + "cat-gypsum.jpg"} />
      </div>
      <button type="button" className="mt-4 text-[13px] font-bold text-[#3b5bdb]">
        Other work
      </button>
    </div>
  );
}
function JoinWorkOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <div className="flex h-full flex-col justify-center gap-1 px-5">
      <PrimaryAction onClick={() => onAction(go("join-price-area"))}>Continue</PrimaryAction>
      <p className="text-center text-[12px] text-[#07103a]/50">Saved. You can finish later.</p>
    </div>
  );
}

/* 5. Join: price and area (2 of 4) -------------------------------------------*/
function JoinPriceAreaContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-10">
      <BackButton onBack={() => onAction(back)} />
      <ProgressDots step={2} total={4} />
      <ScreenHeading>Your price for a day</ScreenHeading>
      <ScreenSubtext>You can change it any time</ScreenSubtext>
      <div className="mt-4">
        <Stepper value="₹950" />
      </div>
      <p className="mt-3 text-[13px] text-[#07103a]/55">Most painters in Kakkanad charge ₹1,000 to ₹1,400. A lower price can help you get your first jobs.</p>
      <SectionLabel>How far will you go?</SectionLabel>
      <ScreenSubtext>From Kakkanad</ScreenSubtext>
      <div className="mt-2 grid grid-cols-4 gap-2">
        <Chip>5 km</Chip>
        <Chip active>10 km</Chip>
        <Chip>20 km</Chip>
        <Chip>All Kochi</Chip>
      </div>
      <SectionLabel>Which days?</SectionLabel>
      <div className="grid grid-cols-5 gap-2">
        <Chip active>Mon</Chip>
        <Chip active>Tue</Chip>
        <Chip active>Wed</Chip>
        <Chip active>Thu</Chip>
        <Chip active>Fri</Chip>
      </div>
      <div className="mt-2 grid grid-cols-5 gap-2">
        <Chip active>Sat</Chip>
        <Chip>Sun</Chip>
      </div>
    </div>
  );
}
function JoinPriceAreaOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <div className="flex h-full flex-col justify-center gap-1 px-5">
      <PrimaryAction onClick={() => onAction(go("join-photos"))}>Continue</PrimaryAction>
      <p className="text-center text-[12px] text-[#07103a]/50">Saved. You can finish later.</p>
    </div>
  );
}

/* 6. Join: photos (3 of 4) ---------------------------------------*/
function JoinPhotosContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-10">
      <BackButton onBack={() => onAction(back)} />
      <ProgressDots step={3} total={4} />
      <ScreenHeading>Show yourself and your work</ScreenHeading>
      <ScreenSubtext>People with work photos are easier to choose</ScreenSubtext>
      <SectionLabel>Your photo</SectionLabel>
      <ScreenSubtext>Face clear, no cap or sunglasses</ScreenSubtext>
      <button type="button" className="mt-3 flex h-28 w-28 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-black/20 text-[13px] font-semibold text-[#07103a]/70">
        Take photo
      </button>
      <SectionLabel>Finished work</SectionLabel>
      <ScreenSubtext>Add at least 3. Use daylight.</ScreenSubtext>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <Photo src={P + "arun-work-1.jpg"} alt="" className="aspect-square" />
        <Photo src={P + "arun-work-2.jpg"} alt="" className="aspect-square" />
        <button type="button" className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-black/20 text-[12px] font-semibold text-[#07103a]/70">
          1 more
        </button>
      </div>
    </div>
  );
}
function JoinPhotosOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <div className="flex h-full flex-col justify-center gap-1 px-5">
      <PrimaryAction onClick={() => onAction(go("join-get-checked"))}>Continue</PrimaryAction>
      <p className="text-center text-[12px] text-[#07103a]/50">Saved. You can finish later.</p>
    </div>
  );
}

/* 7. Join: get checked (4 of 4) -----------------------------------------*/
function JoinGetCheckedContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-10">
      <BackButton onBack={() => onAction(back)} />
      <ProgressDots step={4} total={4} />
      <ScreenHeading>Meet our Kochi team</ScreenHeading>
      <ScreenSubtext>It takes 20 minutes and it is free</ScreenSubtext>
      <div className="mt-4 flex flex-col">
        <TrustRow label="ID card — we only look at it. Customers never see it." value="" />
        <TrustRow label="3 past customers — tell them we will call to ask about your work." value="" />
        <TrustRow label="One tool you use daily — so we can talk about how you work." value="" />
      </div>
      <SectionLabel>Where?</SectionLabel>
      <div className="grid grid-cols-2 gap-2">
        <Chip active>Kakkanad office</Chip>
        <Chip>Come to me</Chip>
      </div>
      <SectionLabel>When?</SectionLabel>
      <div className="grid grid-cols-2 gap-2">
        <Chip>Tomorrow, 10 am</Chip>
        <Chip active>Tomorrow, 5 pm</Chip>
        <Chip>Thu, 10 am</Chip>
        <Chip>Sun, 11 am</Chip>
      </div>
    </div>
  );
}
function JoinGetCheckedOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("meeting-booked"))}>Book my meeting</PrimaryAction>
    </ActionBar>
  );
}

/* 8. Meeting booked ------------------------------------------------------*/
function MeetingBookedContent() {
  return (
    <div className="px-5 pt-14">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#3b5bdb]">
        <span className="text-[#3b5bdb]">✓</span>
      </div>
      <ScreenHeading>See you tomorrow, 5 pm</ScreenHeading>
      <ScreenSubtext>Buildora office, Kakkanad</ScreenSubtext>
      <p className="mt-4 text-[13px] text-[#07103a]/60">Bring your ID card and one tool you use every day. Tell 3 past customers that we will call them.</p>
    </div>
  );
}
function MeetingBookedOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("you-are-live"))}>After the meeting</PrimaryAction>
    </ActionBar>
  );
}

/* 9. You are live ------------------------------------------------------*/
function YouAreLiveContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>You are live, Arun</ScreenHeading>
      <ScreenSubtext>This is how customers see you</ScreenSubtext>
      <div className="mt-4">
        <ListRow title="Arun Das" subtitle="New · 3 customers called · Checked in person" meta="₹950" photoSrc={P + "arun-hero.jpg"} />
      </div>
      <SectionLabel>Get your first job faster</SectionLabel>
      <div className="flex flex-col">
        <TrustRow label="Say when you are free — open the app each morning and tap Free today" value="" />
        <TrustRow label="Reply within a day — fast replies bring you more jobs" value="" />
        <TrustRow label="Tell past customers — send them your page on WhatsApp" value="" />
      </div>
      <InfoCallout title="After 10 good jobs">You can earn the Trusted badge. You do not need to apply or pay.</InfoCallout>
    </div>
  );
}
function YouAreLiveOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("today"))}>I am free today</PrimaryAction>
    </ActionBar>
  );
}

/* 10. Today --------------------------------------------------------------*/
function TodayContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-8">
      <div className="flex items-center gap-2">
        <Photo src={P + "logo-lockup.png"} alt="" className="h-9 w-9 !rounded-none bg-transparent" />
        <ScreenHeading>Hello, Arun</ScreenHeading>
      </div>
      <div className="mt-4 rounded-xl bg-[#07103a]/5 p-4">
        <ToggleRow title="I am free today" subtitle="Customers and contractors see this" on />
      </div>
      <SectionLabel>New for you</SectionLabel>
      <div className="rounded-xl border border-black/10 p-4">
        <HeroPhoto src={P + "wall-damp-wide.jpg"} alt="Damp bedroom wall" className="h-40 rounded-xl" />
        <p className="mt-3 text-[12px] text-[#07103a]/55">From a customer</p>
        <p className="text-[15px] font-bold text-[#07103a]">Plaster repair and repaint</p>
        <p className="text-[13px] text-[#07103a]/60">Kakkanad, 1.7 km</p>
        <PrimaryAction onClick={() => onAction(go("see-job"))}>See the job</PrimaryAction>
      </div>
      <div className="mt-3">
        <ListRow title="Paint 4 rooms, 3 days" subtitle="From a contractor, 2.2 km" meta="You earn ₹2,850" photoSrc={P + "rahul-living.jpg"} onClick={() => onAction(go("work-from-contractor"))} />
      </div>
      <SectionLabel>Next job</SectionLabel>
      <ListRow title="Ceiling repaint" subtitle="Tomorrow, 9 am, Edappally · ₹4,200, agreed" onClick={() => onAction(go("on-the-day"))} />
    </div>
  );
}
function TodayOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="today" onAction={onAction} />;
}

/* 11. See the job ------------------------------------------------------*/
function SeeJobContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <HeroPhoto src={P + "wall-damp-wide.jpg"} alt="Damp bedroom wall" className="h-44 rounded-xl" />
      <ScreenHeading>
        <span className="mt-4 block">Plaster repair and repaint</span>
      </ScreenHeading>
      <ScreenSubtext>Bedroom wall, Kakkanad, 1.7 km from you</ScreenSubtext>
      <div className="mt-3 flex items-center gap-3 rounded-xl bg-[#07103a]/5 p-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#07103a] text-white">▶</span>
        <span className="flex-1 text-[13px] text-[#07103a]/80">&quot;The bedroom wall is damp and plaster is falling off.&quot;</span>
        <span className="text-[11px] text-[#07103a]/50">14 sec</span>
      </div>
      <div className="mt-4 flex flex-col">
        <TrustRow label="When" value="Any day this week" good={false} />
        <TrustRow label="Usual price nearby" value="₹2,800 to ₹3,600" good={false} />
        <TrustRow label="Sent to" value="You and 2 others" good={false} />
      </div>
      <p className="mt-3 text-[13px] text-[#07103a]/55">You see the address and phone number when the customer chooses you.</p>
    </div>
  );
}
function SeeJobOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <SecondaryAction onClick={() => onAction(go("today"))}>Not for me</SecondaryAction>
      <PrimaryAction onClick={() => onAction(go("give-price"))}>Give my price</PrimaryAction>
    </ActionBar>
  );
}

/* 12. Give a price ------------------------------------------------------*/
function GivePriceContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Your price for this job</ScreenHeading>
      <ScreenSubtext>Most ask ₹2,800 to ₹3,600</ScreenSubtext>
      <div className="mt-4">
        <Stepper value="₹3,200" />
      </div>
      <SectionLabel>What is included?</SectionLabel>
      <div className="grid grid-cols-2 gap-2">
        <Chip active>Work and materials</Chip>
        <Chip>Only my work</Chip>
      </div>
      <SectionLabel>When can you start?</SectionLabel>
      <div className="grid grid-cols-4 gap-2">
        <Chip>Tue</Chip>
        <Chip active>Wed</Chip>
        <Chip>Thu</Chip>
        <Chip>Fri</Chip>
      </div>
      <SectionLabel>How long will it take?</SectionLabel>
      <div className="grid grid-cols-4 gap-2">
        <Chip>Half day</Chip>
        <Chip>1 day</Chip>
        <Chip active>2 days</Chip>
        <Chip>3 days</Chip>
      </div>
      <InfoCallout title="Not sure about the damp?">Ask for a visit first. A careful price helps you keep to it.</InfoCallout>
    </div>
  );
}
function GivePriceOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <SecondaryAction onClick={() => onAction(go("price-sent"))}>Visit first</SecondaryAction>
      <PrimaryAction onClick={() => onAction(go("price-sent"))}>Send my price</PrimaryAction>
    </ActionBar>
  );
}

/* 13. Price sent ------------------------------------------------------*/
function PriceSentContent() {
  return (
    <div className="px-5 pt-14">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#3b5bdb]">
        <span className="text-[#3b5bdb]">✓</span>
      </div>
      <ScreenHeading>Your price is sent</ScreenHeading>
      <ScreenSubtext>Plaster repair and repaint, ₹3,200</ScreenSubtext>
      <p className="mt-4 text-[13px] text-[#07103a]/60">The customer sees up to 3 prices. We send you a message when they choose.</p>
    </div>
  );
}
function PriceSentOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <SecondaryAction onClick={() => onAction(go("got-job"))}>If they choose me</SecondaryAction>
      <PrimaryAction onClick={() => onAction(go("today"))}>Back to today</PrimaryAction>
    </ActionBar>
  );
}

/* 14. You got the job ------------------------------------------------------*/
function GotJobContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>You got the job, Arun</ScreenHeading>
      <ScreenSubtext>Priya chose you from 3 people</ScreenSubtext>
      <div className="mt-4 flex flex-col rounded-xl border border-black/10 p-4">
        <div className="flex items-center justify-between py-1.5">
          <span className="text-[13px] text-[#07103a]/60">Start</span>
          <span className="text-[14px] font-bold text-[#07103a]">Wed 30 Dec, 9 am</span>
        </div>
        <div className="flex items-center justify-between py-1.5">
          <span className="text-[13px] text-[#07103a]/60">Time</span>
          <span className="text-[14px] font-bold text-[#07103a]">2 days</span>
        </div>
        <div className="flex items-center justify-between py-1.5">
          <span className="text-[13px] text-[#07103a]/60">Agreed price</span>
          <span className="text-[14px] font-bold text-[#07103a]">₹3,200</span>
        </div>
      </div>
      <SectionLabel>Priya Menon</SectionLabel>
      <ScreenSubtext>Flat 4B, Rose Villa, near Infopark Road, Kakkanad</ScreenSubtext>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <button type="button" onClick={() => onAction(go("conversation"))} className="flex flex-col items-center gap-1.5 rounded-xl border border-black/15 py-3 text-[13px] font-semibold text-[#07103a]">
          Call
        </button>
        <button type="button" onClick={() => onAction(go("conversation"))} className="flex flex-col items-center gap-1.5 rounded-xl border border-black/15 py-3 text-[13px] font-semibold text-[#07103a]">
          Message
        </button>
        <span className="flex flex-col items-center gap-1.5 rounded-xl border border-black/15 py-3 text-[13px] font-semibold text-[#07103a]">Map</span>
      </div>
      <SectionLabel>Materials for this job</SectionLabel>
      <ListRow title="Get prices from 3 shops" subtitle="Putty, plaster, primer, paint" onClick={() => onAction(go("material-shops"))} />
    </div>
  );
}
function GotJobOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("on-the-day"))}>Done</PrimaryAction>
    </ActionBar>
  );
}

/* 15. On the day ------------------------------------------------------*/
function OnTheDayContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Priya&apos;s bedroom wall</ScreenHeading>
      <ScreenSubtext>Wed 30 Dec, agreed price ₹3,200</ScreenSubtext>
      <div className="mt-4 flex flex-col">
        <div className="flex items-center gap-3 border-b border-black/10 py-3">
          <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#07103a]" />
          <span className="flex-1 text-[14px] font-bold text-[#07103a]">
            On my way<span className="block text-[12px] font-normal text-[#07103a]/55">8:40 am</span>
          </span>
          <span className="text-[13px] font-bold text-[#3b5bdb]">Done</span>
        </div>
        <div className="flex items-center gap-3 border-b border-black/10 py-3">
          <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#07103a]" />
          <span className="flex-1 text-[14px] font-bold text-[#07103a]">
            Work started<span className="block text-[12px] font-normal text-[#07103a]/55">9:05 am</span>
          </span>
          <span className="text-[13px] font-bold text-[#3b5bdb]">Done</span>
        </div>
        <div className="flex items-center gap-3 py-3">
          <span className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-black/20" />
          <span className="flex-1 text-[14px] font-bold text-[#07103a]">
            Finished<span className="block text-[12px] font-normal text-[#07103a]/55">Add photos when you finish</span>
          </span>
        </div>
      </div>
      <ListRow title="Found extra work?" subtitle="Ask Priya before you do it" onClick={() => onAction(go("extra-work"))} />
      <div className="mt-3 flex gap-5">
        <button type="button" onClick={() => onAction(go("conversation"))} className="text-[13px] font-bold text-[#3b5bdb]">
          Call Priya
        </button>
        <button type="button" onClick={() => onAction(go("not-paid"))} className="text-[13px] font-bold text-[#3b5bdb]">
          Get help from Buildora
        </button>
      </div>
    </div>
  );
}
function OnTheDayOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("finish-job"))}>I have finished</PrimaryAction>
    </ActionBar>
  );
}

/* 16. Extra work ------------------------------------------------------*/
function ExtraWorkContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Extra work</ScreenHeading>
      <ScreenSubtext>Priya must say yes before you start it</ScreenSubtext>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Photo src={P + "wall-before.jpg"} alt="Leaking pipe behind wall" className="aspect-square" />
        <button type="button" className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-black/20 text-[13px] font-semibold text-[#07103a]/70">
          Add photo
        </button>
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#07103a]/5 p-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#07103a] text-white">▶</span>
        <span className="flex-1 text-[13px] text-[#07103a]/80">&quot;A pipe behind the wall is leaking. It must be closed first.&quot;</span>
        <span className="text-[11px] text-[#07103a]/50">9 sec</span>
      </div>
      <SectionLabel>Extra price</SectionLabel>
      <Stepper value="₹600" />
      <div className="mt-4 flex items-center justify-between">
        <span className="text-[13px] text-[#07103a]/60">Agreed price</span>
        <span className="text-[13px] text-[#07103a]/60">₹3,200</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[14px] font-bold text-[#07103a]">New total</span>
        <span className="text-[16px] font-bold text-[#07103a]">₹3,800</span>
      </div>
      <p className="mt-2 text-[12px] text-[#07103a]/55">If Priya says yes, the new total becomes your agreed price. It does not hurt your record.</p>
    </div>
  );
}
function ExtraWorkOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("on-the-day"))}>Ask Priya</PrimaryAction>
    </ActionBar>
  );
}

/* 17. Finish the job ------------------------------------------------------*/
function FinishJobContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Show the finished wall</ScreenHeading>
      <ScreenSubtext>Stand in the same place as the first photo</ScreenSubtext>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="relative">
          <span className="absolute left-2 top-2 z-10 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#07103a]">Before</span>
          <Photo src={P + "wall-before.jpg"} alt="Before" className="aspect-square" />
        </div>
        <div className="relative">
          <span className="absolute left-2 top-2 z-10 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#07103a]">After</span>
          <Photo src={P + "wall-after.jpg"} alt="After" className="aspect-square" />
        </div>
      </div>
      <SectionLabel>How much were you paid?</SectionLabel>
      <Stepper value="₹3,200" />
      <SectionLabel>How?</SectionLabel>
      <div className="grid grid-cols-3 gap-2">
        <Chip active>UPI</Chip>
        <Chip>Cash</Chip>
        <Chip>Not paid yet</Chip>
      </div>
      <div className="mt-4 rounded-xl bg-[#07103a]/5 p-4">
        <ToggleRow title="Add to my portfolio" subtitle="If Priya agrees to share photos" on />
      </div>
    </div>
  );
}
function FinishJobOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("asked-confirm"))}>Ask Priya to confirm</PrimaryAction>
    </ActionBar>
  );
}

/* 18. Asked to confirm ------------------------------------------------------*/
function AskedConfirmContent() {
  return (
    <div className="px-5 pt-14">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#3b5bdb]">
        <span className="text-[#3b5bdb]">✓</span>
      </div>
      <ScreenHeading>Well done, Arun</ScreenHeading>
      <ScreenSubtext>We asked Priya to confirm the work</ScreenSubtext>
      <p className="mt-4 text-[13px] text-[#07103a]/60">You can go to your next job. We tell you as soon as she answers.</p>
    </div>
  );
}
function AskedConfirmOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("job-confirmed"))}>See her answer</PrimaryAction>
    </ActionBar>
  );
}

/* 19. Job confirmed ------------------------------------------------------*/
function JobConfirmedContent() {
  return (
    <div className="px-5 pt-9">
      <ScreenHeading>Priya gave you 5 stars</ScreenHeading>
      <ScreenSubtext>Job confirmed. It is on your page now.</ScreenSubtext>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="relative">
          <span className="absolute left-2 top-2 z-10 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#07103a]">Before</span>
          <Photo src={P + "wall-before.jpg"} alt="Before" className="aspect-square" />
        </div>
        <div className="relative">
          <span className="absolute left-2 top-2 z-10 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#07103a]">After</span>
          <Photo src={P + "wall-after.jpg"} alt="After" className="aspect-square" />
        </div>
      </div>
      <SectionLabel>This week</SectionLabel>
      <div className="flex flex-col gap-1.5 text-[14px]">
        <div className="flex justify-between">
          <span className="text-[#07103a]/70">Jobs finished</span>
          <span className="font-bold text-[#07103a]">3</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#07103a]/70">Bedroom wall</span>
          <span className="font-bold text-[#07103a]">₹3,200</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#07103a]/70">Two other jobs</span>
          <span className="font-bold text-[#07103a]">₹8,150</span>
        </div>
        <div className="flex justify-between border-t border-black/10 pt-1.5">
          <span className="font-bold text-[#07103a]">You earned</span>
          <span className="font-bold text-[#07103a]">₹11,350</span>
        </div>
      </div>
      <p className="mt-1 text-[12px] text-[#07103a]/55">All of it is yours. Buildora takes no share.</p>
      <div className="mt-4 rounded-xl bg-[#07103a]/5 p-4">
        <p className="text-[14px] font-bold text-[#07103a]">3 of 10 jobs to Trusted</p>
        <div className="mt-2 h-2 rounded-full bg-black/10">
          <div className="h-2 w-[30%] rounded-full bg-[#07103a]" />
        </div>
      </div>
    </div>
  );
}
function JobConfirmedOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="today" onAction={onAction} />;
}

/* 20. Work from a contractor ------------------------------------------------------*/
function WorkFromContractorContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Work from a contractor</ScreenHeading>
      <ScreenSubtext>Vembanad Homes wants you for 3 days</ScreenSubtext>
      <div className="mt-4 flex flex-col rounded-xl border border-black/10 p-4">
        <div className="flex items-center justify-between py-1.5">
          <span className="text-[13px] text-[#07103a]/60">Work</span>
          <span className="text-[14px] font-bold text-[#07103a]">Paint 4 rooms</span>
        </div>
        <div className="flex items-center justify-between py-1.5">
          <span className="text-[13px] text-[#07103a]/60">Place</span>
          <span className="text-[14px] font-bold text-[#07103a]">Thrikkakara, 2.2 km</span>
        </div>
        <div className="flex items-center justify-between py-1.5">
          <span className="text-[13px] text-[#07103a]/60">Days</span>
          <span className="text-[14px] font-bold text-[#07103a]">Mon 4 to Wed 6 Jan</span>
        </div>
        <div className="flex items-center justify-between py-1.5">
          <span className="text-[13px] text-[#07103a]/60">They give</span>
          <span className="text-[14px] font-bold text-[#07103a]">Lunch and tools</span>
        </div>
        <div className="flex items-center justify-between py-1.5">
          <span className="text-[13px] font-bold text-[#07103a]">You earn</span>
          <span className="text-[16px] font-bold text-[#07103a]">₹2,850</span>
        </div>
      </div>
      <SectionLabel>About the contractor</SectionLabel>
      <ListRow title="Vembanad Homes" subtitle="New, checked by our Kochi team · 12 workers hired before" photoSrc={P + "rahul-living.jpg"} />
      <InfoCallout title="You can also rate them">After the work, say if they paid you on time and as agreed. Other workers see this.</InfoCallout>
    </div>
  );
}
function WorkFromContractorOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <SecondaryAction onClick={() => onAction(go("today"))}>No</SecondaryAction>
      <PrimaryAction onClick={() => onAction(go("said-yes"))}>Yes, I will come</PrimaryAction>
    </ActionBar>
  );
}

/* 21. Said yes to a contractor ------------------------------------------------------*/
function SaidYesContent() {
  return (
    <div className="px-5 pt-14">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#3b5bdb]">
        <span className="text-[#3b5bdb]">✓</span>
      </div>
      <ScreenHeading>You said yes</ScreenHeading>
      <ScreenSubtext>Vembanad Homes, Mon 4 to Wed 6 Jan</ScreenSubtext>
      <p className="mt-4 text-[13px] text-[#07103a]/60">These days are now marked in your calendar. The contractor pays you directly.</p>
    </div>
  );
}
function SaidYesOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("my-jobs"))}>See my jobs</PrimaryAction>
    </ActionBar>
  );
}

/* 22. My jobs ------------------------------------------------------*/
function MyJobsContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-8">
      <ScreenHeading>My jobs</ScreenHeading>
      <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-black/5 p-1">
        <span className="rounded-lg bg-[#07103a] py-2 text-center text-[13px] font-bold text-white">
          Coming <span className="text-white/70">3</span>
        </span>
        <span className="rounded-lg py-2 text-center text-[13px] font-bold text-[#07103a]/50">
          Waiting <span className="text-[#07103a]/40">2</span>
        </span>
        <span className="rounded-lg py-2 text-center text-[13px] font-bold text-[#07103a]/50">
          Finished <span className="text-[#07103a]/40">3</span>
        </span>
      </div>
      <div className="mt-4 flex flex-col">
        <ListRow title="Ceiling repaint" subtitle="Tomorrow, 9 am, Edappally · ₹4,200, agreed" onClick={() => onAction(go("on-the-day"))} />
        <ListRow title="Priya's bedroom wall" subtitle="Wed 30 Dec, 9 am, Kakkanad · ₹3,200, agreed" photoSrc={P + "wall-after.jpg"} onClick={() => onAction(go("got-job"))} />
        <ListRow title="Study room, one wall" subtitle="Sat 2 Jan, 10 am, Vyttila · ₹2,600, agreed" onClick={() => onAction(go("got-job"))} />
      </div>
      <ListRow title="My free days" subtitle="Mark holidays and days off" onClick={() => onAction(go("free-days"))} />
    </div>
  );
}
function MyJobsOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="jobs" onAction={onAction} />;
}

/* 23. My free days ------------------------------------------------------*/
function FreeDaysContent({ onAction }: { onAction: OnAction }) {
  const days = [28, 29, 30, 31, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 23, 24];
  const job = new Set([29, 30, 31, 2]);
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>My free days</ScreenHeading>
      <ScreenSubtext>Tap a day to take it off</ScreenSubtext>
      <div className="mt-4 grid grid-cols-7 gap-1.5 text-center text-[11px] text-[#07103a]/50">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1.5">
        {days.map((d) => (
          <span
            key={d}
            className={
              "flex h-10 items-center justify-center rounded-lg text-[13px] font-bold " +
              (job.has(d) ? "bg-[#07103a] text-white" : "border border-black/10 text-[#07103a]")
            }
          >
            {d}
          </span>
        ))}
      </div>
      <div className="mt-4 flex gap-4 text-[12px] text-[#07103a]/70">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-[#07103a]" /> Job
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-black/20" /> Day off
        </span>
      </div>
      <InfoCallout title="Going home for some days?">Take many days off at once. You stay on Buildora and your ratings stay safe.</InfoCallout>
    </div>
  );
}
function FreeDaysOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <SecondaryAction onClick={() => onAction(go("my-jobs"))}>Take a week off</SecondaryAction>
      <PrimaryAction onClick={() => onAction(go("my-jobs"))}>Save</PrimaryAction>
    </ActionBar>
  );
}

/* 24. Nearby ------------------------------------------------------*/
function NearbyContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-8">
      <ScreenHeading>Near you</ScreenHeading>
      <div className="mt-3 flex items-center justify-between">
        <SectionLabel>Contractors who need people</SectionLabel>
        <span className="text-[13px] font-bold text-[#3b5bdb]">See all</span>
      </div>
      <div className="flex flex-col">
        <ListRow title="Vembanad Homes" subtitle="Painter, 3 days, 2.2 km" meta="" photoSrc={P + "rahul-living.jpg"} onClick={() => onAction(go("work-from-contractor"))} />
        <ListRow title="Periyar Builders" subtitle="Plasterer, 1 week, 5 km" photoSrc={P + "periyar-builders.jpg"} onClick={() => onAction(go("work-from-contractor"))} />
        <ListRow title="Aluva Colour Works" subtitle="2 painters, 5 days, 17 km" photoSrc={P + "house-painting-hero.jpg"} onClick={() => onAction(go("work-from-contractor"))} />
      </div>
      <div className="mt-3 flex items-center justify-between">
        <SectionLabel>Tools and materials</SectionLabel>
        <span className="text-[13px] font-bold text-[#3b5bdb]">See all</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <GridTile title="Ladder" meta="₹150 a day" photoSrc={P + "jaya-ladder.jpg"} onClick={() => onAction(go("tool-shops"))} />
        <GridTile title="Drill" meta="₹350 a day" photoSrc={P + "jaya-drill.jpg"} onClick={() => onAction(go("rent-tool"))} />
        <GridTile title="Paint shop" meta="900 m" photoSrc={P + "paint-house-hero.jpg"} onClick={() => onAction(go("material-shops"))} />
      </div>
    </div>
  );
}
function NearbyOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="nearby" onAction={onAction} />;
}

/* 25. Messages ------------------------------------------------------*/
function MessagesContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-8">
      <ScreenHeading>Messages</ScreenHeading>
      <div className="mt-2 flex flex-col">
        <ListRow title="Priya Menon" subtitle="Voice message, 9 sec" meta="2 min" photoSrc={P + "wall-before.jpg"} onClick={() => onAction(go("conversation"))} />
        <ListRow title="Vembanad Homes" subtitle="Can you come on Monday?" meta="1 hr" photoSrc={P + "rahul-living.jpg"} onClick={() => onAction(go("work-from-contractor"))} />
        <ListRow title="Kakkanad Paint House" subtitle="Your paint is ready" meta="3 hr" photoSrc={P + "paint-house-hero.jpg"} onClick={() => onAction(go("material-shop"))} />
        <ListRow title="Rahul, Edappally" subtitle="Thank you, see you tomorrow" meta="Yesterday" />
      </div>
    </div>
  );
}
function MessagesOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="messages" onAction={onAction} />;
}

/* 26. One conversation ------------------------------------------------------*/
function ConversationContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <div className="flex items-center gap-3">
        <BackButton onBack={() => onAction(back)} />
      </div>
      <div className="-mt-9 flex items-center gap-3 pl-14">
        <Photo src={P + "wall-before.jpg"} alt="" className="h-11 w-11 shrink-0" />
        <div>
          <p className="text-[15px] font-bold text-[#07103a]">Priya Menon</p>
          <p className="text-[12px] text-[#07103a]/55">Bedroom wall, Wed 30 Dec</p>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-2.5">
        <p className="max-w-[80%] rounded-2xl bg-black/5 px-3.5 py-2.5 text-[13px] text-[#07103a]">Hello Arun, can you bring sheets to cover the bed?</p>
        <p className="ml-auto max-w-[80%] rounded-2xl bg-[#07103a] px-3.5 py-2.5 text-[13px] text-white">Yes, I bring sheets and tape.</p>
        <p className="max-w-[80%] rounded-2xl bg-black/5 px-3.5 py-2.5 text-[13px] text-[#07103a]">Thank you. Parking is behind the building.</p>
      </div>
      <SectionLabel>Tap to answer</SectionLabel>
      <div className="grid grid-cols-2 gap-2">
        <Chip>Ok</Chip>
        <Chip>I am on my way</Chip>
        <Chip>I will be late</Chip>
        <Chip>Call me</Chip>
      </div>
    </div>
  );
}
function ConversationOverlay() {
  return (
    <div className="flex h-full items-center gap-2 px-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/5 text-[#07103a]/60">📷</span>
      <span className="flex h-10 flex-1 items-center justify-center rounded-full bg-[#07103a] text-[13px] font-bold text-white">Hold and speak</span>
    </div>
  );
}

/* 27. My money ------------------------------------------------------*/
function MyMoneyContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>My money</ScreenHeading>
      <ScreenSubtext>December</ScreenSubtext>
      <div className="mt-4 rounded-xl bg-[#07103a] p-5 text-white">
        <p className="text-[12px] text-white/70">You earned</p>
        <p className="text-[24px] font-bold">₹11,350</p>
        <p className="text-[12px] text-white/70">3 jobs. Buildora takes no share.</p>
      </div>
      <SectionLabel>Finished jobs</SectionLabel>
      <div className="flex flex-col">
        <ListRow title="Balcony wall" subtitle="Leela, UPI" meta="₹3,200" />
        <ListRow title="Kitchen ceiling" subtitle="Joseph, UPI" meta="₹4,650" />
        <ListRow title="Hall wall" subtitle="Anita, cash" meta="₹3,500" />
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-[14px] font-bold text-[#07103a]">Agreed, not finished</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[13px] text-[#07103a]/60">3 coming jobs</span>
        <span className="text-[13px] font-bold text-[#07103a]">₹10,000</span>
      </div>
    </div>
  );
}
function MyMoneyOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <SecondaryAction onClick={() => onAction(go("not-paid"))}>I was not paid</SecondaryAction>
      <PrimaryAction onClick={() => onAction(go("my-page"))}>Send this list to me</PrimaryAction>
    </ActionBar>
  );
}

/* 28. I was not paid ------------------------------------------------------*/
function NotPaidContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>I was not paid</ScreenHeading>
      <ScreenSubtext>We help you and the customer agree</ScreenSubtext>
      <SectionLabel>Which job?</SectionLabel>
      <ListRow title="Office wall" subtitle="Binu, finished 21 Dec · Agreed ₹3,000" />
      <SectionLabel>What happened?</SectionLabel>
      <div className="grid grid-cols-3 gap-2">
        <Chip>Nothing paid</Chip>
        <Chip active>Paid less</Chip>
        <Chip>Paid late</Chip>
      </div>
      <SectionLabel>How much did you get?</SectionLabel>
      <div className="rounded-xl border border-black/15 px-4 py-3.5 text-[15px] font-bold text-[#07103a]">₹2,000</div>
      <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#07103a]/5 p-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#07103a] text-white">🎙</span>
        <span className="flex-1 text-[13px] text-[#07103a]/80">Tell us in your own words</span>
      </div>
      <p className="mt-3 text-[12px] text-[#07103a]/55">Our Kochi team calls both of you. The agreed price and photos are already saved.</p>
    </div>
  );
}
function NotPaidOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("my-money"))}>Ask for help</PrimaryAction>
    </ActionBar>
  );
}

/* 29. My page ------------------------------------------------------*/
function MyPageContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-8">
      <div className="flex items-center gap-3">
        <Avatar initials="" />
        <div>
          <p className="text-[16px] font-bold text-[#07103a]">Arun Das</p>
          <p className="text-[13px] text-[#07103a]/60">Painter and plasterer</p>
          <p className="text-[13px] font-bold text-[#3b5bdb]">See my public page</p>
        </div>
      </div>
      <div className="mt-4 rounded-xl bg-[#07103a]/5 p-4">
        <p className="text-[14px] font-bold text-[#07103a]">3 of 10 jobs to Trusted</p>
        <div className="mt-2 h-2 rounded-full bg-black/10">
          <div className="h-2 w-[30%] rounded-full bg-[#07103a]" />
        </div>
      </div>
      <div className="mt-2 flex flex-col">
        <ListRow title="My money" meta="₹11,350" onClick={() => onAction(go("my-money"))} />
        <ListRow title="My price and area" meta="₹950, 10 km" onClick={() => onAction(go("join-price-area"))} />
        <ListRow title="My free days" meta="Sun off" onClick={() => onAction(go("free-days"))} />
        <ListRow title="My work photos" meta="8" onClick={() => onAction(go("join-photos"))} />
        <ListRow title="Work with contractors" meta="On" onClick={() => onAction(go("nearby"))} />
        <ListRow title="Language" meta="English" />
        <ListRow title="Help" meta="Call or speak" />
        <ListRow title="Log out" onClick={() => onAction(go("welcome"))} />
      </div>
    </div>
  );
}
function MyPageOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="page" onAction={onAction} />;
}

/* 30. Tool shops ------------------------------------------------------*/
function ToolShopsContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Tool rental shops</ScreenHeading>
      <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-black/5 p-1">
        <span className="rounded-lg bg-[#07103a] py-2 text-center text-[13px] font-bold text-white">Rent tools</span>
        <button type="button" onClick={() => onAction(go("material-shops"))} className="rounded-lg py-2 text-center text-[13px] font-bold text-[#07103a]">
          Materials
        </button>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <SectionLabel>11 shops</SectionLabel>
      </div>
      <div className="flex flex-col">
        <ListRow title="Jaya Tools" subtitle="4.8, 340 rentals, 1.4 km · Free today, brings it to you" meta="₹150 a day" photoSrc={P + "jaya-tools-hero.jpg"} onClick={() => onAction(go("tool-shop"))} />
        <ListRow title="Metro Rentals" subtitle="4.5, 128 rentals, 2.3 km · Ladders and hand tools" meta="₹150 a day" />
        <ListRow title="Periyar Equipment" subtitle="4.7, 86 rentals, 3.1 km · Mixers, with an operator if needed" meta="₹900 a day" photoSrc={P + "jaya-mixer.jpg"} />
      </div>
    </div>
  );
}
function ToolShopsOverlay() {
  return <div className="h-full" />;
}

/* 31. Tool shop ------------------------------------------------------*/
function ToolShopContent({ onAction }: { onAction: OnAction }) {
  return (
    <div>
      <HeroPhoto src={P + "jaya-tools-hero.jpg"} alt="Jaya Tools" className="h-56" />
      <div className="px-5 pt-5">
        <ScreenHeading>Jaya Tools</ScreenHeading>
        <ScreenSubtext>Tool rental in Kakkanad</ScreenSubtext>
        <StatCols stats={[{ value: "4.8", label: "rating" }, { value: "340", label: "rentals" }, { value: "1.4 km", label: "from you" }]} />
        <SectionLabel>Rent by the day</SectionLabel>
        <div className="flex flex-col">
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
    <div className="flex h-full items-center justify-between px-5">
      <span className="text-[13px] font-semibold text-[#07103a]">
        Open now
        <span className="block text-[12px] text-[#07103a]/55">Till 7 pm</span>
      </span>
      <PrimaryAction wide={false} onClick={() => onAction(go("messages"))}>
        Message shop
      </PrimaryAction>
    </div>
  );
}

/* 32. Rent a tool ------------------------------------------------------*/
function RentToolContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <Photo src={P + "hammer-drill-detail.jpg"} alt="Hammer drill" className="h-44" />
      <ScreenHeading>
        <span className="mt-4 block">Hammer drill</span>
      </ScreenHeading>
      <ScreenSubtext>₹350 a day from Jaya Tools, 1.4 km</ScreenSubtext>
      <SectionLabel>How long?</SectionLabel>
      <div className="grid grid-cols-4 gap-2">
        <Chip>1 day</Chip>
        <Chip active>2 days</Chip>
        <Chip>3 days</Chip>
        <Chip>1 week</Chip>
      </div>
      <SectionLabel>How do you want it?</SectionLabel>
      <div className="grid grid-cols-2 gap-2">
        <Chip active>Bring it to me</Chip>
        <Chip>I will collect it</Chip>
      </div>
      <div className="mt-5 flex flex-col gap-1 border-t border-black/10 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-[#07103a]/60">Rent, 2 days</span>
          <span className="text-[13px] text-[#07103a]/60">₹700</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-bold text-[#07103a]">₹780</span>
          <span className="text-[12px] text-[#07103a]/55">Pay the shop on delivery</span>
        </div>
      </div>
    </div>
  );
}
function RentToolOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <div className="flex h-full items-center justify-end px-5">
      <PrimaryAction wide={false} onClick={() => onAction(go("nearby"))}>
        Book it
      </PrimaryAction>
    </div>
  );
}

/* 33. Material shops ------------------------------------------------------*/
function MaterialShopsContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Material shops</ScreenHeading>
      <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-black/5 p-1">
        <button type="button" onClick={() => onAction(go("tool-shops"))} className="rounded-lg py-2 text-center text-[13px] font-bold text-[#07103a]">
          Rent tools
        </button>
        <span className="rounded-lg bg-[#07103a] py-2 text-center text-[13px] font-bold text-white">Materials</span>
      </div>
      <div className="mt-4">
        <SectionLabel>23 shops</SectionLabel>
      </div>
      <div className="flex flex-col">
        <ListRow title="Kakkanad Paint House" subtitle="4.6, 212 orders, 900 m · Free delivery over ₹2,000" meta="Today" photoSrc={P + "paint-house-hero.jpg"} onClick={() => onAction(go("material-shop"))} />
        <ListRow title="Jaya Hardware" subtitle="4.8, 305 orders, 1.4 km · Paint, tiles, cement and tools" meta="Today" />
        <ListRow title="Kerala Cement Yard" subtitle="4.5, 148 orders, 3.6 km · Cement, sand, bricks and steel" meta="Tomorrow" />
      </div>
    </div>
  );
}
function MaterialShopsOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("messages"))}>Send my list</PrimaryAction>
    </ActionBar>
  );
}

/* 34. Material shop ------------------------------------------------------*/
function MaterialShopContent() {
  return (
    <div>
      <HeroPhoto src={P + "paint-house-hero.jpg"} alt="Kakkanad Paint House" className="h-56" />
      <div className="px-5 pt-5">
        <ScreenHeading>Kakkanad Paint House</ScreenHeading>
        <ScreenSubtext>Paint, putty and painting tools</ScreenSubtext>
        <StatCols stats={[{ value: "4.6", label: "rating" }, { value: "212", label: "orders" }, { value: "900 m", label: "from you" }]} />
        <SectionLabel>What they sell</SectionLabel>
        <div className="flex flex-col">
          <ListRow title="Wall paint" subtitle="Inside and outside, any colour" meta="₹240 a litre" photoSrc={P + "paint-house-paint.jpg"} />
          <ListRow title="Putty and primer" subtitle="5 kg and 20 kg packs" meta="₹45 a kg" photoSrc={P + "paint-house-putty.jpg"} />
          <ListRow title="Ladders to rent" subtitle="6 and 8 step" meta="₹150 a day" photoSrc={P + "paint-house-ladder.jpg"} />
        </div>
      </div>
    </div>
  );
}
function MaterialShopOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <div className="flex h-full items-center justify-end px-5">
      <PrimaryAction wide={false} onClick={() => onAction(go("messages"))}>
        Send my list
      </PrimaryAction>
    </div>
  );
}

export const workerScreens: WorkerScreenDef[] = [
  { id: "welcome", Content: WelcomeContent },
  { id: "phone", Content: PhoneContent, overlay: { height: 101, Render: PhoneOverlay } },
  { id: "code", Content: CodeContent, overlay: { height: 101, Render: CodeOverlay } },
  { id: "join-work", Content: JoinWorkContent, overlay: { height: 129, Render: JoinWorkOverlay } },
  { id: "join-price-area", Content: JoinPriceAreaContent, overlay: { height: 129, Render: JoinPriceAreaOverlay } },
  { id: "join-photos", Content: JoinPhotosContent, overlay: { height: 129, Render: JoinPhotosOverlay } },
  { id: "join-get-checked", Content: JoinGetCheckedContent, overlay: { height: 99, Render: JoinGetCheckedOverlay } },
  { id: "meeting-booked", Content: MeetingBookedContent, overlay: { height: 101, Render: MeetingBookedOverlay } },
  { id: "you-are-live", Content: YouAreLiveContent, overlay: { height: 99, Render: YouAreLiveOverlay } },
  { id: "today", Content: TodayContent, overlay: { height: 81, Render: TodayOverlay } },
  { id: "see-job", Content: SeeJobContent, overlay: { height: 104, Render: SeeJobOverlay } },
  { id: "give-price", Content: GivePriceContent, overlay: { height: 104, Render: GivePriceOverlay } },
  { id: "price-sent", Content: PriceSentContent, overlay: { height: 104, Render: PriceSentOverlay } },
  { id: "got-job", Content: GotJobContent, overlay: { height: 101, Render: GotJobOverlay } },
  { id: "on-the-day", Content: OnTheDayContent, overlay: { height: 101, Render: OnTheDayOverlay } },
  { id: "extra-work", Content: ExtraWorkContent, overlay: { height: 101, Render: ExtraWorkOverlay } },
  { id: "finish-job", Content: FinishJobContent, overlay: { height: 101, Render: FinishJobOverlay } },
  { id: "asked-confirm", Content: AskedConfirmContent, overlay: { height: 101, Render: AskedConfirmOverlay } },
  { id: "job-confirmed", Content: JobConfirmedContent, overlay: { height: 81, Render: JobConfirmedOverlay } },
  { id: "work-from-contractor", Content: WorkFromContractorContent, overlay: { height: 104, Render: WorkFromContractorOverlay } },
  { id: "said-yes", Content: SaidYesContent, overlay: { height: 101, Render: SaidYesOverlay } },
  { id: "my-jobs", Content: MyJobsContent, overlay: { height: 81, Render: MyJobsOverlay } },
  { id: "free-days", Content: FreeDaysContent, overlay: { height: 104, Render: FreeDaysOverlay } },
  { id: "nearby", Content: NearbyContent, overlay: { height: 81, Render: NearbyOverlay } },
  { id: "messages", Content: MessagesContent, overlay: { height: 81, Render: MessagesOverlay } },
  { id: "conversation", Content: ConversationContent, overlay: { height: 97, Render: ConversationOverlay } },
  { id: "my-money", Content: MyMoneyContent, overlay: { height: 104, Render: MyMoneyOverlay } },
  { id: "not-paid", Content: NotPaidContent, overlay: { height: 101, Render: NotPaidOverlay } },
  { id: "my-page", Content: MyPageContent, overlay: { height: 81, Render: MyPageOverlay } },
  { id: "tool-shops", Content: ToolShopsContent, overlay: { height: 99, Render: ToolShopsOverlay } },
  { id: "tool-shop", Content: ToolShopContent, overlay: { height: 99, Render: ToolShopOverlay } },
  { id: "rent-tool", Content: RentToolContent, overlay: { height: 99, Render: RentToolOverlay } },
  { id: "material-shops", Content: MaterialShopsContent, overlay: { height: 99, Render: MaterialShopsOverlay } },
  { id: "material-shop", Content: MaterialShopContent, overlay: { height: 99, Render: MaterialShopOverlay } },
];

export const workerStartId = "welcome";
