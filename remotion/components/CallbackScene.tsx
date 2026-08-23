import React from "react";
import { colors } from "../theme";
import { headingFontFamily } from "../fonts";
import { AccentBar, Beat } from "./SceneTransition";
import { callbackScene } from "../timeline";

/**
 * 14–17s: the expression comes back on its own — a quick callback so it
 * lands as the one thing to remember, right before the CTA.
 */
export const CallbackScene: React.FC<{ mainExpressionPt: string }> = ({
  mainExpressionPt,
}) => (
  <Beat
    enterAt={callbackScene.enterAt}
    exitStart={callbackScene.exitStart}
    exitEnd={callbackScene.exitEnd}
    style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}
  >
    <AccentBar color={colors.brandGreen} />
    <div
      style={{
        fontFamily: headingFontFamily,
        fontWeight: 700,
        fontSize: 104,
        lineHeight: 1.04,
        color: colors.ink,
        letterSpacing: -2,
        textWrap: "balance",
      }}
    >
      {mainExpressionPt}
    </div>
  </Beat>
);
