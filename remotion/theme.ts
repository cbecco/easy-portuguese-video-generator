/**
 * Central theme file for the video template.
 *
 * Everything visual that should be easy to tweak later — brand colors,
 * fonts, video dimensions/timing — lives here in one place. Nothing else
 * in the `remotion/` folder should hardcode a color or a font name; import
 * from here instead.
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

  // Warm accent yellow used sparingly on the site for small pill badges
  brandYellow: "#F5D949",

  // Near-black used for headline text on the site
  ink: "#141414",

  // Secondary gray text
  slate: "#6B7280",

  // Warm off-white background family from the site
  cream: "#F7F7F3",
  creamWarm: "#FBF6E8",

  // Pure white, used for text over the image/dark scrim
  white: "#FFFFFF",
  whiteSoft: "rgba(255,255,255,0.86)",

  // Dark scrim gradient drawn over the uploaded photo so text stays
  // legible without needing a black/gold "premium dark" identity — the
  // scrim is neutral charcoal, not tinted.
  scrimTop: "rgba(10,12,10,0)",
  scrimBottom: "rgba(10,12,10,0.82)",
} as const;

export const fonts = {
  // Approximation of the rounded-geometric headline font on the site.
  // Loaded from Google Fonts in remotion/fonts.ts.
  heading: "Poppins",
  // Clean, neutral body/caption font.
  body: "Inter",
} as const;

export const video = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 600, // 20s at 30fps
} as const;

export const layout = {
  // Horizontal safe margin so text never touches the edge (also keeps
  // content clear of Instagram/TikTok UI chrome on top and bottom).
  safeMarginX: 88,
  safeMarginTop: 140,
  safeMarginBottom: 160,
} as const;
