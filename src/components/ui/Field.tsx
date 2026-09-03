import { cn } from "@/lib/utils";

/**
 * Form field primitives.
 *
 * Inputs inherit a minimum 16px font size from globals.css, which is what stops
 * iOS zooming the page when a field takes focus.
 */

export function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  dark = false,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  /** Switches label, hint and error colours for use on a navy section. */
  dark?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      <label
        htmlFor={htmlFor}
        className={cn(
          "mb-1.5 text-sm font-medium",
          dark ? "text-white" : "text-navy-900",
        )}
      >
        {label}
        {required && (
          <span
            className={cn("ml-1", dark ? "text-gold-300" : "text-gold-700")}
            aria-hidden="true"
          >
            *
          </span>
        )}
      </label>
      {hint && (
        <p
          id={`${htmlFor}-hint`}
          className={cn("mb-2 text-xs", dark ? "text-white/55" : "text-ink-500")}
        >
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className={cn("mt-1.5 text-sm", dark ? "text-red-300" : "text-red-700")}
        >
          {error}
        </p>
      )}
    </div>
  );
}

const control =
  "w-full rounded-md border bg-white px-4 py-3 text-ink-900 " +
  "placeholder:text-ink-500 transition-colors duration-200 " +
  "focus:outline-none focus-visible:border-navy-700";

export function inputClass(hasError?: boolean, dark?: boolean) {
  return cn(
    control,
    "min-h-11",
    dark && "border-white/25 bg-white/10 text-white placeholder:text-white/40",
    hasError
      ? "border-red-600"
      : dark
        ? "border-white/25"
        : "border-navy-900/20 hover:border-navy-900/40",
  );
}

export function textareaClass(hasError?: boolean, dark?: boolean) {
  return cn(inputClass(hasError, dark), "min-h-32 resize-y");
}

export function selectClass(hasError?: boolean, dark?: boolean) {
  return cn(inputClass(hasError, dark), "appearance-none pr-10");
}
