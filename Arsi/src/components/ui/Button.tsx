import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "whatsapp";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2.5 font-sans font-medium " +
  // Transform/opacity/colour only, nothing here shifts layout.
  "rounded-md transition-[transform,background-color,border-color,color,box-shadow] " +
  "duration-[280ms] ease-[var(--ease-expo-out)] will-change-transform " +
  "hover:-translate-y-0.5 active:translate-y-0 " +
  "disabled:opacity-55 disabled:pointer-events-none " +
  // Every tap target clears 44px.
  "min-h-11";

const variants: Record<Variant, string> = {
  primary:
    "bg-navy-900 text-white hover:bg-navy-700 active:bg-navy-950 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lift)]",
  secondary:
    "bg-green-700 text-white hover:bg-green-600 active:bg-green-800 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lift)]",
  outline:
    "border border-navy-900/25 text-navy-900 hover:border-navy-900/60 hover:bg-navy-900/[0.04]",
  ghost: "text-navy-900 hover:bg-navy-900/[0.06]",
  whatsapp:
    "bg-[#25D366] text-[#06231a] hover:bg-[#1ebe5a] active:bg-[#16a34a] font-semibold shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lift)]",
};

const sizes: Record<Size, string> = {
  sm: "text-sm px-4 py-2",
  md: "text-base px-6 py-3",
  lg: "text-base px-8 py-3.5 sm:text-lg",
};

/** Variants that sit on a dark background need their own treatment. */
const onDark: Partial<Record<Variant, string>> = {
  outline:
    "border-white/35 text-white hover:border-white/80 hover:bg-white/10 hover:text-white",
  ghost: "text-white hover:bg-white/10",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  /** Applies the light-on-dark treatment for outline and ghost buttons. */
  dark?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
  download?: boolean | string;
} & Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    "href" | "className" | "children"
  >;

type ButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

/** Props consumed by Button itself; everything else is forwarded to the element. */
const OWN_PROPS = [
  "variant",
  "size",
  "dark",
  "className",
  "children",
  "href",
  "external",
  "download",
] as const;

function forwardedProps<T extends Record<string, unknown>>(props: T) {
  const rest: Record<string, unknown> = {};
  for (const key of Object.keys(props)) {
    if (!(OWN_PROPS as readonly string[]).includes(key)) rest[key] = props[key];
  }
  return rest;
}

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", dark = false, className, children } = props;

  const classes = cn(
    base,
    variants[variant],
    dark && onDark[variant],
    sizes[size],
    className,
  );

  const rest = forwardedProps(props as unknown as Record<string, unknown>);

  if (props.href !== undefined) {
    const { href, external, download } = props as ButtonAsLink;

    // External links and file downloads must be plain anchors, not the router.
    const isExternal = external ?? /^(https?:|tel:|mailto:)/.test(href);

    if (isExternal || download) {
      return (
        <a
          href={href}
          className={classes}
          download={download}
          {...(isExternal && !download
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          {...rest}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
