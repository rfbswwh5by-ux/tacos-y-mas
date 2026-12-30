import Reveal from "@/components/site/Reveal";
import { useSite } from "@/components/site/SiteContext";

export default function TrustStrip() {
  const { trust_items } = useSite();
  return (
    <section aria-label="Why Tacos Y Mas" className="border-y border-border bg-cream">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border/60 sm:grid-cols-4">
        {trust_items.map((item, i) => (
          <Reveal
            key={item.label}
            delay={i * 0.06}
            className="bg-cream px-4 py-8 text-center sm:px-6 sm:py-10"
          >
            <p className="font-display text-[0.95rem] uppercase tracking-[0.06em] text-foreground sm:text-lg">
              {item.label}
            </p>
            <p className="mt-1.5 text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground">
              {item.detail}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}