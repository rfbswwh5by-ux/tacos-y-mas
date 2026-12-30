import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { useSite } from "@/components/site/SiteContext";

export default function CateringBanner() {
  const site = useSite();
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={site.catering_banner_image_url}
          alt="Tacos Y Mas food truck at an evening event"
          className="h-full w-full object-cover"
          fittingType="fill"
        />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal className="max-w-xl">
          <span className="eyebrow text-marigold">Catering &amp; events</span>
          <h2 className="mt-4 text-balance text-[clamp(2rem,6.5vw,3.75rem)] text-cream">
            {site.catering_banner_heading}
          </h2>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-cream/70">
            {site.catering_banner_body}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/catering" className="btn btn-solid">
              Request a Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={site.phoneHref} className="btn btn-line text-cream">
              Call {site.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
