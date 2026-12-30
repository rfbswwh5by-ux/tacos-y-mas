import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin, Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { useSite } from "@/components/site/SiteContext";

const NAV = [
  { label: "Menu", to: "/menu" },
  { label: "Catering & Events", to: "/catering" },
  { label: "About", to: "/about" },
];

function BannerLink({ banner }) {
  const className =
    "text-[0.58rem] font-bold uppercase tracking-[0.14em] text-white hover:underline";
  if (!banner.link) return <span className={className}>{banner.text}</span>;
  if (banner.link.startsWith("http")) {
    return (
      <a href={banner.link} target="_blank" rel="noreferrer" className={className}>
        {banner.text}
      </a>
    );
  }
  return (
    <Link to={banner.link} className={className}>
      {banner.text}
    </Link>
  );
}

export default function Header({ banner = null, logoUrl = "" }) {
  const site = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const transparent = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          transparent
            ? "bg-transparent"
            : "border-b border-border/70 bg-cream/92 backdrop-blur-xl"
        }`}
      >
        {banner && (
          <div className="flex h-9 items-center justify-center bg-chile px-4 text-center">
            <BannerLink banner={banner} />
          </div>
        )}
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 sm:px-8 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          <Logo light={transparent} compact={scrolled} src={logoUrl} />

          <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
            {NAV.map((item) => {
              const active = pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={`eyebrow text-[0.62rem] transition-colors duration-300 ${
                    transparent
                      ? "text-cream/75 hover:text-cream"
                      : active
                        ? "text-chile"
                        : "text-ink-soft hover:text-chile"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <a
              href={site.phoneHref}
              className={`btn ${transparent ? "btn-line text-cream" : "btn-solid"}`}
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {site.phone}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors md:hidden ${
              transparent ? "border-cream/30 text-cream" : "border-border text-foreground"
            }`}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-ink text-cream md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex h-20 items-center justify-between px-5">
              <Logo light src={logoUrl} />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-2 px-6" aria-label="Mobile">
              {[{ label: "Home", to: "/" }, ...NAV].map((item, i) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-cream/10 py-5 font-display text-[2rem] uppercase leading-none transition-colors hover:text-marigold"
                  >
                    {item.label}
                    <ArrowUpRight className="h-6 w-6 opacity-40" aria-hidden="true" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              className="space-y-3 px-6 pb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <a href={site.phoneHref} className="btn btn-solid w-full">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {site.phone}
              </a>
              <a
                href={site.directions_url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-line w-full text-cream"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" /> Get Directions
              </a>
              <p className="pt-2 text-center text-xs leading-relaxed text-cream/50">
                {site.address_line1} · {site.address_city}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}