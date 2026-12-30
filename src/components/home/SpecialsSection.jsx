import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import { useTodayName } from "@/lib/hours";

export default function SpecialsSection({ specials = [] }) {
  const today = useTodayName();

  if (specials.length === 0) return null;

  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="This week"
            title="Daily specials"
            intro="One deal for every day we're open. Dine in and ask your server — specials change and sell out."
          />
          <Link
            to="/menu"
            className="eyebrow inline-flex shrink-0 items-center gap-2 text-[0.62rem] text-chile underline decoration-chile/30 underline-offset-8 transition-colors hover:decoration-chile"
          >
            Full menu <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {specials.map((special, i) => {
            const isToday = today === special.day;
            return (
              <Reveal key={special.day} delay={i * 0.06}>
                <article
                  className={`relative flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 ${
                    isToday
                      ? "border-chile/50 bg-card shadow-[0_26px_50px_-32px_rgba(214,52,29,0.9)] ring-1 ring-chile/25"
                      : "border-border/70 bg-card/50 hover:-translate-y-1 hover:border-border hover:bg-card"
                  }`}
                >
                  {isToday && (
                    <span className="absolute -top-2.5 left-6 rounded-full bg-chile px-2.5 py-1 text-[0.55rem] font-extrabold uppercase tracking-[0.16em] text-white">
                      Today
                    </span>
                  )}
                  <p className="eyebrow text-[0.58rem] text-muted-foreground">
                    {special.day.slice(0, 3)}
                  </p>
                  <h3 className="mt-3 text-[1.35rem] leading-none text-foreground">{special.title}</h3>
                  <p className="mt-3 flex-1 text-[0.82rem] leading-relaxed text-ink-soft">
                    {special.description}
                  </p>
                  <div className="mt-5 border-t border-border/70 pt-4">
                    <p className="font-display text-xl text-chile">{special.price_label}</p>
                    {special.note && (
                      <p className="mt-1 text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
                        {special.note}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}