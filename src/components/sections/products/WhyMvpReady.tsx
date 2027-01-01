import { Section } from "@/components/ui/Section";
import { Heading, Text, Title } from "@/components/ui/typography";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const points = [
  { title: "Weeks, not months", body: "The product is already built and proven in production — not a prototype." },
  { title: "Built around you", body: "We customise the product to your brand, features and requirements." },
  { title: "Launch-ready", body: "Backend, store listing and go-to-market support included." },
];

/** Generic 3-card explainer shown on every MVP-Ready product page. */
export function WhyMvpReady() {
  return (
    <Section padded={false} innerClassName="py-16 lg:py-20" aria-labelledby="why-mvp-heading">
      <Heading id="why-mvp-heading" as="h2" size="md" weight="medium" className="max-w-md" balance={false}>
        Why start with an MVP-Ready concept?
      </Heading>

      <Stagger className="mt-11 grid gap-px overflow-hidden bg-white/10 sm:grid-cols-3">
        {points.map((point, i) => (
          <StaggerItem key={point.title} className="bg-ink-800 p-8">
            <span className="mono-label text-accent-400">{String(i + 1).padStart(2, "0")}</span>
            <Title as="h3" size="sm" className="mt-4">
              {point.title}
            </Title>
            <Text size="body-sm" className="mt-3">
              {point.body}
            </Text>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
