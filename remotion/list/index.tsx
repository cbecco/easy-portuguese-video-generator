import React from "react";
import { AbsoluteFill, Audio } from "remotion";
import { colors, layout } from "../theme";
import { ImageCard } from "../components/ImageCard";
import { TextZone } from "../components/TextZone";
import { AnimatedBrandMark } from "../components/BrandMark";
import { StatementScene } from "../components/StatementScene";
import { CtaScene } from "../components/CtaScene";
import type { ListVideoProps } from "./types";
import {
  MAX_ITEMS,
  computeDurationInFrames,
  ctaEnterAt,
  introScene,
  itemWindow,
  sceneBoundaries,
} from "./timeline";

/**
 * "Lista/comparação" — an intro title, then 3–5 items revealed one at a
 * time (numbered kicker + phrase + translation), then a CTA. The only
 * template whose length depends on the input (see timeline.ts).
 */
export const ListVideo: React.FC<ListVideoProps> = ({
  introTitle,
  items,
  ctaText,
  imageUrl,
  audioUrl,
}) => {
  const safeItems = items.slice(0, MAX_ITEMS);
  const durationInFrames = computeDurationInFrames(safeItems.length);
  const boundaries = sceneBoundaries(safeItems.length);

  return (
    <AbsoluteFill style={{ backgroundColor: colors.cream }}>
      {audioUrl ? <Audio src={audioUrl} /> : null}

      <ImageCard src={imageUrl} durationInFrames={durationInFrames} pulseBoundaries={boundaries} />

      <TextZone>
        <StatementScene
          primary={introTitle}
          primarySize={84}
          enterAt={introScene.enterAt}
          exitStart={introScene.exitStart}
          exitEnd={introScene.exitEnd}
        />
        {safeItems.map((item, index) => {
          const w = itemWindow(index);
          return (
            <StatementScene
              key={index}
              kicker={`${index + 1}/${safeItems.length}`}
              primary={item.phrasePt}
              secondary={item.translationDe}
              enterAt={w.enterAt}
              exitStart={w.exitStart}
              exitEnd={w.exitEnd}
            />
          );
        })}
        <CtaScene ctaText={ctaText} enterAt={ctaEnterAt(safeItems.length)} />
      </TextZone>

      <div style={{ position: "absolute", top: layout.brandMarkTop, left: layout.safeMarginX }}>
        <AnimatedBrandMark size="small" />
      </div>
    </AbsoluteFill>
  );
};

export const listVideoDefaults: ListVideoProps = {
  introTitle: "3 formas de dizer \"oi\" em português",
  items: [
    { phrasePt: "Oi!", translationDe: "Hallo!" },
    { phrasePt: "E aí?", translationDe: "Was geht ab?" },
    { phrasePt: "Bom dia!", translationDe: "Guten Morgen!" },
  ],
  ctaText: "Aprenda mais expressões do dia a dia.",
  imageUrl: "",
  audioUrl: "",
};

export { compositionId } from "./constants";
export { computeDurationInFrames } from "./timeline";
