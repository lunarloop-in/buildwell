import type { Metadata } from "next";
import Image from "next/image";
import { BrochureGate } from "@/components/forms/SimpleForms";
import { Logo } from "@/components/ui/Logo";
import { Eyebrow } from "@/components/ui/Button";
import { commitments, leadership, services } from "@/content/company";
import { projects } from "@/content/projects";
import { sectors } from "@/content/sectors";
import { CONTENT_YEAR, offices, site, stats } from "@/content/site";
import { formatSqft } from "@/lib/format";

export const metadata: Metadata = {
  title: "Company Profile",
  description: "Download the Buildwell company profile: capabilities, sectors, selected projects and commitments.",
};

export default function BrochurePage() {
  return (
    <>
      <section className="no-print container-bw pt-28 sm:pt-32">
        <div className="animate-rise max-w-3xl">
          <Eyebrow>Company profile</Eyebrow>
          <h1 className="mt-6 text-[2.5rem] leading-[1.02] font-extrabold sm:text-6xl">The Buildwell profile, ready to share.</h1>
          <p className="mt-5 text-lg text-muted">
            Capabilities, sectors, selected projects and our commitments, formatted to print or save as a PDF for your
            team.
          </p>
        </div>
      </section>

      <BrochureGate>
        <Profile />
      </BrochureGate>
    </>
  );
}

function Profile() {
  return (
    <article id="profile" className="container-bw scroll-mt-28 py-10 print:max-w-none print:p-0">
      <div className="overflow-hidden rounded-[var(--radius-panel)] bg-white print:rounded-none">
        {/* COVER */}
        <header className="relative isolate flex min-h-[34rem] flex-col justify-between bg-ink p-10 text-white sm:p-14">
          <Image src="/images/hero-towers.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-45" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink to-ink/20" aria-hidden="true" />
          <Logo tone="light" />
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">Company profile {CONTENT_YEAR}</p>
            <h2 className="mt-4 max-w-2xl text-5xl leading-[1.02] font-extrabold sm:text-6xl">{site.tagline}</h2>
            <p className="mt-4 max-w-xl text-white/75">{site.description}</p>
          </div>
        </header>

        <div className="space-y-14 p-10 sm:p-14">
          {/* NUMBERS */}
          <section className="print-avoid">
            <h2 className="text-3xl font-bold">At a glance</h2>
            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col rounded-2xl bg-canvas p-5">
                  <dt className="order-2 text-sm text-muted">{s.label}</dt>
                  <dd className="font-display text-4xl font-extrabold">
                    {s.value}
                    <span className="text-accent-deep">{s.suffix}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* SECTORS */}
          <section className="print-avoid">
            <h2 className="text-3xl font-bold">Sectors</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {sectors.map((s) => (
                <div key={s.slug} className="rounded-2xl border border-line p-5">
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted">{s.short}</p>
                  <ul className="mt-4 space-y-1 text-sm">
                    {s.builds.slice(0, 4).map((b) => (
                      <li key={b}>· {b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* SERVICES */}
          <section className="print-avoid print-break">
            <h2 className="text-3xl font-bold">Services</h2>
            <div className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {services.map((s) => (
                <div key={s.title} className="border-t border-line pt-4">
                  <h3 className="font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted">{s.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* PROJECTS */}
          <section className="print-avoid">
            <h2 className="text-3xl font-bold">Selected projects</h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[36rem] text-left text-sm">
                <thead>
                  <tr className="border-b border-ink text-xs tracking-[0.1em] text-muted uppercase">
                    <th className="py-3 pr-4 font-semibold">Project</th>
                    <th className="py-3 pr-4 font-semibold">Type</th>
                    <th className="py-3 pr-4 font-semibold">Location</th>
                    <th className="py-3 pr-4 font-semibold">Area</th>
                    <th className="py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((p) => (
                    <tr key={p.slug} className="border-b border-line">
                      <td className="py-3 pr-4 font-semibold">{p.name}</td>
                      <td className="py-3 pr-4">{p.type}</td>
                      <td className="py-3 pr-4">{p.location}</td>
                      <td className="py-3 pr-4">{formatSqft(p.areaSqft)}</td>
                      <td className="py-3">{p.status === "Ongoing" ? `Ongoing (${p.progress}%)` : `Completed ${p.year}`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* COMMITMENTS */}
          <section className="print-avoid print-break">
            <h2 className="text-3xl font-bold">Our commitments</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {commitments.map((c) => (
                <div key={c.title} className="rounded-2xl bg-canvas p-5">
                  <h3 className="font-bold">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted">{c.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* LEADERSHIP */}
          <section className="print-avoid">
            <h2 className="text-3xl font-bold">Leadership</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {leadership.map((l) => (
                <div key={l.name} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink font-display font-bold text-white">{l.initials}</span>
                  <div>
                    <p className="font-bold">{l.name}</p>
                    <p className="text-sm text-muted">{l.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CONTACT */}
          <section className="print-avoid rounded-2xl bg-ink p-8 text-white">
            <h2 className="text-3xl font-bold">Start a conversation</h2>
            <div className="mt-6 grid gap-6 text-sm sm:grid-cols-3">
              <div>
                <p className="text-white/60">Head office</p>
                <p className="mt-1">
                  {site.hq.line1}
                  <br />
                  {site.hq.line2}
                </p>
              </div>
              <div>
                <p className="text-white/60">Phone and email</p>
                <p className="mt-1">
                  {site.phone}
                  <br />
                  {site.email}
                </p>
              </div>
              <div>
                <p className="text-white/60">Offices</p>
                <p className="mt-1">{offices.map((o) => o.city).join(" · ")}</p>
              </div>
            </div>
          </section>

          <p className="text-xs text-muted">
            Demo content: Buildwell is a fictional company created to demonstrate this website. Names, figures and
            projects are illustrative.
          </p>
        </div>
      </div>
    </article>
  );
}
