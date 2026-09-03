import { cn } from "@/lib/utils";

/**
 * A slow, continuous keyword ticker.
 *
 * The track contains the list twice and animates by exactly -50%, so the loop
 * is seamless. It pauses on hover and on keyboard focus, and stops entirely
 * under reduced motion.
 *
 * The second copy is hidden from screen readers so the words are not announced
 * twice.
 */
/** One pass of the word list. Rendered twice to make the loop seamless. */
function MarqueeRow({
  items,
  dark,
  ariaHidden,
}: {
  items: readonly string[];
  dark: boolean;
  ariaHidden?: boolean;
}) {
  return (
    <ul
      className="flex shrink-0 items-center"
      {...(ariaHidden ? { "aria-hidden": "true" } : {})}
    >
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className="flex items-center whitespace-nowrap">
          <span
            className={cn(
              "font-display text-xl sm:text-2xl",
              dark ? "text-white/85" : "text-navy-900",
            )}
          >
            {item}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "mx-6 inline-block size-1.5 rounded-full sm:mx-9",
              dark ? "bg-gold-400" : "bg-gold-500",
            )}
          />
        </li>
      ))}
    </ul>
  );
}

export function Marquee({
  items,
  className /** Seconds for one full pass. Longer is slower. */,
  duration = 44,
  dark = true,
}: {
  items: readonly string[];
  className?: string;
  duration?: number;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "marquee mb-0 overflow-hidden border-y py-5",
        dark ? "border-white/12 bg-navy-800" : "border-navy-900/12 bg-cream-100",
        className,
      )}
    >
      {/* Edges fade out so words do not clip abruptly against the viewport. */}
      <div
        className="relative"
        style={
          {
            maskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          } as React.CSSProperties
        }
      >
        <div
          className="marquee-track"
          style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
        >
          <MarqueeRow items={items} dark={dark} />
          <MarqueeRow items={items} dark={dark} ariaHidden />
        </div>
      </div>
    </div>
  );
}
