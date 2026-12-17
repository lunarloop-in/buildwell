import type { Metadata } from "next";
import Image from "next/image";
import { BrochureGate } from "@/components/forms/SimpleForms";
import { Logo } from "@/components/ui/Logo";
import { Eyebrow } from "@/components/ui/Button";
import { nicActivities, practicePrinciples, services } from "@/content/company";
import { site, verifiedHighlights } from "@/content/site";

export const metadata: Metadata = {
  title: "Company Profile",
  description:
    "View or print the verified Griha Design & Construction company profile: registration details, 7 core services and 12 registered NIC activities.",
};

export default function BrochurePage() {
  return (
    <>
      <section className="no-print container-bw pt-28 sm:pt-32">
        <div className="animate-rise max-w-3xl">
          <Eyebrow>Company Profile</Eyebrow>
          <h1 className="mt-6 text-[2.5rem] leading-[1.02] font-extrabold text-ink sm:text-6xl">
            The Griha profile, ready to share.
          </h1>
          <p className="mt-5 text-lg text-muted">
            Verified registration details, core services and official contact particulars for {site.legalName} in
            Dibrugarh, Assam—formatted to print or save as a PDF.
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
      <div className="overflow-hidden rounded-[var(--radius-panel)] border border-line bg-white print:rounded-none print:border-0">
        {/* COVER */}
        <header className="relative isolate flex min-h-[28rem] flex-col justify-between bg-ink p-10 text-white sm:p-14">
          <Image src="/images/hero-towers.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-30" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink to-ink/35" aria-hidden="true" />
          <Logo tone="light" />
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">{site.tagline}</p>
            <h2 className="mt-4 max-w-2xl text-4xl leading-[1.06] font-extrabold sm:text-5xl">{site.legalName}</h2>
            <p className="mt-4 max-w-2xl text-white/80">{site.positioning}</p>
          </div>
        </header>

        <div className="space-y-12 p-8 sm:p-14">
          {/* VERIFIED DETAILS */}
          <section className="print-avoid">
            <h2 className="text-3xl font-bold text-ink">Registration &amp; Official Details</h2>
            <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {verifiedHighlights.map((s) => (
                <div key={s.label} className="rounded-2xl border border-line bg-canvas p-5">
                  <dt className="text-xs font-semibold tracking-[0.1em] text-accent-deep uppercase">{s.label}</dt>
                  <dd className="mt-2 font-display text-lg font-extrabold text-ink">{s.value}</dd>
                  <p className="mt-1 text-xs text-muted">{s.note}</p>
                </div>
              ))}
            </dl>
          </section>

          {/* 7 CORE SERVICES */}
          <section className="print-avoid">
            <h2 className="text-3xl font-bold text-ink">Core Service Areas</h2>
            <div className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {services.map((s) => (
                <div key={s.id} className="border-t border-line pt-4">
                  <p className="text-xs font-bold text-accent-deep">{s.number}</p>
                  <h3 className="mt-1 font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted">{s.summary}</p>
                </div>
              ))}
            </div>
          </section>

          {/* REGISTERED NIC TABLE */}
          <section className="print-avoid print-break">
            <h2 className="text-3xl font-bold text-ink">Registered NIC Activities</h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[36rem] text-left text-sm">
                <thead>
                  <tr className="border-b border-ink text-xs tracking-[0.1em] text-muted uppercase">
                    <th className="py-3 pr-4 font-semibold">NIC 2</th>
                    <th className="py-3 pr-4 font-semibold">NIC 4</th>
                    <th className="py-3 pr-4 font-semibold">NIC 5</th>
                    <th className="py-3 pr-4 font-semibold">Registered Activity</th>
                    <th className="py-3 font-semibold">Activity</th>
                  </tr>
                </thead>
                <tbody>
                  {nicActivities.map((row) => (
                    <tr key={row.nic5} className="border-b border-line">
                      <td className="py-2.5 pr-4 font-mono text-xs">{row.nic2}</td>
                      <td className="py-2.5 pr-4 font-mono text-xs">{row.nic4}</td>
                      <td className="py-2.5 pr-4 font-mono text-xs font-semibold">{row.nic5}</td>
                      <td className="py-2.5 pr-4">{row.description}</td>
                      <td className="py-2.5">{row.activity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* PRACTICE PRINCIPLES */}
          <section className="print-avoid">
            <h2 className="text-3xl font-bold text-ink">Practice Approach</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {practicePrinciples.map((c) => (
                <div key={c.title} className="rounded-2xl bg-canvas p-5">
                  <h3 className="font-bold text-ink">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted">{c.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CONTACT */}
          <section className="print-avoid rounded-2xl bg-ink p-8 text-white">
            <h2 className="text-3xl font-bold">Official Contact Details</h2>
            <div className="mt-6 grid gap-6 text-sm sm:grid-cols-3">
              <div>
                <p className="text-white/60">Official Address</p>
                <p className="mt-1">{site.hq.address}</p>
              </div>
              <div>
                <p className="text-white/60">Phone &amp; Email</p>
                <p className="mt-1">
                  {site.phone}
                  <br />
                  {site.email}
                </p>
              </div>
              <div>
                <p className="text-white/60">Udyam Registration</p>
                <p className="mt-1">{site.udyam}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
