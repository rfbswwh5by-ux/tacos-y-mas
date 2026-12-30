import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone } from "lucide-react";
import Logo from "./Logo";
import { useSite } from "@/components/site/SiteContext";
import { formatDayHours, sortHours } from "@/lib/hours";

const QUICK_LINKS = [
  { label: "Menu", to: "/menu" },
  { label: "Catering & Events", to: "/catering" },
  { label: "About", to: "/about" },
];

export default function Footer({ hours = [], logoUrl = "" }) {
  const site = useSite();
  const ordered = sortHours(hours);

  return (
    <footer className="relative overflow-hidden bg-ink pb-16 text-cream md:pb-0">
      <div className="picado absolute inset-x-0 top-0 opacity-20" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo light src={logoUrl} />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
            {site.footer_blurb}
          </p>
          <a
            href={site.phoneHref}
            className="mt-6 inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-cream transition-colors hover:text-marigold"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {site.phone}
          </a>
        </div>

        <div>
          <h3 className="eyebrow mb-5 text-[0.6rem] text-marigold">Find us</h3>
          <address className="not-italic text-sm leading-relaxed text-cream/70">
            {site.address_line1}
            <br />
            {site.address_city}
          </address>
          <p className="mt-3 max-w-[15rem] text-xs leading-relaxed text-cream/60">{site.landmark}</p>
          <a
            href={site.directions_url}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-cream/80 underline decoration-cream/25 underline-offset-4 transition-colors hover:text-marigold"
          >
            Directions <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        <div>
          <h3 className="eyebrow mb-5 text-[0.6rem] text-marigold">Hours</h3>
          <ul className="space-y-1.5 text-sm text-cream/70">
            {ordered.length === 0 && <li className="text-cream/40">Loading hours…</li>}
            {ordered.map((entry) => (
              <li key={entry.day} className="flex justify-between gap-4">
                <span className="text-cream/50">{entry.day.slice(0, 3)}</span>
                <span className={entry.is_closed ? "text-cream/55" : ""}>
                  {formatDayHours(entry)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-5 text-[0.6rem] text-marigold">Explore</h3>
          <ul className="space-y-2.5 text-sm">
            {QUICK_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-cream/70 transition-colors hover:text-marigold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-cream/20 px-3.5 py-2 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-cream/70 transition-colors hover:border-marigold hover:text-marigold"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-[0.7rem] text-cream/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Tacos Y Mas · Columbia, Missouri</p>
          <p>Prices and availability may change.</p>
        </div>
      </div>
    </footer>
  );
}