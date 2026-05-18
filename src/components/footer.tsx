import { site } from "@/lib/content";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();
  const years = year - site.founded;

  return (
    <footer className="border-t hairline pb-[env(safe-area-inset-bottom,0px)]">
      <div className="site-container site-section-tight">
        <div className="flex flex-col gap-10 sm:gap-12 lg:flex-row lg:items-end lg:justify-between 2xl:gap-16">
          <div className="min-w-0">
            <p className="text-display-md text-ink">{site.shortName}</p>
            <p className="text-body-fluid mt-3 max-w-md text-ink-muted lg:max-w-lg 2xl:max-w-xl">
              {site.location} · Dal {site.founded} · Oltre {years} anni di
              esperienza al servizio delle persone.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-8 lg:gap-12 2xl:gap-16">
            <Link
              href={site.phoneHref}
              className="touch-target link-underline text-base text-ink transition-colors hover:text-ink-muted sm:text-lg lg:text-xl"
            >
              {site.phone}
            </Link>
            <Link
              href="#contatti"
              className="touch-target link-underline text-sm text-ink-muted transition-colors hover:text-ink sm:text-base"
            >
              Richiedi consulenza
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t hairline pt-8 text-xs text-ink-faint sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:text-sm">
          <p className="min-w-0">
            © {year} {site.name}
          </p>
          <p className="shrink-0">P.IVA e dati legali su richiesta</p>
        </div>
      </div>
    </footer>
  );
}
