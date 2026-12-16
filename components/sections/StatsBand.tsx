import Image from "next/image";
import { Counter } from "@/components/motion/Counter";
import { stats } from "@/content/site";

/** Dark band of headline numbers with count-up animation. */
export function StatsBand() {
  return (
    <section className="container-bw py-6" aria-label="Griha Design and Construction in numbers">
      <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white">
        <Image src="/images/site-silhouette.jpg" alt="" fill sizes="100vw" className="object-cover opacity-30" />
        <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
        <dl className="relative grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col justify-between gap-5 px-5 py-7 sm:gap-10 sm:px-10 sm:py-14 ${i > 0 ? "lg:border-l" : ""} ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} border-white/10`}
            >
              <dt className="order-2 text-xs leading-snug text-white/65 sm:text-base">{s.label}</dt>
              <dd className="order-1 font-display text-[2rem] font-extrabold tracking-tight whitespace-nowrap sm:text-6xl lg:text-7xl">
                <Counter value={s.value} decimals={s.decimals} />
                <span className="text-accent">{s.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
