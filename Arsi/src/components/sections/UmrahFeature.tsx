import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ClipReveal, Parallax, Reveal, StaggerGroup } from "@/components/motion/Reveal";
import { umrah } from "@/data/umrah";

/**
 * The private Umrah package, the highest-intent product on the site, so it
 * gets a full-bleed section of its own.
 *
 * The two images wipe in with a clip-path reveal and drift slowly on parallax.
 * The language here is kept plain: no urgency, no promotional exaggeration.
 */
export function UmrahFeature() {
  return (
    <section className="relative isolate bg-navy-900 py-20 lg:py-28">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Copy */}
          <div>
            <Reveal>
              <span aria-hidden="true" className="mb-6 block h-0.5 w-12 bg-gold-400" />
              <h2 className="text-4xl text-white">Complete private Umrah package</h2>
              <p className="mt-4 text-lg text-gold-200">{umrah.availability}</p>
              <p className="measure mt-6 text-white/75">
                From your arrival to your departure, everything is taken care of,
                transfers in private vehicles, hotels a two to five minute walk from the
                Haramain, ziyarat in both cities, and someone to call at any hour.
              </p>
            </Reveal>

            <StaggerGroup as="ul" stagger={0.09} className="mt-8 space-y-3.5">
              {[
                "Hotels 2 to 5 minutes' walk from the Haram in Makkah and Madinah",
                "All airport and train station transfers in private vehicles",
                "Religious and historical tours in both cities",
                "Breakfast only or full board, as you prefer",
              ].map((item) => (
                <li key={item} data-stagger-item className="flex gap-3.5 text-white/85">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 block h-px w-5 shrink-0 bg-gold-400"
                  />
                  <span className="text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </StaggerGroup>

            <Reveal delay={0.1}>
              <p className="flourish mt-9 text-2xl text-gold-300">{umrah.closing}</p>
              <div className="mt-8">
                <Button href="/umrah" variant="secondary" size="lg">
                  About the Umrah package
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Makkah and Madinah */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {umrah.cities.map((city, i) => (
              <ClipReveal
                key={city.name}
                className={
                  i === 0
                    ? "relative aspect-[3/4] rounded-lg"
                    : "relative mt-8 aspect-[3/4] rounded-lg lg:mt-12"
                }
              >
                <figure className="absolute inset-0">
                  <Parallax amount={6} className="absolute inset-[-8%]">
                    <div className="relative h-full w-full">
                      <Image
                        src={city.image.src}
                        alt={city.image.alt}
                        fill
                        sizes="(min-width: 1024px) 22vw, 44vw"
                        className="object-cover"
                      />
                    </div>
                  </Parallax>
                  <div className="scrim-navy-soft absolute inset-0" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-display text-xl text-white">{city.name}</p>
                    <p className="mt-1 text-xs text-gold-200">{city.distance}</p>
                  </figcaption>
                </figure>
              </ClipReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
