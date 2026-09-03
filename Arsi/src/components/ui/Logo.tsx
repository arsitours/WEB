import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";

/**
 * The brand mark, linking home.
 *
 * The supplied logo is a navy tile containing the wordmark, so it needs no
 * additional background of its own on either a light or a dark header.
 */
export function Logo({
  className,
  imageClassName,
  priority = false,
}: {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label={`${siteConfig.name}, home`}
    >
      <Image
        src="/images/brand/logo.webp"
        alt={siteConfig.name}
        width={276}
        height={219}
        priority={priority}
        className={cn("h-auto w-auto", imageClassName)}
      />
    </Link>
  );
}
