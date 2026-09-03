import { cn } from "@/lib/utils";

/**
 * The standard way a section opens across the site: a hairline gold rule, a
 * display-serif heading, and an optional supporting line held to a readable
 * measure.
 *
 * Note there is no small tracked-out caps label above the heading. That device
 * is deliberately absent from this site.
 */
export function SectionHeading({
  title,
  intro,
  align = "left",
  dark = false,
  as: Tag = "h2",
  className,
  id,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  /** Centre only for short statement moments, not by default. */
  align?: "left" | "center";
  dark?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
}) {
  const centered = align === "center";

  return (
    <div
      className={cn("flex flex-col", centered && "items-center text-center", className)}
    >
      <span
        aria-hidden="true"
        className={cn("mb-6 block h-0.5 w-12", dark ? "bg-gold-400" : "bg-gold-500")}
      />
      <Tag
        id={id}
        className={cn("text-3xl sm:text-4xl", dark ? "text-white" : "text-navy-900")}
      >
        {title}
      </Tag>
      {intro && (
        <p
          className={cn(
            "measure mt-5 text-lg",
            centered && "mx-auto",
            dark ? "text-white/75" : "text-ink-600",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
