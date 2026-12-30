import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import TrustStrip from "@/components/home/TrustStrip";
import SpecialsSection from "@/components/home/SpecialsSection";
import SignatureSection from "@/components/home/SignatureSection";
import StorySection from "@/components/home/StorySection";
import BreakfastSection from "@/components/home/BreakfastSection";
import CateringBanner from "@/components/home/CateringBanner";
import ReviewsSection from "@/components/home/ReviewsSection";
import GallerySection from "@/components/home/GallerySection";
import VisitSection from "@/components/home/VisitSection";
import { BREAKFAST, GALLERY, IMG, SIGNATURES } from "@/data/site";
import { getGalleryPhotos, getSiteData, getSpecials } from "@/lib/server-fns";

export const Route = createFileRoute("/_site/")({
  loader: async () => {
    const [site, specials, photos] = await Promise.all([
      getSiteData(),
      getSpecials(),
      getGalleryPhotos(),
    ]);
    return { site, specials, photos };
  },
  head: () => ({
    meta: [
      { title: "Tacos Y Mas | Mexican Restaurant in Columbia, MO" },
      {
        name: "description",
        content:
          "Family-owned Mexican restaurant in Columbia, MO. Tacos, birria, breakfast all day, mariscos and food truck catering. 12-A Business Loop 70 E · (573) 239-8108.",
      },
      {
        name: "keywords",
        content:
          "Mexican restaurant Columbia MO, tacos Columbia MO, birria Columbia MO, food truck catering Columbia MO",
      },
      { property: "og:title", content: "Tacos Y Mas | Mexican Restaurant in Columbia, MO" },
      {
        property: "og:description",
        content:
          "Family recipes from a Columbia food truck, now served on Business Loop 70. Tacos, birria, breakfast all day.",
      },
      { property: "og:image", content: IMG.hero },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: IMG.hero },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  const { site, specials, photos } = Route.useLoaderData();

  const gallery =
    photos.length > 0
      ? photos.map((photo) => ({
          src: photo.image_url,
          alt: photo.title ? `${photo.title} at Tacos Y Mas` : "Photo of Tacos Y Mas",
        }))
      : GALLERY;

  return (
    <>
      <Hero hours={site.hours} />
      <TrustStrip />
      <SpecialsSection specials={specials} />
      <SignatureSection dishes={SIGNATURES} />
      <StorySection />
      <BreakfastSection dishes={BREAKFAST} />
      <CateringBanner />
      <ReviewsSection />
      <GallerySection photos={gallery} />
      <VisitSection hours={site.hours} />
    </>
  );
}