import { Link, useRouterState } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";

function scrollToTop() {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  window.scrollTo({ top: 0, left: 0, behavior: reduce ? "auto" : "smooth" });
}

export default function Logo({ light = false, compact = false, src = "" }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  const onClick = (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    // Already on the home page: the router link would do nothing, so scroll up.
    if (pathname === "/") {
      event.preventDefault();
      scrollToTop();
      return;
    }
    // Going home from another page: land at the top even if scroll restoration
    // would otherwise put the home page back where it was left.
    const started = Date.now();
    const settle = () => {
      if (window.location.pathname === "/") {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        // Scroll restoration can run a moment after the route commits.
        window.setTimeout(() => window.scrollTo({ top: 0, left: 0, behavior: "auto" }), 60);
        window.setTimeout(() => window.scrollTo({ top: 0, left: 0, behavior: "auto" }), 180);
        return;
      }
      if (Date.now() - started < 2000) window.requestAnimationFrame(settle);
    };
    window.requestAnimationFrame(settle);
  };

  return (
    <Link
      to="/"
      aria-label="Tacos Y Mas home"
      onClick={onClick}
      className={`group inline-flex flex-col leading-none ${light ? "text-cream" : "text-foreground"}`}
    >
      {src ? (
        <Image
          src={src}
          alt="Tacos Y Mas"
          fittingType="fit"
          className={compact ? "h-8 w-28 sm:w-36" : "h-10 w-32 sm:h-12 sm:w-44"}
        />
      ) : (
        <>
          <span className="flex items-baseline gap-1.5">
            <span className="font-display text-xl tracking-tight sm:text-2xl">Tacos</span>
            <span
              className="font-display text-xl italic tracking-tight sm:text-2xl"
              style={{ color: "hsl(var(--chile))" }}
            >
              y
            </span>
            <span className="font-display text-xl tracking-tight sm:text-2xl">Mas</span>
          </span>
          {!compact && (
            <span
              className={`eyebrow mt-1 text-[0.55rem] tracking-[0.3em] ${
                light ? "text-cream/60" : "text-muted-foreground"
              }`}
            >
              Columbia, MO
            </span>
          )}
        </>
      )}
    </Link>
  );
}
