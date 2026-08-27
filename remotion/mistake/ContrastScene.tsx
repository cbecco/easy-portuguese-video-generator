import React from "react";
import { colors } from "../theme";
import { bodyFontFamily, headingFontFamily } from "../fonts";
import { Beat } from "../components/SceneTransition";

const Mark: React.FC<{ symbol: string; tone: "wrong" | "correct" }> = ({ symbol, tone }) => (
  <div
    style={{
      width: 42,
      height: 42,
      borderRadius: "9999px",
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: headingFontFamily,
      fontWeight: 700,
      fontSize: 20,
      backgroundColor: tone === "wrong" ? colors.errorRed : colors.successGreen,
      color: colors.white,
    }}
  >
    {symbol}
  </div>
);

/**
 * The "wrong vs correct" reveal: the mistake (struck through, muted) sits
 * above the correction (bold, green), both visible together so the
 * contrast is immediate — specific to the "Erro comum" template.
 */
export const ContrastScene: React.FC<{
  wrongText: string;
  correctText: string;
  enterAt: number;
  exitStart?: number;
  exitEnd?: number;
}> = ({ wrongText, correctText, enterAt, exitStart, exitEnd }) => (
  <Beat
    enterAt={enterAt}
    exitStart={exitStart}
    exitEnd={exitEnd}
    style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 28 }}>
      <Mark symbol="✕" tone="wrong" />
      <div
        style={{
          fontFamily: bodyFontFamily,
          fontWeight: 500,
          fontSize: 38,
          color: colors.slate,
          textDecorationLine: "line-through",
          textDecorationColor: colors.errorRed,
          textDecorationThickness: 3,
        }}
      >
        {wrongText}
      </div>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <Mark symbol="✓" tone="correct" />
      <div
        style={{
          fontFamily: headingFontFamily,
          fontWeight: 700,
          fontSize: 60,
          lineHeight: 1.1,
          color: colors.ink,
          letterSpacing: -1,
        }}
      >
        {correctText}
      </div>
    </div>
  </Beat>
);
