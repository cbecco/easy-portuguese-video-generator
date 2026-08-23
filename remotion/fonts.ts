import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

// Loaded once and reused by every component. Remotion bundles these fonts
// into the render, so they show up identically in preview and in the final
// MP4 (no flash-of-fallback-font).
const poppins = loadPoppins("normal", {
  weights: ["500", "600", "700"],
});

const inter = loadInter("normal", {
  weights: ["400", "500", "600"],
});

export const headingFontFamily = poppins.fontFamily;
export const bodyFontFamily = inter.fontFamily;

export const waitForFonts = async () => {
  await Promise.all([poppins.waitUntilDone(), inter.waitUntilDone()]);
};
