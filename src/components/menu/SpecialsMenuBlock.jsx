import { useTodayName } from "@/lib/hours";

export default function SpecialsMenuBlock({ specials }) {
  const today = useTodayName();

  return (
    <section>
      <div className="mb-7 border-b border-border pb-4">
        <h2
          id="menu-specials"
          className="scroll-mt-36 text-[clamp(1.6rem,5vw,2.4rem)] text-foreground"
        >
          Daily Specials
        </h2>
        <p className="mt-2 max-w-lg text-[0.82rem] leading-relaxed text-muted-foreground">
          One deal per day. Dine-in unless noted, and only while they last.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {specials.map((special) => {
          const isToday = today === special.day;
          return (
            <div
              key={special.id || special.day}
              className={`relative rounded-xl border p-4 sm:p-5 ${
                isToday ? "border-chile/50 bg-chile/[0.06]" : "border-border/70 bg-card"
              }`}
            >
              {isToday && (
                <span className="absolute right-4 top-4 rounded-full bg-chile px-2 py-0.5 text-[0.5rem] font-bold uppercase tracking-[0.14em] text-white">
                  Today
                </span>
              )}
              <p className="eyebrow text-[0.55rem] text-muted-foreground">{special.day}</p>
              <div className="mt-2 flex items-baseline justify-between gap-3">
                <h3 className="text-[1rem] text-foreground">{special.title}</h3>
                <span className="shrink-0 font-display text-[0.95rem] text-chile">
                  {special.price_label}
                </span>
              </div>
              {special.description && (
                <p className="mt-1.5 text-[0.78rem] leading-relaxed text-ink-soft">
                  {special.description}
                </p>
              )}
              {special.note && (
                <p className="mt-1.5 text-[0.7rem] italic text-muted-foreground">{special.note}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}