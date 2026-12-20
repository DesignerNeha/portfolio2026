"use client";

import React from "react";
import { pdiImages } from "./pdi-images";

interface FigmaPrototypeVideoProps {
  src?: string;
  caption?: string;
}

export function FigmaPrototypeVideo({
  src = pdiImages.figmaPrototypeOverview,
  caption = "Figma prototype: Complete walkthrough video testing the end-to-end PDI automation flow with dealership teams.",
}: FigmaPrototypeVideoProps) {
  const videoSrc = src || "/PDIPrototype.mov";

  return (
    <div className="w-full bg-[#FFFFFF] border border-[rgba(31,26,20,0.168)] rounded-2xl p-6 sm:p-8 flex flex-col items-center gap-6 shadow-xl text-[#1F1A14]">
      {/* Header Bar */}
      <div className="w-full flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(31,26,20,0.112)] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#1F1A14] animate-pulse" />
          <span className="text-[0.8rem] font-mono uppercase tracking-wider text-[#1F1A14] font-semibold">
            Figma Prototype Overview • Flow Recording
          </span>
        </div>
        <span className="text-[0.74rem] font-mono text-[#6B6158] bg-[#EEF8FD] px-3 py-1 rounded-full border border-[rgba(31,26,20,0.112)]">
          Tested with 3 Dealerships
        </span>
      </div>

      {/* Centered Device Showcase */}
      <div className="relative w-full flex items-center justify-center py-2 sm:py-4">
        {/* The recording already shows the phone, so no extra frame or shadow */}
        <div className="relative w-full max-w-[310px] sm:max-w-[340px]">
          {/* video aspect ratio 650/1264 */}
          {/* trimmed to the recorded phone's own outline, so the black around it is hidden */}
          <div
            className="w-full relative aspect-[650/1264]"
            style={{ clipPath: "inset(1.9% 4.4% 2.1% 4% round 12.8% / 6.6%)" }}
          >
            <video
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-cover block"
            >
              <source src={videoSrc} type="video/quicktime" />
              <source src={videoSrc} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>

      {/* Caption */}
      <p className="text-[0.86rem] text-[#5E554C] text-center max-w-xl leading-relaxed">
        {caption}
      </p>
    </div>
  );
}

export default FigmaPrototypeVideo;
