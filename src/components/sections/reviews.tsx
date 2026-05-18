"use client";

import { reviews } from "@/lib/content";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

export function Reviews() {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const doubled = [...reviews, ...reviews];

  return (
    <section id="recensioni" className="site-section border-t hairline">
      <div className="site-container">
        <p className="label-caps">Recensioni</p>
        <h2 className="text-display-md mt-5 max-w-lg text-ink sm:mt-6 lg:max-w-xl">
          La fiducia dei nostri clienti
        </h2>
      </div>

      <div
        className="relative mt-10 overflow-hidden sm:mt-12 lg:mt-14"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <motion.div
          className="flex w-max gap-4 px-[max(1rem,env(safe-area-inset-left))] sm:gap-6 sm:px-[max(1.25rem,env(safe-area-inset-left))] md:gap-8 lg:px-[max(2.5rem,env(safe-area-inset-left))]"
          animate={reduce || paused ? undefined : { x: ["0%", "-50%"] }}
          transition={
            reduce || paused
              ? undefined
              : {
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 45,
                    ease: "linear",
                  },
                }
          }
        >
          {doubled.map((review, i) => (
            <article
              key={`${review.initials}-${i}`}
              className="w-[min(88vw,18rem)] shrink-0 rounded-xl border hairline bg-canvas-elevated p-6 sm:w-[min(80vw,20rem)] sm:rounded-2xl sm:p-7 md:w-[22rem] md:p-8 lg:w-[24rem] 2xl:w-[26rem] 2xl:p-9"
            >
              <p className="text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
                &ldquo;{review.text}&rdquo;
              </p>
              <p className="mt-5 font-display text-base text-ink sm:mt-6 sm:text-lg">
                {review.initials}
              </p>
            </article>
          ))}
        </motion.div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-canvas to-transparent sm:w-12 md:w-16 lg:w-24 2xl:w-32"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-canvas to-transparent sm:w-12 md:w-16 lg:w-24 2xl:w-32"
        />
      </div>
    </section>
  );
}
