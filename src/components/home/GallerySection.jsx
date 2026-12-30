import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import { GALLERY } from "@/data/site";

export default function GallerySection({ photos = GALLERY }) {
  return (
    <section className="bg-[hsl(36_30%_92%)] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="The room & the food"
            title="A look inside"
            intro="Placeholder photos for now — the owner can swap in real shots from the dining room and the truck."
          />
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {photos.map((photo, i) => (
            <Reveal
              key={photo.src + i}
              delay={i * 0.05}
              className={i === 0 ? "col-span-2 sm:col-span-1 sm:row-span-2" : ""}
            >
              <figure
                className={`group relative h-full overflow-hidden rounded-xl ${
                  i === 0 ? "aspect-[16/10] sm:aspect-auto sm:h-full" : "aspect-square"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]"
                  fittingType="fill"
                />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-ink/70 px-2 py-1 text-[0.5rem] font-bold uppercase tracking-[0.16em] text-cream/90 backdrop-blur-sm">
                  Placeholder
                </span>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}