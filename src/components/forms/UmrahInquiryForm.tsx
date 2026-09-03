"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Field, inputClass, selectClass, textareaClass } from "@/components/ui/Field";
import { CheckIcon } from "@/components/ui/Icons";
import { umrahInquirySchema, type UmrahInquiryInput } from "@/lib/validation";

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Umrah inquiries need more specific detail than a general tour inquiry, so
 * this form collects nights in each city, meal plan and whether flights are
 * needed, which is most of what we would otherwise ask for by email.
 */
export function UmrahInquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UmrahInquiryInput>({
    resolver: zodResolver(umrahInquirySchema),
    defaultValues: {
      interest: "Private Umrah",
      mealPlan: "undecided",
      needsFlights: "undecided",
    },
  });

  async function onSubmit(values: UmrahInquiryInput) {
    setStatus("submitting");
    setServerError(null);

    // Fold the Umrah-specific answers into the message so they arrive together.
    const details = [
      `Travellers: ${values.travellers}`,
      values.preferredDates && `Preferred dates: ${values.preferredDates}`,
      values.nightsMakkah && `Nights in Makkah: ${values.nightsMakkah}`,
      values.nightsMadinah && `Nights in Madinah: ${values.nightsMadinah}`,
      values.mealPlan && `Meal plan: ${values.mealPlan}`,
      values.needsFlights && `Flights needed: ${values.needsFlights}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone,
          formType: "umrah",
          interest: "Private Umrah",
          travellers: values.travellers,
          // Sent separately as well, so the sheet gets its own column for them.
          details,
          message: `${details}\n\n${values.message}`,
        }),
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
        role="status"
        className="rounded-xl border border-green-700/25 bg-green-100 p-8 text-center"
      >
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-green-700">
          <CheckIcon className="size-6 text-white" />
        </span>
        <h3 className="mt-5 text-2xl">Jazakum Allah khair, we have your inquiry</h3>
        <p className="measure mx-auto mt-3 text-ink-600">
          We will come back to you personally with hotel options and a full costing,
          usually within one business day.
        </p>
        <Button
          onClick={() => setStatus("idle")}
          variant="outline"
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
      className="grid gap-5 sm:grid-cols-2"
    >
      <div aria-hidden="true" className="hidden">
        <label htmlFor="u-company">Company</label>
        <input id="u-company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Field label="Your name" htmlFor="u-name" required error={errors.name?.message}>
        <input
          id="u-name"
          type="text"
          autoComplete="name"
          aria-invalid={!!errors.name}
          className={inputClass(!!errors.name)}
          {...register("name")}
        />
      </Field>

      <Field label="Email" htmlFor="u-email" required error={errors.email?.message}>
        <input
          id="u-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          className={inputClass(!!errors.email)}
          {...register("email")}
        />
      </Field>

      <Field label="Phone or WhatsApp" htmlFor="u-phone" error={errors.phone?.message}>
        <input
          id="u-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          className={inputClass(!!errors.phone)}
          {...register("phone")}
        />
      </Field>

      <Field
        label="How many travelling"
        htmlFor="u-travellers"
        required
        error={errors.travellers?.message}
      >
        <input
          id="u-travellers"
          type="text"
          inputMode="numeric"
          placeholder="e.g. 2 adults and 1 child"
          aria-invalid={!!errors.travellers}
          className={inputClass(!!errors.travellers)}
          {...register("travellers")}
        />
      </Field>

      <Field
        label="Preferred dates"
        htmlFor="u-dates"
        hint="Approximate is fine."
        error={errors.preferredDates?.message}
      >
        <input
          id="u-dates"
          type="text"
          placeholder="e.g. second half of Ramadan, or March 2027"
          className={inputClass(!!errors.preferredDates)}
          {...register("preferredDates")}
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field
          label="Nights in Makkah"
          htmlFor="u-makkah"
          error={errors.nightsMakkah?.message}
        >
          <input
            id="u-makkah"
            type="text"
            inputMode="numeric"
            className={inputClass(!!errors.nightsMakkah)}
            {...register("nightsMakkah")}
          />
        </Field>
        <Field
          label="Nights in Madinah"
          htmlFor="u-madinah"
          error={errors.nightsMadinah?.message}
        >
          <input
            id="u-madinah"
            type="text"
            inputMode="numeric"
            className={inputClass(!!errors.nightsMadinah)}
            {...register("nightsMadinah")}
          />
        </Field>
      </div>

      <Field label="Meal plan" htmlFor="u-meals">
        <select id="u-meals" className={selectClass()} {...register("mealPlan")}>
          <option value="undecided">Not decided yet</option>
          <option value="breakfast">Breakfast only</option>
          <option value="full-board">Full board</option>
        </select>
      </Field>

      <Field label="Do you need flights?" htmlFor="u-flights">
        <select id="u-flights" className={selectClass()} {...register("needsFlights")}>
          <option value="undecided">Not sure yet</option>
          <option value="yes">Yes, please quote flights</option>
          <option value="no">No, we will arrange our own</option>
        </select>
      </Field>

      <Field
        label="Anything else we should know"
        htmlFor="u-message"
        required
        className="sm:col-span-2"
        hint="Departure city, mobility needs, whether anyone is travelling for the first time, anything that helps us arrange it properly."
        error={errors.message?.message}
      >
        <textarea
          id="u-message"
          rows={5}
          aria-invalid={!!errors.message}
          className={textareaClass(!!errors.message)}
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
          variant="secondary"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? "Sending…" : "Send Umrah inquiry"}
        </Button>
        <p className="mt-4 text-xs text-ink-500">
          We use your details only to answer your inquiry. We never sell or share them.
        </p>
      </div>
    </form>
  );
}
