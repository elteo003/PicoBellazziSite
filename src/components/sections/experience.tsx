"use client";

import { SiteImage } from "@/components/site-image";
import { site } from "@/lib/content";
import { images } from "@/lib/images";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

export function Experience() {
  const reduce = useReducedMotion();
  const years = new Date().getFullYear() - site.founded;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);

  return (
    <section
      ref={ref}
      className="site-section border-t hairline bg-canvas-elevated"
    >
      <div className="site-container">
        <motion.div className="grid gap-12 sm:gap-14 lg:grid-cols-12 lg:items-center lg:gap-12 2xl:gap-16">
          <motion.figure
            className="relative aspect-[16/11] overflow-hidden rounded-2xl border hairline sm:aspect-[16/10] lg:col-span-5 lg:aspect-[4/5]"
            style={reduce ? undefined : { y: imageY }}
            initial={reduce ? false : { opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <SiteImage
              image={images.experience}
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <figcaption className="sr-only">
              {images.experience.alt}
            </figcaption>
          </motion.figure>

          <motion.div
            className="lg:col-span-7"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{
              duration: 0.45,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.06,
            }}
          >
            <p className="label-caps">L&apos;esperienza conta</p>
            <p className="text-stat mt-4 text-ink sm:mt-6">{years}</p>
            <p className="mt-2 text-sm text-ink-faint sm:text-base">
              anni di attività
            </p>
            <h2 className="text-display-md mt-8 max-w-3xl text-ink sm:mt-10 3xl:max-w-4xl">
              Dietro ogni questione di diritto c&apos;è una persona, un
              imprenditore, una famiglia.
            </h2>
            <p className="text-body-fluid mt-5 max-w-2xl text-ink-muted sm:mt-6 3xl:max-w-3xl">
              Un approccio integrato per la tua tutela totale — con la stessa
              cura dal primo incontro alla conclusione del percorso.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
