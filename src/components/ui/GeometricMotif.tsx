/**
 * The site's one recurring decorative motif: a rub el hizb, two overlapping
 * squares forming an eight-point star, the mark used in the margins of
 * Quranic manuscripts to divide the text into sections.
 *
 * Drawn from the geometry of Islamic manuscript and architectural ornament
 * rather than from a generic web-template device (no sparkle, no asterisk, no
 * abstract blob). Used with restraint in exactly three places: large and
 * faint behind the hero, small as a seam above the footer credit line, and as
 * a hover accent on a tour card. Nowhere else.
 *
 * Colour is inherited via `currentColor`, so each placement sets its own gold
 * tone and opacity with ordinary text-colour utilities.
 */
export function StarMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="26" y="26" width="48" height="48" stroke="currentColor" strokeWidth="1" />
      <rect
        x="26"
        y="26"
        width="48"
        height="48"
        stroke="currentColor"
        strokeWidth="1"
        transform="rotate(45 50 50)"
      />
    </svg>
  );
}

/**
 * Three stars linked by hairlines, used as an ornamental seam between two
 * bands of the page in place of a plain flat-colour cut. Echoes the
 * decorative dividers set between passages in an illuminated manuscript.
 */
export function StarDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem" }}
    >
      <span style={{ height: 1, width: "2.5rem", background: "currentColor", opacity: 0.35 }} />
      <StarMotif className="size-3.5 shrink-0 opacity-70" />
      <span style={{ height: 1, width: "2.5rem", background: "currentColor", opacity: 0.35 }} />
    </div>
  );
}
