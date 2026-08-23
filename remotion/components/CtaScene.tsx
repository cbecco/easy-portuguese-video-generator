import React from "react";
import { colors } from "../theme";
import { headingFontFamily } from "../fonts";
import { AccentBar, Beat } from "./SceneTransition";
import { AnimatedBrandMark } from "./BrandMark";
import { ctaScene } from "../timeline";

/**
 * 17–20s: closing call-to-action, in the same clean text zone as every
 * other beat (kept consistent rather than switching to a full-screen
 * takeover), holding to the end of the video.
 */
export const CtaScene: React.FC<{ ctaText: string }> = ({ ctaText }) => (
  <Beat
    enterAt={ctaScene.enterAt}
    style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}
  >
    <AccentBar color={colors.brandGreen} />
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
