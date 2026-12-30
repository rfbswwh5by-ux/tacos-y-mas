import { MapPin, Navigation, Phone } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import OpenBadge from "@/components/site/OpenBadge";
import { useSite } from "@/components/site/SiteContext";
import { formatDayHours, sortHours, useTodayName } from "@/lib/hours";

export default function VisitSection({ hours = [] }) {
  const site = useSite();
  const ordered = sortHours(hours);
  const today = useTodayName();

  return (
    <section id="visit" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Visit us"
          title="Find us on Business Loop 70"
          intro="Across from Bob McCosh Chevrolet, near Business 70 and Indiana Ave. Walk in, call ahead, or order to go."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-10">
          <Reveal className="order-2 lg:order-1">
            <div className="card-soft overflow-hidden">
              <div className="border-b border-border/70 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg text-foreground">Hours</h3>
                  <OpenBadge hours={hours} variant="light" />
                </div>
                <ul className="mt-5 divide-y divide-border/60">
                  {ordered.map((entry) => {
                    const isToday = today === entry.day;
                    return (
                      <li
                        key={entry.day}
                        className={`flex items-center justify-between gap-4 py-2.5 text-sm ${
                          isToday ? "font-bold text-foreground" : "text-ink-soft"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {isToday && (
                            <span className="h-1.5 w-1.5 rounded-full bg-chile" aria-hidden="true" />
                          )}
                          {entry.day}
                        </span>
                        <span className={entry.is_closed ? "text-muted-foreground" : ""}>
                          {formatDayHours(entry)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-4 text-[0.7rem] uppercase tracking-[0.12em] text-muted-foreground">
                  Breakfast served all day, every open day
                </p>
              </div>

              <div className="space-y-4 p-6">
                <div className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-chile" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">{site.address_line1}</p>
                    <p className="text-sm text-ink-soft">{site.address_city}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {site.landmark}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-chile" aria-hidden="true" />
                  <a
                    href={site.phoneHref}
                    className="text-sm font-semibold text-foreground transition-colors hover:text-chile"
                  >
                    {site.phone}
                  </a>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a href={site.phoneHref} className="btn btn-solid flex-1">
                    <Phone className="h-4 w-4" aria-hidden="true" /> Call
                  </a>
                  <a
                    href={site.directions_url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-line flex-1"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" /> Directions
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="order-1 lg:order-2">
            <div className="h-[320px] overflow-hidden rounded-2xl border border-border/70 shadow-[0_24px_48px_-36px_rgba(13,13,13,0.5)] sm:h-[420px] lg:h-full lg:min-h-[520px]">
              <iframe
                title="Map to Tacos Y Mas, 12-A Business Loop 70 E, Columbia, MO"
                src={site.map_embed_url}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}