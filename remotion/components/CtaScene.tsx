import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors } from "../theme";
import { headingFontFamily } from "../fonts";
import { AnimatedBrandMark } from "./BrandMark";

/**
 * Closing scene: large centered call-to-action over the (by now darkened)
 * background image, with a small accent bar and the brand mark underneath
 * so the video always ends on-brand.
 */
export const CtaScene: React.FC<{
  ctaText: string;
  enterAt: number;
}> = ({ ctaText, enterAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - enterAt,
    fps,
    config: { damping: 200, mass: 0.7, stiffness: 130 },
  });

  const opacity = interpolate(enter, [0, 1], [0, 1]);
  const translateY = interpolate(enter, [0, 1], [22, 0]);
  const barWidth = interpolate(enter, [0.3, 1], [0, 84], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        paddingLeft: 88,
        paddingRight: 88,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity,
          transform: `translateY(${translateY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 72,
            lineHeight: 1.08,
            color: colors.white,
            letterSpacing: -1,
            textWrap: "balance",
          }}
        >
          {ctaText}
        </div>

        <div
          style={{
            width: barWidth,
            height: 6,
            borderRadius: 999,
            backgroundColor: colors.brandGreen,
            marginTop: 28,
            marginBottom: 36,
          }}
        />

        <AnimatedBrandMark size="large" light />
      </div>
    </AbsoluteFill>
  );
};
