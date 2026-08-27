import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { colors } from "../theme";
import { headingFontFamily } from "../fonts";

/**
 * Small "Easy Portuguese" logo mark — a green circular badge with the "E"
 * plus the wordmark, echoing the site's header logo. Used as a subtle,
 * persistent brand watermark (top of frame) and again, larger, in the
 * closing CTA scene.
 */
export const BrandMark: React.FC<{
  size?: "small" | "large";
  light?: boolean;
}> = ({ size = "small", light = false }) => {
  const badge = size === "small" ? 34 : 56;
  const fontSize = size === "small" ? 22 : 34;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: size === "small" ? 10 : 16,
      }}
    >
      <div
        style={{
          width: badge,
          height: badge,
          borderRadius: "9999px",
          backgroundColor: colors.brandGreen,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: headingFontFamily,
          fontWeight: 700,
          fontSize: fontSize * 0.62,
          color: colors.white,
          flexShrink: 0,
        }}
      >
        E
      </div>
      <span
        style={{
          fontFamily: headingFontFamily,
          fontWeight: 600,
          fontSize,
          color: light ? colors.white : colors.ink,
          letterSpacing: -0.2,
        }}
      >
        Easy<span style={{ color: colors.brandGreen }}>Portuguese</span>
      </span>
    </div>
  );
};

/** Fades the brand mark in over the first few frames and keeps it steady. */
export const AnimatedBrandMark: React.FC<{
  size?: "small" | "large";
  light?: boolean;
}> = (props) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ opacity }}>
      <BrandMark {...props} />
    </div>
  );
};
