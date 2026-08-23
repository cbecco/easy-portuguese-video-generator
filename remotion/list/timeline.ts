/**
 * Timeline for "Lista/comparação" — the only template whose total length
 * depends on user input (3 to 5 items), at 30fps. Every function here is
 * pure (no React), so it's reused identically by:
 *  - the composition itself (remotion/list/index.tsx)
 *  - Root.tsx's calculateMetadata (drives server-side rendering)
 *  - the client-side Player preview (app/page.tsx)
 *
 * 0–3s          intro title
 * 3s + n*3.5s   one item per slot, revealed in sequence
 * final 3s      CTA
 */

export const INTRO_DURATION = 90; // 3s
export const ITEM_DURATION = 105; // 3.5s per item
export const CTA_DURATION = 90; // 3s

export const MIN_ITEMS = 3;
export const MAX_ITEMS = 5;

const clampItemCount = (itemCount: number) =>
  Math.min(MAX_ITEMS, Math.max(MIN_ITEMS, itemCount));

export const computeDurationInFrames = (itemCount: number) => {
  const n = clampItemCount(itemCount);
  return INTRO_DURATION + n * ITEM_DURATION + CTA_DURATION;
};

export const introScene = {
  enterAt: 6,
  exitStart: INTRO_DURATION - 14,
  exitEnd: INTRO_DURATION + 2,
};

/** Enter/exit frames for the item at `index` (0-based). */
export const itemWindow = (index: number) => {
  const start = INTRO_DURATION + index * ITEM_DURATION;
  return {
    enterAt: start + 6,
    exitStart: start + ITEM_DURATION - 14,
    exitEnd: start + ITEM_DURATION + 2,
  };
};

export const ctaEnterAt = (itemCount: number) =>
  computeDurationInFrames(itemCount) - CTA_DURATION + 10;

/** Frame where each new beat starts — used to pulse the image card. */
export const sceneBoundaries = (itemCount: number): number[] => {
  const n = clampItemCount(itemCount);
  const boundaries = [INTRO_DURATION];
  for (let i = 1; i < n; i++) boundaries.push(INTRO_DURATION + i * ITEM_DURATION);
  boundaries.push(INTRO_DURATION + n * ITEM_DURATION);
  return boundaries;
};
