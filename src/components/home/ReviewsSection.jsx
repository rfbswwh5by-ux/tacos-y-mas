import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import SectionHeading from "@/components/site/SectionHeading";
import { useSite } from "@/components/site/SiteContext";

export default function ReviewsSection({ reviews: propReviews }) {
  const site = useSite();
  const reviews = (propReviews && propReviews.length ? propReviews : site.reviews || []).filter((r) => r?.quote);
  if (!reviews.length) return null;
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const review = reviews[index % reviews.length];

  const go = (dir) => setIndex((prev) => (prev + dir + reviews.length) % reviews.length);

  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <SectionHeading
          align="center"
          eyebrow="Guest words"
          title="What people are saying"
          intro="From our food truck regulars and dining room guests around Columbia."
        />

        <div className="relative mt-12">
          <Quote
            className="mx-auto mb-6 h-8 w-8 text-chile/30"
            aria-hidden="true"
            strokeWidth={1.5}
          />
          <div className="min-h-[190px] sm:min-h-[170px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-balance font-display text-[clamp(1.35rem,3.6vw,2.1rem)] leading-[1.15] text-foreground">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <footer className="mt-6">
                  <p className="text-sm font-bold text-foreground">{review.author}</p>
                  <p className="mt-1 text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
                    {review.source}
                  </p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink-soft transition-colors hover:border-chile hover:text-chile"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="flex gap-2">
              {reviews.map((item, i) => (
                <button
                  key={item.author + i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Review ${i + 1}`}
                  aria-current={i === index}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-7 bg-chile" : "w-1.5 bg-border hover:bg-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink-soft transition-colors hover:border-chile hover:text-chile"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}