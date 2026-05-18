"use client";

import { SiteImage } from "@/components/site-image";
import { images } from "@/lib/images";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function HeroBackground() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.6]);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <motion.div
        className="absolute inset-0 lg:left-[35%]"
        style={reduce ? undefined : { y, opacity }}
      >
        <SiteImage
          image={images.hero}
          priority
          sizes="(max-width: 1024px) 100vw, 65vw"
          className="object-cover object-center"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-canvas/90 via-canvas/82 to-canvas/95 lg:bg-gradient-to-r lg:from-canvas lg:via-canvas/92 lg:to-canvas/55" />
      <div className="absolute inset-0 bg-canvas/25 mix-blend-multiply" />
    </div>
  );
}
