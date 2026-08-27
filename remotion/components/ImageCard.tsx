import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { colors, layout } from "../theme";

/**
 * The uploaded photo/illustration lives ONLY inside this bottom-anchored
 * card. Every scene's text renders exclusively above it (in the text
 * zone), so a face or detail in the image can never end up underneath a
 * headline — the layout guarantees it structurally, not by careful sizing
 * per phrase. Shared by every template.
 *
 * A slow continuous zoom plus a tiny "pulse" right at each scene boundary
 * keeps the card feeling alive rather than like a static photo.
 * `durationInFrames` and `pulseBoundaries` are per-template (each template
 * owns its own timeline), so they're passed in rather than assumed here.
 */
const PULSE_DURATION = 18;
const PULSE_MAGNITUDE = 0.014;

const pulseAt = (frame: number, boundary: number) => {
  const local = frame - boundary;
  if (local < 0 || local > PULSE_DURATION) return 0;
  return Math.sin((local / PULSE_DURATION) * Math.PI) * PULSE_MAGNITUDE;
};

export const ImageCard: React.FC<{
  src: string;
  durationInFrames: number;
  /** Frames at which to play the small zoom "pulse" — typically each
   * scene's start frame, excluding 0 and the very end. */
  pulseBoundaries?: number[];
}> = ({ src, durationInFrames, pulseBoundaries = [] }) => {
  const frame = useCurrentFrame();

  const baseZoom = interpolate(frame, [0, durationInFrames], [1, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = pulseBoundaries.reduce((acc, boundary) => acc + pulseAt(frame, boundary), 0);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        top: layout.imageCardTop,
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
