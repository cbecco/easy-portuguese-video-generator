export type PhraseVideoProps = {
  /** 0–3s hook, in German, e.g. "Du hast deinen Namen gesagt. Und jetzt?" */
  hookDe: string;
  /** 3–7s main expression being taught, in Portuguese, e.g. "E você?" */
  mainExpressionPt: string;
  /** Translation of the main expression, in German, e.g. "Und du?" */
  mainExpressionDe: string;
  /** 7–14s dialogue, Speaker A's line, e.g. "Eu me chamo Anna. E você?" */
  speakerALine: string;
  /** 7–14s dialogue, Speaker B's line, e.g. "Eu sou o Lukas." */
  speakerBLine: string;
  /** 17–20s closing call-to-action text. */
  ctaText: string;
  /** Absolute URL (or staticFile path) to the illustration/photo. */
  imageUrl: string;
  /** Absolute URL (or staticFile path) to the narration/audio track. */
  audioUrl: string;
};
