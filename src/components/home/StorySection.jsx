import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { useSite } from "@/components/site/SiteContext";

export default function StorySection() {
  const site = useSite();
  return (
    <section id="story" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src={site.story_image_url}
              alt="Fresh handmade tortillas at Tacos Y Mas"
              className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
              fittingType="fill"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 hidden rounded-2xl bg-ink px-6 py-5 text-cream sm:block lg:-right-6">
            <p className="font-display text-3xl leading-none text-marigold">{site.opened || "2026"}</p>
            <p className="mt-1 text-[0.6rem] uppercase tracking-[0.18em] text-cream/60">
              Doors opened
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow text-chile">{site.story_eyebrow}</span>
            <h2 className="mt-4 text-balance text-[clamp(2rem,6vw,3.5rem)] text-foreground">
              {site.story_heading}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-ink-soft">
              {site.story_body_1 && <p>{site.story_body_1}</p>}
              {site.story_body_2 && <p>{site.story_body_2}</p>}
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-border pt-7">
              {[
                { k: "Family", v: "Owned & run" },
                { k: "Truck", v: "Still booking" },
                { k: "Kitchen", v: "Fresh daily" },
              ].map((item) => (
                <div key={item.k}>
                  <dt className="eyebrow text-[0.55rem] text-muted-foreground">{item.k}</dt>
                  <dd className="mt-1.5 font-display text-base text-foreground">{item.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
