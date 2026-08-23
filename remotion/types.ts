export type PhraseVideoProps = {
  /** The Portuguese phrase being taught, e.g. "Bora resolver isso." */
  phrasePt: string;
  /** German translation of the phrase. */
  translationDe: string;
  /** Optional example sentence showing the phrase in context. */
  exampleSentence?: string;
  /** Final call-to-action text shown in the closing scene. */
  ctaText: string;
  /** Absolute URL (or staticFile path) to the background image/illustration. */
  imageUrl: string;
  /** Absolute URL (or staticFile path) to the narration/music MP3. */
  audioUrl: string;
};
