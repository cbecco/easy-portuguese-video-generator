import React from "react";
import { colors } from "../theme";
import { headingFontFamily, bodyFontFamily } from "../fonts";
import { AccentBar, Beat } from "./SceneTransition";
import { mainExpressionScene } from "../timeline";

/**
 * 3–7s: the expression being taught, big and unmissable, with its German
 * translation right below in a smaller, secondary weight.
 */
export const MainExpressionScene: React.FC<{
  mainExpressionPt: string;
  mainExpressionDe: string;
}> = ({ mainExpressionPt, mainExpressionDe }) => (
  <Beat
    enterAt={mainExpressionScene.enterAt}
    exitStart={mainExpressionScene.exitStart}
    exitEnd={mainExpressionScene.exitEnd}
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
    <div
      style={{
        fontFamily: bodyFontFamily,
        fontWeight: 500,
        fontSize: 42,
        lineHeight: 1.3,
        color: colors.slate,
        marginTop: 18,
      }}
    >
      {mainExpressionDe}
    </div>
  </Beat>
);
