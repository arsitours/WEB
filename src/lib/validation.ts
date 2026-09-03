import { z } from "zod";

/** Shared by the client form and the server route, so they can never disagree. */
export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please tell us your name")
    .max(100, "That name is too long"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address")
    .email("That does not look like a valid email address")
    .max(200),
  phone: z
    .string()
    .trim()
    .max(40)
    .optional()
    .or(
      z.literal(""),
    ) /** Tour name, or "Private Umrah", or a free-text destination. */,
  interest: z.string().trim().max(120).optional().or(z.literal("")),
  travellers: z
    .string()
    .trim()
    .max(40)
    .optional()
    .or(z.literal("")) /** Free text, preferred dates, questions, anything else. */,
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more so we can help properly")
    .max(3000, "Please keep this under 3000 characters") /**
   * Honeypot. Real people never see this field, so anything in it is a bot.
   * Named innocuously because scrapers look for fields called "honeypot".
   *
   * Deliberately NOT constrained to an empty string here. If validation
   * rejected it, the response would tell the bot precisely which field gave it
   * away. Instead the value is allowed through and the route handler quietly
   * discards the submission with a normal success response.
   */,
  company: z.string().max(200).optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

/** Umrah inquiries collect a few extra, more specific details. */
export const umrahInquirySchema = inquirySchema.extend({
  travellers: z
    .string()
    .trim()
    .min(1, "Please tell us how many are travelling")
    .max(40),
  preferredDates: z.string().trim().max(120).optional().or(z.literal("")),
  nightsMakkah: z.string().trim().max(20).optional().or(z.literal("")),
  nightsMadinah: z.string().trim().max(20).optional().or(z.literal("")),
  mealPlan: z.enum(["breakfast", "full-board", "undecided"]).optional(),
  needsFlights: z.enum(["yes", "no", "undecided"]).optional(),
});

export type UmrahInquiryInput = z.infer<typeof umrahInquirySchema>;

export const enquirySchema = inquirySchema;
export type EnquiryInput = InquiryInput;

export const umrahEnquirySchema = umrahInquirySchema;
export type UmrahEnquiryInput = UmrahInquiryInput;
