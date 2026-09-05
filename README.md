# ARS I-Tours, website

The website for ARS I-Tours: halal group and private tours, and complete private
Umrah packages.

This guide is written for **whoever looks after the site day to day**, not for a
developer. Most routine changes, dates, prices, photos, brochures, contact
details, are a single line in a single file, and this explains exactly which.

---

## Contents

1. [Running the site on your own computer](#1-running-the-site-on-your-own-computer)
2. [Where everything lives](#2-where-everything-lives)
3. [How to change contact details](#3-how-to-change-contact-details)
4. [How to change tour dates and prices](#4-how-to-change-tour-dates-and-prices)
5. [How to add a new tour](#5-how-to-add-a-new-tour)
6. [How to add a gallery photo](#6-how-to-add-a-gallery-photo)
7. [How to add or replace a brochure PDF](#7-how-to-add-or-replace-a-brochure-pdf)
8. [Replacing the placeholder photographs](#8-replacing-the-placeholder-photographs)
9. [Turning on the forms](#9-turning-on-the-forms-important)
10. [Testimonials](#10-testimonials)
    10b. [Travel Guard and the footer credit](#10b-travel-guard-and-the-footer-credit)
11. [Before you go live, checklist](#11-before-you-go-live--checklist)
12. [Putting the site on the internet](#12-putting-the-site-on-the-internet)
13. [Notes for developers](#13-notes-for-developers)

---

## 1. Running the site on your own computer

You need [Node.js](https://nodejs.org) version 20 or newer, installed once.

Open a terminal in this folder and run:

```bash
npm install     # only needed the first time
npm run dev
```

Then open **http://localhost:3000** in your browser. Leave the terminal window
open while you work. Any file you save updates the page automatically.

To stop it, press `Ctrl + C` in the terminal.

---

## 2. Where everything lives

Almost everything you will ever need to change is in **`src/data/`**. You do not
need to touch anything else.

| File                       | What it controls                                        |
| -------------------------- | ------------------------------------------------------- |
| `src/data/siteConfig.ts`   | Phone, WhatsApp, email, address, contact name, menus    |
| `src/data/tours.ts`        | Every tour, dates, prices, itineraries, what's included |
| `src/data/umrah.ts`        | Everything on the Private Umrah page                    |
| `src/data/gallery.ts`      | The photo gallery                                       |
| `src/data/brochures.ts`    | Downloadable brochure PDFs                              |
| `src/data/faqs.ts`         | The FAQ page                                            |
| `src/data/testimonials.ts` | Traveller reviews                                       |

Photographs live in **`public/images/`** and PDFs in **`public/guides/`**.

> **A note on punctuation.** In these files, text sits between quote marks like
> `"this"`. Keep the quote marks and the comma at the end of the line. If you
> need an apostrophe inside the text, that is fine, just don't delete the
> surrounding quotes.

---

## 3. How to change contact details

Open **`src/data/siteConfig.ts`** and edit the `contact` section:

```ts
contact: {
  person: "Abdul Rub Syed (Shameem)", phoneRaw: "+18475141744", // digits only, for tap-to-call and WhatsApp
  phone: "+1 (847) 514-1744", // how it is displayed on the page
  email: "info@arsitours.com"...
}
```

Change it here and it updates **everywhere**, the header, the footer, the
contact page, every WhatsApp button, and the business information search engines
read.

`phoneRaw` and `phone` must both be updated if the number changes. `phoneRaw`
has no spaces or brackets; it is what actually dials.

### Your Google Business Profile

The same file holds the link to your Google listing:

```ts
googleBusiness: {
  url: "https://share.google/eX5lZCIo2HFald2xW", // rating: 5.0, // reviewCount: 0,
},
```

This one link drives three things: the "Open in Google Maps" link beside your
address, the "Find us on Google" card lower down the contact page, and the
"Find us on Google" link in the footer. It is also published in the site's
structured data, which is what tells Google that this website and that business
listing are the same company, worth having for local search.

**The rating and review count are switched off on purpose.** We could not read
them from your profile, and we will not publish a rating we have not verified.
If you would like your star rating shown on the site, tell us the current figures
(or uncomment those two lines and fill them in) and keep them up to date.

---

## 4. How to change tour dates and prices

Open **`src/data/tours.ts`** and find the tour. Each one begins with its name in
a comment, like `/* 11. Egypt */`.

**To change the dates:**

```ts
dateLabel: "02 to 10 Nov 2026", // what visitors see
startDate: "2026-11-02", // used for sorting and the month filter
endDate: "2026-11-10",
```

`dateLabel` is free text. `startDate` and `endDate` must stay in
`YYYY-MM-DD` form, that is what makes the "Departing in October" filter work.

**To change the price:**

```ts
pricing: {
  perPersonUSD: 2343, // no dollar sign, no comma
  singleSupplementUSD: 960,
},
```

If a price is not confirmed yet, remove those two lines and use a note instead:

```ts
pricing: {
  note: "Pricing for this departure is confirmed on request.",
},
```

The page then shows the note instead of a price, and the tour card says
"Price on request".

---

## 5. How to add a new tour

In **`src/data/tours.ts`**, copy an existing tour from its opening `{` to its
closing `},`, paste it at the end of the list, and change:

- **`slug`**, this becomes the web address. `"jordan-jerusalem"` gives
  `arsitours.com/tours/jordan-jerusalem`. Lower case, words joined by hyphens, no spaces.
- **`name`**, **`summary`**, **`overview`**, the wording.
- **`heroImage`**, put the photo in `public/images/destinations/` and point to
  it (see [section 8](#8-replacing-the-placeholder-photographs) for sizes).
- **`itinerary`**, the day-by-day plan.

Then save. The tour appears automatically on the tours page, in the filters, in
the inquiry form's dropdown, and in the sitemap that search engines read. There
is no second place to register it.

**Important:** if the itinerary is not confirmed, leave
`itineraryIsPlaceholder: true`. The page then displays a visible notice saying
the plan is indicative. Only set it to `false` once the itinerary is final, this
is what stops an unconfirmed plan being published as fact by accident.

Set `featured: true` to include it on the homepage.

---

## 6. How to add a gallery photo

Two steps.

1. Put the image file in **`public/gallery/`** (or use one already in
   `public/images/`).
2. Add one block to **`src/data/gallery.ts`**:

```ts
{
  src: "/gallery/my-new-photo.webp", alt: "A short description of what is in the photo", destination: "Egypt", // becomes a filter button
  caption: "The Giza plateau", // optional, shown under the photo
  width: 1600, height: 1067,
},
```

`width` and `height` must be the **real pixel size** of the file. They reserve
the right amount of space while the photo loads, which stops the page jumping
about. You can find them by right-clicking the file and choosing Properties (or
Get Info on a Mac).

`alt` is read aloud to blind visitors and is used by search engines. Describe
what is actually in the photo.

---

## 6b. How to add a YouTube short

The "Moments from our tours" section on the homepage plays short vertical videos
straight from your YouTube channel.

To add one, open **`src/data/shorts.ts`** and add a block:

```ts
{
  id: "DWCTQcxbY6Y",
  title: "A moment from one of our recent tours",
},
```

The `id` is the code at the end of the YouTube address. For
`https://youtube.com/shorts/DWCTQcxbY6Y` the id is `DWCTQcxbY6Y`. The thumbnail
and the player are both worked out from it, so there is nothing else to fill in.

`title` is read aloud to blind visitors, so describe what is actually in the clip.

Nothing is loaded from YouTube until a visitor presses play. Until then the card
is just a poster image, which keeps the page fast and means YouTube cannot set
cookies for people who never watch anything.

## 7. How to add or replace a brochure PDF

1. Put the PDF in **`public/guides/`** using exactly the filename listed in
   `src/data/brochures.ts`, for example:
   `public/guides/ars-itours-egypt-2026.pdf`
2. In **`src/data/brochures.ts`**, change that entry's `available` to `true`:

```ts
{
  slug: "egypt-2026", file: "/guides/ars-itours-egypt-2026.pdf", available: true, // ← was false
  fileSize: "1.8 MB", pageCount: 4...
}
```

The download button switches on by itself, on the brochures page **and** on the
matching tour page.

While `available` is `false`, visitors see a "Request by WhatsApp" button
instead, so there is never a broken download link.

---

## 8. Replacing the placeholder photographs

Two destinations currently use a generated navy placeholder that reads
**"PHOTOGRAPH NEEDED"**. They are deliberately obvious, and they are pushed to
the end of the homepage row so the site does not open on them.

| Replace this file                                | With a photograph of |
| ------------------------------------------------ | -------------------- |
| `public/images/destinations/spain-portugal.webp` | Spain or Portugal    |
| `public/images/destinations/dubai-uae.webp`      | Dubai or the UAE     |

**What each photo needs:**

- **Landscape**, roughly 3 wide by 2 tall
- **At least 1600 pixels wide** (2400 is better for the large banners)
- `.webp` or `.jpg`, if you use `.jpg`, change the file extension in
  `src/data/tours.ts` to match

After replacing a photo, open `src/data/tours.ts`, find that tour, and **delete
the line** `heroImageIsPlaceholder: true,`. That returns it to its normal
position in the homepage order.

> One existing photo is also worth replacing when you can: the Makkah image
> (`public/images/umrah/makkah.webp`) is only 1000 pixels wide, so it looks a
> little soft as a full-width banner on large screens. A wider version would
> sharpen the Umrah page considerably. The Bosnia image is very short and wide,
> so it crops tightly in the tour cards.

---

## 9. Turning on the forms (**important**)

**The inquiry forms do not record or email anything yet.** They accept a
submission and show the visitor a proper confirmation, and the details are
written to the server log, but nothing reaches you until this is set up.

The forms are wired to a **Google Sheet** through **Google Apps Script**. Once
set up, when someone submits a form:

1. a row is added to your Google Sheet (a separate tab for each of the two forms),
2. you get an email with the details,
3. the visitor gets a thank-you email.

The complete walkthrough, including the script to copy and paste, is in its own
file so you can follow it on its own screen:

> ### → **[GOOGLE-SHEETS-SETUP.md](GOOGLE-SHEETS-SETUP.md)**

It takes about 20 minutes and needs no coding knowledge. Please do it before
launch.

## 10. Testimonials

`src/data/testimonials.ts` holds six real reviews from your Google Business
Profile. They are marked `isPlaceholder: false`, so they publish to the live
site.

Several are shown truncated on Google itself, ending in "…". They are
reproduced exactly as supplied, so nothing is put into a reviewer's mouth that
they did not write.

To add another review, copy a block and fill it in. **Only ever paste a review
someone actually left.** If you want to draft example wording first, set
`isPlaceholder: true` on it and it stays hidden from the published site.

## 10b. Travel Guard and the footer credit

Both live in `src/data/siteConfig.ts`.

**Travel Guard.** The `travelGuard` link drives the button in the header, the
button in the mobile menu, and the buttons on the `/travel-guard` page. Change
it in one place and all of them follow:

```ts
travelGuard: "https://partners.travelguard.com/buy?pcode=&ta_arc=334222&...",
```

**Footer credit.** The small line at the bottom of every page:

```ts
webServices: {
  email: "techside94@gmail.com",
  line: "Need a website like this one?",
},
```

Clicking it opens the visitor's email app addressed to that address. Change the
wording or the address here, or delete the `webServices` block and the matching
link in `src/components/layout/Footer.tsx` to remove it entirely.

## 11. Before you go live, checklist

- [ ] Set up the Google Sheet and forms ([GOOGLE-SHEETS-SETUP.md](GOOGLE-SHEETS-SETUP.md)) and send a test
- [ ] Replace the two placeholder photographs ([section 8](#8-replacing-the-placeholder-photographs))
- [ ] Replace the placeholder testimonials, or accept that the section stays hidden ([section 10](#10-publishing-testimonials))
- [ ] Upload the five brochure PDFs and set `available: true` ([section 7](#7-how-to-add-or-replace-a-brochure-pdf))
- [ ] Confirm the itineraries marked `itineraryIsPlaceholder: true`, or leave the notice showing
- [ ] **Have a lawyer review `/privacy-policy` and `/terms-conditions`**, these are
      drafted to match how the site actually works, but they are not legal advice
- [ ] Fill in the cancellation and refund schedule on the terms page, which is
      currently marked as needing your figures
- [ ] Check the tour prices and dates against your current brochures

---

## 12. Putting the site on the internet

The site is built for [Vercel](https://vercel.com), which has a free tier.

1. Push this folder to a GitHub repository.
2. In Vercel, choose _Add New → Project_ and select that repository.
3. Vercel detects Next.js automatically, no settings to change.
4. Add the two environment variables from [GOOGLE-SHEETS-SETUP.md](GOOGLE-SHEETS-SETUP.md).
5. Point `arsitours.com` at Vercel using the DNS records it shows you.

After that, every change you push to GitHub publishes itself.

Old addresses from the previous Squarespace site (`/jordanjerusalem`,
`/spain-morocco`, `/contact-us` and the rest) already redirect to the new pages,
so existing links and search results will not break.

---

## 13. Notes for developers

**Stack.** Next.js 16 (App Router) · React 19 · TypeScript strict ·
Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis · react-hook-form + zod.
Static generation throughout; no database.

> The original brief specified Framer Motion for component-level interaction.
> It is not used. Scroll reveals, the mobile menu, accordions, the itinerary
> panels, the gallery lightbox and the filter grid are all plain CSS
> transitions driven by React state and IntersectionObserver. This removes a
> dependency, and, more importantly, it means none of these components can
> leave content mounted but invisible if an animation fails to run. GSAP is
> retained for the genuinely scroll-driven work (the pinned tour rail, the
> itinerary line draw, parallax, the years counter).

**Design tokens** are defined once in `src/app/globals.css` under `@theme`.
Components must never hard-code a hex value.

> Tailwind v4 uses CSS-based configuration, so there is no `tailwind.config.ts`
> , the tokens live in `globals.css`. This differs from the original brief,
> which specified the v3 file-based approach.

**Colour and text.** `gold-700` is the only gold permitted for text; the lighter
golds fall below 4.5:1 on cream and white and are reserved for rules, icons and
borders. Contrast ratios were verified across every foreground/background pair
in use.

**Motion.** `prefers-reduced-motion` is honoured throughout: Lenis does not
initialise, every GSAP timeline bails out, and reveals show immediately. All
GSAP work is inside `gsap.context()` and reverted on unmount.

**Animation must never hide content.** Two rules enforce this:

- The hidden half of a scroll reveal lives behind `html[data-js]`, which an
  inline script in the root layout sets before paint. If scripting never runs, nothing is ever hidden.
- `Reveal` also carries a 3-second failsafe timer. If IntersectionObserver is
  unavailable or an observer never fires, the content is shown anyway.

Collapsible panels (FAQ answers, itinerary days) set `grid-template-rows`
between `0fr` and `1fr` for an exact content height with no JS measurement. The
height is deliberately **not** transitioned: interpolating `grid-template-rows`
proved unreliable, and a panel stuck at zero height hides the very thing the
visitor clicked to read.

**Careful with Tailwind class conflicts.** Two live examples, both commented in
place: `collapse` is a Tailwind utility (`visibility: collapse`), so the
disclosure class is named `.disclosure`; and `hidden sm:inline-flex` does not
hide a `Button`, because its base styles set `inline-flex` and Tailwind emits
`.inline-flex` after `.hidden`, use `max-sm:hidden` instead.

**Lenis owns the scroll position**, so `window.scrollTo()` has no effect. In
development the instance is exposed as `window.lenis` for debugging
(`window.lenis.scrollTo(1200)`).

**Commands.**

```bash
npm run dev     # development server
npm run build   # production build
npm run lint    # eslint
npx tsc --noEmit  # typecheck
```

`scripts/generate-placeholders.mjs` regenerates the placeholder artwork and the
favicon set. It only needs re-running if the brand colours change.
 
test access
