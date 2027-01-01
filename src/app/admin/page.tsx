import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Heading, Text } from "@/components/ui/typography";
import { listLeads, leadCategory, type Lead } from "@/lib/db";
import { LeadsDashboard } from "@/components/admin/LeadsDashboard";

export const metadata: Metadata = {
  title: "Leads",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLeadsPage() {
  let leads: Lead[] = [];
  let dbError: string | null = null;
  try {
    leads = await listLeads();
  } catch (cause) {
    console.error("[admin] Failed to load leads:", cause);
    dbError = "Could not connect to the leads database. Check that DATABASE_URL is set correctly.";
  }

  return (
    <Section aria-labelledby="admin-leads-heading">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Heading id="admin-leads-heading" as="h1" size="sm" weight="medium">
            Leads
          </Heading>
          <Text size="body-sm" className="mt-2">
            Every enquiry submitted through the site, newest first.
          </Text>
        </div>
      </div>

      <div className="mt-10">
        {dbError ? (
          <Card padding="lg">
            <Text size="body-sm" danger>
              {dbError}
            </Text>
          </Card>
        ) : (
          <LeadsDashboard leads={leads.map((lead) => ({ ...lead, category: leadCategory(lead) }))} />
        )}
      </div>
    </Section>
  );
}
