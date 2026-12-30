import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, MapPin, Soup, Users } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import { IMG } from "@/data/site";
import { useSite } from "@/components/site/SiteContext";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "About Tacos Y Mas | Family-Owned in Columbia, MO" },
      {
        name: "description",
        content:
          "Tacos Y Mas started as a Columbia food truck and opened on Business Loop 70 in September 2026. Family recipes, fresh ingredients and a kitchen that still cooks for the community.",
      },
      {
        name: "keywords",
        content: "family owned Mexican restaurant Columbia MO, Tacos Y Mas Columbia MO",
      },
      { property: "og:title", content: "About Tacos Y Mas | Columbia, MO" },
      {
        property: "og:description",
        content: "From a food truck to a permanent seat on Business Loop 70.",
      },
      { property: "og:image", content: IMG.story },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const VALUES = [
  {
    icon: Leaf,
    title: "Fresh ingredients",
    body: "Tortillas, salsas and marinades made in house. Produce and meat prepped the same day it's served.",
  },
  {
    icon: Soup,
    title: "Family recipes",
    body: "The consomé, the mojo de ajo, the red and green salsas — recipes that came with the family, not a distributor.",
  },
  {
    icon: Users,
    title: "Community",
    body: "We fed Columbia from a truck before we had a dining room, and we still cook for events around town.",
  },
];

const PHOTOS = [
  { src: IMG.interior, alt: "Placeholder photo of the dining room", tall: true },
  { src: IMG.tacoPlatter, alt: "Placeholder photo of a platter of tacos" },
  { src: IMG.truck, alt: "Placeholder photo of the food truck at an event" },
  { src: IMG.aguas, alt: "Placeholder photo of aguas frescas" },
];

function AboutPage() {
  const site = useSite();
  return (
    <div>
      <section className="bg-ink px-5 pb-16 pt-32 text-cream sm:px-8 sm:pb-24 sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow text-marigold">Our story</p>
          <h1 className="mt-5 max-w-4xl text-balance text-[clamp(2.5rem,8.5vw,6rem)] text-cream">
            {site.about_heading}
          </h1>
          <p className="mt-6 max-w-2xl text-[0.98rem] leading-relaxed text-cream/65">
            {site.about_intro}
          </p>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src={site.story_image_url || IMG.story}
                alt="Placeholder photo of hands pressing fresh masa"
                className="aspect-[4/5] w-full object-cover"
                fittingType="fill"
              />
              <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1.5 text-[0.55rem] font-bold uppercase tracking-[0.18em] text-cream backdrop-blur-sm">
                Placeholder photo
              </span>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2 className="text-[clamp(1.8rem,5vw,3rem)] text-foreground">
                How it started
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-ink-soft">
                <p>{site.about_story_1}</p>
                <p>{site.about_story_2}</p>
                <p>
                  <span className="mr-1.5 rounded bg-muted px-1.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                    Placeholder
                  </span>
                  And how the permanent location on Business Loop 70 came together in September
                  2026 — plus what the family wants this room to be for Columbia.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-8 flex items-start gap-3 rounded-xl border border-border/70 bg-card p-5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-chile" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-foreground">{site.address_line1}</p>
                  <p className="text-sm text-ink-soft">{site.address_city}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {site.landmark}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-[hsl(36_30%_92%)] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="What we stand on" title="Three things we don't cut" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.07}>
                <article className="h-full rounded-2xl border border-border/70 bg-card p-6">
                  <value.icon className="h-6 w-6 text-chile" aria-hidden="true" strokeWidth={1.6} />
                  <h3 className="mt-5 text-[1.15rem] text-foreground">{value.title}</h3>
                  <p className="mt-2.5 text-[0.85rem] leading-relaxed text-ink-soft">{value.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The room"
            title="Come sit with us"
            intro="Placeholder photos — real shots of the dining room and the truck will replace these."
          />
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {PHOTOS.map((photo, i) => (
              <Reveal key={photo.src} delay={i * 0.05}>
                <figure className="relative overflow-hidden rounded-xl">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    className={`w-full object-cover ${photo.tall ? "aspect-[3/4]" : "aspect-square"}`}
                    fittingType="fill"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-ink/70 px-2 py-1 text-[0.5rem] font-bold uppercase tracking-[0.16em] text-cream/90 backdrop-blur-sm">
                    Placeholder
                  </span>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-16 text-cream sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[clamp(1.7rem,5vw,2.75rem)] text-cream">Hungry yet?</h2>
            <p className="mt-2 text-sm text-cream/60">
              Breakfast all day. Tacos until close. Catering whenever you need it.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/menu" className="btn btn-solid">
              View the menu <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/catering" className="btn btn-line text-cream">
              Catering
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}