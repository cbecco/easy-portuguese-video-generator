import React from "react";
import { layout } from "../theme";

// Slight visual breathing room between the text zone and the image card.
const BOTTOM_GAP = 40;

/**
 * The clean area every scene's text renders inside — from just below the
 * brand mark down to the top of the image card. Every scene shares this
 * exact box so consecutive beats crossfade in place instead of jumping.
 */
export const TextZone: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      position: "absolute",
      left: layout.safeMarginX,
      right: layout.safeMarginX,
      top: layout.textZoneTop,
      height: layout.imageCardTop - layout.textZoneTop - BOTTOM_GAP,
    }}
  >
    {/* Each scene positions itself absolutely (inset: 0) within this box
        and centers its own content, so overlapping beats during a
        crossfade sit in exactly the same place instead of stacking. */}
    {children}
  </div>
);
