"use client";

import { AccordionDynamicLayoutShared } from "@/components/accordion-dynamic-layout-shared";
import { Reveal } from "@/components/motion";
import { SiteImage } from "@/components/site-image";
import { pillars } from "@/lib/content";
import { images } from "@/lib/images";

const accordionItems = pillars.map((item, i) => ({
  num: String(i + 1).padStart(2, "0"),
  title: item.title,
  description: item.description,
}));

export function Assistance() {
  return (
    <section className="site-section overflow-hidden">
      <div className="site-container">
        <Reveal>
          <p className="label-caps">Assistenza a 360°</p>
          <h2 className="text-display-lg mt-5 max-w-3xl text-balance text-ink sm:mt-6">
            Un percorso in quattro passi, dalla prima analisi alla tutela
            completa.
          </h2>
        </Reveal>

        <Reveal delay={0.06}>
          <p className="text-body-fluid mt-5 max-w-2xl text-ink-muted sm:mt-6">
            Affidarsi allo Studio Picco Bellazzi significa una regia unica su
            ogni fase: non moduli scollegati, ma una catena di interventi
            coordinati.
          </p>
        </Reveal>

        <div className="mt-12 lg:mt-16 lg:grid lg:grid-cols-12 lg:items-start lg:gap-14 xl:gap-20">
          <Reveal className="lg:col-span-6 xl:col-span-5" delay={0.1}>
            <AccordionDynamicLayoutShared
              items={accordionItems}
              layoutGroupId="assistance-steps"
            />
          </Reveal>

          <Reveal
            className="mt-12 lg:col-span-6 lg:mt-0 lg:sticky lg:top-28 xl:col-span-7 xl:top-32"
            delay={0.14}
          >
            <figure className="relative aspect-[4/5] overflow-hidden rounded-2xl border hairline sm:aspect-[5/4] lg:aspect-[4/5]">
              <SiteImage
                image={images.assistance}
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <figcaption className="sr-only">{images.assistance.alt}</figcaption>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/30 via-transparent to-transparent"
              />
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
