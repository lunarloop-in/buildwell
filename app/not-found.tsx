import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ButtonLink, Eyebrow } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="container-bw pt-24 pb-14 sm:pt-32 sm:pb-20">
        <div className="relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-ink px-6 py-14 text-white sm:px-14 sm:py-28">
          <Image src="/images/site-frame.jpg" alt="" fill loading="eager" sizes="100vw" className="-z-10 object-cover opacity-25" />
          <div className="blueprint-grid absolute inset-0 -z-10" aria-hidden="true" />
          <Eyebrow tone="light">Error 404</Eyebrow>
          <h1 className="mt-5 max-w-2xl text-4xl leading-[1.04] font-extrabold sm:mt-6 sm:text-7xl">
            This floor <span className="text-accent">isn&apos;t built</span> yet.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-white/70">The page you are looking for has moved or never existed. These links will get you back on site.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/" size="lg">
              Back to home
            </ButtonLink>
            <ButtonLink href="/projects" variant="light" size="lg">
              View projects
            </ButtonLink>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
