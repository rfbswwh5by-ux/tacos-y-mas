import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MENU_CATEGORIES } from "@/lib/menuCategories";

// Breathing room between the bottom of the sticky category bar and the heading.
const HEADING_GAP = 16;

function stickyOffset() {
  const bar = document.querySelector('[aria-label="Menu categories"]');
  const wrap = bar?.closest(".sticky") || bar?.parentElement;
  if (!wrap) return 140;
  const rect = wrap.getBoundingClientRect();
  // When the bar is stuck, its bottom is the line content should sit under.
  // Before it sticks, use its height plus the header above it.
  const stuckTop = Number.parseFloat(getComputedStyle(wrap).top) || 0;
  const height = rect.height || 58;
  const bottom = rect.top <= stuckTop + 1 ? rect.bottom : stuckTop + height;
  return Math.round(bottom + HEADING_GAP);
}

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
  const lockRef = useRef(false);
  const targetRef = useRef(null);
  const unlockTimer = useRef(0);
  const rafRef = useRef(0);

  const sectionTop = useCallback((id) => {
    const node = document.getElementById(`menu-${id}`);
    if (!node) return null;
    return node.getBoundingClientRect().top + window.scrollY;
  }, []);

  const sync = useCallback(() => {
    if (lockRef.current) return;
    const offset = stickyOffset();
    const line = window.scrollY + offset;
    let current = tabs[0]?.id;
    for (const tab of tabs) {
      const top = sectionTop(tab.id);
      if (top == null) continue;
      if (top - line <= 2) current = tab.id;
    }
    // At the bottom of the page the last sections may never reach the line.
    const doc = document.documentElement;
    if (window.scrollY + window.innerHeight >= doc.scrollHeight - 4) {
      current = tabs[tabs.length - 1]?.id || current;
    }
    setActive((prev) => (prev === current ? prev : current));
  }, [tabs, sectionTop]);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        if (lockRef.current) {
          const target = targetRef.current;
          if (!target) return;
          const dest = sectionTop(target);
          if (dest == null) return;
          const want = Math.max(0, dest - stickyOffset());
          if (Math.abs(window.scrollY - want) <= 3) {
            lockRef.current = false;
            targetRef.current = null;
            setActive(target);
          }
          return;
        }
        sync();
      });
    };
    const onScrollEnd = () => {
      if (!lockRef.current) {
        sync();
        return;
      }
      const target = targetRef.current;
      lockRef.current = false;
      targetRef.current = null;
      if (target) setActive(target);
      else sync();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd);
    window.addEventListener("resize", sync);
    sync();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("resize", sync);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      window.clearTimeout(unlockTimer.current);
    };
  }, [sync, sectionTop]);

  // Keep the active pill visible inside the horizontal track.
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !active) return;
    const button = track.querySelector(`[data-tab="${active}"]`);
    if (!button) return;
    const trackBox = track.getBoundingClientRect();
    const btnBox = button.getBoundingClientRect();
    const pad = 12;
    let next = track.scrollLeft;
    if (btnBox.left < trackBox.left + pad) {
      next -= trackBox.left + pad - btnBox.left;
    } else if (btnBox.right > trackBox.right - pad) {
      next += btnBox.right - (trackBox.right - pad);
    } else {
      return;
    }
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    track.scrollTo({ left: Math.max(0, next), behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  const jump = (id) => {
    const dest = sectionTop(id);
    if (dest == null) return;
    setActive(id);
    lockRef.current = true;
    targetRef.current = id;
    window.clearTimeout(unlockTimer.current);
    const top = Math.max(0, dest - stickyOffset());
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    // Fallback if scrollend never fires (older Safari) — release only after motion stops.
    const started = Date.now();
    let lastY = window.scrollY;
    let still = 0;
    const watch = () => {
      if (!lockRef.current || targetRef.current !== id) return;
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 1) still += 1;
      else still = 0;
      lastY = y;
      const want = Math.max(0, (sectionTop(id) ?? dest) - stickyOffset());
      if ((Math.abs(y - want) <= 3 && still >= 2) || still >= 8 || Date.now() - started > 4000) {
        lockRef.current = false;
        targetRef.current = null;
        setActive(id);
        return;
      }
      unlockTimer.current = window.setTimeout(watch, 80);
    };
    unlockTimer.current = window.setTimeout(watch, 120);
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
