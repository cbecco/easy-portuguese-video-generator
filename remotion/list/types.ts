export type ListItem = {
  phrasePt: string;
  translationDe: string;
};

export type ListVideoProps = {
  /** Opening title, e.g. "3 formas de dizer 'oi' em português". */
  introTitle: string;
  /** 3 to 5 items, revealed one at a time. */
  items: ListItem[];
  ctaText: string;
  imageUrl: string;
  audioUrl: string;
};
