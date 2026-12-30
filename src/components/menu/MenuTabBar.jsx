import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MENU_CATEGORIES } from "@/lib/menuCategories";

// Sticky header (64px) + tab bar (~58px) + a little breathing room.
const STICKY_OFFSET = 140;

export default function MenuTabBar({ categories, hasSpecials }) {
  const tabs = useMemo(
    () => [
      ...(hasSpecials ? [{ id: "specials", label: "Specials" }] : []),
      ...categories.map((category) => ({ id: category.id, label: category.label })),
    ],
    [categories, hasSpecials],
  );

  const [active, setActive] = useState(tabs[0]?.id);
  const trackRef = useRef(null);
  const lockRef = useRef(0);

  // Reading 13 heading positions is cheap and gives the true answer; the
  // observer only tells us *when* to look, so nothing runs per scroll frame.
  const sync = useCallback(() => {
    let current = tabs[0]?.id;
    tabs.forEach((tab) => {
      const node = document.getElementById(`menu-${tab.id}`);
      if (!node) return;
      if (node.getBoundingClientRect().top - STICKY_OFFSET <= 1) current = tab.id;
    });
    setActive(current);
  }, [tabs]);

  useEffect(() => {
    const nodes = tabs
      .map((tab) => document.getElementById(`menu-${tab.id}`))
      .filter(Boolean);
    if (nodes.length === 0) return undefined;

    const observer = new IntersectionObserver(
      () => {
        if (Date.now() < lockRef.current) return;
        sync();
      },
      { rootMargin: `-${STICKY_OFFSET}px 0px -60% 0px`, threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    sync();
    return () => observer.disconnect();
  }, [tabs, sync]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const button = track.querySelector(`[data-tab="${active}"]`);
    if (!button) return;
    const left = button.offsetLeft - track.clientWidth / 2 + button.clientWidth / 2;
    track.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [active]);

  const jump = (id) => {
    const target = document.getElementById(`menu-${id}`);
    if (!target) return;
    setActive(id);
    lockRef.current = Date.now() + 900;
    const top = target.getBoundingClientRect().top + window.scrollY - STICKY_OFFSET + 6;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    window.setTimeout(() => {
      lockRef.current = 0;
      sync();
    }, 950);
  };

  return (
    <div className="no-print sticky top-16 z-40 border-b border-border bg-cream/95 backdrop-blur-xl">
      <div className="mx-auto max-w-5xl px-3 sm:px-8">
        <div
          ref={trackRef}
          className="no-scrollbar flex gap-1 overflow-x-auto py-2.5"
          role="tablist"
          aria-label="Menu categories"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              data-tab={tab.id}
              role="tab"
              aria-selected={active === tab.id}
              type="button"
              onClick={() => jump(tab.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[0.65rem] font-bold uppercase tracking-[0.12em] transition-colors ${
                active === tab.id
                  ? "bg-ink text-cream"
                  : "text-ink-soft hover:bg-muted hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function categoryLabel(id) {
  return MENU_CATEGORIES.find((category) => category.id === id)?.label || id;
}