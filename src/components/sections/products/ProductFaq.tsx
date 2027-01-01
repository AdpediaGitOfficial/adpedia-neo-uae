"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Heading, Text, Title } from "@/components/ui/typography";
import { mvpFaq } from "@/lib/products";

/** Shared FAQ accordion for every MVP-Ready product page. First item open by default. */
export function ProductFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section padded={false} innerClassName="pb-16 lg:pb-20" aria-labelledby="product-faq-heading">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_2.2fr] lg:gap-16">
        <div>
          <Heading id="product-faq-heading" as="h2" size="md" weight="medium">
            FAQ.
          </Heading>
          <Text size="body-sm" className="mt-4 max-w-[16rem]">
            Answers to what clients ask before they start from an MVP-Ready concept.
          </Text>
        </div>

        <dl>
          {mvpFaq.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.question} className="border-t border-white/10 py-6 last:border-b">
                <dt>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 text-left"
                  >
                    <Title as="span" size="lg" weight="medium">
                      {item.question}
                    </Title>
                    {isOpen ? (
                      <X aria-hidden className="h-5 w-5 shrink-0 text-accent-400" />
                    ) : (
                      <Plus aria-hidden className="h-5 w-5 shrink-0 text-accent-400" />
                    )}
                  </button>
                </dt>
                {isOpen ? (
                  <dd className="mt-3.5 max-w-2xl">
                    <Text size="body-sm">{item.answer}</Text>
                  </dd>
                ) : null}
              </div>
            );
          })}
        </dl>
      </div>
    </Section>
  );
}
