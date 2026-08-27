/**
 * Central timeline for the "Diálogo didático" template's 20s sequence, at
 * 30fps. Every scene component reads its enter/exit frames from here —
 * change the pacing in one place.
 *
 * 0–3s   hook (German)
 * 3–7s   main expression + translation
 * 7–14s  mini dialogue (Speaker A, then Speaker B)
 * 14–17s callback — main expression repeated alone
 * 17–20s CTA
 *
 * Consecutive scenes overlap by ~10–16 frames (their exit/enter windows
 * intersect) so one beat crossfades into the next instead of hard-cutting
 * — this is also what drives the small "pulse" on the image card at each
 * boundary.
 */

export const DURATION_IN_FRAMES = 600; // 20s at 30fps

export const SCENE_BOUNDARIES: readonly number[] = [0, 90, 210, 420, 510, 600];

export const hookScene = {
  enterAt: 6,
  exitStart: 76,
  exitEnd: 92,
};

export const mainExpressionScene = {
  enterAt: 82,
  exitStart: 196,
  exitEnd: 212,
};

export const dialogueScene = {
  groupEnterAt: 204,
  speakerAEnterAt: 216, // ~7.2s
  speakerBEnterAt: 318, // ~10.6s
  exitStart: 404,
  exitEnd: 420,
};

export const callbackScene = {
  enterAt: 414,
  exitStart: 494,
  exitEnd: 510,
};

export const ctaScene = {
  enterAt: 504,
  // Holds to the end of the video — no exit.
};
