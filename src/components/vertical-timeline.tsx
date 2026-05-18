"use client";

import { fadeUp, motion, stagger } from "@/components/motion";
import { useReducedMotion, type Variants } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

export type TimelineItem = {
  num: string;
  title: string;
  description: string;
};

const lineDraw: Variants = {
  hidden: { scaleY: 0, opacity: 0 },
  visible: {
    scaleY: 1,
    opacity: 1,
    transition: { duration: 0.65, ease },
  },
};

const dotPop: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.35, ease },
  },
};

type VerticalTimelineProps = {
  items: readonly TimelineItem[];
  className?: string;
};

export function VerticalTimeline({ items, className = "" }: VerticalTimelineProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <ol className={`relative space-y-10 ${className}`}>
        {items.map((item) => (
          <li key={item.num} className="border-l hairline-strong pl-6">
            <span className="text-xs tabular-nums text-ink-faint">{item.num}</span>
            <h3 className="mt-2 text-base font-medium text-ink">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <motion.ol
      className={`relative ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-8% 0px" }}
      variants={stagger}
    >
      <motion.div
        aria-hidden
        className="absolute bottom-4 left-[11px] top-4 w-px origin-top bg-ink/15"
        variants={lineDraw}
      />

      {items.map((item, index) => (
        <motion.li
          key={item.num}
          variants={fadeUp}
          className="relative grid grid-cols-[24px_1fr] gap-x-5 pb-12 last:pb-0 sm:gap-x-6 sm:pb-14"
        >
          <motion.div
            className="relative z-10 flex pt-1"
            variants={dotPop}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full border hairline-strong bg-canvas">
              <span className="h-1.5 w-1.5 rounded-full bg-ink" />
            </span>
          </motion.div>

          <div className="min-w-0 pt-0.5">
            <span className="text-xs tabular-nums text-ink-faint">{item.num}</span>
            <h3 className="mt-2 font-display text-xl font-light leading-snug text-ink sm:text-2xl">
              {item.title}
            </h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
              {item.description}
            </p>
            {index < items.length - 1 ? (
              <motion.div
                aria-hidden
                className="mt-8 h-px max-w-xs bg-line sm:mt-10"
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease, delay: 0.1 }}
                style={{ transformOrigin: "left center" }}
              />
            ) : null}
          </div>
        </motion.li>
      ))}
    </motion.ol>
  );
}
