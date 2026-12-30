import { Link } from "@tanstack/react-router";
import { MapPin, Phone, UtensilsCrossed } from "lucide-react";
import { useSite } from "@/components/site/SiteContext";

export default function MobileBar() {
  const site = useSite();
  const item =
    "flex flex-col items-center justify-center gap-1 py-2.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-ink-soft transition-colors active:text-chile";

  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-50 md:hidden">
      <div
        className="grid grid-cols-3 divide-x divide-border/70 border-t border-border bg-cream/95 backdrop-blur-xl"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <a href={site.phoneHref} className={item}>
          <Phone className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
          Call
        </a>
        <Link to="/menu" className={item}>
          <UtensilsCrossed className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
          Menu
        </Link>
        <a href={site.directions_url} target="_blank" rel="noreferrer" className={item}>
          <MapPin className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
          Directions
        </a>
      </div>
    </div>
  );
}