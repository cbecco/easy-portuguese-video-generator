import React from "react";
import { colors } from "../theme";
import { headingFontFamily, bodyFontFamily } from "../fonts";
import { AccentBar, Beat } from "./SceneTransition";
import { AnimatedBrandMark } from "./BrandMark";

/**
 * Closing call-to-action beat, shared by every template — a small
 * optional explanation line, the CTA headline, and the brand mark below.
 * Typically the last beat, holding to the end of the video (no exit).
 */
export const CtaScene: React.FC<{
  ctaText: string;
  enterAt: number;
  /** Optional smaller line above the CTA, e.g. a quick explanation. */
  subText?: string;
}> = ({ ctaText, enterAt, subText }) => (
  <Beat
    enterAt={enterAt}
    style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}
  >
    <AccentBar color={colors.brandGreen} />
    {subText ? (
      <div
        style={{
          fontFamily: bodyFontFamily,
          fontWeight: 400,
          fontStyle: "italic",
          fontSize: 30,
          lineHeight: 1.4,
          color: colors.slate,
          marginBottom: 14,
        }}
      >
        {subText}
      </div>
    ) : null}
    <div
      style={{
        fontFamily: headingFontFamily,
        fontWeight: 700,
        fontSize: 66,
        lineHeight: 1.12,
        color: colors.ink,
        letterSpacing: -1,
        textWrap: "balance",
      }}
    >
      {ctaText}
    </div>
    <div style={{ marginTop: 32 }}>
      <AnimatedBrandMark size="large" />
    </div>
  </Beat>
);
