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
  ProgressDots,
  ToggleRow,
  VerifiedMark,
  CheckBox,
} from "./blocks";

const P = "/images/products/buildora-proto/";

export type ScreenAction = { type: "navigate"; target: string } | { type: "back" };
export type OnAction = (action: ScreenAction) => void;
export type OverlayDef = { height: number; Render: React.ComponentType<{ onAction: OnAction }> };
export type ContractorScreenDef = {
  id: string;
  Content: React.ComponentType<{ onAction: OnAction }>;
  overlay?: OverlayDef;
};

const go = (target: string): ScreenAction => ({ type: "navigate", target });
const back: ScreenAction = { type: "back" };

type Tab = "requests" | "projects" | "nearby" | "messages" | "page";
const navTargets: Record<Tab, string> = {
  requests: "requests",
  projects: "projects",
  nearby: "nearby",
  messages: "messages",
  page: "my-page",
};
const navTabs = [
  { id: "requests" as Tab, label: "Requests", icon: "Home" as const },
  { id: "projects" as Tab, label: "Projects", icon: "Briefcase" as const },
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
      <ScreenHeading>Get projects near you</ScreenHeading>
      <ScreenSubtext>For contractors, workers, shops and workshops</ScreenSubtext>
      <div className="mt-4 flex gap-2">
        <LangChip>മലയാളം</LangChip>
        <LangChip active>English</LangChip>
        <LangChip>हिन्दी</LangChip>
      </div>
      <div className="mt-10 flex flex-col gap-3">
        <CoralAction onClick={() => onAction(go("phone"))}>Log in</CoralAction>
        <OutlineAction onClick={() => onAction(go("join-business"))}>Join Buildora, free</OutlineAction>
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
      <button type="button" onClick={() => onAction(go("changed-number"))} className="mt-4 text-[13px] font-bold text-[#3b5bdb]">
        I changed my number
      </button>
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
      <PrimaryAction onClick={() => onAction(go("choose-account"))}>Log in</PrimaryAction>
    </ActionBar>
  );
}

/* 4. Changed number ------------------------------------------------------*/
function ChangedNumberContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>I changed my number</ScreenHeading>
      <ScreenSubtext>We help you move your account safely</ScreenSubtext>
      <p className="mt-5 text-[12px] font-semibold text-[#07103a]/60">Old number</p>
      <div className="mt-1.5 rounded-xl border border-black/15 px-4 py-3.5 text-[15px] text-[#07103a]">+91 90000 00000</div>
      <p className="mt-4 text-[12px] font-semibold text-[#07103a]/60">New number</p>
      <div className="mt-1.5 rounded-xl border border-black/15 px-4 py-3.5 text-[15px] text-[#07103a]">+91 90000 00001</div>
      <p className="mt-4 text-[12px] font-semibold text-[#07103a]/60">Business name</p>
      <div className="mt-1.5 rounded-xl border border-black/15 px-4 py-3.5 text-[15px] text-[#07103a]">Vembanad Homes</div>
      <InfoCallout title="What happens next">
        Our Kochi team calls you within 1 working day and checks your ID card. Your ratings and projects stay safe.
      </InfoCallout>
    </div>
  );
}
function ChangedNumberOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("welcome"))}>Send request</PrimaryAction>
    </ActionBar>
  );
}

/* 5. Choose account --------------------------------------------------- */
function ChooseAccountContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Which one today?</ScreenHeading>
      <ScreenSubtext>This number has 2 accounts</ScreenSubtext>
      <div className="mt-5 flex flex-col gap-3">
        <ListRow title="Vembanad Homes" subtitle="Contractor, owner" photoSrc={P + "vembanad-bathroom-hero.jpg"} onClick={() => onAction(go("requests"))} />
        <ListRow title="Deepa Varghese" subtitle="Customer" photoSrc={P + "rahul-living.jpg"} />
      </div>
      <p className="mt-4 text-[13px] text-[#07103a]/55">You can change between them later from My page.</p>
    </div>
  );
}

/* 6. Join: business (1 of 4) ------------------------------------------- */
function JoinBusinessContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-10">
      <BackButton onBack={() => onAction(back)} />
      <ProgressDots step={1} total={4} />
      <ScreenHeading>About your business</ScreenHeading>
      <ScreenSubtext>Customers see this on your page</ScreenSubtext>
      <div className="mt-5 flex flex-col gap-4">
        <div>
          <p className="text-[12px] font-semibold text-[#07103a]/60">Business name</p>
          <div className="mt-1.5 rounded-xl border border-black/15 px-4 py-3.5 text-[15px] text-[#07103a]">Vembanad Homes</div>
        </div>
        <div>
          <p className="text-[12px] font-semibold text-[#07103a]/60">Owner</p>
          <div className="mt-1.5 rounded-xl border border-black/15 px-4 py-3.5 text-[15px] text-[#07103a]">Deepa Varghese</div>
        </div>
        <div className="flex gap-3">
          <div className="flex-1">
            <p className="text-[12px] font-semibold text-[#07103a]/60">Started in</p>
            <div className="mt-1.5 rounded-xl border border-black/15 px-4 py-3.5 text-[15px] text-[#07103a]">2021</div>
          </div>
          <div className="flex-1">
            <p className="text-[12px] font-semibold text-[#07103a]/60">People in the team</p>
            <div className="mt-1.5 rounded-xl border border-black/15 px-4 py-3.5 text-[15px] text-[#07103a]">8</div>
          </div>
        </div>
        <div>
          <p className="text-[12px] font-semibold text-[#07103a]/60">Office or home office</p>
          <div className="mt-1.5 rounded-xl border border-black/15 px-4 py-3.5 text-[15px] text-[#07103a]">Thrikkakara, Kochi</div>
        </div>
      </div>
    </div>
  );
}
function JoinBusinessOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <div className="flex h-full flex-col justify-center gap-1 px-5">
      <PrimaryAction onClick={() => onAction(go("join-projects"))}>Continue</PrimaryAction>
      <p className="text-center text-[12px] text-[#07103a]/50">Saved. You can finish later.</p>
    </div>
  );
}

/* 7. Join: projects (2 of 4) -------------------------------------------*/
function JoinProjectsContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-10">
      <BackButton onBack={() => onAction(back)} />
      <ProgressDots step={2} total={4} />
      <ScreenHeading>What projects do you take?</ScreenHeading>
      <ScreenSubtext>We send you only leads that fit</ScreenSubtext>
      <SectionLabel>Type of work</SectionLabel>
      <div className="flex flex-wrap gap-2">
        <Chip active>Bathroom</Chip>
        <Chip>Renovation</Chip>
        <Chip active>Painting</Chip>
        <Chip>False ceiling</Chip>
        <Chip active>Tiling</Chip>
        <Chip>New house</Chip>
        <Chip>Waterproofing</Chip>
      </div>
      <SectionLabel>Smallest job you take</SectionLabel>
      <div className="grid grid-cols-4 gap-2">
        <Chip>₹10,000</Chip>
        <Chip active>₹25,000</Chip>
        <Chip>₹50,000</Chip>
        <Chip>₹1 lakh</Chip>
      </div>
      <SectionLabel>Charge for a site visit</SectionLabel>
      <ScreenSubtext>Free visits usually get more customers</ScreenSubtext>
      <div className="mt-2 flex gap-2">
        <Chip>Free</Chip>
        <Chip active>₹300</Chip>
        <Chip>₹500</Chip>
      </div>
      <SectionLabel>How far will you go?</SectionLabel>
      <div className="grid grid-cols-4 gap-2">
        <Chip>5 km</Chip>
        <Chip>10 km</Chip>
        <Chip active>20 km</Chip>
        <Chip>All Kochi</Chip>
      </div>
    </div>
  );
}
function JoinProjectsOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <div className="flex h-full flex-col justify-center gap-1 px-5">
      <PrimaryAction onClick={() => onAction(go("join-finished-work"))}>Continue</PrimaryAction>
      <p className="text-center text-[12px] text-[#07103a]/50">Saved. You can finish later.</p>
    </div>
  );
}

/* 8. Join: finished work (3 of 4) ---------------------------------------*/
function JoinFinishedWorkContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-10">
      <BackButton onBack={() => onAction(back)} />
      <ProgressDots step={3} total={4} />
      <ScreenHeading>Add 3 finished projects</ScreenHeading>
      <ScreenSubtext>This becomes your portfolio</ScreenSubtext>
      <div className="mt-5 flex flex-col gap-4">
        <div className="flex gap-3">
          <Photo src={P + "vembanad-bathroom-hero.jpg"} alt="" className="h-16 w-16 shrink-0" />
          <div>
            <p className="text-[14px] font-bold text-[#07103a]">Bedroom repaint</p>
            <p className="text-[12px] text-[#07103a]/55">₹24,000, 4 days, 5 photos</p>
            <p className="text-[12px] font-bold text-[#3b5bdb]">Change</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Photo src={P + "vembanad-bathroom-hero.jpg"} alt="" className="h-16 w-16 shrink-0" />
          <div>
            <p className="text-[14px] font-bold text-[#07103a]">Bathroom retiling</p>
            <p className="text-[12px] text-[#07103a]/55">₹78,000, 11 days, 8 photos</p>
            <p className="text-[12px] font-bold text-[#3b5bdb]">Change</p>
          </div>
        </div>
        <button type="button" className="flex h-24 items-center justify-center rounded-xl border border-dashed border-black/20 text-[13px] font-semibold text-[#07103a]/70">
          + Add project 3
        </button>
      </div>
      <InfoCallout title="Use only your own work">We ask past customers about these projects. Copied photos mean you cannot join.</InfoCallout>
    </div>
  );
}
function JoinFinishedWorkOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <div className="flex h-full flex-col justify-center gap-1 px-5">
      <PrimaryAction onClick={() => onAction(go("join-office-visit"))}>Continue</PrimaryAction>
      <p className="text-center text-[12px] text-[#07103a]/50">Saved. You can finish later.</p>
    </div>
  );
}

/* 9. Join: office visit (4 of 4) -----------------------------------------*/
function JoinOfficeVisitContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-10">
      <BackButton onBack={() => onAction(back)} />
      <ProgressDots step={4} total={4} />
      <ScreenHeading>We visit your office</ScreenHeading>
      <ScreenSubtext>It takes 45 minutes and it is free</ScreenSubtext>
      <div className="mt-4 flex flex-col">
        <TrustRow label="Owner's ID card — we only look at it. Customers never see it." value="" />
        <TrustRow label="Office or home office — we see where you work from" value="" />
        <TrustRow label="3 past customers — tell them we will call" value="" />
        <TrustRow label="One old quote and bill — to see how you write prices" value="" />
      </div>
      <SectionLabel>When should we come?</SectionLabel>
      <div className="grid grid-cols-3 gap-2">
        <Chip>Tomorrow, 11 am</Chip>
        <Chip active>Wed, 3 pm</Chip>
        <Chip>Fri, 11 am</Chip>
      </div>
    </div>
  );
}
function JoinOfficeVisitOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("being-checked"))}>Book the visit</PrimaryAction>
    </ActionBar>
  );
}

/* 10. Being checked ------------------------------------------------------*/
function BeingCheckedContent() {
  return (
    <div className="px-5 pt-10">
      <Photo src={P + "logo-lockup.png"} alt="Buildora" className="mb-6 h-10 w-[180px] !rounded-none bg-transparent" />
      <ScreenHeading>We are checking your business</ScreenHeading>
      <ScreenSubtext>You can get leads as soon as this is done</ScreenSubtext>
      <div className="mt-4 flex flex-col">
        <ListRow title="Your details" subtitle="Sent on Mon 28 Dec" meta="Done" />
        <ListRow title="Office visit" subtitle="Wed 30 Dec, 3 pm" meta="Waiting" />
        <ListRow title="3 past customers" subtitle="1 of 3 called" meta="Waiting" />
      </div>
      <button type="button" className="mt-4 text-[13px] font-bold text-[#3b5bdb]">
        Change the visit time
      </button>
      <InfoCallout title="While you wait">Add more finished projects. Contractors with photos are easier to choose.</InfoCallout>
    </div>
  );
}
function BeingCheckedOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("approved"))}>Add a project</PrimaryAction>
    </ActionBar>
  );
}

/* 11. Approved ---------------------------------------------------------*/
function ApprovedContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-14">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>You are approved, Deepa</ScreenHeading>
      <ScreenSubtext>Every lead is free while Buildora is new in Kochi</ScreenSubtext>
      <div className="mt-4 flex flex-col gap-3">
        <PriceCard tagline="Launch offer" name="All leads free until 30 Jun 2027" meta="" price="₹0" availability="" />
        <PriceCard tagline="Free, after that" name="3 leads a month" meta="" price="₹0" availability="" />
        <PriceCard tagline="Plan, after that" name="20 leads a month, quote maker, report" meta="" price="₹999 a month" availability="" />
      </div>
      <InfoCallout title="No card needed now">We ask you before the free time ends. If you do nothing, you move to Free, never to a paid plan.</InfoCallout>
    </div>
  );
}
function ApprovedOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("requests"))}>See my first leads</PrimaryAction>
    </ActionBar>
  );
}

/* 12. Requests -----------------------------------------------------------*/
function RequestsContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[16px] font-bold text-[#07103a]">Vembanad Homes</p>
          <p className="text-[12px] text-[#07103a]/55">Thrikkakara, Kochi</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-black/5 p-1">
        <span className="rounded-lg bg-[#07103a] py-2 text-center text-[13px] font-bold text-white">
          New <span className="text-white/70">3</span>
        </span>
        <button type="button" onClick={() => onAction(go("quoted"))} className="rounded-lg py-2 text-center text-[13px] font-bold text-[#07103a]">
          Quoted <span className="text-[#07103a]/50">2</span>
        </button>
        <button type="button" onClick={() => onAction(go("visits"))} className="rounded-lg py-2 text-center text-[13px] font-bold text-[#07103a]">
          Visits <span className="text-[#07103a]/50">1</span>
        </button>
      </div>
      <div className="mt-4 flex flex-col">
        <ListRow title="Bathroom retiling" subtitle="Kakkanad, 2.9 km · Reply by 5 pm" photoSrc={P + "vembanad-bathroom-hero.jpg"} onClick={() => onAction(go("one-request"))} />
        <ListRow title="Paint 3 rooms" subtitle="Palarivattom, 5 km · Reply by tomorrow" photoSrc={P + "rahul-living.jpg"} onClick={() => onAction(go("one-request"))} />
        <ListRow title="House painting" subtitle="Aluva, 18 km, far from you · Quote it or pass it on" photoSrc={P + "house-painting-hero.jpg"} onClick={() => onAction(go("far-request"))} />
      </div>
      <SectionLabel>Need help to finish a project?</SectionLabel>
      <div className="grid grid-cols-3 gap-3">
        <GridTile title="Workers" meta="86 free today" photoSrc={P + "jaya-drill.jpg"} onClick={() => onAction(go("workers"))} />
        <GridTile title="Contractors" meta="For sub work" photoSrc={P + "periyar-builders.jpg"} onClick={() => onAction(go("sub-contractors"))} />
        <GridTile title="Shops" meta="Rent, buy, make" photoSrc={P + "jaya-tools-hero.jpg"} onClick={() => onAction(go("nearby"))} />
      </div>
    </div>
  );
}
function RequestsOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="requests" onAction={onAction} />;
}

/* 13. Quoted --------------------------------------------------------------*/
function QuotedContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-8">
      <div>
        <p className="text-[16px] font-bold text-[#07103a]">Vembanad Homes</p>
        <p className="text-[12px] text-[#07103a]/55">Thrikkakara, Kochi</p>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-black/5 p-1">
        <button type="button" onClick={() => onAction(go("requests"))} className="rounded-lg py-2 text-center text-[13px] font-bold text-[#07103a]">
          New <span className="text-[#07103a]/50">3</span>
        </button>
        <span className="rounded-lg bg-[#07103a] py-2 text-center text-[13px] font-bold text-white">
          Quoted <span className="text-white/70">2</span>
        </span>
        <button type="button" onClick={() => onAction(go("visits"))} className="rounded-lg py-2 text-center text-[13px] font-bold text-[#07103a]">
          Visits <span className="text-[#07103a]/50">1</span>
        </button>
      </div>
      <div className="mt-4 flex flex-col">
        <ListRow title="Bedroom painting" subtitle="Edappally, ₹24,000 · Customer is comparing" photoSrc={P + "rahul-living.jpg"} onClick={() => onAction(go("send-quote"))} />
        <ListRow title="Kitchen tiles" subtitle="Kakkanad, ₹46,500 · Seen by the customer" photoSrc={P + "vembanad-bathroom-hero.jpg"} onClick={() => onAction(go("send-quote"))} />
      </div>
      <SectionLabel>Need help to finish a project?</SectionLabel>
      <div className="grid grid-cols-3 gap-3">
        <GridTile title="Workers" meta="86 free today" photoSrc={P + "jaya-drill.jpg"} onClick={() => onAction(go("workers"))} />
        <GridTile title="Contractors" meta="For sub work" photoSrc={P + "periyar-builders.jpg"} onClick={() => onAction(go("sub-contractors"))} />
        <GridTile title="Shops" meta="Rent, buy, make" photoSrc={P + "jaya-tools-hero.jpg"} onClick={() => onAction(go("nearby"))} />
      </div>
    </div>
  );
}
function QuotedOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="requests" onAction={onAction} />;
}

/* 14. Visits ---------------------------------------------------------------*/
function VisitsContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-8">
      <div>
        <p className="text-[16px] font-bold text-[#07103a]">Vembanad Homes</p>
        <p className="text-[12px] text-[#07103a]/55">Thrikkakara, Kochi</p>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-black/5 p-1">
        <button type="button" onClick={() => onAction(go("requests"))} className="rounded-lg py-2 text-center text-[13px] font-bold text-[#07103a]">
          New <span className="text-[#07103a]/50">3</span>
        </button>
        <button type="button" onClick={() => onAction(go("quoted"))} className="rounded-lg py-2 text-center text-[13px] font-bold text-[#07103a]">
          Quoted <span className="text-[#07103a]/50">2</span>
        </button>
        <span className="rounded-lg bg-[#07103a] py-2 text-center text-[13px] font-bold text-white">
          Visits <span className="text-white/70">1</span>
        </span>
      </div>
      <div className="mt-4 flex flex-col">
        <ListRow title="Rahul, second floor" subtitle="Today, 4 pm, Thrikkakara · Open the project" photoSrc={P + "rahul-living.jpg"} onClick={() => onAction(go("one-project"))} />
      </div>
      <SectionLabel>Need help to finish a project?</SectionLabel>
      <div className="grid grid-cols-3 gap-3">
        <GridTile title="Workers" meta="86 free today" photoSrc={P + "jaya-drill.jpg"} onClick={() => onAction(go("workers"))} />
        <GridTile title="Contractors" meta="For sub work" photoSrc={P + "periyar-builders.jpg"} onClick={() => onAction(go("sub-contractors"))} />
        <GridTile title="Shops" meta="Rent, buy, make" photoSrc={P + "jaya-tools-hero.jpg"} onClick={() => onAction(go("nearby"))} />
      </div>
    </div>
  );
}
function VisitsOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="requests" onAction={onAction} />;
}

/* 15. One request ----------------------------------------------------------*/
function OneRequestContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Bathroom retiling</ScreenHeading>
      <ScreenSubtext>Kakkanad, 2.9 km from you</ScreenSubtext>
      <HeroPhoto src={P + "vembanad-bathroom-hero.jpg"} alt="Bathroom to retile" className="mt-3 h-44 rounded-xl" />
      <div className="mt-4 flex flex-col">
        <TrustRow label="Start" value="Within a month" good={false} />
        <TrustRow label="Size" value="About 45 sq ft" good={false} />
        <TrustRow label="Budget" value="₹50,000 to ₹1 lakh" good={false} />
        <TrustRow label="Sent to" value="You and 2 others" good={false} />
      </div>
      <SectionLabel>What the customer said</SectionLabel>
      <ScreenSubtext>Retile floor and walls, new fittings, fix a leak near the shower. About 45 sq ft.</ScreenSubtext>
      <InfoCallout title="This lead is free">Quote it to show the customer what you offer.</InfoCallout>
    </div>
  );
}
function OneRequestOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <SecondaryAction onClick={() => onAction(go("requests"))}>Not for me</SecondaryAction>
      <PrimaryAction onClick={() => onAction(go("send-quote"))}>Send a quote</PrimaryAction>
    </ActionBar>
  );
}

/* 16. Send a quote ----------------------------------------------------------*/
function SendQuoteContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Your quote</ScreenHeading>
      <ScreenSubtext>Bathroom retiling, Kakkanad</ScreenSubtext>
      <div className="mt-4 flex flex-col gap-4">
        <div>
          <p className="text-[12px] font-semibold text-[#07103a]/60">Tiles and materials</p>
          <div className="mt-1.5 rounded-xl border border-black/15 px-4 py-3.5 text-[15px] font-bold text-[#07103a]">₹46,000</div>
        </div>
        <div>
          <p className="text-[12px] font-semibold text-[#07103a]/60">Labour</p>
          <div className="mt-1.5 rounded-xl border border-black/15 px-4 py-3.5 text-[15px] font-bold text-[#07103a]">₹34,000</div>
        </div>
        <div>
          <p className="text-[12px] font-semibold text-[#07103a]/60">Plumbing and fittings</p>
          <div className="mt-1.5 rounded-xl border border-black/15 px-4 py-3.5 text-[15px] font-bold text-[#07103a]">₹12,000</div>
        </div>
        <button type="button" className="text-left text-[13px] font-bold text-[#3b5bdb]">
          + Add a line
        </button>
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4">
        <span className="text-[14px] font-bold text-[#07103a]">Total</span>
        <span className="text-[18px] font-bold text-[#07103a]">₹92,000</span>
      </div>
      <SectionLabel>How long will it take?</SectionLabel>
      <div className="grid grid-cols-4 gap-2">
        <Chip>7 days</Chip>
        <Chip active>10 days</Chip>
        <Chip>14 days</Chip>
        <Chip>Other</Chip>
      </div>
      <SectionLabel>How do they pay?</SectionLabel>
      <div className="grid grid-cols-3 gap-2">
        <Chip active>3 stages</Chip>
        <Chip>Half and half</Chip>
        <Chip>At the end</Chip>
      </div>
    </div>
  );
}
function SendQuoteOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("quote-sent"))}>Send quote</PrimaryAction>
    </ActionBar>
  );
}

/* 17. Quote sent ----------------------------------------------------------*/
function QuoteSentContent() {
  return (
    <div className="px-5 pt-14">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#3b5bdb]">
        <span className="text-[#3b5bdb]">✓</span>
      </div>
      <ScreenHeading>Your quote is sent</ScreenHeading>
      <ScreenSubtext>Bathroom retiling, ₹92,000</ScreenSubtext>
      <p className="mt-4 text-[13px] text-[#07103a]/60">The customer has up to 3 quotes. We tell you when they choose, or if they ask a question.</p>
    </div>
  );
}
function QuoteSentOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <SecondaryAction onClick={() => onAction(go("projects"))}>If they choose me</SecondaryAction>
      <PrimaryAction onClick={() => onAction(go("quoted"))}>Back to requests</PrimaryAction>
    </ActionBar>
  );
}

/* 18. Far request ----------------------------------------------------------*/
function FarRequestContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <HeroPhoto src={P + "house-painting-hero.jpg"} alt="House to paint" className="h-44 rounded-xl" />
      <ScreenHeading>
        <span className="mt-4 block">House painting</span>
      </ScreenHeading>
      <ScreenSubtext>Aluva, 18 km from you</ScreenSubtext>
      <div className="mt-4 flex flex-col">
        <TrustRow label="Start" value="Within a month" good={false} />
        <TrustRow label="Size" value="2 floors, outside walls" good={false} />
        <TrustRow label="Budget" value="Over ₹1 lakh" good={false} />
        <TrustRow label="Sent to" value="You and 2 others" good={false} />
      </div>
      <InfoCallout title="Too far for your team?">Pass it to a checked contractor in Aluva. You get your lead back, and the customer is asked first.</InfoCallout>
    </div>
  );
}
function FarRequestOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <SecondaryAction onClick={() => onAction(go("sub-contractors"))}>Pass it on</SecondaryAction>
      <PrimaryAction onClick={() => onAction(go("send-quote"))}>Send a quote</PrimaryAction>
    </ActionBar>
  );
}

/* 19. Projects -------------------------------------------------------------*/
function ProjectsContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-8">
      <ScreenHeading>Projects</ScreenHeading>
      <SectionLabel>Running</SectionLabel>
      <div className="flex flex-col">
        <ListRow title="Rahul's house" subtitle="Paint 4 rooms, Thrikkakara · Stage 1 of 3 paid" photoSrc={P + "rahul-living.jpg"} onClick={() => onAction(go("one-project"))} />
        <ListRow title="Bathroom retiling" subtitle="Kakkanad, starts Mon 4 Jan · Get your team ready" photoSrc={P + "vembanad-bathroom-hero.jpg"} onClick={() => onAction(go("one-project"))} />
      </div>
      <SectionLabel>Finished</SectionLabel>
      <ListRow title="Bedroom repaint" subtitle="Palarivattom, 4 days · Confirmed, 5 stars" photoSrc={P + "vembanad-bathroom-hero.jpg"} />
    </div>
  );
}
function ProjectsOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="projects" onAction={onAction} />;
}

/* 20. One project ------------------------------------------------------------*/
function OneProjectContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Rahul&apos;s house</ScreenHeading>
      <ScreenSubtext>Paint 4 rooms, Thrikkakara</ScreenSubtext>
      <div className="mt-4 flex flex-col rounded-xl border border-black/10 p-4">
        <div className="flex items-center justify-between py-1.5">
          <span className="text-[13px] text-[#07103a]/60">Agreed price</span>
          <span className="text-[14px] font-bold text-[#07103a]">₹58,000</span>
        </div>
        <div className="flex items-center justify-between py-1.5">
          <span className="text-[13px] text-[#07103a]/60">Paid, stage 1 of 3</span>
          <span className="text-[14px] font-bold text-[#07103a]">₹20,000</span>
        </div>
        <div className="flex items-center justify-between py-1.5">
          <span className="text-[13px] text-[#07103a]/60">Next payment</span>
          <span className="text-[14px] font-bold text-[#07103a]">Fri 1 Jan</span>
        </div>
      </div>
      <button type="button" onClick={() => onAction(go("workers"))} className="mt-5 flex w-full items-center justify-between text-left">
        <SectionLabel>People</SectionLabel>
        <span className="text-[13px] font-bold text-[#3b5bdb]">Add</span>
      </button>
      <div className="flex flex-col">
        <ListRow title="My team" subtitle="Jose and Manu · Working today" onClick={() => onAction(go("my-page"))} />
        <ListRow title="Arun and Vinod" subtitle="Hired for 3 days · Start Wednesday" photoSrc={P + "arun-hero.jpg"} onClick={() => onAction(go("workers"))} />
        <ListRow title="Metro Ceilings" subtitle="Sub work, hall ceiling · Starts Mon 4 Jan" onClick={() => onAction(go("sub-contractors"))} />
      </div>
      <button type="button" onClick={() => onAction(go("nearby"))} className="mt-5 flex w-full items-center justify-between text-left">
        <SectionLabel>Tools and materials</SectionLabel>
        <span className="text-[13px] font-bold text-[#3b5bdb]">Add</span>
      </button>
      <ListRow title="Paint and putty" subtitle="Kakkanad Paint House · Coming today by 5 pm" photoSrc={P + "paint-house-paint.jpg"} onClick={() => onAction(go("material-shop"))} />
    </div>
  );
}
function OneProjectOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("messages"))}>Update the customer</PrimaryAction>
    </ActionBar>
  );
}

/* 21. Nearby -----------------------------------------------------------------*/
function NearbyContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-8">
      <ScreenHeading>What do you need?</ScreenHeading>
      <div className="mt-3 flex items-center gap-2 rounded-xl border border-black/15 px-4 py-3">
        <span className="text-[14px] text-[#07103a]/50">Painter, tiler, mixer, gate</span>
      </div>
      <button type="button" onClick={() => onAction(go("workers"))} className="mt-5 flex w-full items-center justify-between text-left">
        <SectionLabel>Workers</SectionLabel>
        <span className="text-[13px] font-bold text-[#3b5bdb]">See all</span>
      </button>
      <div className="flex flex-col">
        <ListRow title="Arun Das" subtitle="Painter, 1.7 km · Free today" meta="₹950" photoSrc={P + "arun-hero.jpg"} onClick={() => onAction(go("workers"))} />
        <ListRow title="Vinod Pillai" subtitle="Painter, 0.9 km · Free from Wednesday" meta="₹1,150" onClick={() => onAction(go("workers"))} />
      </div>
      <button type="button" onClick={() => onAction(go("sub-contractors"))} className="mt-5 flex w-full items-center justify-between text-left">
        <SectionLabel>Contractors for sub work</SectionLabel>
        <span className="text-[13px] font-bold text-[#3b5bdb]">See all</span>
      </button>
      <ListRow title="Periyar Builders" subtitle="Aluva, team of 22 · Painting, renovation" photoSrc={P + "periyar-builders.jpg"} onClick={() => onAction(go("give-sub-work"))} />
      <button type="button" onClick={() => onAction(go("tool-shops"))} className="mt-5 flex w-full items-center justify-between text-left">
        <SectionLabel>Shops</SectionLabel>
        <span className="text-[13px] font-bold text-[#3b5bdb]">See all</span>
      </button>
      <div className="grid grid-cols-3 gap-3">
        <GridTile title="Rent tools" meta="11 shops" photoSrc={P + "jaya-drill.jpg"} onClick={() => onAction(go("tool-shops"))} />
        <GridTile title="Materials" meta="23 shops" photoSrc={P + "paint-house-paint.jpg"} onClick={() => onAction(go("material-shops"))} />
        <GridTile title="Workshops" meta="14 near you" photoSrc={P + "gateworks-gate.jpg"} onClick={() => onAction(go("workshops"))} />
      </div>
    </div>
  );
}
function NearbyOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="nearby" onAction={onAction} />;
}

/* 22. Workers ----------------------------------------------------------------*/
function WorkersContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Workers nearby</ScreenHeading>
      <ScreenSubtext>Choose as many as you need</ScreenSubtext>
      <div className="mt-3 flex gap-2">
        <Chip active>Painters</Chip>
        <Chip>Tilers</Chip>
        <Chip>Masons</Chip>
        <Chip>Plumbers</Chip>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <SectionLabel>14 free on Wednesday</SectionLabel>
        <span className="text-[13px] font-bold text-[#3b5bdb]">Change day</span>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3 border-b border-black/10 pb-3">
          <Photo src={P + "arun-hero.jpg"} alt="" className="h-14 w-14 shrink-0" />
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-bold text-[#07103a]">Arun Das</span>
            <span className="block text-[13px] text-[#07103a]/60">New, 1.7 km · ₹950 a day</span>
          </span>
          <CheckBox checked />
        </div>
        <div className="flex items-center gap-3 border-b border-black/10 pb-3">
          <Avatar initials="VP" />
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-bold text-[#07103a]">
              Vinod Pillai <VerifiedMark />
            </span>
            <span className="block text-[13px] text-[#07103a]/60">4.7, 33 jobs, 0.9 km · ₹1,150 a day</span>
          </span>
          <CheckBox checked />
        </div>
        <div className="flex items-center gap-3 border-b border-black/10 pb-3">
          <Avatar initials="JA" tint="#e6cdbb" />
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-bold text-[#07103a]">Joseph Antony</span>
            <span className="block text-[13px] text-[#07103a]/60">4.6, 71 jobs, 1.4 km · ₹1,250 a day</span>
          </span>
          <CheckBox checked={false} />
        </div>
        <div className="flex items-center gap-3 border-b border-black/10 pb-3">
          <Avatar initials="SN" tint="#cfd8e3" />
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-bold text-[#07103a]">Suresh Nair</span>
            <span className="block text-[13px] text-[#07103a]/60">4.6, 19 jobs, 2.4 km · ₹1,000 a day</span>
          </span>
          <CheckBox checked={false} />
        </div>
        <div className="flex items-center gap-3 pb-3">
          <Avatar initials="FK" tint="#bcd6d6" />
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-bold text-[#07103a]">Faisal K</span>
            <span className="block text-[13px] text-[#07103a]/60">4.5, 28 jobs, 2.1 km · ₹1,200 a day</span>
          </span>
          <CheckBox checked={false} />
        </div>
      </div>
    </div>
  );
}
function WorkersOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("ask-workers"))}>Ask these 2 workers</PrimaryAction>
    </ActionBar>
  );
}

/* 23. Ask workers --------------------------------------------------------------*/
function AskWorkersContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Ask 2 painters</ScreenHeading>
      <ScreenSubtext>They see this before they say yes</ScreenSubtext>
      <SectionLabel>For which project?</SectionLabel>
      <ListRow title="Rahul's house" subtitle="Thrikkakara · Paint 4 rooms" photoSrc={P + "rahul-living.jpg"} onClick={() => onAction(go("one-project"))} />
      <SectionLabel>How long?</SectionLabel>
      <div className="grid grid-cols-4 gap-2">
        <Chip>1 day</Chip>
        <Chip>2 days</Chip>
        <Chip active>3 days</Chip>
        <Chip>1 week</Chip>
      </div>
      <SectionLabel>Pay for a day</SectionLabel>
      <div className="grid grid-cols-2 gap-2">
        <Chip active>Their own price</Chip>
        <Chip>I offer a price</Chip>
      </div>
      <SectionLabel>You also give</SectionLabel>
      <div className="grid grid-cols-4 gap-2">
        <Chip active>Lunch</Chip>
        <Chip>Travel</Chip>
        <Chip active>Tools</Chip>
        <Chip>Nothing extra</Chip>
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4">
        <span className="text-[13px] text-[#07103a]/60">Wed 30 Dec to Fri 1 Jan</span>
        <span className="text-[13px] text-[#07103a]/60">3 days</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[14px] font-bold text-[#07103a]">You pay them</span>
        <span className="text-[16px] font-bold text-[#07103a]">₹6,300</span>
      </div>
    </div>
  );
}
function AskWorkersOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("workers-asked"))}>Send to both</PrimaryAction>
    </ActionBar>
  );
}

/* 24. Workers asked --------------------------------------------------------------*/
function WorkersAskedContent() {
  return (
    <div className="px-5 pt-14">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#3b5bdb]">
        <span className="text-[#3b5bdb]">✓</span>
      </div>
      <ScreenHeading>Asked 2 painters</ScreenHeading>
      <ScreenSubtext>Arun Das and Vinod Pillai</ScreenSubtext>
      <div className="mt-4 flex flex-col">
        <ListRow title="Arun Das" subtitle="₹950 a day · Said yes" meta="Now" photoSrc={P + "arun-hero.jpg"} />
        <ListRow title="Vinod Pillai" subtitle="₹1,150 a day · Waiting" meta="" />
      </div>
      <p className="mt-4 text-[13px] text-[#07103a]/55">They are added to Rahul&apos;s house when they say yes.</p>
    </div>
  );
}
function WorkersAskedOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("one-project"))}>Open the project</PrimaryAction>
    </ActionBar>
  );
}

/* 25. Sub contractors --------------------------------------------------------------*/
function SubContractorsContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Contractors for sub work</ScreenHeading>
      <ScreenSubtext>Only people who said yes to sub work</ScreenSubtext>
      <div className="mt-3 flex gap-2">
        <Chip active>Aluva</Chip>
        <Chip>Thrissur</Chip>
        <Chip>Alappuzha</Chip>
        <Chip>Kottayam</Chip>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <SectionLabel>7 in Aluva</SectionLabel>
        <span className="text-[13px] font-bold text-[#3b5bdb]">Best match</span>
      </div>
      <div className="flex flex-col">
        <ListRow title="Periyar Builders" subtitle="4.7, 91 projects, team of 22 · Painting and renovation" photoSrc={P + "periyar-builders.jpg"} onClick={() => onAction(go("give-sub-work"))} />
        <ListRow title="Aluva Colour Works" subtitle="4.6, 38 projects, team of 9 · Outside painting" />
        <ListRow title="Metro Ceilings" subtitle="4.5, 44 projects, team of 6 · Gypsum ceilings" />
        <ListRow title="Eloor Tiles and Bath" subtitle="New, 3 past clients called · Tiling and bathrooms" />
      </div>
    </div>
  );
}
function SubContractorsOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("messages"))}>Ask 3 for a price</PrimaryAction>
    </ActionBar>
  );
}

/* 26. Give sub work --------------------------------------------------------------*/
function GiveSubWorkContent() {
  return (
    <div className="px-5 pt-9">
      <ScreenHeading>Give sub work</ScreenHeading>
      <ScreenSubtext>To Periyar Builders, Aluva</ScreenSubtext>
      <SectionLabel>Which part?</SectionLabel>
      <div className="grid grid-cols-2 gap-2">
        <Chip>All of it</Chip>
        <Chip active>Outside painting</Chip>
        <Chip>Inside painting</Chip>
        <Chip>Scaffolding</Chip>
      </div>
      <SectionLabel>Price you agree</SectionLabel>
      <div className="rounded-xl border border-black/15 px-4 py-3.5 text-[15px] font-bold text-[#07103a]">₹78,000</div>
      <SectionLabel>When do you pay them?</SectionLabel>
      <div className="grid grid-cols-3 gap-2">
        <Chip active>3 stages</Chip>
        <Chip>Half and half</Chip>
        <Chip>At the end</Chip>
      </div>
      <InfoCallout title="You stay responsible">The customer still deals with you. They are told that Periyar Builders will come to their home.</InfoCallout>
    </div>
  );
}
function GiveSubWorkOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("one-project"))}>Send to Periyar</PrimaryAction>
    </ActionBar>
  );
}

/* 27. Messages --------------------------------------------------------------*/
function MessagesContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-8">
      <ScreenHeading>Messages</ScreenHeading>
      <div className="mt-2 flex flex-col">
        <ListRow title="Rahul" subtitle="Can we change the hall colour?" meta="5 min" photoSrc={P + "rahul-living.jpg"} onClick={() => onAction(go("one-project"))} />
        <ListRow title="Arun Das" subtitle="I will come on Wednesday" meta="1 hr" photoSrc={P + "arun-hero.jpg"} onClick={() => onAction(go("workers"))} />
        <ListRow title="Periyar Builders" subtitle="Our price is ₹78,000" meta="2 hr" photoSrc={P + "periyar-builders.jpg"} onClick={() => onAction(go("give-sub-work"))} />
        <ListRow title="Metro Ceilings" subtitle="We start on Monday" meta="Yesterday" />
      </div>
    </div>
  );
}
function MessagesOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="messages" onAction={onAction} />;
}

/* 28. My page --------------------------------------------------------------*/
function MyPageContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-8">
      <div className="flex gap-3">
        <Photo src={P + "vembanad-bathroom-hero.jpg"} alt="" className="h-16 w-16 shrink-0" />
        <div>
          <p className="text-[16px] font-bold text-[#07103a]">Vembanad Homes</p>
          <p className="text-[13px] text-[#07103a]/60">Deepa Varghese, team of 8</p>
          <p className="text-[13px] font-bold text-[#3b5bdb]">See my public page</p>
        </div>
      </div>
      <div className="mt-5 rounded-xl bg-[#07103a]/5 p-4">
        <ToggleRow title="I take sub work" subtitle="Other contractors can find you" on />
        <ToggleRow title="I am free for new projects" subtitle="Customers can find you" on />
      </div>
      <div className="mt-2 flex flex-col">
        <ListRow title="Finished projects" meta="9" onClick={() => onAction(go("projects"))} />
        <ListRow title="My team" meta="8" onClick={() => onAction(go("one-project"))} />
        <ListRow title="Workers I hired before" meta="12" onClick={() => onAction(go("workers"))} />
        <ListRow title="Ratings and badge" subtitle="4 of 5 projects to Trusted" />
        <ListRow title="Leads and plan" subtitle="Free until 30 Jun" onClick={() => onAction(go("approved"))} />
        <ListRow title="Language" subtitle="English" />
        <ListRow title="Change account" onClick={() => onAction(go("choose-account"))} />
        <ListRow title="Log out" onClick={() => onAction(go("welcome"))} />
      </div>
    </div>
  );
}
function MyPageOverlay({ onAction }: { onAction: OnAction }) {
  return <NavBar active="page" onAction={onAction} />;
}

/* 29. Tool shops --------------------------------------------------------------*/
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
        <button type="button" onClick={() => onAction(go("workshops"))} className="rounded-lg py-2 text-center text-[13px] font-bold text-[#07103a]">
          Made to order
        </button>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <SectionLabel>11 shops</SectionLabel>
        <span className="text-[13px] font-bold text-[#3b5bdb]">Nearest first</span>
      </div>
      <div className="flex flex-col">
        <ListRow title="Jaya Tools" subtitle="4.8, 340 rentals, 1.4 km · Free today, brings it to you" meta="₹150 a day" photoSrc={P + "jaya-tools-hero.jpg"} onClick={() => onAction(go("tool-shop"))} />
        <ListRow title="Metro Rentals" subtitle="4.5, 128 rentals, 2.3 km · Ladders and hand tools" meta="₹150 a day" />
        <ListRow title="Periyar Equipment" subtitle="4.7, 86 rentals, 3.1 km · Mixers, with an operator if needed" meta="₹900 a day" photoSrc={P + "jaya-mixer.jpg"} />
      </div>
    </div>
  );
}
function ToolShopsOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("messages"))}>Ask 3 shops</PrimaryAction>
    </ActionBar>
  );
}

/* 30. Tool shop --------------------------------------------------------------*/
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

/* 31. Rent a tool --------------------------------------------------------------*/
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
      <PrimaryAction wide={false} onClick={() => onAction(go("one-project"))}>
        Book it
      </PrimaryAction>
    </div>
  );
}

/* 32. Material shops --------------------------------------------------------------*/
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
        <button type="button" onClick={() => onAction(go("workshops"))} className="rounded-lg py-2 text-center text-[13px] font-bold text-[#07103a]">
          Made to order
        </button>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <SectionLabel>23 shops</SectionLabel>
        <span className="text-[13px] font-bold text-[#3b5bdb]">Nearest first</span>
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

/* 33. Material shop --------------------------------------------------------------*/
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

/* 34. Workshops --------------------------------------------------------------*/
function WorkshopsContent({ onAction }: { onAction: OnAction }) {
  return (
    <div className="px-5 pt-9">
      <BackButton onBack={() => onAction(back)} />
      <ScreenHeading>Gate and steel workshops</ScreenHeading>
      <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-black/5 p-1">
        <button type="button" onClick={() => onAction(go("tool-shops"))} className="rounded-lg py-2 text-center text-[13px] font-bold text-[#07103a]">
          Rent tools
        </button>
        <button type="button" onClick={() => onAction(go("material-shops"))} className="rounded-lg py-2 text-center text-[13px] font-bold text-[#07103a]">
          Materials
        </button>
        <span className="rounded-lg bg-[#07103a] py-2 text-center text-[13px] font-bold text-white">Made to order</span>
      </div>
      <div className="mt-4">
        <SectionLabel>14 workshops</SectionLabel>
      </div>
      <div className="flex flex-col">
        <ListRow title="Vinayaka Welding" subtitle="4.5, 57 fitted, 1.9 km · Repairs and small welding jobs" meta="₹300 visit" />
        <ListRow title="Safe Home Grills" subtitle="4.6, 112 fitted, 2.7 km · Window grills from ₹260 a sq ft" meta="Free visit" />
        <ListRow title="Cochin Gate Works" subtitle="4.8, 41 fitted, 3.5 km · Gates from ₹420 a sq ft" meta="Free visit" photoSrc={P + "gateworks-gate.jpg"} onClick={() => onAction(go("workshop"))} />
        <ListRow title="Kerala Steel Roofs" subtitle="4.7, 38 fitted, 4.4 km · Terrace and car porch roofs" meta="Free visit" photoSrc={P + "gateworks-roof.jpg"} />
      </div>
    </div>
  );
}
function WorkshopsOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("messages"))}>Post it</PrimaryAction>
    </ActionBar>
  );
}

/* 35. Workshop --------------------------------------------------------------*/
function WorkshopContent() {
  return (
    <div>
      <HeroPhoto src={P + "gateworks-hero.jpg"} alt="Cochin Gate Works" className="h-56" />
      <div className="px-5 pt-5">
        <ScreenHeading>
          Cochin Gate Works <VerifiedMark />
        </ScreenHeading>
        <ScreenSubtext>Gates, grills and steel roofs</ScreenSubtext>
        <StatCols stats={[{ value: "4.8", label: "rating" }, { value: "41", label: "fitted" }, { value: "3.5 km", label: "from you" }]} />
        <SectionLabel>Finished work</SectionLabel>
        <div className="grid grid-cols-2 gap-3">
          <GridTile title="Sliding gate, 12 ft" meta="₹68,000, 9 days" photoSrc={P + "gateworks-gate.jpg"} />
          <GridTile title="Terrace roof" meta="₹1,45,000, 12 days" photoSrc={P + "gateworks-roof.jpg"} />
        </div>
      </div>
    </div>
  );
}
function WorkshopOverlay({ onAction }: { onAction: OnAction }) {
  return (
    <ActionBar>
      <PrimaryAction onClick={() => onAction(go("messages"))}>Book a measuring visit</PrimaryAction>
    </ActionBar>
  );
}

export const contractorScreens: ContractorScreenDef[] = [
  { id: "welcome", Content: WelcomeContent },
  { id: "phone", Content: PhoneContent, overlay: { height: 101, Render: PhoneOverlay } },
  { id: "code", Content: CodeContent, overlay: { height: 101, Render: CodeOverlay } },
  { id: "changed-number", Content: ChangedNumberContent, overlay: { height: 101, Render: ChangedNumberOverlay } },
  { id: "choose-account", Content: ChooseAccountContent },
  { id: "join-business", Content: JoinBusinessContent, overlay: { height: 129, Render: JoinBusinessOverlay } },
  { id: "join-projects", Content: JoinProjectsContent, overlay: { height: 129, Render: JoinProjectsOverlay } },
  { id: "join-finished-work", Content: JoinFinishedWorkContent, overlay: { height: 129, Render: JoinFinishedWorkOverlay } },
  { id: "join-office-visit", Content: JoinOfficeVisitContent, overlay: { height: 99, Render: JoinOfficeVisitOverlay } },
  { id: "being-checked", Content: BeingCheckedContent, overlay: { height: 101, Render: BeingCheckedOverlay } },
  { id: "approved", Content: ApprovedContent, overlay: { height: 99, Render: ApprovedOverlay } },
  { id: "requests", Content: RequestsContent, overlay: { height: 81, Render: RequestsOverlay } },
  { id: "quoted", Content: QuotedContent, overlay: { height: 81, Render: QuotedOverlay } },
  { id: "visits", Content: VisitsContent, overlay: { height: 81, Render: VisitsOverlay } },
  { id: "one-request", Content: OneRequestContent, overlay: { height: 102, Render: OneRequestOverlay } },
  { id: "send-quote", Content: SendQuoteContent, overlay: { height: 99, Render: SendQuoteOverlay } },
  { id: "quote-sent", Content: QuoteSentContent, overlay: { height: 104, Render: QuoteSentOverlay } },
  { id: "far-request", Content: FarRequestContent, overlay: { height: 104, Render: FarRequestOverlay } },
  { id: "projects", Content: ProjectsContent, overlay: { height: 81, Render: ProjectsOverlay } },
  { id: "one-project", Content: OneProjectContent, overlay: { height: 101, Render: OneProjectOverlay } },
  { id: "nearby", Content: NearbyContent, overlay: { height: 81, Render: NearbyOverlay } },
  { id: "workers", Content: WorkersContent, overlay: { height: 101, Render: WorkersOverlay } },
  { id: "ask-workers", Content: AskWorkersContent, overlay: { height: 101, Render: AskWorkersOverlay } },
  { id: "workers-asked", Content: WorkersAskedContent, overlay: { height: 101, Render: WorkersAskedOverlay } },
  { id: "sub-contractors", Content: SubContractorsContent, overlay: { height: 101, Render: SubContractorsOverlay } },
  { id: "give-sub-work", Content: GiveSubWorkContent, overlay: { height: 101, Render: GiveSubWorkOverlay } },
  { id: "messages", Content: MessagesContent, overlay: { height: 81, Render: MessagesOverlay } },
  { id: "my-page", Content: MyPageContent, overlay: { height: 81, Render: MyPageOverlay } },
  { id: "tool-shops", Content: ToolShopsContent, overlay: { height: 99, Render: ToolShopsOverlay } },
  { id: "tool-shop", Content: ToolShopContent, overlay: { height: 99, Render: ToolShopOverlay } },
  { id: "rent-tool", Content: RentToolContent, overlay: { height: 99, Render: RentToolOverlay } },
  { id: "material-shops", Content: MaterialShopsContent, overlay: { height: 99, Render: MaterialShopsOverlay } },
  { id: "material-shop", Content: MaterialShopContent, overlay: { height: 99, Render: MaterialShopOverlay } },
  { id: "workshops", Content: WorkshopsContent, overlay: { height: 99, Render: WorkshopsOverlay } },
  { id: "workshop", Content: WorkshopContent, overlay: { height: 99, Render: WorkshopOverlay } },
];

export const contractorStartId = "welcome";
