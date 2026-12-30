import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";

export default function Logo({ light = false, compact = false, src = "" }) {
  return (
    <Link
      to="/"
      aria-label="Tacos Y Mas home"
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