import { Pool } from "pg";

/**
 * Leads database — a Postgres server you already run (self-hosted or
 * managed). Connection comes from DATABASE_URL; DATABASE_SSL=true enables
 * TLS for providers (Supabase, Neon, RDS, …) that require it.
 */
const globalForDb = globalThis as unknown as { leadsPool?: Pool; leadsSchemaReady?: Promise<void> };

// `new Pool(...)` doesn't open a connection by itself (pg connects lazily on
// the first query) — safe to construct even when DATABASE_URL is unset, so
// this module can be imported during the build without a real database.
function createPool(): Pool {
  return new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : undefined,
  });
}

// Reused across hot-reloads in dev so we don't open a new pool per request.
export const pool = globalForDb.leadsPool ?? createPool();
if (!globalForDb.leadsPool) globalForDb.leadsPool = pool;

function ensureSchema(): Promise<void> {
  if (!globalForDb.leadsSchemaReady) {
    globalForDb.leadsSchemaReady = pool.query(`
      CREATE TABLE IF NOT EXISTS leads (
        id SERIAL PRIMARY KEY,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        source TEXT NOT NULL,
        concept TEXT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        company TEXT,
        service TEXT,
        message TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at);
      CREATE INDEX IF NOT EXISTS idx_leads_source ON leads(source);
    `).then(() => undefined);
  }
  return globalForDb.leadsSchemaReady;
}

export type LeadSource = "header" | "mobile_menu" | "ai_agents_section" | "contact_page" | "product_concept";

export type NewLead = {
  /** Which CTA this came from. Usually one of `LeadSource`, but stored as a
   * plain string so an unrecognised value still saves — `leadCategory` just
   * falls back to showing it verbatim instead of a friendly label. */
  source: string;
  concept?: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  message: string;
};

export type Lead = NewLead & { id: number; created_at: string };

export async function insertLead(lead: NewLead): Promise<number> {
  await ensureSchema();
  const result = await pool.query<{ id: number }>(
    `INSERT INTO leads (source, concept, name, email, phone, company, service, message)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING id`,
    [
      lead.source,
      lead.concept ?? null,
      lead.name,
      lead.email,
      lead.phone ?? null,
      lead.company ?? null,
      lead.service ?? null,
      lead.message,
    ]
  );
  return result.rows[0].id;
}

export async function listLeads(): Promise<Lead[]> {
  await ensureSchema();
  const result = await pool.query<Lead>("SELECT * FROM leads ORDER BY created_at DESC");
  return result.rows;
}

/** Human-readable category for the dashboard — the product name itself for a
 * per-concept enquiry, a friendly label for everything else. */
export function leadCategory(lead: Pick<Lead, "source" | "concept">): string {
  if (lead.source === "product_concept" && lead.concept) return lead.concept;
  const labels: Record<LeadSource, string> = {
    header: "General enquiry",
    mobile_menu: "General enquiry",
    ai_agents_section: "AI Agents",
    contact_page: "Contact page",
    product_concept: "Product concept",
  };
  return labels[lead.source as LeadSource] ?? lead.source;
}
