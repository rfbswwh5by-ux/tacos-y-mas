import { Image } from "@/components/ui/image";
import { TAG_META } from "@/lib/menuCategories";
import { money } from "@/data/site";

export default function MenuItemCard({ item }) {
  const options = item.meat_options || [];
  const tags = item.tags || [];
  const minOptionPrice = options.length
    ? Math.min(...options.map((option) => Number(option.price) || 0))
    : null;

  return (
    <article
      className={`group relative flex h-full flex-col rounded-xl border p-4 transition-all duration-300 sm:p-5 ${
        item.sold_out
          ? "border-border/60 bg-muted/40"
          : "border-border/70 bg-card hover:-translate-y-0.5 hover:border-border hover:shadow-[0_18px_36px_-28px_rgba(13,13,13,0.5)]"
      }`}
    >
      <div className="flex items-start gap-3">
        {item.photo_url && (
          <div className="hidden h-16 w-16 shrink-0 overflow-hidden rounded-lg sm:block">
            <Image
              src={item.photo_url}
              alt={item.name}
              className="h-full w-full object-cover"
              fittingType="fill"
            />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3
              className={`text-[1rem] leading-tight ${
                item.sold_out ? "text-muted-foreground" : "text-foreground"
              }`}
            >
              {item.name}
            </h3>
            {!options.length && (
              <span className="shrink-0 font-display text-[0.95rem] text-chile">
                {item.price_label || money(item.price)}
              </span>
            )}
          </div>

          {item.description && (
            <p className="mt-1.5 text-[0.78rem] leading-relaxed text-ink-soft">{item.description}</p>
          )}

          {item.note && (
            <p className="mt-1.5 text-[0.7rem] italic leading-relaxed text-muted-foreground">
              {item.note}
            </p>
          )}

          {(tags.length > 0 || item.sold_out) && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {item.sold_out && (
                <span className="rounded-full border border-border bg-muted px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                  Sold out
                </span>
              )}
              {tags.map((tag) => {
                const meta = TAG_META[tag];
                if (!meta) return null;
                return (
                  <span
                    key={tag}
                    className={`rounded-full border px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.12em] ${meta.className}`}
                  >
                    {meta.label}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {options.length > 0 && (
        <div className="mt-4 border-t border-border/60 pt-3">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-[0.55rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Choose your meat
            </p>
            {minOptionPrice !== null && (
              <p className="font-display text-[0.8rem] text-chile">from {money(minOptionPrice)}</p>
            )}
          </div>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {options.map((option) => (
              <li
                key={`${item.id}-${option.name}`}
                className="flex items-center gap-1.5 rounded-md border border-border/80 bg-background/60 px-2 py-1 text-[0.7rem] text-ink-soft"
              >
                <span>{option.name}</span>
                <span className="font-bold text-foreground">{money(Number(option.price))}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}