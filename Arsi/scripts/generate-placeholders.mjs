/**
 * Generates the brand favicon set and clearly-marked placeholder photography
 * for destination slots the client has not yet supplied images for.
 *
 * Run with:  node scripts/generate-placeholders.mjs
 *
 * Every file it writes is safe to overwrite with a real photograph, see
 * README.md ("Replacing the placeholder photos") for the required sizes.
 */
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";

const NAVY = "#0A2452";
const NAVY_DEEP = "#06183A";
const GOLD = "#C8A44D";

/* ------------------------------------------------------------------ */
/* Destination placeholders                                            */
/* ------------------------------------------------------------------ */

const W = 1600;
const H = 1067; // 3:2, matches the real photography

/** SVG is XML, names like "Denmark & Norway" must be escaped. */
const xml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Placeholder photo: deep navy field, gold hairline frame, destination name. */
function placeholderSvg(title, subtitle) {
  const lines = title.split("\n").map(xml);
  const startY = H / 2 - (lines.length - 1) * 42 - 10;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0%" stop-color="${NAVY}"/>
      <stop offset="100%" stop-color="${NAVY_DEEP}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect x="48" y="48" width="${W - 96}" height="${H - 96}" fill="none"
        stroke="${GOLD}" stroke-width="1.5" opacity="0.55"/>
  ${lines
    .map(
      (line, i) =>
        `<text x="${W / 2}" y="${startY + i * 84}" text-anchor="middle"
           font-family="Georgia, 'Times New Roman', serif" font-size="72"
           fill="#FFFFFF" letter-spacing="1">${line}</text>`,
    )
    .join("\n  ")}
  <line x1="${W / 2 - 40}" y1="${startY + lines.length * 84 - 6}"
        x2="${W / 2 + 40}" y2="${startY + lines.length * 84 - 6}"
        stroke="${GOLD}" stroke-width="2"/>
  <text x="${W / 2}" y="${startY + lines.length * 84 + 56}" text-anchor="middle"
        font-family="Helvetica, Arial, sans-serif" font-size="24"
        fill="${GOLD}" letter-spacing="3">${xml(subtitle)}</text>
</svg>`;
}

const destinations = [
  ["destinations/spain-portugal", "Spain & Portugal", "PHOTOGRAPH NEEDED"],
  ["destinations/dubai-uae", "Dubai & UAE", "PHOTOGRAPH NEEDED"],
];

/* ------------------------------------------------------------------ */
/* Favicon / app icons                                                 */
/* ------------------------------------------------------------------ */

/**
 * The logo is a wordmark, which is illegible below ~64px. The icon reduces it
 * to its essentials: the navy tile, the gold keyline, and a serif "A".
 */
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="96" fill="${NAVY}"/>
  <rect x="34" y="34" width="444" height="444" rx="66" fill="none"
        stroke="${GOLD}" stroke-width="10" opacity="0.85"/>
  <text x="256" y="330" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif" font-size="270"
        fill="#FFFFFF">A</text>
  <rect x="176" y="372" width="160" height="12" rx="6" fill="${GOLD}"/>
</svg>`;

async function main() {
  await mkdir("public/images/destinations", { recursive: true });
  await mkdir("public/images/umrah", { recursive: true });
  await mkdir("src/app", { recursive: true });

  for (const [slug, title, subtitle] of destinations) {
    const out = `public/images/${slug}.webp`;
    await sharp(Buffer.from(placeholderSvg(title, subtitle)))
      .webp({ quality: 82 })
      .toFile(out);
    console.log("placeholder →", out);
  }

  // Scalable icon, used by modern browsers.
  await writeFile("src/app/icon.svg", iconSvg);
  console.log("icon        → src/app/icon.svg");

  // Raster fallbacks.
  await sharp(Buffer.from(iconSvg))
    .resize(180, 180)
    .png()
    .toFile("src/app/apple-icon.png");
  console.log("icon        → src/app/apple-icon.png");

  await sharp(Buffer.from(iconSvg))
    .resize(512, 512)
    .png()
    .toFile("public/icon-512.png");
  await sharp(Buffer.from(iconSvg))
    .resize(192, 192)
    .png()
    .toFile("public/icon-192.png");
  console.log("icon        → public/icon-{192,512}.png");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
