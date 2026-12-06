import { PageHero } from "@/components/sections/PageHero";

/** Simple long-form layout for policy pages. */
export function LegalPage({
  title,
  intro,
  updated,
  crumb,
  sections,
}: {
  title: string;
  intro: string;
  updated: string;
  crumb: string;
  sections: { id?: string; heading: string; body: React.ReactNode }[];
}) {
  return (
    <>
      <PageHero eyebrow={`Last updated ${updated}`} title={title} intro={intro} crumbs={[{ label: crumb }]} />
      <section className="container-bw py-12 sm:py-16">
        <div className="grid gap-10 rounded-[var(--radius-panel)] bg-white p-7 sm:p-12 lg:grid-cols-[16rem_1fr] lg:gap-16">
          <nav aria-label="On this page" className="hidden lg:block">
            <ol className="sticky top-28 space-y-2 text-sm">
              {sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#${s.id ?? `section-${i + 1}`}`} className="text-muted hover:text-ink">
                    {i + 1}. {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-3xl space-y-10">
            {sections.map((s, i) => (
              <section key={s.heading} id={s.id ?? `section-${i + 1}`} className="scroll-mt-28">
                <h2 className="text-2xl font-bold">
                  {i + 1}. {s.heading}
                </h2>
                <div className="mt-4 space-y-4 leading-relaxed text-ink-soft [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
