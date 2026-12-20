"use client";

import React, { useState } from "react";

interface MilestoneStage {
  id: string;
  title: string;
  desc: string;
  samplePct: string;
  status: "Completed" | "In progress" | "Upcoming";
}

const STAGES: MilestoneStage[] = [
  {
    id: "raw",
    title: "Raw Material",
    desc: "Sourcing and verifying fabric, threads, and trims against approved specifications.",
    samplePct: "100%",
    status: "Completed",
  },
  {
    id: "cutting",
    title: "Cutting",
    desc: "Spreading fabric layers and precision pattern cutting for the bulk order.",
    samplePct: "100%",
    status: "Completed",
  },
  {
    id: "stitching",
    title: "Stitching/Sewing",
    desc: "Assembling garments across the production line. This is the primary manufacturing phase.",
    samplePct: "65%",
    status: "In progress",
  },
  {
    id: "finishing",
    title: "Finishing",
    desc: "Washing, pressing, thread trimming, and button/zipper attachment.",
    samplePct: "0%",
    status: "Upcoming",
  },
  {
    id: "qc",
    title: "QC",
    desc: "Quality control inspection against the golden sample, checking measurements and tolerances.",
    samplePct: "0%",
    status: "Upcoming",
  },
  {
    id: "packing",
    title: "Packing",
    desc: "Folding, poly-bagging, size-ratio tagging, and carton boxing for final carrier pickup.",
    samplePct: "0%",
    status: "Upcoming",
  },
];

export function MilestoneTracker() {
  const [activeStage, setActiveStage] = useState(2); // Stitching/Sewing (65%)

  const current = STAGES[activeStage];
  const progressPercent = (activeStage / (STAGES.length - 1)) * 100;

  return (
    <div className="w-full bg-[#FFFFFF] border border-[rgba(31,26,20,0.168)] rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl text-[#1F1A14]">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(31,26,20,0.112)] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#1F1A14] animate-pulse" />
          <span className="text-[0.78rem] font-mono uppercase tracking-wider text-[#1F1A14] font-semibold">
            Live Order Tracking
          </span>
          <span className="text-[0.7rem] font-mono uppercase px-2 py-0.5 rounded bg-[rgba(31,26,20,0.09)] border border-[rgba(31,26,20,0.27)] text-[#1F1A14]">
            Sample data
          </span>
        </div>

        <div className="flex items-center gap-2 text-[0.75rem] font-mono text-[#6B6158]">
          <span>Order #NL-88492</span>
          <span>•</span>
          <span className="text-[#1F1A14]">Stitching at 65%</span>
        </div>
      </div>

      <div className="flex flex-col gap-1 text-left">
        <h4 className="text-[1.1rem] font-semibold text-[#1F1A14]">
          Six Manufacturing Stages (Click any stage)
        </h4>
        <p className="text-[0.88rem] text-[#5E554C] leading-relaxed">
          Instead of an uninformative &ldquo;Processing&rdquo; label, buyers follow each discrete manufacturing phase with its own live progress.
        </p>
      </div>

      {/* Stepper Rail */}
      <div className="relative py-4">
        {/* Background Track */}
        <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 h-1.5 bg-[#EEF8FD] rounded-full border border-[rgba(31,26,20,0.112)]" />

        {/* Progress Fill */}
        <div
          className="absolute top-1/2 left-4 -translate-y-1/2 h-1.5 bg-gradient-to-r from-[#1F1A14] to-[#1F1A14] rounded-full transition-all duration-300"
          style={{ width: `calc(${progressPercent}% * 0.92)` }}
        />

        {/* Stage Nodes */}
        <div className="relative flex justify-between items-center z-10">
          {STAGES.map((stage, idx) => {
            const isCompleted = idx < activeStage;
            const isCurrent = idx === activeStage;

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStage(idx)}
                aria-label={`View stage ${idx + 1}: ${stage.title}`}
                className="flex flex-col items-center gap-2 group cursor-pointer focus:outline-none"
              >
                <div
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all ${
                    isCurrent
                      ? "bg-[#1F1A14] text-white ring-4 ring-[#1F1A14]/30 scale-110 shadow-lg"
                      : isCompleted
                      ? "bg-[#FFFFFF] border border-[#1F1A14] text-[#1F1A14]"
                      : "bg-[#EEF8FD] border border-[rgba(31,26,20,0.21)] text-[#6B6158] hover:border-[rgba(31,26,20,0.42)] hover:text-[#1F1A14]"
                  }`}
                >
                  {isCompleted ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <span>{idx + 1}</span>
                  )}
                </div>

                <span
                  className={`text-[0.72rem] sm:text-[0.78rem] font-medium text-center hidden sm:block max-w-[80px] transition-colors ${
                    isCurrent
                      ? "text-[#1F1A14] font-semibold"
                      : "text-[#6B6158] group-hover:text-[#1F1A14]"
                  }`}
                >
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Stage Detail Card */}
      <div className="p-4 sm:p-5 rounded-xl bg-[#EEF8FD] border border-[rgba(31,26,20,0.112)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left">
        <div className="flex flex-col gap-1 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="text-[0.74rem] font-mono uppercase tracking-wider text-[#1F1A14] font-semibold">
              Stage {activeStage + 1} of 6
            </span>
            <span className="text-xs text-[#6B6158]">•</span>
            <span className="text-[0.75rem] font-mono text-[#6B6158]">
              Status: {current.status}
            </span>
          </div>
          <h5 className="text-[1.05rem] font-semibold text-[#1F1A14]">
            {current.title} — {current.samplePct}
          </h5>
          <p className="text-[0.85rem] text-[#5E554C] leading-relaxed">
            {current.desc}
          </p>
        </div>

        <div className="shrink-0 p-3 rounded-lg bg-[#FFFFFF] border border-[rgba(31,26,20,0.112)] flex sm:flex-col items-center gap-2 w-full sm:w-auto justify-between sm:justify-center">
          <span className="text-[0.72rem] font-mono text-[#6B6158] uppercase">Phase Progress</span>
          <span className="text-xl font-bold font-mono text-[#1F1A14]">{current.samplePct}</span>
        </div>
      </div>
    </div>
  );
}

export default MilestoneTracker;
