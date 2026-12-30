import { ArrowRight, MapPin, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import OpenBadge from "@/components/site/OpenBadge";
import { useSite } from "@/components/site/SiteContext";

export default function Hero({ hours }) {
  const site = useSite();
  const headingLines = String(site.hero_heading || "From Our Food Truck\nto Your Table").split("\n");
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <Image
          src={site.hero_image_url}
          alt="Birria tacos with a bowl of consomé at Tacos Y Mas in Columbia, Missouri"
          className="hero-zoom h-full w-full object-cover"
          fittingType="fill"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/25" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(214,52,29,0.28),transparent_62%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-32 sm:px-8 sm:pb-20">
        <div className="mb-7 flex flex-wrap items-center gap-3">
          <OpenBadge hours={hours} />
          <span className="eyebrow rounded-full bg-white/10 px-4 py-2 text-[0.6rem] text-cream/70 ring-1 ring-white/15 backdrop-blur-md">
            {site.hero_badge}
          </span>
        </div>

        <h1 className="max-w-4xl text-balance text-[clamp(2.85rem,9.5vw,6.75rem)] text-cream">
          {headingLines.map((line, idx) => (
            <span key={idx}>
              {idx > 0 && <br className="hidden sm:block" />}
              {line}
            </span>
          ))}
        </h1>

        <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-cream/70">
          {site.hero_body}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link to="/menu" className="btn btn-solid">
            View Menu <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a href={site.phoneHref} className="btn btn-line text-cream">
            <Phone className="h-4 w-4" aria-hidden="true" /> Call to Order
          </a>
          <a
            href={site.directions_url}
            target="_blank"
            rel="noreferrer"
            className="btn btn-line text-cream"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" /> Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}