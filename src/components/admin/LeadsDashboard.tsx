"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import type { Lead } from "@/lib/db";

type LeadWithCategory = Lead & { category: string };

const pillClass = (active: boolean) =>
  cn(
    "text-body-sm border px-4 py-2.5 transition-colors",
    active ? "border-white/15 bg-ink-700 text-white" : "border-white/15 text-white/60 hover:text-white"
  );

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function LeadsDashboard({ leads }: { leads: LeadWithCategory[] }) {
  const router = useRouter();
  const [category, setCategory] = useState("all");
  const [expanded, setExpanded] = useState<number | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const lead of leads) counts.set(lead.category, (counts.get(lead.category) ?? 0) + 1);
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [leads]);

  const visible = category === "all" ? leads : leads.filter((lead) => lead.category === category);

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  if (leads.length === 0) {
    return (
      <Card padding="lg">
        <Text size="body-sm">No leads captured yet — submissions from any CTA on the site will show up here.</Text>
      </Card>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter by category">
          <button type="button" className={pillClass(category === "all")} onClick={() => setCategory("all")}>
            All ({leads.length})
          </button>
          {categories.map(([name, count]) => (
            <button
              key={name}
              type="button"
              className={pillClass(category === name)}
              onClick={() => setCategory(name)}
            >
              {name} ({count})
            </button>
          ))}
        </div>
        <Button variant="outline" onClick={handleLogout} disabled={loggingOut}>
          {loggingOut ? "Logging out…" : "Log out"}
        </Button>
      </div>

      <Card padding="none" className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/10 text-caption uppercase tracking-wide text-white/45">
              <th className="px-5 py-4 font-medium">Date</th>
              <th className="px-5 py-4 font-medium">Category</th>
              <th className="px-5 py-4 font-medium">Name</th>
              <th className="px-5 py-4 font-medium">Contact</th>
              <th className="px-5 py-4 font-medium">Message</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((lead) => {
              const isOpen = expanded === lead.id;
              return (
                <tr
                  key={lead.id}
                  className="cursor-pointer border-b border-white/10 align-top last:border-b-0 hover:bg-white/5"
                  onClick={() => setExpanded(isOpen ? null : lead.id)}
                >
                  <td className="whitespace-nowrap px-5 py-4 text-body-sm text-white/60">
                    {formatDate(lead.created_at)}
                  </td>
                  <td className="px-5 py-4 text-body-sm text-white/60">{lead.category}</td>
                  <td className="px-5 py-4 text-body-sm text-white">{lead.name}</td>
                  <td className="px-5 py-4 text-body-sm text-white/60">
                    <div>{lead.email}</div>
                    {lead.phone ? <div>{lead.phone}</div> : null}
                    {lead.company ? <div>{lead.company}</div> : null}
                  </td>
                  <td className="px-5 py-4 text-body-sm text-white/60">
                    <p className={isOpen ? "whitespace-pre-wrap" : "line-clamp-1"}>{lead.message}</p>
                    {lead.service ? (
                      <p className="mt-1 text-caption text-white/45">Service: {lead.service}</p>
                    ) : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
