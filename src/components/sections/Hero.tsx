"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { Counter } from "@/components/motion/Reveal";
import { StarMotif } from "@/components/ui/GeometricMotif";
import { prefersReducedMotion } from "@/components/motion/useMotionSafe";
import { siteConfig, whatsappLink } from "@/data/siteConfig";

/**
 * The homepage hero, the one place on the site where the design is loud.
 *
 * The load sequence, in order:
 *   1. the image settles from scale 1.08 to 1.0 while fading up
 *   2. the heading reveals line by line, each line clipped and translated
 *      from y 110% to 0, staggered 0.08s
 *   3. the supporting line and the actions fade and rise from y 24
 *   4. the stat blocks come in last, in sequence
 *
 * The image is a plain `priority` <Image> and is only ever animated by
 * transform and opacity, so it stays the LCP element and is not delayed.
 */

const headingLines = ["Halal tours to the", "heart of Islamic", "heritage."];

const stats = [
  { value: 25, suffix: "+", label: "years in travel" },
  { value: 13, suffix: "", label: "destinations" },
  { value: 20, suffix: "", label: "guests maximum" },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        "[data-hero-image]",
        { scale: 1.08 },
        { scale: 1, duration: 1.6, ease: "power2.out" },
        0,
      )
        .fromTo(
          "[data-hero-line] > span",
          { yPercent: 110 },
          { yPercent: 0, duration: 1, stagger: 0.08 },
          0.2,
        )
        .fromTo("[data-hero-rule]", { scaleX: 0 }, { scaleX: 1, duration: 0.8 }, 0.35)
        .fromTo(
          "[data-hero-taglines]",
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.45,
        )
        .fromTo(
          "[data-hero-sub]",
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.62,
        )
        .fromTo(
          "[data-hero-actions]",
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.74,
        )
        .fromTo(
          "[data-hero-stat]",
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 },
          0.86,
        )
        .fromTo("[data-hero-cue]", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.1);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative isolate flex min-h-[88svh] items-end overflow-hidden lg:min-h-[94svh]"
    >
      <div data-hero-image className="absolute inset-0 -z-10">
        <Image
          src="/images/destinations/jerusalem-dome-of-the-rock.webp"
          alt="The Dome of the Rock in the Haram al-Sharif, Jerusalem"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="scrim-navy absolute inset-0 -z-10" />

      {/*
        The site's one recurring motif, large and faint, cropped by the frame
        edge. A rub el hizb rather than a generic decorative flourish, it
        marks the hero as this operator's and nobody else's.
      */}
      <StarMotif className="pointer-events-none absolute -right-16 -bottom-24 size-[26rem] text-gold-300/[0.14] sm:size-[34rem] lg:-right-10 lg:-bottom-32" />

      <div className="container-page w-full pb-14 pt-28 sm:pb-16 lg:pb-20">
        <div className="max-w-4xl">
          {/* Taglines, as a gold-ruled pair rather than a label above the heading. */}
          <div data-hero-taglines className="mb-7 flex items-center gap-4">
            <span
              data-hero-rule
              aria-hidden="true"
              className="block h-px w-12 origin-left bg-gold-400 sm:w-16"
            />
            <p className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-sm text-gold-200 sm:text-base">
              <span>{siteConfig.taglines.primary}</span>
              <span aria-hidden="true" className="h-4 w-px bg-gold-400/45" />
              <span>{siteConfig.taglines.secondary}</span>
            </p>
          </div>

          <h1 className="text-5xl text-white">
            {headingLines.map((line) => (
              <span
                key={line}
                data-hero-line
                className="block overflow-hidden pb-[0.08em]"
              >
                <span className="block">{line}</span>
              </span>
            ))}
          </h1>

          <p data-hero-sub className="measure mt-7 text-lg text-white/85 sm:text-xl">
            Small group and private tours to thirteen destinations, and complete private
            Umrah packages, arranged from your arrival to your departure by an operator
            who has been doing this for twenty-five years.
          </p>

          <div data-hero-actions className="mt-9 flex flex-wrap gap-3.5">
            <Button href="/tours" size="lg" variant="primary">
              See the 2026 tours
            </Button>
            <Button
              href={whatsappLink(
                `Assalamu alaikum, I found ${siteConfig.name} online and would like to ask about your tours.`,
              )}
              size="lg"
              variant="outline"
              dark
            >
              <WhatsAppIcon className="size-5" />
              WhatsApp us
            </Button>
          </div>

          {/* Stat blocks */}
          <dl className="mt-11 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/15 pt-7 sm:gap-x-14">
            {stats.map((stat) => (
              <div key={stat.label} data-hero-stat>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <Counter
                    to={stat.value}
                    suffix={stat.suffix}
                    className="block font-display text-3xl leading-none text-gold-300 sm:text-4xl"
                  />
                  <span className="mt-2 block text-sm text-white/65">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        data-hero-cue
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-5 hidden items-center gap-3 lg:flex"
      >
        <span className="text-xs tracking-wide text-white/55">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-white/25">
          <span className="absolute inset-x-0 top-0 h-4 animate-[scrollCue_2.2s_ease-in-out_infinite] bg-gold-400" />
        </span>
      </div>
    </section>
  );
}
