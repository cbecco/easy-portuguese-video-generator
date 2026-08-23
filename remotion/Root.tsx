import React from "react";
import { Composition } from "remotion";
import { PhraseVideo, phraseVideoDefaults } from "./PhraseVideo";
import { compositionId } from "./constants";
import { video } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id={compositionId}
      component={PhraseVideo}
      durationInFrames={video.durationInFrames}
      fps={video.fps}
      width={video.width}
      height={video.height}
      defaultProps={phraseVideoDefaults}
    />
  );
};
