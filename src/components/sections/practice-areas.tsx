"use client";

import { Reveal, motion } from "@/components/motion";
import { practiceAreas } from "@/lib/content";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import { useState } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

export function PracticeAreas() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const area = practiceAreas[active];

  return (
    <section id="aree" className="site-section border-t hairline">
      <div className="site-container">
        <Reveal>
          <p className="label-caps">Aree di attività</p>
          <h2 className="text-display-lg mt-5 max-w-3xl text-balance text-ink sm:mt-6">
            Quattro ambiti, un unico approccio.
          </h2>
          <p className="text-body-fluid mt-5 max-w-2xl text-ink-muted sm:mt-6">
            Consulenze di alto profilo in diritto civile, penale, fallimentare,
            di famiglia e del lavoro.
          </p>
        </Reveal>

        <div className="mt-12 lg:mt-16">
          <Reveal delay={0.06}>
            <div
              className="flex flex-wrap gap-2 sm:gap-3"
              role="tablist"
              aria-label="Aree di attività"
            >
              {practiceAreas.map((item, i) => (
                <button
                  key={item.num}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => !reduce && setActive(i)}
                  className={`touch-target rounded-full border px-4 py-2.5 text-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-5 sm:py-3 sm:text-[0.9375rem] ${
                    active === i
                      ? "border-ink bg-ink text-canvas"
                      : "hairline-strong border bg-canvas-elevated text-ink-muted hover:border-ink/20 hover:text-ink"
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 sm:mt-10">
            <div className="relative min-h-[12rem] overflow-hidden rounded-2xl border hairline bg-canvas-elevated p-8 sm:min-h-[14rem] sm:p-10 lg:p-12">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={area.num}
                  role="tabpanel"
                  initial={
                    reduce ? false : { opacity: 0, y: 12, filter: "blur(6px)" }
                  }
                  animate={
                    reduce
                      ? undefined
                      : { opacity: 1, y: 0, filter: "blur(0px)" }
                  }
                  exit={
                    reduce
                      ? undefined
                      : { opacity: 0, y: -8, filter: "blur(4px)" }
                  }
                  transition={{ duration: 0.38, ease }}
                  className="max-w-2xl"
                >
                  <p className="font-display text-3xl font-light tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
                    {area.title}
                  </p>
                  <p className="text-body-fluid mt-5 text-ink-muted sm:mt-6">
                    {area.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {practiceAreas.map((item, i) => (
                <button
                  key={`${item.num}-indicator`}
                  type="button"
                  aria-label={`Mostra ${item.title}`}
                  onClick={() => setActive(i)}
                  className="group text-left"
                >
                  <span
                    className={`block h-0.5 w-full origin-left rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      active === i
                        ? "scale-x-100 bg-ink"
                        : "scale-x-[0.35] bg-ink-faint group-hover:scale-x-60 group-hover:bg-ink-muted"
                    }`}
                  />
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
