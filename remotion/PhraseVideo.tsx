import React from "react";
import { AbsoluteFill, Audio } from "remotion";
import { colors, layout } from "./theme";
import { ImageCard } from "./components/ImageCard";
import { TextZone } from "./components/TextZone";
import { AnimatedBrandMark } from "./components/BrandMark";
import { HookScene } from "./components/HookScene";
import { StatementScene } from "./components/StatementScene";
import { DialogueScene } from "./components/DialogueScene";
import { CtaScene } from "./components/CtaScene";
import type { PhraseVideoProps } from "./types";
import {
  DURATION_IN_FRAMES,
  SCENE_BOUNDARIES,
  hookScene,
  mainExpressionScene,
  callbackScene,
  ctaScene,
} from "./timeline";

// A 20s, five-beat didactic sequence (see remotion/timeline.ts for exact
// frame ranges):
//   0–3s   hook (German), alone in the clean top area
//   3–7s   main expression + translation
//   7–14s  mini dialogue (Speaker A, then Speaker B), as chat bubbles
//   14–17s callback — main expression repeated alone
//   17–20s CTA
//
// The uploaded photo/illustration lives only in the bottom image card
// (see ImageCard.tsx) — every scene's text renders in the text zone above
// it, so text can never end up over a face or important part of the
// image.
export const PhraseVideo: React.FC<PhraseVideoProps> = ({
  hookDe,
  mainExpressionPt,
  mainExpressionDe,
  speakerALine,
  speakerBLine,
  ctaText,
  imageUrl,
  audioUrl,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: colors.cream }}>
      {audioUrl ? <Audio src={audioUrl} /> : null}

      <ImageCard
        src={imageUrl}
        durationInFrames={DURATION_IN_FRAMES}
        pulseBoundaries={SCENE_BOUNDARIES.slice(1, -1)}
      />

      <TextZone>
        <HookScene
          text={hookDe}
          enterAt={hookScene.enterAt}
          exitStart={hookScene.exitStart}
          exitEnd={hookScene.exitEnd}
        />
        <StatementScene
          primary={mainExpressionPt}
          secondary={mainExpressionDe}
          enterAt={mainExpressionScene.enterAt}
          exitStart={mainExpressionScene.exitStart}
          exitEnd={mainExpressionScene.exitEnd}
        />
        <DialogueScene speakerALine={speakerALine} speakerBLine={speakerBLine} />
        <StatementScene
          primary={mainExpressionPt}
          enterAt={callbackScene.enterAt}
          exitStart={callbackScene.exitStart}
          exitEnd={callbackScene.exitEnd}
        />
        <CtaScene ctaText={ctaText} enterAt={ctaScene.enterAt} />
      </TextZone>

      {/* Persistent small brand watermark, top-left, above everything. */}
      <div style={{ position: "absolute", top: layout.brandMarkTop, left: layout.safeMarginX }}>
        <AnimatedBrandMark size="small" />
      </div>
    </AbsoluteFill>
  );
};

export const phraseVideoDefaults: PhraseVideoProps = {
  hookDe: "Du hast deinen Namen gesagt. Und jetzt?",
  mainExpressionPt: "E você?",
  mainExpressionDe: "Und du?",
  speakerALine: "Eu me chamo Anna. E você?",
  speakerBLine: "Eu sou o Lukas.",
  ctaText: "Lerne, dich auf Portugiesisch vorzustellen.",
  imageUrl: "",
  audioUrl: "",
};

export { compositionId } from "./constants";
export { video as videoConfig } from "./theme";
export { DURATION_IN_FRAMES } from "./timeline";
