import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
  className = "",
}) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start";
  return (
    <Reveal className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow && (
        <span className={`eyebrow mb-4 ${light ? "text-marigold" : "text-chile"}`}>{eyebrow}</span>
      )}
      <h2
        className={`max-w-3xl text-balance text-[clamp(2rem,6vw,3.75rem)] ${
          light ? "text-cream" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-5 max-w-xl text-[0.98rem] leading-relaxed ${
            light ? "text-cream/70" : "text-ink-soft"
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}