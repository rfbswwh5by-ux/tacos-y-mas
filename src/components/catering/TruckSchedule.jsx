import { useEffect, useState } from "react";
import { CalendarDays, MapPin, Navigation } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import { SITE } from "@/data/site";

function formatDate(value) {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function formatTimeRange(start, end) {
  if (!start) return "";
  return end ? `${start} – ${end}` : start;
}

export default function TruckSchedule({ events = [] }) {
  const [todayIso, setTodayIso] = useState(null);

  useEffect(() => {
    setTodayIso(new Date().toISOString().slice(0, 10));
  }, []);

  const upcoming = events
    .filter((event) => (todayIso ? event.date >= todayIso : true))
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));

  return (
    <section id="schedule" className="scroll-mt-24 border-t border-border bg-ink px-5 py-20 text-cream sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          light
          eyebrow="On the road"
          title="Where the truck is parked"
          intro="Our upcoming public stops. Private bookings aren't listed — those are yours alone."
        />

        <div className="mt-12">
          {todayIso === null ? (
            <p className="text-sm text-cream/50">Loading schedule…</p>
          ) : upcoming.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-14 text-center">
              <CalendarDays
                className="mx-auto h-7 w-7 text-cream/40"
                aria-hidden="true"
                strokeWidth={1.5}
              />
              <p className="mt-4 font-display text-xl text-cream">No public stops scheduled</p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-cream/50">
                The truck is available for private events and catering. Send a request and we&apos;ll
                check the date for you.
              </p>
              <a href="#quote" className="btn btn-solid mt-6">
                Request a date
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {upcoming.map((event, i) => (
                <Reveal key={event.id || `${event.date}-${i}`} delay={Math.min(i * 0.05, 0.25)}>
                  <li className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-24 shrink-0">
                        <p className="font-display text-sm text-marigold">{formatDate(event.date)}</p>
                        <p className="mt-1 text-[0.65rem] uppercase tracking-[0.12em] text-cream/40">
                          {formatTimeRange(event.start_time, event.end_time)}
                        </p>
                      </div>
                      <div>
                        <p className="text-base font-semibold text-cream">{event.title}</p>
                        {event.location && (
                          <p className="mt-1 flex items-center gap-1.5 text-xs text-cream/50">
                            <MapPin className="h-3 w-3" aria-hidden="true" />
                            {event.location}
                            {event.address ? ` · ${event.address}` : ""}
                          </p>
                        )}
                        {event.notes && (
                          <p className="mt-1.5 text-xs leading-relaxed text-cream/40">
                            {event.notes}
                          </p>
                        )}
                      </div>
                    </div>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                        event.address || event.location || SITE.address,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-line shrink-0 text-cream"
                    >
                      <Navigation className="h-3.5 w-3.5" aria-hidden="true" /> Directions
                    </a>
                  </li>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}