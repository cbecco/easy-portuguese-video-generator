import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { colors, layout, video } from "../theme";
import { SCENE_BOUNDARIES } from "../timeline";

/**
 * The uploaded photo/illustration lives ONLY inside this bottom-anchored
 * card. Every scene's text renders exclusively above it (see the text
 * zone in PhraseVideo.tsx), so a face or detail in the image can never
 * end up underneath a headline — the layout guarantees it structurally,
 * not by careful sizing per phrase.
 *
 * A slow continuous zoom plus a tiny "pulse" right at each scene boundary
 * keeps the card feeling alive rather than like a static photo.
 */
const PULSE_DURATION = 18;
const PULSE_MAGNITUDE = 0.014;

const pulseAt = (frame: number, boundary: number) => {
  const local = frame - boundary;
  if (local < 0 || local > PULSE_DURATION) return 0;
  return Math.sin((local / PULSE_DURATION) * Math.PI) * PULSE_MAGNITUDE;
};

export const ImageCard: React.FC<{ src: string }> = ({ src }) => {
  const frame = useCurrentFrame();

  const baseZoom = interpolate(frame, [0, video.durationInFrames], [1, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = SCENE_BOUNDARIES.slice(1, -1).reduce(
    (acc, boundary) => acc + pulseAt(frame, boundary),
    0
  );

  const cardHeight = video.height - layout.imageCardTop;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: cardHeight,
        borderTopLeftRadius: layout.imageCardRadius,
        borderTopRightRadius: layout.imageCardRadius,
        overflow: "hidden",
        backgroundColor: colors.ink,
      }}
    >
      {src ? (
        <AbsoluteFill>
          <Img
            src={src}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${baseZoom + pulse})`,
              transformOrigin: "center center",
            }}
          />
        </AbsoluteFill>
      ) : null}

      {/* Purely cosmetic depth — never relied on for text legibility,
          since no text ever sits on the image. */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(0,0,0,0) 70%, ${colors.imageVignette} 100%)`,
        }}
      />
    </div>
  );
};
