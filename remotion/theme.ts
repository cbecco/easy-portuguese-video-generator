/**
 * Central theme file for the video template.
 *
 * Everything visual that should be easy to tweak later — brand colors,
 * fonts, video dimensions/timing, layout proportions — lives here in one
 * place. Nothing else in the `remotion/` folder should hardcode a color,
 * font name, or layout number; import from here instead.
 *
 * The palette below is an approximation of the easyportuguese.com brand
 * (extracted from a screenshot, not the real design tokens/hex codes), kept
 * deliberately close to the site rather than inventing a new dark/gold
 * identity. Swap the hex values once you have the real brand kit.
 */

export const colors = {
  // Core brand green (buttons, "Brazilian" highlight, accents on the site)
  brandGreen: "#1B9E4B",
  brandGreenDark: "#146B36",
  // Very light green, used as Speaker B's bubble tint isn't needed —
  // Speaker B uses brandGreen directly (white text on it).

  // Warm accent yellow used sparingly on the site for small pill badges
  brandYellow: "#F5D949",

  // Near-black used for headline text on the site
  ink: "#141414",

  // Secondary gray text
  slate: "#6B7280",

  // Warm off-white background family from the site
  cream: "#F7F7F3",
  creamWarm: "#FBF6E8",

  // Pure white — Speaker A's chat bubble fill
  white: "#FFFFFF",

  // Hairline borders (bubble outlines, dividers)
  border: "#E7E5DF",

  // Very subtle bottom vignette inside the image card — cosmetic depth
  // only, never relied on for text legibility (no text ever sits on the
  // image).
  imageVignette: "rgba(10,12,10,0.28)",

  // Muted, premium-toned red/green pair for the "common mistake" template's
  // wrong-vs-correct contrast. Deliberately not a neon/alarm red.
  errorRed: "#B23B2E",
  successGreen: "#1B9E4B", // same as brandGreen, named for semantic clarity
} as const;

export const fonts = {
  // Approximation of the rounded-geometric headline font on the site.
  // Loaded from Google Fonts in remotion/fonts.ts.
  heading: "Poppins",
  // Clean, neutral body/caption font.
  body: "Inter",
} as const;

// Shared across every template — all are vertical 9:16 at 30fps. Each
// template's own timeline.ts owns its total durationInFrames, since that
// varies per template (and, for the list template, per number of items).
export const video = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

export const layout = {
  // Horizontal safe margin so text never touches the edge.
  safeMarginX: 84,

  // The frame is split in two, top to bottom:
  //  - a "text zone" (0 -> imageCardTop) that is ALWAYS a clean, flat
  //    background — every scene's text lives only in here, so it can
  //    never cover a face or detail in the uploaded image.
  //  - an "image card" pinned to the bottom, holding the uploaded photo/
  //    illustration in a rounded card, never touched by text.
  brandMarkTop: 96,
  textZoneTop: 210, // below the brand mark
  imageCardTop: 1120, // ~58% of 1920 is text zone, ~42% is the image
  imageCardRadius: 44,
} as const;
