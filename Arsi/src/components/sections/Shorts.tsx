"use client";

import { useState } from "react";
import { StaggerGroup } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { shorts, shortThumbnail, shortWatchUrl, type Short } from "@/data/shorts";

/**
 * Short vertical videos from the YouTube channel.
 *
 * Nothing from YouTube is loaded until the visitor asks for it. Each card shows
 * the poster frame with a play button, and only on click is the real player
 * swapped in. That keeps the page fast: three embedded players would otherwise
 * pull in a large amount of third-party script on every visit, and would also
 * let YouTube set cookies for people who never press play.
 *
 * Before the click, the card is a plain link to the video, so it still works if
 * JavaScript has not loaded.
 */
export function Shorts() {
  return (
    <section className="bg-cream-100 py-20 lg:py-28" aria-labelledby="shorts">
      <div className="container-page">
        <SectionHeading
          id="shorts"
          title="Moments from our tours"
          intro="Short clips filmed by our travellers and guides along the way. Press play, or find more on our YouTube channel."
          align="center"
          className="mx-auto max-w-2xl"
        />

        {/*
          Three across on desktop; a snapping swipe carousel on mobile. The
          negative margin lets the rail bleed to the screen edge on small
          screens while the cards stay aligned to the container.
        */}
        <StaggerGroup
          as="ul"
          stagger={0.12}
          className="rail-snap mt-12 flex gap-5 overflow-x-auto px-5 -mx-5 pb-4 sm:gap-6 md:justify-center md:overflow-visible md:px-0 md:mx-0 md:pb-0"
        >
          {shorts.map((short) => (
            <li
              key={short.id}
              data-stagger-item
              className="w-[72vw] max-w-[19rem] shrink-0 snap-center sm:w-[46vw] md:w-full md:max-w-[19rem]"
            >
              <ShortCard short={short} />
            </li>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function ShortCard({ short }: { short: Short }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="group relative aspect-[9/16] overflow-hidden rounded-xl bg-navy-900 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-[400ms] ease-[var(--ease-expo-out)] hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]">
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${short.id}?autoplay=1&rel=0&playsinline=1`}
          title={short.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <a
          href={shortWatchUrl(short.id)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            // Load the player in place. Modified clicks still open YouTube.
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            setPlaying(true);
          }}
          className="absolute inset-0 block"
          aria-label={`Play: ${short.title}`}
        >
          {/*
            A plain <img>, not next/image: these are remote YouTube thumbnails, and routing them through the optimiser would mean allow-listing an
            external host for three decorative posters.
          */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={shortThumbnail(short.id)}
            alt=""
            loading="lazy"
            decoding="async"
            width={480}
            height={360}
            /*
             * hqdefault is 4:3 with letterbox bars. Scaling up and cropping to
             * the centre fills the 9:16 frame with the actual video content.
             */
            className="absolute inset-0 h-full w-full scale-[1.75] object-cover transition-transform duration-[700ms] ease-[var(--ease-expo-out)] group-hover:scale-[1.82]"
          />
          <div className="scrim-navy-soft absolute inset-0" />

          {/* Play button */}
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-white/95 shadow-[var(--shadow-lift)] transition-transform duration-[280ms] ease-[var(--ease-expo-out)] group-hover:scale-110">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="ml-1 size-7 fill-navy-900"
              >
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
          </span>

          <span className="absolute inset-x-0 bottom-0 p-4">
            <span className="block text-sm text-white/90">{short.title}</span>
          </span>
        </a>
      )}
    </div>
  );
}
