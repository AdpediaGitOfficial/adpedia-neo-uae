import Image from "next/image";
import Link from "next/link";
import { Mic, Users, ShoppingCart, LineChart, Workflow, Code2, type LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Eyebrow, Title, Text } from "@/components/ui/typography";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { projectHref } from "@/lib/projects";
import { aiAgentsContent, aiAgentsPillars, aiAgentsProofs } from "@/lib/home-content";
import { AiAgentsCta } from "./AiAgentsCta";

const headingId = "ai-agents-heading";

const iconMap: Record<string, LucideIcon> = {
  Mic,
  Users,
  ShoppingCart,
  LineChart,
  Workflow,
  Code2,
};

export function AiAgentsSection() {
  return (
    <Section aria-labelledby={headingId}>
      <SectionHeading
        eyebrow={aiAgentsContent.eyebrow}
        headingId={headingId}
        title={
          <>
            {aiAgentsContent.title[0]}
            <br className="hidden sm:block" /> {aiAgentsContent.title[1]}
          </>
        }
        subtitle={aiAgentsContent.subtitle}
      />

      <Stagger
        as="ul"
        className="mt-14 grid list-none grid-cols-1 gap-px border border-white/10 bg-white/10 text-left sm:grid-cols-2 lg:grid-cols-3"
      >
        {aiAgentsPillars.map((pillar) => {
          const Icon = iconMap[pillar.icon] ?? Mic;
          return (
            <StaggerItem as="li" key={pillar.title} className="bg-ink-800 p-7">
              <span className="grid size-11 place-items-center bg-accent-600/15 text-accent-400">
                <Icon className="h-5 w-5" aria-hidden strokeWidth={1.5} />
              </span>
              <Title as="h3" size="sm" weight="medium" className="mt-5">
                {pillar.title}
              </Title>
              <Text size="body-sm" className="mt-2">
                {pillar.body}
              </Text>
            </StaggerItem>
          );
        })}
      </Stagger>

      <div className="mt-6 flex flex-col gap-6">
        {aiAgentsProofs.map((proof) => (
          <Reveal key={proof.slug}>
            <Card
              as={Link}
              href={projectHref(proof.slug)}
              tone="dark"
              padding="none"
              className="group grid overflow-hidden text-left transition-colors hover:border-white/25 lg:grid-cols-2"
            >
              <div className="relative min-h-[18rem] overflow-hidden">
                <Image
                  src={proof.image.src}
                  alt={proof.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-11">
                <Eyebrow>{proof.tag}</Eyebrow>
                <Title as="h3" size="lg" weight="normal" className="mt-4">
                  {proof.title}
                </Title>
                <Text size="body-sm" className="mt-4">
                  {proof.body}
                </Text>
                <span className="mono-label mt-6 inline-flex w-fit items-center gap-2 border-b border-white/45 pb-1 text-white transition-colors duration-200 group-hover:border-white group-hover:text-accent-300">
                  View the full case study ↗
                </span>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12 flex justify-center">
        <AiAgentsCta label={aiAgentsContent.cta.label} />
      </Reveal>
    </Section>
  );
}
