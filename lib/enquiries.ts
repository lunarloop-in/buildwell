import "server-only";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { EnquiryType } from "@/lib/validation";

export const STATUSES = ["new", "contacted", "visit scheduled", "quoted", "won", "closed"] as const;
export type EnquiryStatus = (typeof STATUSES)[number];

export type Enquiry = {
  id: number;
  ref: string;
  type: EnquiryType;
  status: EnquiryStatus;
  payload: Record<string, unknown>;
  created_at: string;
};

type Row = Omit<Enquiry, "ref">;

/** Human-friendly reference like BW-2026-1042, derived from the row id and year. */
export function toRef(row: Pick<Row, "id" | "created_at">) {
  return `BW-${new Date(row.created_at).getUTCFullYear()}-${String(row.id).padStart(4, "0")}`;
}

const withRef = (row: Row): Enquiry => ({ ...row, ref: toRef(row) });

// ---------------------------------------------------------------------------
// Storage: Supabase (REST, service key) when configured, otherwise a JSON file.
// ---------------------------------------------------------------------------

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
export const usingSupabase = Boolean(SUPABASE_URL && SUPABASE_KEY);

async function supabase(pathAndQuery: string, init: RequestInit = {}) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${pathAndQuery}`, {
    ...init,
    cache: "no-store",
    headers: {
      apikey: SUPABASE_KEY!,
      // Legacy service_role keys are JWTs and go in Authorization too;
      // new secret keys (sb_secret_...) are not JWTs and must only be sent as apikey.
      ...(SUPABASE_KEY!.startsWith("eyJ") ? { Authorization: `Bearer ${SUPABASE_KEY}` } : {}),
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...init.headers,
    },
  });
  if (!res.ok) throw new Error(`Supabase request failed (${res.status}): ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}

const FILE = path.join(process.env.VERCEL ? os.tmpdir() : path.join(process.cwd(), ".data"), "enquiries.json");

async function readFileStore(): Promise<Row[]> {
  try {
    return JSON.parse(await readFile(FILE, "utf8")) as Row[];
  } catch {
    return [];
  }
}

async function writeFileStore(rows: Row[]) {
  await mkdir(path.dirname(FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify(rows, null, 2));
}

// Serialise file writes so two quick submissions cannot overwrite each other.
let queue: Promise<unknown> = Promise.resolve();
function locked<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => undefined);
  return run;
}

export async function createEnquiry(type: EnquiryType, payload: Record<string, unknown>): Promise<Enquiry> {
  if (usingSupabase) {
    const rows = (await supabase("enquiries", {
      method: "POST",
      body: JSON.stringify({ type, payload, status: "new" }),
    })) as Row[];
    return withRef(rows[0]);
  }
  return locked(async () => {
    const rows = await readFileStore();
    const row: Row = {
      id: rows.reduce((max, r) => Math.max(max, r.id), 1000) + 1,
      type,
      status: "new",
      payload,
      created_at: new Date().toISOString(),
    };
    await writeFileStore([...rows, row]);
    return withRef(row);
  });
}

export async function listEnquiries(filter: { type?: string; status?: string } = {}): Promise<Enquiry[]> {
  let rows: Row[];
  if (usingSupabase) {
    const q = new URLSearchParams({ select: "*", order: "created_at.desc", limit: "500" });
    if (filter.type) q.set("type", `eq.${filter.type}`);
    if (filter.status) q.set("status", `eq.${filter.status}`);
    rows = (await supabase(`enquiries?${q}`, { method: "GET" })) as Row[];
  } else {
    rows = (await readFileStore())
      .filter((r) => (!filter.type || r.type === filter.type) && (!filter.status || r.status === filter.status))
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
  }
  return rows.map(withRef);
}

export async function updateEnquiryStatus(id: number, status: EnquiryStatus) {
  if (usingSupabase) {
    await supabase(`enquiries?id=eq.${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
    return;
  }
  await locked(async () => {
    const rows = await readFileStore();
    await writeFileStore(rows.map((r) => (r.id === id ? { ...r, status } : r)));
  });
}

/** Cheap query used by the keep-alive cron so a free Supabase project is not paused. */
export async function pingStore() {
  if (!usingSupabase) return "file";
  await supabase("enquiries?select=id&limit=1", { method: "GET" });
  return "supabase";
}
