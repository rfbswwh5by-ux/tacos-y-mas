import MenuItemCard from "./MenuItemCard";
import Reveal from "@/components/site/Reveal";

export default function MenuSection({ category, items }) {
  return (
    <section>
      <div className="mb-7 flex items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <h2
            id={`menu-${category.id}`}
            className="scroll-mt-36 text-[clamp(1.6rem,5vw,2.4rem)] text-foreground"
          >
            {category.label}
          </h2>
          {category.blurb && (
            <p className="mt-2 max-w-lg text-[0.82rem] leading-relaxed text-muted-foreground">
              {category.blurb}
            </p>
          )}
        </div>
        <span className="hidden shrink-0 font-display text-sm text-muted-foreground sm:block">
          {items.length} {items.length === 1 ? "item" : "items"}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item, i) => (
          <Reveal key={item.id} delay={Math.min(i * 0.03, 0.2)}>
            <MenuItemCard item={item} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}