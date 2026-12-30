import { useOpenState } from "@/lib/hours";

export default function OpenBadge({ hours, variant = "dark", className = "" }) {
  const state = useOpenState(hours);

  const isOpen = state?.isOpen;
  const label = state ? state.label : "Hours";
  const detail = state?.detail;

  const dotColor = state ? (isOpen ? "#4ADE80" : "#D6341D") : "#9CA3AF";

  const base =
    variant === "dark"
      ? "bg-white/10 text-cream ring-1 ring-white/20 backdrop-blur-md"
      : "bg-card text-foreground ring-1 ring-border";

  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] ${base} ${className}`}
      aria-live="polite"
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span
          className="absolute inset-0 rounded-full"
          style={{ backgroundColor: dotColor }}
        />
        {isOpen && (
          <span
            className="absolute inset-0 animate-ping rounded-full opacity-60"
            style={{ backgroundColor: dotColor }}
          />
        )}
      </span>
      <span>
        {label}
        {detail && (
          <span className="ml-1.5 font-medium normal-case tracking-normal opacity-70">
            · {detail}
          </span>
        )}
      </span>
    </span>
  );
}