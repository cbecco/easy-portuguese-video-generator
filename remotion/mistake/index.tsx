import React from "react";
import { AbsoluteFill, Audio } from "remotion";
import { colors, layout } from "../theme";
import { ImageCard } from "../components/ImageCard";
import { TextZone } from "../components/TextZone";
import { AnimatedBrandMark } from "../components/BrandMark";
import { StatementScene } from "../components/StatementScene";
import { CtaScene } from "../components/CtaScene";
import { ContrastScene } from "./ContrastScene";
import type { MistakeVideoProps } from "./types";
import { DURATION_IN_FRAMES, SCENE_BOUNDARIES, wrongScene, contrastScene, ctaScene } from "./timeline";

/**
 * "Erro comum / correção" — shows a common mistake alone, then the
 * mistake and its correction together for contrast (muted/struck-through
 * vs bold green), then a CTA with an optional short explanation.
 */
export const MistakeVideo: React.FC<MistakeVideoProps> = ({
  wrongText,
  correctText,
  explanationText,
  ctaText,
  imageUrl,
  audioUrl,
}) => (
  <AbsoluteFill style={{ backgroundColor: colors.cream }}>
    {audioUrl ? <Audio src={audioUrl} /> : null}

    <ImageCard
      src={imageUrl}
      durationInFrames={DURATION_IN_FRAMES}
      pulseBoundaries={SCENE_BOUNDARIES.slice(1, -1)}
    />

    <TextZone>
      <StatementScene
        kicker="Isso está errado:"
        primary={wrongText}
        primarySize={84}
        accentColor={colors.errorRed}
        enterAt={wrongScene.enterAt}
        exitStart={wrongScene.exitStart}
        exitEnd={wrongScene.exitEnd}
      />
      <ContrastScene
        wrongText={wrongText}
        correctText={correctText}
        enterAt={contrastScene.enterAt}
        exitStart={contrastScene.exitStart}
        exitEnd={contrastScene.exitEnd}
      />
      <CtaScene ctaText={ctaText} subText={explanationText} enterAt={ctaScene.enterAt} />
    </TextZone>

    <div style={{ position: "absolute", top: layout.brandMarkTop, left: layout.safeMarginX }}>
      <AnimatedBrandMark size="small" />
    </div>
  </AbsoluteFill>
);

export const mistakeVideoDefaults: MistakeVideoProps = {
  wrongText: "Eu sou 25 anos.",
  correctText: "Eu tenho 25 anos.",
  explanationText: "Em português, idade se diz com \"ter\", não com \"ser\".",
  ctaText: "Aprenda a evitar esse erro comum.",
  imageUrl: "",
  audioUrl: "",
};

export { compositionId } from "./constants";
export { DURATION_IN_FRAMES } from "./timeline";
