import React from "react";
import { Composition } from "remotion";
import { PhraseVideo, phraseVideoDefaults } from "./PhraseVideo";
import { compositionId as dialogueId } from "./constants";
import { DURATION_IN_FRAMES as DIALOGUE_DURATION } from "./timeline";
import { QuickTipVideo, quickTipDefaults } from "./quickTip";
import { compositionId as quickTipId } from "./quickTip/constants";
import { DURATION_IN_FRAMES as QUICK_TIP_DURATION } from "./quickTip/timeline";
import { ListVideo, listVideoDefaults } from "./list";
import { compositionId as listId } from "./list/constants";
import { computeDurationInFrames as computeListDuration } from "./list/timeline";
import type { ListVideoProps } from "./list/types";
import { MistakeVideo, mistakeVideoDefaults } from "./mistake";
import { compositionId as mistakeId } from "./mistake/constants";
import { DURATION_IN_FRAMES as MISTAKE_DURATION } from "./mistake/timeline";
import { video } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={dialogueId}
        component={PhraseVideo}
        durationInFrames={DIALOGUE_DURATION}
        fps={video.fps}
        width={video.width}
        height={video.height}
        defaultProps={phraseVideoDefaults}
      />
      <Composition
        id={quickTipId}
        component={QuickTipVideo}
        durationInFrames={QUICK_TIP_DURATION}
        fps={video.fps}
        width={video.width}
        height={video.height}
        defaultProps={quickTipDefaults}
      />
      <Composition
        id={listId}
        component={ListVideo}
        durationInFrames={computeListDuration(listVideoDefaults.items.length)}
        fps={video.fps}
        width={video.width}
        height={video.height}
        defaultProps={listVideoDefaults}
        calculateMetadata={async ({ props }) => ({
          durationInFrames: computeListDuration((props as ListVideoProps).items.length),
        })}
      />
      <Composition
        id={mistakeId}
        component={MistakeVideo}
        durationInFrames={MISTAKE_DURATION}
        fps={video.fps}
        width={video.width}
        height={video.height}
        defaultProps={mistakeVideoDefaults}
      />
    </>
  );
};
