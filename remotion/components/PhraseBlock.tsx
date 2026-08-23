import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, layout } from "../theme";
import { headingFontFamily, bodyFontFamily } from "../fonts";

const AnimatedLine: React.FC<{
  enterAt: number;
  exitStart: number;
  exitEnd: number;
  children: React.ReactNode;
}> = ({ enterAt, exitStart, exitEnd, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - enterAt,
    fps,
    config: { damping: 200, mass: 0.6, stiffness: 120 },
  });

  const exit = interpolate(frame, [exitStart, exitEnd], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = Math.min(enter, exit);
  const translateY = interpolate(enter, [0, 1], [28, 0]) + interpolate(exit, [0, 1], [16, 0]);

  return (
    <div style={{ opacity, transform: `translateY(${translateY}px)` }}>
      {children}
    </div>
  );
};

export const PhraseBlock: React.FC<{
  phrasePt: string;
  translationDe: string;
  exampleSentence?: string;
  exitStart: number;
  exitEnd: number;
}> = ({ phrasePt, translationDe, exampleSentence, exitStart, exitEnd }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: layout.safeMarginX,
        right: layout.safeMarginX,
        bottom: layout.safeMarginBottom,
        display: "flex",
        flexDirection: "column",
        gap: 22,
      }}
    >
      <AnimatedLine enterAt={14} exitStart={exitStart} exitEnd={exitEnd}>
        <div
          style={{
            width: 56,
            height: 6,
            borderRadius: 999,
            backgroundColor: colors.brandGreen,
            marginBottom: 22,
          }}
        />
        <div
          style={{
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 88,
            lineHeight: 1.04,
            color: colors.white,
            letterSpacing: -1.5,
            textWrap: "balance",
          }}
        >
          {phrasePt}
        </div>
      </AnimatedLine>

      <AnimatedLine enterAt={44} exitStart={exitStart} exitEnd={exitEnd}>
        <div
          style={{
            fontFamily: bodyFontFamily,
            fontWeight: 500,
            fontSize: 40,
            lineHeight: 1.25,
            color: colors.whiteSoft,
          }}
        >
          {translationDe}
        </div>
      </AnimatedLine>

      {exampleSentence ? (
        <AnimatedLine enterAt={82} exitStart={exitStart} exitEnd={exitEnd}>
          <div
            style={{
              fontFamily: bodyFontFamily,
              fontWeight: 400,
              fontStyle: "italic",
              fontSize: 30,
              lineHeight: 1.4,
              color: "rgba(255,255,255,0.66)",
              borderLeft: `3px solid ${colors.brandGreen}`,
              paddingLeft: 20,
              marginTop: 8,
            }}
          >
            {exampleSentence}
          </div>
        </AnimatedLine>
      ) : null}
    </div>
  );
};
