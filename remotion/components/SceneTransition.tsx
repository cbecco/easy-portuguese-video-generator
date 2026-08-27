import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Shared enter/exit motion for every scene beat: springs in (fade + slide
 * up), holds, then fades/slides out. `exitStart`/`exitEnd` are optional —
 * omit both for content that should hold once it's in (e.g. the closing
 * CTA, which runs to the end of the video).
 */
export const useEnterExit = (
  enterAt: number,
  exitStart?: number,
  exitEnd?: number
) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - enterAt,
    fps,
    config: { damping: 200, mass: 0.6, stiffness: 120 },
  });

  const exit =
    exitStart !== undefined && exitEnd !== undefined
      ? interpolate(frame, [exitStart, exitEnd], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const opacity = Math.min(enter, exit);
  const translateY =
    interpolate(enter, [0, 1], [26, 0]) + interpolate(exit, [0, 1], [14, 0]);

  return { opacity, translateY };
};

export const Beat: React.FC<{
  enterAt: number;
  exitStart?: number;
  exitEnd?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ enterAt, exitStart, exitEnd, style, children }) => {
  const { opacity, translateY } = useEnterExit(enterAt, exitStart, exitEnd);
  return (
    <div style={{ opacity, transform: `translateY(${translateY}px)`, ...style }}>
      {children}
    </div>
  );
};

/** Small green rule used as a recurring "new beat" cue above headlines. */
export const AccentBar: React.FC<{ color: string; width?: number }> = ({
  color,
  width = 56,
}) => (
  <div
    style={{
      width,
      height: 6,
      borderRadius: 999,
      backgroundColor: color,
      marginBottom: 22,
    }}
  />
);
