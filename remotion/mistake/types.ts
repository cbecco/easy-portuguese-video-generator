export type MistakeVideoProps = {
  /** 0–4.5s the common mistake, shown alone first. */
  wrongText: string;
  /** 4–10s shown together with wrongText (struck through) for contrast. */
  correctText: string;
  /** Optional short line of context, shown above the CTA. */
  explanationText?: string;
  /** 10–16s closing call-to-action. */
  ctaText: string;
  imageUrl: string;
  audioUrl: string;
};
