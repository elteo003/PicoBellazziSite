"use client";

import { Reveal } from "@/components/motion";
import { SiteImage } from "@/components/site-image";
import { images } from "@/lib/images";
import { motion, useReducedMotion } from "framer-motion";

export function Philosophy() {
  const reduce = useReducedMotion();

  return (
    <section id="filosofia" className="site-section border-t hairline">
      <div className="site-container">
        <Reveal>
          <p className="label-caps">Filosofia</p>
        </Reveal>

        <div className="mt-10 space-y-16 sm:mt-12 lg:space-y-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6" delay={0.05}>
              <h2 className="text-display-lg text-balance text-ink">
                Empatia e trasparenza, al centro di ogni pratica.
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
              <motion.figure
                className="relative aspect-[5/4] overflow-hidden rounded-2xl border hairline lg:aspect-[4/3]"
                initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <SiteImage
                  image={images.philosophy}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </motion.figure>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="max-w-3xl lg:ml-auto lg:max-w-2xl">
              <p className="text-body-fluid text-ink-muted">
                Non ci limitiamo a gestire una pratica: ci prendiamo cura
                della tua serenità, guidandoti con competenza attraverso la
                complessità del diritto.
              </p>
              <p className="text-body-fluid mt-5 text-ink-muted sm:mt-6">
                In una società sempre più complessa abbiamo scelto di mettere
                l&apos;individuo al centro — perché dietro ogni questione di
                diritto c&apos;è una persona che cerca risposte chiare e un
                sostegno reale.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
