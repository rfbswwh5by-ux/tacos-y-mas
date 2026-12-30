import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import NotFoundPage from "@/components/site/NotFoundPage";
import { Toaster } from "@/components/ui/sonner";
import { SITE } from "@/data/site";
import appCss from "@/index.css?url";

const FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230D0D0D'/%3E%3Cpath d='M13 45a19 19 0 0 1 38 0z' fill='%23E8A33B'/%3E%3Cpath d='M13 45a19 19 0 0 1 38 0' stroke='%23D6341D' stroke-width='4' fill='none' stroke-linecap='round'/%3E%3Ccircle cx='26' cy='35' r='3' fill='%232A5C4F'/%3E%3Ccircle cx='37' cy='33' r='2.4' fill='%232A5C4F'/%3E%3C/svg%3E";

const RESTAURANT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: SITE.name,
  servesCuisine: ["Mexican", "Tex-Mex", "Breakfast"],
  priceRange: "$$",
  telephone: "+1-573-239-8108",
  url: "/",
  image: "/media/hero.jpg",
  description:
    "Family-owned Mexican restaurant in Columbia, MO serving tacos, birria, breakfast all day, mariscos and catering from a food truck background.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "12-A Business Loop 70 E",
    addressLocality: "Columbia",
    addressRegion: "MO",
    postalCode: "65203",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
      opens: "11:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Saturday"],
      opens: "11:00",
      closes: "22:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday"], opens: "09:00", closes: "15:00" },
  ],
  hasMenu: "/menu",
  acceptsReservations: "False",
  areaServed: "Columbia, MO",
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "Tacos Y Mas | Mexican Restaurant in Columbia, MO" },
      {
        name: "description",
        content:
          "Family-owned Mexican restaurant in Columbia, MO. Tacos, birria, breakfast all day, mariscos and catering. 12-A Business Loop 70 E. (573) 239-8108.",
      },
      { name: "theme-color", content: "#0D0D0D" },
      { property: "og:site_name", content: "Tacos Y Mas" },
      { property: "og:type", content: "restaurant" },
      { property: "og:locale", content: "en_US" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: FAVICON },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@300;400;500;600;700;800&display=swap",
      },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFoundPage />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <Outlet />
      <Toaster position="top-center" />
    </>
  );
}

function RootDocument({ children }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(RESTAURANT_SCHEMA) }}
        />
      </head>
      <body data-react-root="true">
        {children}
        <Scripts />
      </body>
    </html>
  );
}