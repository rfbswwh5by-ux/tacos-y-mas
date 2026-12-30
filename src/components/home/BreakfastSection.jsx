import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import { money } from "@/data/site";

export default function BreakfastSection({ dishes = [] }) {
  return (
    <section className="relative overflow-hidden bg-ink px-5 py-20 text-cream sm:px-8 sm:py-28">
      <div className="picado absolute inset-x-0 top-0 opacity-20" aria-hidden="true" />
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            light
            eyebrow="Breakfast all day"
            title="Eggs at 7 AM or 7 PM"
            intro="No cutoff, no judgment. Huevos, chilaquiles and burritos are on the menu from open to close, every day we're here."
          />
          <Reveal className="shrink-0">
            <p className="max-w-[13rem] border-l-2 border-marigold pl-4 text-xs leading-relaxed text-cream/60">
              Breakfast plates come with tortillas and salsa unless noted. Add meat to any plate.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {dishes.map((dish, i) => (
            <Reveal key={dish.name} delay={i * 0.07}>
              <article className="group h-full overflow-hidden rounded-2xl bg-white/[0.04] ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/[0.07] hover:ring-white/20">
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.alt || dish.name}
                    className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.05]"
                    fittingType="fill"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[1.1rem] leading-tight text-cream">{dish.name}</h3>
                    <span className="font-display text-base text-marigold">{money(dish.price)}</span>
                  </div>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-cream/60">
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