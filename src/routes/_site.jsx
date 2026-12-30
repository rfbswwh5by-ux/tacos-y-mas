import { createFileRoute, Outlet } from "@tanstack/react-router";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import MobileBar from "@/components/site/MobileBar";
import BrandAssets from "@/components/site/BrandAssets";
import { SiteProvider } from "@/components/site/SiteContext";
import { getSiteData } from "@/lib/server-fns";

export const Route = createFileRoute("/_site")({
  loader: () => getSiteData(),
  component: SiteLayout,
});

function SiteLayout() {
  const { hours, settings } = Route.useLoaderData();
  const logoUrl = settings?.logo_url || "";
  const banner =
    settings?.banner_active && settings?.banner_text
      ? { text: settings.banner_text, link: settings.banner_link || "" }
      : null;

  return (
    <SiteProvider settings={settings}>
      <div className="relative flex min-h-svh flex-col">
        <div
          aria-hidden="true"
          className="grain-overlay pointer-events-none fixed inset-0 z-[45] opacity-[0.035]"
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-[0.65rem] focus:font-bold focus:uppercase focus:tracking-[0.14em] focus:text-cream"
        >
          Skip to content
        </a>
        <BrandAssets logoUrl={logoUrl} />
        <Header banner={banner} logoUrl={logoUrl} />
        <main id="main" className={`flex-1 ${banner ? "pt-9" : ""}`}>
          <Outlet />
        </main>
        <Footer hours={hours} logoUrl={logoUrl} />
        <MobileBar />
      </div>
    </SiteProvider>
  );
}
