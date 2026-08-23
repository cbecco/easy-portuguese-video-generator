import React from "react";
import { AbsoluteFill, Audio } from "remotion";
import { colors, layout } from "../theme";
import { ImageCard } from "../components/ImageCard";
import { TextZone } from "../components/TextZone";
import { AnimatedBrandMark } from "../components/BrandMark";
import { HookScene } from "../components/HookScene";
import { StatementScene } from "../components/StatementScene";
import { CtaScene } from "../components/CtaScene";
import type { QuickTipVideoProps } from "./types";
import { DURATION_IN_FRAMES, SCENE_BOUNDARIES, hookScene, tipScene, ctaScene } from "./timeline";

/**
 * "Dica rápida" — a short (15s), single-fact template: a hook, the tip
 * itself (with an optional line of context), and a CTA. Same split
 * layout as every other template (clean text zone above a fixed image
 * card), just a shorter, punchier sequence.
 */
export const QuickTipVideo: React.FC<QuickTipVideoProps> = ({
  hookText,
  tipText,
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
      <HookScene
        text={hookText}
        enterAt={hookScene.enterAt}
        exitStart={hookScene.exitStart}
        exitEnd={hookScene.exitEnd}
      />
      <StatementScene
        primary={tipText}
        secondary={explanationText}
        primarySize={84}
        enterAt={tipScene.enterAt}
        exitStart={tipScene.exitStart}
        exitEnd={tipScene.exitEnd}
      />
      <CtaScene ctaText={ctaText} enterAt={ctaScene.enterAt} />
    </TextZone>

    <div style={{ position: "absolute", top: layout.brandMarkTop, left: layout.safeMarginX }}>
      <AnimatedBrandMark size="small" />
    </div>
  </AbsoluteFill>
);

export const quickTipDefaults: QuickTipVideoProps = {
  hookText: "Você sabia?",
  tipText: "\"Saudade\" não tem tradução exata em alemão.",
  explanationText: "É sentir falta de algo com carinho pela lembrança dele.",
  ctaText: "Aprenda mais curiosidades do português.",
  imageUrl: "",
  audioUrl: "",
};

export { compositionId } from "./constants";
export { DURATION_IN_FRAMES } from "./timeline";
