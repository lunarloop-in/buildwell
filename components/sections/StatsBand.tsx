import Image from "next/image";
import { verifiedHighlights } from "@/content/site";

/** Dark charcoal band highlighting Griha Design & Construction's verified enterprise credentials. */
export function StatsBand() {
  return (
    <section className="container-bw py-6" aria-label="Griha Design and Construction verified profile">
      <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white">
        <Image src="/images/site-silhouette.jpg" alt="" fill sizes="100vw" className="object-cover opacity-20" />
        <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
        <dl className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {verifiedHighlights.map((item, i) => (
            <div
              key={item.label}
              className={`flex flex-col justify-between gap-4 px-6 py-8 sm:px-8 sm:py-11 ${i > 0 ? "lg:border-l" : ""} ${i % 2 === 1 ? "sm:border-l" : ""} ${i > 0 ? "border-t sm:border-t-0" : ""} ${i > 1 ? "sm:border-t lg:border-t-0" : ""} border-white/10`}
            >
              <dt className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">{item.label}</dt>
              <div>
                <dd className="font-display text-lg font-extrabold tracking-tight whitespace-nowrap text-white sm:text-xl xl:text-[1.25rem]">
                  {item.value}
                </dd>
                <p className="mt-1.5 text-sm text-white/65">{item.note}</p>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
