import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { colors, video } from "../theme";

/**
 * Full-bleed background image with a slow, subtle "Ken Burns" zoom and a
 * bottom-heavy dark scrim so any headline/caption text stays legible on
 * top of an arbitrary uploaded photo/illustration — without needing a
 * black/gold "premium dark" identity applied to the whole frame.
 *
 * `scrimBoost` (0-1) lets a later scene (the CTA) deepen the scrim for a
 * moment without a hard cut.
 */
export const BackgroundImage: React.FC<{
  src: string;
  scrimBoost?: number;
}> = ({ src, scrimBoost = 0 }) => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, video.durationInFrames], [1, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.ink }}>
      {src ? (
        <AbsoluteFill>
          <Img
            src={src}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${scale})`,
              transformOrigin: "center center",
            }}
          />
        </AbsoluteFill>
      ) : null}

      {/* Base scrim: transparent at top, dark toward the bottom third. */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${colors.scrimTop} 0%, rgba(10,12,10,0.05) 42%, ${colors.scrimBottom} 100%)`,
        }}
      />

      {/* Extra uniform darkening, dialed in for the CTA scene. */}
      <AbsoluteFill
        style={{
          backgroundColor: "rgba(8,10,8,1)",
          opacity: scrimBoost * 0.55,
        }}
      />
    </AbsoluteFill>
  );
};
