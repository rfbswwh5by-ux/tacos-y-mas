import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Printer, Search, X } from "lucide-react";
import MenuSection from "@/components/menu/MenuSection";
import MenuSearchResults from "@/components/menu/MenuSearchResults";
import SpecialsMenuBlock from "@/components/menu/SpecialsMenuBlock";
import { getMenuData } from "@/lib/server-fns";
import { MENU_CATEGORIES, TAG_META } from "@/lib/menuCategories";
import MenuTabBar from "@/components/menu/MenuTabBar";
import { IMG } from "@/data/site";

export const Route = createFileRoute("/_site/menu")({
  loader: () => getMenuData(),
  head: () => ({
    meta: [
      { title: "Menu | Tacos Y Mas · Tacos & Birria in Columbia, MO" },
      {
        name: "description",
        content:
          "The full Tacos Y Mas menu: tacos, birria and quesabirria, burritos, tortas, antojitos, platillos, mariscos, breakfast all day, kids, sides, drinks and postres. Columbia, MO.",
      },
      {
        name: "keywords",
        content:
          "tacos Columbia MO, birria Columbia MO, Mexican menu Columbia MO, breakfast burrito Columbia MO",
      },
      { property: "og:title", content: "Menu | Tacos Y Mas · Columbia, MO" },
      {
        property: "og:description",
        content: "Every taco, plate and postre, with prices. Breakfast served all day.",
      },
      { property: "og:image", content: IMG.tacoPlatter },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: IMG.tacoPlatter },
    ],
    links: [{ rel: "canonical", href: "/menu" }],
  }),
  component: MenuPage,
});

function MenuPage() {
  const { items, specials } = Route.useLoaderData();
  const [query, setQuery] = useState("");
  const trimmed = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!trimmed) return [];
    return items.filter((item) => {
      const haystack = [
        item.name,
        item.description,
        item.note,
        item.category,
        ...(item.tags || []).map((tag) => TAG_META[tag]?.label || tag),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const meatMatch = (item.meat_options || []).some((option) =>
        String(option.name || "")
          .toLowerCase()
          .includes(trimmed),
      );
      return haystack.includes(trimmed) || meatMatch;
    });
  }, [items, trimmed]);

  const grouped = useMemo(() => {
    const map = {};
    items.forEach((item) => {
      if (!map[item.category]) map[item.category] = [];
      map[item.category].push(item);
    });
    return map;
  }, [items]);

  const visibleCategories = MENU_CATEGORIES.filter((category) => grouped[category.id]?.length);

  return (
    <div className="pt-20">
      <header className="border-b border-border bg-cream px-5 pb-10 pt-12 sm:px-8 sm:pb-14 sm:pt-16">
        <div className="mx-auto max-w-5xl">
          <p className="eyebrow text-chile">The menu</p>
          <h1 className="mt-4 text-balance text-[clamp(2.6rem,9vw,5.5rem)] text-foreground">
            Everything we cook
          </h1>
          <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
            Family recipes, made to order. Breakfast is served all day, every day we&rsquo;re open.
            Prices and availability may change.
          </p>

          <div className="no-print mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the menu — birria, shrimp, chilaquiles…"
                aria-label="Search the menu"
                className="h-12 w-full rounded-full border border-border bg-card pl-11 pr-11 text-sm text-foreground placeholder:text-muted-foreground focus:border-agave focus:outline-none focus:ring-2 focus:ring-agave/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
            <Link to="/print/menu" className="btn btn-line text-foreground">
              <Printer className="h-4 w-4" aria-hidden="true" /> Printable menu
            </Link>
          </div>
        </div>
      </header>

      {!trimmed && <MenuTabBar categories={visibleCategories} hasSpecials={specials.length > 0} />}

      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        {trimmed ? (
          <MenuSearchResults query={query} results={results} />
        ) : (
          <div className="space-y-16 sm:space-y-20">
            {specials.length > 0 && <SpecialsMenuBlock specials={specials} />}
            {visibleCategories.map((category) => (
              <MenuSection
                key={category.id}
                category={category}
                items={grouped[category.id] || []}
              />
            ))}

            <p className="border-t border-border pt-8 text-center text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Prices and availability may change.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}