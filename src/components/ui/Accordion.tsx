"use client";

import { useId, useState } from "react";
import { ChevronDownIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

export interface AccordionItemData {
  question: string;
  answer: string;
}

/**
 * A single expandable row. Used for the FAQ and elsewhere.
 *
 * The panel stays in the DOM and is collapsed by setting its grid row track to
 * 0fr (see `.disclosure` in globals.css), which gives the exact content height
 * without measuring anything in JavaScript. The height is not transitioned, * an answer the visitor just asked for must appear, not wait on an animation.
 */
export function AccordionItem({
  title,
  children,
  defaultOpen = false,
  className,
}: {
  title: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div className={cn("border-b border-navy-900/12", className)}>
      <h3>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          className="flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-navy-700"
        >
          <span className="font-display text-lg text-navy-900 sm:text-xl">{title}</span>
          <ChevronDownIcon
            className={cn(
              "mt-1 size-5 shrink-0 text-gold-600 transition-transform duration-400 ease-[var(--ease-out-quint)]",
              open && "rotate-180",
            )}
          />
        </button>
      </h3>

      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        className="disclosure"
        data-open={open}
      >
        <div>
          <div className="measure pb-6 text-ink-600">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function Accordion({ items }: { items: AccordionItemData[] }) {
  return (
    <div className="border-t border-navy-900/12">
      {items.map((item) => (
        <AccordionItem key={item.question} title={item.question}>
          <p>{item.answer}</p>
        </AccordionItem>
      ))}
    </div>
  );
}
