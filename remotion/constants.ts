// Kept in its own file (no React/JSX) so server-only code — like the
// render API route — can import the composition id without pulling in the
// whole React component tree from PhraseVideo.tsx.
export const compositionId = "PhraseVideo";
