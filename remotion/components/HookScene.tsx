import React from "react";
import { colors } from "../theme";
import { bodyFontFamily } from "../fonts";
import { Beat } from "./SceneTransition";
import { hookScene } from "../timeline";

/**
 * 0–3s: the German hook, alone in the clean top area — nothing else on
 * screen yet besides the brand mark, so it reads instantly.
 */
export const HookScene: React.FC<{ hookDe: string }> = ({ hookDe }) => (
  <Beat
    enterAt={hookScene.enterAt}
    exitStart={hookScene.exitStart}
    exitEnd={hookScene.exitEnd}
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
      {hookDe}
    </div>
  </Beat>
);
