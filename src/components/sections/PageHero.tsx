import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { PageHeroMotion } from "@/components/motion/PageHeroMotion";

/**
 * The standard opening block for interior pages.
 *
 * With an image it is a compact full-bleed banner; without one it is a quiet
 * navy band. Interior pages never get the full-viewport treatment, that is
 * reserved for the homepage.
 */
export function PageHero({
  title,
  intro,
  image,
  breadcrumbs,
  children,
  className,
}: {
  title: string;
  intro?: React.ReactNode;
  image?: { src: string; alt: string };
  breadcrumbs?: Array<{ label: string; href?: string }>;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-navy-900",
        image ? "min-h-[58svh] flex items-end" : "",
        className,
      )}
    >
      {image && (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover"
          />
          <div className="scrim-navy absolute inset-0 -z-10" />
        </>
      )}

      <PageHeroMotion
        className={cn(
          "container-page w-full",
          image ? "pb-14 pt-32 lg:pb-20" : "py-16 lg:py-20",
        )}
      >
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6" data-hero-item>
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/60">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-white/35">
                      /
                    </span>
                  )}
                  {crumb.href ? (
                    <Link href={crumb.href} className="link-wipe hover:text-white">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white/85">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <span
          aria-hidden="true"
          className="mb-6 block h-0.5 w-12 origin-left bg-gold-400"
          data-hero-rule
        />
        <h1 className="max-w-4xl text-4xl text-white sm:text-5xl" data-hero-item>
          {title}
        </h1>
        {intro && (
          <div className="measure mt-5 text-lg text-white/80" data-hero-item>
            {intro}
          </div>
        )}
        {children}
      </PageHeroMotion>
    </section>
  );
}
