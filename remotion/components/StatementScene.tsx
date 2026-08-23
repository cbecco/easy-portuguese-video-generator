import React from "react";
import { colors } from "../theme";
import { headingFontFamily, bodyFontFamily } from "../fonts";
import { AccentBar, Beat } from "./SceneTransition";

/**
 * The recurring "big reveal" beat: a small optional kicker label, the
 * accent bar, a large bold headline, and an optional smaller secondary
 * line below it (a translation, a note, etc). Used across templates for
 * anything that's fundamentally "one important line, maybe with a
 * second, smaller one" — the main expression + translation, a callback,
 * a tip, a list item, a wrong/correct statement.
 */
export const StatementScene: React.FC<{
  primary: string;
  secondary?: string;
  kicker?: string;
  enterAt: number;
  exitStart?: number;
  exitEnd?: number;
  primarySize?: number;
  primaryColor?: string;
  accentColor?: string;
}> = ({
  primary,
  secondary,
  kicker,
  enterAt,
  exitStart,
  exitEnd,
  primarySize = 104,
  primaryColor = colors.ink,
  accentColor = colors.brandGreen,
}) => (
  <Beat
    enterAt={enterAt}
    exitStart={exitStart}
    exitEnd={exitEnd}
    style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}
  >
    {kicker ? (
      <div
        style={{
          fontFamily: bodyFontFamily,
          fontWeight: 600,
          fontSize: 28,
          color: accentColor,
          marginBottom: 10,
          letterSpacing: 0.2,
        }}
      >
        {kicker}
      </div>
    ) : null}
    <AccentBar color={accentColor} />
    <div
      style={{
        fontFamily: headingFontFamily,
        fontWeight: 700,
        fontSize: primarySize,
        lineHeight: 1.04,
        color: primaryColor,
        letterSpacing: -2,
        textWrap: "balance",
      }}
    >
      {primary}
    </div>
    {secondary ? (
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
        {secondary}
      </div>
    ) : null}
  </Beat>
);
