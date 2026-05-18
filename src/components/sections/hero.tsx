import { HeroBackground } from "@/components/hero-background";
import { HeroRotatingText } from "@/components/sections/hero-rotating-text";
import { site } from "@/lib/content";
import Link from "next/link";

export function Hero() {
  const years = new Date().getFullYear() - site.founded;

  return (
    <section className="relative min-h-[100svh] min-h-[100dvh] overflow-hidden pt-[calc(5.5rem+env(safe-area-inset-top,0px))] sm:pt-28 lg:pt-32 2xl:pt-36">
      <HeroBackground />

      <div
        aria-hidden
        className="hero-in hero-in-1 pointer-events-none absolute -right-[30%] top-[8%] h-[min(70vmin,42rem)] w-[min(70vmin,42rem)] rounded-full opacity-20 sm:-right-[20%] sm:top-[10%] lg:opacity-[0.12] 3xl:h-[38rem] 3xl:w-[38rem]"
        style={{
          background:
            "radial-gradient(circle, rgba(157, 148, 136, 0.35) 0%, transparent 68%)",
        }}
      />

      <div className="site-container relative flex min-h-[calc(100svh-6rem)] min-h-[calc(100dvh-6rem)] flex-col justify-end pb-[max(3rem,env(safe-area-inset-bottom))] sm:min-h-[calc(100svh-7rem)] sm:pb-16 md:pb-20 lg:pb-24 2xl:pb-28">
        <p className="hero-in hero-in-1 label-caps mb-6 max-w-full text-pretty sm:mb-8 lg:mb-10">
          <span className="hidden min-[480px]:inline">
            Studio Legale · {site.location} · Dal {site.founded}
          </span>
          <span className="min-[480px]:hidden">
            Studio Legale · Dal {site.founded}
          </span>
        </p>

        <h1 className="hero-in hero-in-2 max-w-5xl 3xl:max-w-6xl">
          <HeroRotatingText />
        </h1>

        <p className="hero-in hero-in-4 text-body-fluid mt-8 max-w-xl text-ink-muted sm:mt-10 lg:mt-12 lg:max-w-2xl 2xl:max-w-2xl 3xl:max-w-3xl">
          {years} anni di esperienza a {site.location}. La legge è complessa, il
          nostro approccio è umano. Esperti diversi con un unico obiettivo:
          darti risposte chiare e la massima serenità.
        </p>

        <div className="hero-in hero-in-5 mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <Link
            href="#contatti"
            className="touch-target inline-flex w-full items-center justify-center rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-canvas transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] active:scale-[0.98] sm:w-auto lg:px-8 lg:py-4 lg:text-base"
          >
            Parla con noi
          </Link>
          <Link
            href="#filosofia"
            className="touch-target link-underline inline-flex w-full items-center justify-center px-2 py-3.5 text-sm text-ink-muted transition-colors hover:text-ink sm:w-auto"
          >
            Scopri lo studio
          </Link>
        </div>

        <div className="hero-in hero-in-6 mt-12 hidden pt-12 sm:mt-auto sm:flex sm:justify-end sm:pt-16 lg:pt-20">
          <div className="flex items-center gap-3 text-xs text-ink-faint">
            <span className="h-px w-8 bg-ink-faint/40" />
            Scorri
          </div>
        </div>
      </div>
    </section>
  );
}
