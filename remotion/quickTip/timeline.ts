/**
 * Timeline for "Dica rápida" — a short 15s, 3-beat sequence at 30fps.
 *
 * 0–3.5s   hook ("Você sabia?")
 * 3.5–11s  the tip + optional explanation
 * 11–15s   CTA
 */

export const DURATION_IN_FRAMES = 450; // 15s at 30fps

export const SCENE_BOUNDARIES: readonly number[] = [0, 105, 330, 450];

export const hookScene = {
  enterAt: 6,
  exitStart: 90,
  exitEnd: 106,
};

export const tipScene = {
  enterAt: 96,
  exitStart: 314,
  exitEnd: 330,
};

export const ctaScene = {
  enterAt: 324,
  // Holds to the end of the video — no exit.
};
