import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import CateringForm from "@/components/catering/CateringForm";
import TruckSchedule from "@/components/catering/TruckSchedule";
import { IMG } from "@/data/site";
import { useSite } from "@/components/site/SiteContext";
import { getTruckEvents } from "@/lib/server-fns";

export const Route = createFileRoute("/_site/catering")({
  loader: () => getTruckEvents(),
  head: () => ({
    meta: [
      { title: "Food Truck Catering in Columbia, MO | Tacos Y Mas" },
      {
        name: "description",
        content:
          "Book the Tacos Y Mas food truck or order catering for weddings, offices and private parties in Columbia, MO. Tell us your date and guest count and we'll confirm.",
      },
      {
        name: "keywords",
        content:
          "food truck catering Columbia MO, taco catering Columbia MO, Mexican catering Columbia MO",
      },
      { property: "og:title", content: "Food Truck Catering in Columbia, MO | Tacos Y Mas" },
      {
        property: "og:description",
        content: "The truck, the catering trays, the whole party. Request a quote.",
      },
      { property: "og:image", content: IMG.truck },
    ],
    links: [{ rel: "canonical", href: "/catering" }],
  }),
  component: CateringPage,
});

const OFFERS = [
  {
    title: "Food truck at your event",
    body: "We park, we cook, we serve. Best for crowds who want to watch their tacos come off the plancha — block parties, festivals, office lots and weddings.",
  },
  {
    title: "Drop-off catering",
    body: "Trays of tacos, rice, beans, salsas and sides delivered ready to serve, for meetings and gatherings where the truck doesn't fit.",
  },
  {
    title: "Private parties",
    body: "Birthdays, quinceañeras, graduations and family reunions. Tell us the headcount and we'll build a menu that feeds everyone.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Pick your date",
    body: "Send the date and time window. Weekend dates book first, so earlier is better.",
  },
  {
    n: "02",
    title: "Tell us your guest count",
    body: "A rough number is fine. We'll recommend the menu and quantities that fit it.",
  },
  {
    n: "03",
    title: "We confirm",
    body: "We'll call or email to lock the details, the location and the setup time.",
  },
];

function CateringPage() {
  const site = useSite();
  const events = Route.useLoaderData();

  return (
    <div>
      <section className="relative flex min-h-[70svh] items-end overflow-hidden bg-ink pt-20">
        <div className="absolute inset-0">
          <Image
            src={site.catering_banner_image_url || IMG.truck}
            alt="Placeholder photo of the Tacos Y Mas food truck at an evening event"
            className="h-full w-full object-cover"
            fittingType="fill"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        </div>
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-24 sm:px-8 sm:pb-20">
          <p className="eyebrow text-marigold">Catering & events</p>
          <h1 className="mt-4 max-w-3xl text-balance text-[clamp(2.5rem,8vw,5.5rem)] text-cream">
            {site.catering_heading}
          </h1>
          <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-cream/70">
            {site.catering_intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="btn btn-solid">
              Request a quote
            </a>
            <a href={site.phoneHref} className="btn btn-line text-cream">
              Call {site.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What we do"
            title="Three ways to feed a crowd"
            intro="Same recipes as the restaurant, scaled up. Tell us what you're planning and we'll tell you what works."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {OFFERS.map((offer, i) => (
              <Reveal key={offer.title} delay={i * 0.07}>
                <article className="card-soft flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1">
                  <span className="font-display text-3xl text-border">0{i + 1}</span>
                  <h3 className="mt-4 text-[1.15rem] leading-tight text-foreground">
                    {offer.title}
                  </h3>
                  <p className="mt-3 text-[0.85rem] leading-relaxed text-ink-soft">{offer.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-[hsl(36_30%_92%)] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="How it works" title="Three steps, one phone call" />
          <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.08}>
                <div className="relative border-t border-foreground/15 pt-6">
                  <span className="eyebrow text-chile">{step.n}</span>
                  <h3 className="mt-3 text-[1.15rem] text-foreground">{step.title}</h3>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-soft">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CateringForm />
      <TruckSchedule events={events} />
    </div>
  );
}