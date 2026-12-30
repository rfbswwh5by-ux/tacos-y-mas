import { useMemo, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Printer } from "lucide-react";
import { Image } from "@/components/ui/image";
import { getMenuData, getSiteData } from "@/lib/server-fns";
import { MENU_CATEGORIES } from "@/lib/menuCategories";
import { formatDayHours, sortHours } from "@/lib/hours";
import { mergeSiteSettings, money } from "@/data/site";

export const Route = createFileRoute("/print/menu")({
  loader: async () => {
    const [menu, site] = await Promise.all([getMenuData(), getSiteData()]);
    return { menu, site };
  },
  head: () => ({
    meta: [
      { title: "Printable menu | Tacos Y Mas" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: PrintMenuPage,
});

function priceText(item) {
  if (typeof item.price === "number") return money(item.price);
  return item.price_label || "";
}

function meatText(item) {
  const options = item.meat_options || [];
  if (options.length === 0) return "";
  return options
    .map((option) => {
      const price = typeof option.price === "number" ? money(option.price) : "";
      return price ? `${option.name} ${price}` : option.name;
    })
    .join("  ·  ");
}

function PrintMenuPage() {
  const { menu, site } = Route.useLoaderData();
  const info = mergeSiteSettings(site?.settings);
  const logoUrl = info.logo_url || "";
  const hours = sortHours(site?.hours || []);

  const grouped = useMemo(() => {
    const map = {};
    menu.items.forEach((item) => {
      if (!map[item.category]) map[item.category] = [];
      map[item.category].push(item);
    });
    return map;
  }, [menu.items]);

  const categories = MENU_CATEGORIES.filter((category) => grouped[category.id]?.length);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        await document.fonts?.ready;
      } catch {
        /* fonts unavailable — print anyway */
      }
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (!cancelled) window.print();
    };
    run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-svh bg-cream print:bg-white">
      <div className="mx-auto max-w-3xl px-6 py-10 print:max-w-none print:px-0 print:py-0">
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link to="/menu" className="btn btn-line !px-4 !py-2.5 !text-[0.6rem] text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Back to the menu
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn btn-solid !px-4 !py-2.5 !text-[0.6rem]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" /> Print again
          </button>
        </div>

        <header className="border-b-2 border-ink pb-4">
          <div className="flex items-start justify-between gap-6">
            <div>
              {logoUrl ? (
                <Image
                  src={logoUrl}
                  alt="Tacos Y Mas"
                  fittingType="fit"
                  className="h-12 w-40"
                />
              ) : (
                <p className="font-display text-3xl uppercase leading-none text-foreground">
                  Tacos Y Mas
                </p>
              )}
              <p className="mt-2 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-ink-soft">
                Columbia, Missouri
              </p>
            </div>
            <div className="text-right text-[0.72rem] leading-relaxed text-ink-soft">
              <p className="font-semibold text-foreground">{info.address}</p>
              <p>{info.phone}</p>
            </div>
          </div>
          <p className="mt-3 text-[0.68rem] leading-relaxed text-ink-soft">
            {hours.map((entry) => `${entry.day.slice(0, 3)} ${formatDayHours(entry)}`).join("  ·  ")}
          </p>
        </header>

        <div className="print-sheet mt-6 md:columns-2 md:gap-8">
          {menu.specials.length > 0 && (
            <section className="print-block mb-5 break-inside-avoid">
              <h2 className="border-b border-ink pb-1 text-sm uppercase tracking-[0.12em] text-foreground">
                Daily specials
              </h2>
              <ul className="mt-2 space-y-1.5">
                {menu.specials.map((special) => (
                  <li key={special.id || special.day} className="text-[0.74rem] leading-snug">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-semibold text-foreground">
                        {special.day}: {special.title}
                      </span>
                      <span className="shrink-0 text-foreground">{special.price_label}</span>
                    </div>
                    {special.note && <p className="text-ink-soft">{special.note}</p>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {categories.map((category) => (
            <section key={category.id} className="print-block mb-5 break-inside-avoid">
              <h2 className="border-b border-ink pb-1 text-sm uppercase tracking-[0.12em] text-foreground">
                {category.label}
              </h2>
              <ul className="mt-2 space-y-2">
                {(grouped[category.id] || []).map((item) => (
                  <li key={item.id} className="text-[0.74rem] leading-snug">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-semibold text-foreground">{item.name}</span>
                      <span className="shrink-0 text-foreground">{priceText(item)}</span>
                    </div>
                    {item.description && <p className="text-ink-soft">{item.description}</p>}
                    {meatText(item) && (
                      <p className="mt-0.5 text-[0.66rem] uppercase tracking-[0.06em] text-ink-soft">
                        {meatText(item)}
                      </p>
                    )}
                    {item.sold_out && (
                      <p className="text-[0.66rem] uppercase tracking-[0.1em] text-ink-soft">
                        Sold out
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="mt-6 border-t border-ink/30 pt-3 text-[0.66rem] uppercase tracking-[0.14em] text-ink-soft">
          Prices and availability may change. Breakfast served all day.
        </p>
      </div>
    </div>
  );
}