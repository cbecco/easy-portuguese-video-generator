import React from "react";
import { colors } from "../theme";
import { bodyFontFamily, headingFontFamily } from "../fonts";
import { Beat } from "./SceneTransition";
import { dialogueScene } from "../timeline";

const Avatar: React.FC<{ letter: string; tone: "a" | "b" }> = ({ letter, tone }) => (
  <div
    style={{
      width: 44,
      height: 44,
      borderRadius: "9999px",
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: headingFontFamily,
      fontWeight: 700,
      fontSize: 20,
      backgroundColor: tone === "a" ? colors.ink : colors.brandGreen,
      color: colors.white,
    }}
  >
    {letter}
  </div>
);

/**
 * One line of the mini dialogue, styled like a chat message — Speaker A
 * on the left in a bordered white bubble, Speaker B on the right in a
 * solid green bubble. Purely typographic/UI, so it never depends on the
 * uploaded photo to convey who's speaking.
 */
const ChatBubble: React.FC<{
  text: string;
  speaker: "a" | "b";
  enterAt: number;
}> = ({ text, speaker, enterAt }) => {
  const isA = speaker === "a";
  return (
    <Beat
      enterAt={enterAt}
      style={{
        display: "flex",
        justifyContent: isA ? "flex-start" : "flex-end",
        marginTop: isA ? 0 : 20,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: isA ? "row" : "row-reverse",
          alignItems: "flex-end",
          gap: 14,
          maxWidth: "88%",
        }}
      >
        <Avatar letter={isA ? "A" : "B"} tone={speaker} />
        <div
          style={{
            fontFamily: bodyFontFamily,
            fontWeight: 500,
            fontSize: 36,
            lineHeight: 1.32,
            color: isA ? colors.ink : colors.white,
            backgroundColor: isA ? colors.white : colors.brandGreen,
            border: isA ? `1px solid ${colors.border}` : "none",
            borderRadius: 28,
            padding: "20px 26px",
          }}
        >
          {text}
        </div>
      </div>
    </Beat>
  );
};

/**
 * 7–14s: the mini dialogue — Speaker A's line appears first, Speaker B's
 * line joins below it shortly after, both readable together as a real
 * exchange (not two chunks of text stacked on a photo).
 */
export const DialogueScene: React.FC<{
  speakerALine: string;
  speakerBLine: string;
}> = ({ speakerALine, speakerBLine }) => (
  <Beat
    enterAt={dialogueScene.groupEnterAt}
    exitStart={dialogueScene.exitStart}
    exitEnd={dialogueScene.exitEnd}
    style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}
  >
    <ChatBubble text={speakerALine} speaker="a" enterAt={dialogueScene.speakerAEnterAt} />
    <ChatBubble text={speakerBLine} speaker="b" enterAt={dialogueScene.speakerBEnterAt} />
  </Beat>
);
