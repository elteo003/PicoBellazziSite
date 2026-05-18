"use client";

import { navLinks, site } from "@/lib/content";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top,0px)]"
      initial={reduce ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="site-container flex items-center justify-between gap-4 py-4 sm:py-5 lg:gap-8"
        animate={{
          backgroundColor: scrolled
            ? "rgba(247, 245, 241, 0.82)"
            : "rgba(247, 245, 241, 0)",
          backdropFilter: scrolled ? "blur(16px)" : "blur(0px)",
          borderBottom: scrolled
            ? "1px solid rgba(20, 18, 16, 0.06)"
            : "1px solid transparent",
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <Link
          href="/"
          className="group min-w-0 shrink"
          onClick={() => setOpen(false)}
        >
          <span className="font-display block truncate text-base font-medium tracking-tight text-ink sm:text-lg lg:text-xl 2xl:text-[1.35rem]">
            Picco Bellazzi
          </span>
          <span className="label-caps mt-0.5 hidden min-[400px]:block">
            Studio Legale
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-10 2xl:gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="link-underline whitespace-nowrap text-sm text-ink-muted transition-colors duration-300 hover:text-ink xl:text-[0.9375rem]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={site.phoneHref}
            className="touch-target inline-flex shrink-0 items-center justify-center rounded-full border hairline-strong bg-canvas-elevated px-4 py-2.5 text-xs text-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] active:scale-[0.98] xl:px-5 xl:text-sm 2xl:px-6 2xl:py-3"
          >
            <span className="hidden 2xl:inline">{site.phone}</span>
            <span className="2xl:hidden">Chiama</span>
          </Link>
        </nav>

        <button
          type="button"
          aria-label={open ? "Chiudi menu" : "Apri menu"}
          aria-expanded={open}
          className="touch-target relative z-50 -mr-2 flex shrink-0 flex-col items-center justify-center gap-1.5 lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-px w-5 bg-ink transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-5 bg-ink transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </motion.div>

      <motion.div
        className="fixed inset-0 z-40 flex flex-col bg-canvas px-[max(1rem,env(safe-area-inset-left))] pt-[calc(5.5rem+env(safe-area-inset-top,0px))] pb-[max(2rem,env(safe-area-inset-bottom))] pr-[max(1rem,env(safe-area-inset-right))] lg:hidden"
        initial={false}
        animate={
          open
            ? { opacity: 1, pointerEvents: "auto" as const }
            : { opacity: 0, pointerEvents: "none" as const }
        }
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav className="flex flex-col gap-6 sm:gap-8">
          {navLinks.map((link, i) => (
            <motion.div
              key={link.href}
              initial={false}
              animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{
                delay: open ? 0.05 + i * 0.05 : 0,
                duration: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link
                href={link.href}
                className="font-display block text-[clamp(2rem,8vw,2.75rem)] font-light leading-tight text-ink"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </nav>
        <Link
          href={site.phoneHref}
          className="touch-target mt-auto font-display text-[clamp(1.25rem,5vw,1.75rem)] leading-snug text-ink-muted"
          onClick={() => setOpen(false)}
        >
          {site.phone}
        </Link>
      </motion.div>
    </motion.header>
  );
}
