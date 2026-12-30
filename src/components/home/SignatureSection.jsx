import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import { money } from "@/data/site";

export default function SignatureSection({ dishes = [] }) {
  return (
    <section className="bg-[hsl(36_30%_92%)] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Signature dishes"
          title="What we're known for"
          intro="Six plates that started on the truck and never left the menu. Swipe through on your phone."
        />

        <div className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0">
          {dishes.map((dish, i) => (
            <Reveal
              key={dish.name}
              delay={i * 0.05}
              className="w-[78vw] max-w-[330px] shrink-0 snap-center lg:w-auto lg:max-w-none"
            >
              <article className="group h-full overflow-hidden rounded-2xl border border-border/70 bg-card shadow-[0_24px_48px_-36px_rgba(13,13,13,0.5)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_32px_60px_-30px_rgba(13,13,13,0.45)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.alt || dish.name}
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                    fittingType="fill"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-ink/85 px-3 py-1.5 font-display text-sm text-cream backdrop-blur-sm">
                    {money(dish.price)}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-[1.1rem] leading-tight text-foreground">{dish.name}</h3>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-soft">
                    {dish.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}