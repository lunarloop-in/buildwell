import Link from "next/link";
import { Suspense } from "react";
import { Download, LogOut } from "lucide-react";
import { logout, setStatus } from "@/app/actions";
import { LoginForm } from "./LoginForm";
import { adminPassword, isAdmin } from "@/lib/auth";
import { listEnquiries, STATUSES, usingSupabase } from "@/lib/enquiries";
import { formatDate, payloadEntries, summarise, TYPE_LABELS } from "@/lib/enquiry-format";
import { cn } from "@/lib/format";

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <Suspense fallback={<p className="py-20 text-center text-muted">Loading…</p>}>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

async function Dashboard({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  if (!(await isAdmin())) return <LoginForm configured={adminPassword() !== null} />;

  const sp = await searchParams;
  const type = one(sp.type);
  const status = one(sp.status);
  const all = await listEnquiries();
  const rows = all.filter((r) => (!type || r.type === type) && (!status || r.status === status));
  const query = new URLSearchParams(Object.entries({ type, status }).filter(([, v]) => v) as [string, string][]).toString();
  const back = `/admin${query ? `?${query}` : ""}`;

  const counts = Object.keys(TYPE_LABELS).map((t) => ({ type: t, label: TYPE_LABELS[t], count: all.filter((r) => r.type === t).length }));
  const newCount = all.filter((r) => r.status === "new").length;

  const filterHref = (next: { type?: string; status?: string }) => {
    const q = new URLSearchParams(Object.entries({ type, status, ...next }).filter(([, v]) => v) as [string, string][]).toString();
    return `/admin${q ? `?${q}` : ""}`;
  };

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-extrabold">Enquiries</h1>
          <p className="mt-2 text-muted">
            {all.length} total · <span className="font-semibold text-accent-deep">{newCount} new</span> · stored in{" "}
            {usingSupabase ? "Supabase" : "the local file store"}
          </p>
        </div>
        <div className="flex gap-2">
          <a
            href={`/admin/export${query ? `?${query}` : ""}`}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-ink-soft"
          >
            <Download className="h-4 w-4" aria-hidden="true" /> Export CSV
          </a>
          <form action={logout}>
            <button type="submit" className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold hover:border-ink">
              <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
            </button>
          </form>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <FilterCard href={filterHref({ type: "" })} active={!type} label="All" count={all.length} />
        {counts.map((c) => (
          <FilterCard key={c.type} href={filterHref({ type: c.type })} active={type === c.type} label={c.label} count={c.count} />
        ))}
      </div>

      <form method="get" className="mt-4 flex flex-wrap items-center gap-2">
        {type && <input type="hidden" name="type" value={type} />}
        <label htmlFor="status-filter" className="text-sm font-semibold">
          Status
        </label>
        <select id="status-filter" name="status" defaultValue={status ?? ""} className="field w-auto py-2">
          <option value="">Any</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button type="submit" className="rounded-full bg-white px-4 py-2 text-sm font-semibold hover:bg-sand">
          Apply
        </button>
      </form>

      {rows.length === 0 ? (
        <div className="mt-8 rounded-[var(--radius-card)] bg-white p-12 text-center">
          <p className="font-display text-xl font-bold">No enquiries yet.</p>
          <p className="mt-2 text-muted">
            Submit a form on the{" "}
            <Link href="/book-a-visit" className="font-semibold underline">
              booking page
            </Link>{" "}
            and it will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-[var(--radius-card)] bg-white">
          <table className="w-full min-w-[60rem] text-left text-sm">
            <thead className="border-b border-line text-xs tracking-[0.08em] text-muted uppercase">
              <tr>
                <th className="px-5 py-4 font-semibold">Reference</th>
                <th className="px-5 py-4 font-semibold">Received</th>
                <th className="px-5 py-4 font-semibold">From</th>
                <th className="px-5 py-4 font-semibold">Details</th>
                <th className="px-5 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const s = summarise(r);
                return (
                  <tr key={r.id} className="border-b border-line align-top last:border-0">
                    <td className="px-5 py-4">
                      <p className="font-mono font-semibold">{r.ref}</p>
                      <span className="mt-1 inline-block rounded-full bg-canvas px-2.5 py-0.5 text-xs font-semibold">{TYPE_LABELS[r.type]}</span>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-muted">{formatDate(r.created_at)}</td>
                    <td className="px-5 py-4">
                      <p className="font-semibold">{s.name}</p>
                      {s.company && <p className="text-muted">{s.company}</p>}
                      <p className="mt-1 text-xs">
                        {[s.phone, s.email, s.reach].filter(Boolean).join(" · ")}
                      </p>
                    </td>
                    <td className="max-w-sm px-5 py-4">
                      <p className="capitalize">{s.details}</p>
                      <details className="mt-2">
                        <summary className="cursor-pointer text-xs font-semibold text-accent-deep">All fields</summary>
                        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
                          {payloadEntries(r.payload).map((e) => (
                            <div key={e.key} className="contents">
                              <dt className="text-muted">{e.label}</dt>
                              <dd className="break-words">{e.value}</dd>
                            </div>
                          ))}
                        </dl>
                      </details>
                    </td>
                    <td className="px-5 py-4">
                      <form action={setStatus} className="flex items-center gap-2">
                        <input type="hidden" name="id" value={r.id} />
                        <input type="hidden" name="back" value={back} />
                        <label className="sr-only" htmlFor={`status-${r.id}`}>
                          Status for {r.ref}
                        </label>
                        <select
                          id={`status-${r.id}`}
                          name="status"
                          defaultValue={r.status}
                          className={cn("field w-auto py-1.5 text-xs font-semibold", r.status === "new" && "border-accent bg-accent-soft")}
                        >
                          {STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                        <button type="submit" className="rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-white hover:bg-ink-soft">
                          Save
                        </button>
                      </form>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function FilterCard({ href, active, label, count }: { href: string; active: boolean; label: string; count: number }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn("rounded-2xl p-4 transition-colors", active ? "bg-ink text-white" : "bg-white hover:bg-sand")}
    >
      <p className={cn("text-xs font-semibold", active ? "text-white/70" : "text-muted")}>{label}</p>
      <p className="mt-1 font-display text-2xl font-extrabold">{count}</p>
    </Link>
  );
}
