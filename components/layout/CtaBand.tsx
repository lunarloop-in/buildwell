import Image from "next/image";
import { ButtonLink, Eyebrow } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/content/site";

/** The closing call to action shared by every page. */
export function CtaBand({
  title = "Planning a residential or commercial project?",
  text = "Walk into our Chowkidingee studio in Dibrugarh (free parking available) or message us on WhatsApp to schedule an onsite consultation across Assam, Arunachal Pradesh or Nagaland.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="no-print container-bw py-16 sm:py-24" aria-labelledby="cta-heading">
      <Reveal>
        <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white">
          <Image
            src="/images/site-cranes-dusk.jpg"
            alt=""
            fill
            sizes="(min-width: 1280px) 1250px, 100vw"
            className="object-cover opacity-35"
          />
          <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
          <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/85 to-ink/20" aria-hidden="true" />
          <div className="relative grid gap-10 px-6 py-14 sm:px-12 sm:py-16 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:px-16 lg:py-20">
            <div>
              <Eyebrow tone="light">Start your project</Eyebrow>
              <h2 id="cta-heading" className="mt-6 text-[2.1rem] leading-[1.05] font-bold sm:text-5xl lg:text-[3.4rem]">
                {title}
              </h2>
              <p className="mt-5 max-w-xl text-lg text-white/70">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <ButtonLink href="/contact" size="lg">
                Visit or contact studio
              </ButtonLink>
              <ButtonLink href="/estimator" variant="light" size="lg">
                Estimate your cost
              </ButtonLink>
              <a href={site.phoneHref} className="tap text-sm text-white/70 hover:text-white lg:mt-2">
                Call / WhatsApp {site.phone}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
