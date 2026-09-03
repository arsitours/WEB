"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CloseIcon } from "@/components/ui/Icons";
import type { GalleryImage } from "@/data/types";
import { cn } from "@/lib/utils";

/**
 * Filterable masonry gallery with a lightbox.
 *
 * The grid uses CSS columns for masonry, which keeps it smooth with a hundred
 * or more photographs because the browser handles the layout rather than
 * JavaScript. Images below the fold are lazy-loaded.
 *
 * The lightbox is CSS-transitioned and only mounted while open, and swipe is
 * handled with plain pointer events.
 */
export function GalleryGrid({
  images,
  destinations,
}: {
  images: GalleryImage[];
  destinations: string[];
}) {
  const [filter, setFilter] = useState<string>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const visible = useMemo(
    () => (filter === "all" ? images : images.filter((i) => i.destination === filter)),
    [images, filter],
  );

  const close = useCallback(() => setOpenIndex(null), []);

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((current) => {
        if (current === null) return current;
        // Wrap around at both ends.
        return (current + delta + visible.length) % visible.length;
      });
    },
    [visible.length],
  );

  // Keyboard control, and the page must not scroll behind the lightbox.
  useEffect(() => {
    if (openIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    // Move focus into the dialog so keyboard users are not left behind it.
    closeButton.current?.focus();

    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [openIndex, close, step]);

  const current = openIndex === null ? null : visible[openIndex];

  // Swipe between photographs on touch devices.
  const swipeStart = useRef<number | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    swipeStart.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (dx < -60) step(1);
    else if (dx > 60) step(-1);
  };

  return (
    <div>
      {/* Filters */}
      <div
        role="group"
        aria-label="Filter by destination"
        className="flex flex-wrap gap-2"
      >
        <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
          All photos
        </FilterChip>
        {destinations.map((destination) => (
          <FilterChip
            key={destination}
            active={filter === destination}
            onClick={() => setFilter(destination)}
          >
            {destination}
          </FilterChip>
        ))}
      </div>

      <p aria-live="polite" className="mt-6 text-sm text-ink-600">
        {visible.length} {visible.length === 1 ? "photograph" : "photographs"}
      </p>

      {/* Masonry grid */}
      <div
        key={filter}
        className="mt-6 columns-1 gap-4 animate-[filterIn_0.35s_var(--ease-out-quint)_both] sm:columns-2 lg:columns-3 [&>*]:mb-4"
      >
        {visible.map((image, i) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-lg bg-navy-900"
            aria-label={`View ${image.caption ?? image.alt} larger`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading={i < 6 ? "eager" : "lazy"}
              sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw"
              className="h-auto w-full transition-transform duration-[600ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]"
            />
            {image.caption && (
              <span className="scrim-navy-soft absolute inset-x-0 bottom-0 p-4 text-left text-sm text-white opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100">
                {image.caption}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {current && (
        <div
          className="fixed inset-0 z-[70] flex animate-[filterIn_0.25s_var(--ease-out-quint)_both] flex-col bg-navy-950/96 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption ?? current.alt}
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 py-4">
            <p className="text-sm text-white/70">
              {(openIndex ?? 0) + 1} of {visible.length}
            </p>
            <button
              ref={closeButton}
              type="button"
              onClick={close}
              aria-label="Close"
              className="flex size-11 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10"
            >
              <CloseIcon className="size-6" />
            </button>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-4 pb-4"
            onClick={(e) => e.stopPropagation()}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            <Image
              // Keying on src restarts the fade as you step between photos.
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="100vw"
              priority
              className="h-auto max-h-[72svh] w-auto animate-[filterIn_0.3s_var(--ease-out-quint)_both] rounded-lg object-contain"
            />

            {/* Previous / next */}
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photograph"
              className="absolute left-2 flex size-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <span aria-hidden="true" className="text-2xl leading-none">
                ‹
              </span>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photograph"
              className="absolute right-2 flex size-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <span aria-hidden="true" className="text-2xl leading-none">
                ›
              </span>
            </button>
          </div>

          {current.caption && (
            <p className="px-5 pb-6 text-center text-sm text-white/80">
              {current.caption}
            </p>
          )}

          {/* Neighbouring photos are preloaded so stepping through is instant. */}
          <div className="hidden">
            {[-1, 1].map((d) => {
              const n =
                visible[((openIndex ?? 0) + d + visible.length) % visible.length];
              return n ? (
                <Image
                  key={`preload-${n.src}`}
                  src={n.src}
                  alt=""
                  width={32}
                  height={32}
                  aria-hidden="true"
                />
              ) : null;
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "min-h-11 rounded-md border px-4 text-sm transition-colors duration-300",
        active
          ? "border-navy-900 bg-navy-900 text-white"
          : "border-navy-900/20 bg-white text-ink-600 hover:border-navy-900/45 hover:text-navy-900",
      )}
    >
      {children}
    </button>
  );
}
