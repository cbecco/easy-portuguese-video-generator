export type QuickTipVideoProps = {
  /** 0–3.5s hook, e.g. "Você sabia?" */
  hookText: string;
  /** 3.5–11s the tip/fact itself. */
  tipText: string;
  /** Optional smaller line adding context under the tip. */
  explanationText?: string;
  /** 11–15s closing call-to-action. */
  ctaText: string;
  imageUrl: string;
  audioUrl: string;
};
