import React from "react";
import { colors } from "../theme";
import { bodyFontFamily } from "../fonts";
import { Beat } from "./SceneTransition";

/**
 * A single medium-large line, alone in the clean text zone — used as the
 * opening "hook" beat across templates (nothing else on screen yet
 * besides the brand mark, so it reads instantly).
 */
export const HookScene: React.FC<{
  text: string;
  enterAt: number;
  exitStart?: number;
  exitEnd?: number;
}> = ({ text, enterAt, exitStart, exitEnd }) => (
  <Beat
    enterAt={enterAt}
    exitStart={exitStart}
    exitEnd={exitEnd}
    style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}
  >
    <div
      style={{
        fontFamily: bodyFontFamily,
        fontWeight: 500,
        fontSize: 56,
        lineHeight: 1.28,
        color: colors.ink,
        letterSpacing: -0.3,
        textWrap: "balance",
      }}
    >
      {text}
    </div>
  </Beat>
);
