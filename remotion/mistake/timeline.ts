/**
 * Timeline for "Erro comum / correção" — a 16s, 3-beat sequence at 30fps.
 *
 * 0–4.5s   the wrong phrase, alone, with a "this is wrong" kicker
 * 4–10s    wrong (struck through) and correct shown together, for contrast
 * 10–16s   CTA, with the optional explanation just above it
 */

export const DURATION_IN_FRAMES = 480; // 16s at 30fps

export const SCENE_BOUNDARIES: readonly number[] = [0, 130, 300, 480];

export const wrongScene = {
  enterAt: 6,
  exitStart: 114,
  exitEnd: 130,
};

export const contrastScene = {
  enterAt: 120,
  exitStart: 284,
  exitEnd: 300,
};

export const ctaScene = {
  enterAt: 294,
  // Holds to the end of the video — no exit.
};
