import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import Logo from "./Logo";
import { SITE } from "@/data/site";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-ink px-6 py-20 text-center text-cream">
      <Logo light />
      <p className="eyebrow mt-12 text-marigold">Error 404</p>
      <h1 className="mt-5 max-w-2xl text-balance text-[clamp(2.6rem,10vw,6rem)] text-cream">
        This plate left the kitchen
      </h1>
      <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-cream/60">
        The page you were looking for isn&rsquo;t on the menu. Try the menu itself, or call us and
        we&rsquo;ll point you the right way.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link to="/menu" className="btn btn-solid">
          View the menu <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link to="/" className="btn btn-line text-cream">
          Back home
        </Link>
        <a href={SITE.phoneHref} className="btn btn-line text-cream">
          <Phone className="h-4 w-4" aria-hidden="true" /> {SITE.phone}
        </a>
      </div>
    </div>
  );
}