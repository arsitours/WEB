"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Field, inputClass, selectClass, textareaClass } from "@/components/ui/Field";
import { CheckIcon } from "@/components/ui/Icons";
import { inquirySchema, type InquiryInput } from "@/lib/validation";
import { tours } from "@/data/tours";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

export function InquiryForm({
  /** Pre-selects the tour dropdown, e.g. from a tour page. */
  defaultInterest,
  dark = false,
  className,
}: {
  defaultInterest?: string;
  dark?: boolean;
  className?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { interest: defaultInterest ?? "" },
  });

  async function onSubmit(values: InquiryInput) {
    setStatus("submitting");
    setServerError(null);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, formType: "general" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Something went wrong");
      setStatus("success");
      reset();
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        className={cn(
          "rounded-xl border p-8 text-center",
          dark ? "border-white/20 bg-white/5" : "border-green-700/25 bg-green-100",
          className,
        )}
        role="status"
      >
        <span
          className={cn(
            "mx-auto flex size-12 items-center justify-center rounded-full",
            dark ? "bg-green-600" : "bg-green-700",
          )}
        >
          <CheckIcon className="size-6 text-white" />
        </span>
        <h3 className={cn("mt-5 text-2xl", dark && "text-white")}>
          Thank you, your inquiry is with us
        </h3>
        <p
          className={cn(
            "measure mx-auto mt-3",
            dark ? "text-white/70" : "text-ink-600",
          )}
        >
          We reply to every inquiry personally, usually within one business day. If your
          travel dates are close, please send us a WhatsApp message as well.
        </p>
        <Button
          onClick={() => setStatus("idle")}
          variant="outline"
          dark={dark}
          size="sm"
          className="mt-6"
        >
          Send another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn("grid gap-5 sm:grid-cols-2", className)}
    >
      {/* Honeypot, hidden from people, irresistible to bots. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("company")}
        />
      </div>

      <Field
        label="Your name"
        htmlFor="name"
        required
        error={errors.name?.message}
        dark={dark}
      >
        <input
          id="name"
          type="text"
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={inputClass(!!errors.name, dark)}
          {...register("name")}
        />
      </Field>

      <Field
        label="Email"
        htmlFor="email"
        required
        error={errors.email?.message}
        dark={dark}
      >
        <input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={inputClass(!!errors.email, dark)}
          {...register("email")}
        />
      </Field>

      <Field
        label="Phone or WhatsApp"
        htmlFor="phone"
        error={errors.phone?.message}
        dark={dark}
      >
        <input
          id="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          className={inputClass(!!errors.phone, dark)}
          {...register("phone")}
        />
      </Field>

      <Field
        label="Tour of interest"
        htmlFor="interest"
        error={errors.interest?.message}
        dark={dark}
      >
        <select
          id="interest"
          className={selectClass(!!errors.interest, dark)}
          {...register("interest")}
        >
          <option value="">Not sure yet</option>
          <option value="Private Umrah">Private Umrah</option>
          {tours.map((tour) => (
            <option key={tour.slug} value={tour.name}>
              {tour.shortName ?? tour.name}
            </option>
          ))}
          <option value="Somewhere else">Somewhere else</option>
        </select>
      </Field>

      <Field
        label="Your message"
        htmlFor="message"
        required
        className="sm:col-span-2"
        hint="Travel dates, how many are coming, and anything you would like us to know."
        error={errors.message?.message}
        dark={dark}
      >
        <textarea
          id="message"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : "message-hint"}
          className={textareaClass(!!errors.message, dark)}
          {...register("message")}
        />
      </Field>

      <div className="sm:col-span-2">
        {status === "error" && serverError && (
          <p
            role="alert"
            className="mb-4 rounded-md border border-red-600/30 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {serverError}
          </p>
        )}

        <Button
          type="submit"
          variant={dark ? "secondary" : "primary"}
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? "Sending…" : "Send inquiry"}
        </Button>

        <p className={cn("mt-4 text-xs", dark ? "text-white/50" : "text-ink-500")}>
          We use your details only to answer your inquiry. We never sell or share them.
        </p>
      </div>
    </form>
  );
}
