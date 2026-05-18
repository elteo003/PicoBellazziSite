"use client";

import { site } from "@/lib/content";
import { Reveal } from "@/components/motion";
import Link from "next/link";

export function Contact() {
  return (
    <section
      id="contatti"
      className="site-section border-t hairline bg-ink text-canvas"
    >
      <div className="site-container">
        <Reveal>
          <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-canvas/50 sm:text-[0.6875rem] sm:tracking-[0.18em]">
            Contatti
          </p>
          <h2 className="text-display-lg mt-6 max-w-3xl text-balance text-canvas sm:mt-8 lg:max-w-4xl 2xl:max-w-5xl">
            Parliamo del tuo caso, senza aspettare oltre.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-body-fluid mt-5 max-w-lg text-canvas/70 sm:mt-6 lg:max-w-xl 2xl:max-w-2xl">
            Un team di avvocati pronto a difendere i tuoi interessi con
            competenza e attenzione umana.
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <Link
            href={site.phoneHref}
            className="touch-target mt-10 inline-block break-all text-phone text-canvas transition-opacity duration-300 hover:opacity-70 sm:mt-12 sm:break-normal lg:mt-14"
          >
            {site.phone}
          </Link>
          <p className="mt-3 text-sm text-canvas/50 sm:mt-4 sm:text-base">
            {site.location}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
