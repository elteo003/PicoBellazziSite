"use client";

import { motion } from "@/components/motion";
import {
  AnimatePresence,
  LayoutGroup,
  useReducedMotion,
} from "framer-motion";
import { useCallback, useId, useRef, useState } from "react";

const ease = [0.16, 1, 0.3, 1] as const;
const easeInOut = [0.45, 0, 0.55, 1] as const;
const layoutTransition = { duration: 0.45, ease } as const;
const panelTransition = { duration: 0.38, ease } as const;
const badgeFillTransition = { duration: 0.5, ease: easeInOut } as const;

export type AccordionDynamicItem = {
  num: string;
  title: string;
  description: string;
};

type AccordionDynamicLayoutSharedProps = {
  items: readonly AccordionDynamicItem[];
  className?: string;
  layoutGroupId?: string;
  defaultIndex?: number | null;
  activeIndex?: number | null;
  onActiveChange?: (index: number | null) => void;
};

function panelId(groupId: string, num: string) {
  return `${groupId}-panel-${num}`;
}

function triggerId(groupId: string, num: string) {
  return `${groupId}-trigger-${num}`;
}

export function AccordionDynamicLayoutShared({
  items,
  className = "",
  layoutGroupId: layoutGroupIdProp,
  defaultIndex = 0,
  activeIndex: controlledIndex,
  onActiveChange,
}: AccordionDynamicLayoutSharedProps) {
  const reactId = useId().replace(/:/g, "");
  const layoutGroupId = layoutGroupIdProp ?? `accordion-${reactId}`;
  const [internalExpanded, setInternalExpanded] = useState<number | null>(
    defaultIndex,
  );
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = useReducedMotion();

  const expanded = controlledIndex ?? internalExpanded;

  const setExpanded = useCallback(
    (index: number | null) => {
      if (controlledIndex === undefined) {
        setInternalExpanded(index);
      }
      onActiveChange?.(index);
    },
    [controlledIndex, onActiveChange],
  );

  const toggle = useCallback(
    (index: number) => {
      setExpanded(expanded === index ? null : index);
    },
    [expanded, setExpanded],
  );

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent, index: number) => {
      const { key } = event;
      let next: number | null = null;

      if (key === "ArrowDown") {
        next = (index + 1) % items.length;
      } else if (key === "ArrowUp") {
        next = (index - 1 + items.length) % items.length;
      } else if (key === "Home") {
        next = 0;
      } else if (key === "End") {
        next = items.length - 1;
      } else if (key === "Enter" || key === " ") {
        event.preventDefault();
        toggle(index);
        return;
      }

      if (next !== null && next !== index) {
        event.preventDefault();
        setExpanded(next);
        requestAnimationFrame(() => rowRefs.current[next]?.focus());
      }
    },
    [items.length, setExpanded, toggle],
  );

  if (reduce) {
    return (
      <div className={`divide-y hairline ${className}`}>
        {items.map((item) => (
          <article key={item.num} className="py-8 first:pt-0 sm:py-9">
            <div className="flex items-start gap-5 sm:gap-6">
              <span className="inline-flex min-w-[2.25rem] items-center justify-center rounded-md border hairline-strong px-2 py-1 text-xs tabular-nums text-ink-faint">
                {item.num}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl font-light leading-snug text-ink sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
                  {item.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    );
  }

  return (
    <LayoutGroup id={layoutGroupId}>
      <motion.div
        layout
        role="group"
        aria-label="Passaggi"
        className={`divide-y hairline ${className}`}
      >
        {items.map((item, index) => {
          const isOpen = expanded === index;
          const currentPanelId = panelId(layoutGroupId, item.num);
          const currentTriggerId = triggerId(layoutGroupId, item.num);

          return (
            <motion.div
              key={item.num}
              layout
              transition={layoutTransition}
              className="relative"
            >
              <motion.div
                ref={(el) => {
                  rowRefs.current[index] = el;
                }}
                role="button"
                tabIndex={0}
                id={currentTriggerId}
                aria-expanded={isOpen}
                aria-controls={currentPanelId}
                onClick={() => toggle(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className="group w-full cursor-pointer select-none py-7 text-left outline-none focus-visible:ring-2 focus-visible:ring-ink/10 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:py-8"
              >
                <motion.div
                  layout="position"
                  className="flex items-start gap-5 sm:gap-6"
                >
                  <motion.span layout="position" className="relative shrink-0">
                    <span
                      className={`relative inline-flex min-w-[2.25rem] items-center justify-center rounded-md border px-2 py-1 text-xs tabular-nums transition-colors duration-500 ease-in-out ${
                        isOpen
                          ? "border-ink text-canvas"
                          : "hairline-strong border text-ink-faint group-hover:border-ink/25 group-hover:text-ink-muted"
                      }`}
                    >
                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.span
                            key="fill"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.99 }}
                            transition={badgeFillTransition}
                            className="absolute inset-0 rounded-md bg-ink"
                            aria-hidden
                          />
                        ) : null}
                      </AnimatePresence>
                      <span className="relative z-10">{item.num}</span>
                    </span>
                  </motion.span>

                  <span className="min-w-0 flex-1">
                    <h3
                      className={`font-display text-xl font-light leading-snug tracking-tight transition-colors duration-300 sm:text-2xl ${
                        isOpen
                          ? "text-ink"
                          : "text-ink-muted group-hover:text-ink"
                      }`}
                    >
                      {item.title}
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          key={`panel-${item.num}`}
                          id={currentPanelId}
                          role="region"
                          aria-labelledby={currentTriggerId}
                          initial={{ height: 0, opacity: 0, marginTop: 0 }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                            marginTop: 12,
                          }}
                          exit={{ height: 0, opacity: 0, marginTop: 0 }}
                          transition={panelTransition}
                          className="overflow-hidden"
                        >
                          <p className="max-w-lg text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
                            {item.description}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </span>
                </motion.div>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </LayoutGroup>
  );
}
