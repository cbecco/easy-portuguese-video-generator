import React from "react";
import { AbsoluteFill, Audio, interpolate, useCurrentFrame } from "remotion";
import { layout, video } from "./theme";
import { BackgroundImage } from "./components/BackgroundImage";
import { AnimatedBrandMark } from "./components/BrandMark";
import { PhraseBlock } from "./components/PhraseBlock";
import { CtaScene } from "./components/CtaScene";
import type { PhraseVideoProps } from "./types";
export { compositionId } from "./constants";

// Timeline (30fps, 600 frames total = 20s):
//   0        the phrase block starts entering, image Ken Burns begins
//   14-110   phrase / translation / example sentence enter in sequence
//   440-520  scrim deepens for the closing CTA
//   460-500  phrase block fades/slides out
//   480+     CTA fades/slides in over the darkened image, holds to the end
const PHRASE_EXIT_START = 460;
const PHRASE_EXIT_END = 500;
const CTA_ENTER_AT = 480;
const SCRIM_BOOST_START = 440;
const SCRIM_BOOST_END = 520;

export const PhraseVideo: React.FC<PhraseVideoProps> = ({
  phrasePt,
  translationDe,
  exampleSentence,
  ctaText,
  imageUrl,
  audioUrl,
}) => {
  const frame = useCurrentFrame();

  const scrimBoost = interpolate(frame, [SCRIM_BOOST_START, SCRIM_BOOST_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BackgroundImage src={imageUrl} scrimBoost={scrimBoost} />

      {audioUrl ? <Audio src={audioUrl} /> : null}

      {/* Persistent small brand watermark, top-left. */}
      <AbsoluteFill
        style={{
          paddingTop: layout.safeMarginTop - 60,
          paddingLeft: layout.safeMarginX,
        }}
      >
        <AnimatedBrandMark size="small" light />
      </AbsoluteFill>

      <PhraseBlock
        phrasePt={phrasePt}
        translationDe={translationDe}
        exampleSentence={exampleSentence}
        exitStart={PHRASE_EXIT_START}
        exitEnd={PHRASE_EXIT_END}
      />

      <CtaScene ctaText={ctaText} enterAt={CTA_ENTER_AT} />
    </AbsoluteFill>
  );
};

export const phraseVideoDefaults: PhraseVideoProps = {
  phrasePt: "Bora resolver isso.",
  translationDe: "Lass uns das klären.",
  exampleSentence: "Calma, bora resolver isso com café primeiro.",
  ctaText: "Aprenda português com confiança.",
  imageUrl: "",
  audioUrl: "",
};

export { video as videoConfig };
