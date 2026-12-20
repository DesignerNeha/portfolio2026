"use client";

import React, { useState, useEffect } from "react";

interface PdiJourneyDiagramProps {
  highlightSteps?: number[];
  autoStartStep?: number;
}

interface StepData {
  num: number;
  actor: "Supervisor" | "Technician" | "System / Loop";
  title: string;
  desc: string;
  badgeColor: string;
}

const steps: StepData[] = [
  {
    num: 1,
    actor: "Supervisor",
    title: "Pick vehicles",
    desc: "Supervisor picks one or more vehicles waiting in showroom.",
    badgeColor: "#1F1A14",
  },
  {
    num: 2,
    actor: "Supervisor",
    title: "Assign technician",
    desc: "Supervisor taps Assign technician and chooses one technician.",
    badgeColor: "#1F1A14",
  },
  {
    num: 3,
    actor: "Technician",
    title: "List update",
    desc: "The vehicles appear on that technician's list in real time.",
    badgeColor: "#1F1A14",
  },
  {
    num: 4,
    actor: "Technician",
    title: "3-Part inspection",
    desc: "Technician opens a vehicle and does the Initial check, then the Functional check, then the Road test.",
    badgeColor: "#1F1A14",
  },
  {
    num: 5,
    actor: "Technician",
    title: "Complete PDI",
    desc: "Technician sees the list of issues, if there are any, and taps Complete PDI.",
    badgeColor: "#1F1A14",
  },
  {
    num: 6,
    actor: "System / Loop",
    title: "No issues → Completed",
    desc: "No issues found: the vehicle moves to the supervisor's Completed PDI list.",
    badgeColor: "#1F1A14",
  },
  {
    num: 7,
    actor: "Supervisor",
    title: "Issues found → Not OK",
    desc: "Issues found: the vehicle moves to the supervisor's Not OK list. The supervisor creates a job card and the vehicle goes to repair.",
    badgeColor: "#1F1A14",
  },
  {
    num: 8,
    actor: "System / Loop",
    title: "Repaired → Loop back to Step 2",
    desc: "After repair the vehicle comes back to the supervisor's main list. The supervisor assigns it again and the PDI is repeated.",
    badgeColor: "#1F1A14",
  },
];

export function PdiJourneyDiagram({
  highlightSteps,
  autoStartStep = 1,
}: PdiJourneyDiagramProps) {
  const [currentStep, setCurrentStep] = useState<number>(autoStartStep);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev >= 8 ? 1 : prev + 1));
    }, 2800);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => {
    setIsPlaying(false);
    setCurrentStep((prev) => (prev >= 8 ? 1 : prev + 1));
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setCurrentStep((prev) => (prev <= 1 ? 8 : prev - 1));
  };

  const activeStepData = steps.find((s) => s.num === currentStep) || steps[0];

  return (
    <div className="w-full bg-[#FFFFFF] border border-[rgba(31,26,20,0.168)] rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-xl text-[#1F1A14]">
      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#EEF8FD] border border-[rgba(31,26,20,0.112)]">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-[#1F1A14] text-[#FFFFFF] font-mono font-bold text-[0.85rem] flex items-center justify-center shadow-md">
            {currentStep}
          </span>
          <div>
            <span className="text-[0.72rem] font-mono uppercase tracking-wider text-[#6B6158] block">
              Step {currentStep} of 8 • {activeStepData.actor}
            </span>
            <span className="text-[0.95rem] font-semibold text-[#1F1A14]">
              {activeStepData.title}
            </span>
          </div>
        </div>

        {/* Player Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            className="px-3 py-1.5 rounded-lg text-[0.82rem] font-medium bg-[#EEF8FD] border border-[rgba(31,26,20,0.14)] text-[#5E554C] hover:text-[#1F1A14] hover:bg-[#E2F1FA] transition-all cursor-pointer"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-4 py-1.5 rounded-lg text-[0.82rem] font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              isPlaying
                ? "bg-[#1F1A14] text-[#FFFFFF] shadow-md shadow-[rgba(31,26,20,0.2)]"
                : "bg-[#EEF8FD] border border-[rgba(31,26,20,0.21)] text-[#1F1A14] hover:bg-[#E2F1FA]"
            }`}
          >
            {isPlaying ? (
              <>
                <span className="w-2 h-2 rounded-sm bg-white" /> Pause
              </>
            ) : (
              <>
                <span>▶</span> Play journey
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="px-3.5 py-1.5 rounded-lg text-[0.82rem] font-semibold bg-[#1F1A14] text-[#FFFFFF] hover:bg-[#1F1A14] transition-all shadow-md cursor-pointer"
          >
            Next step →
          </button>
        </div>
      </div>

      {/* Current Step Active Callout */}
      <div className="p-4 rounded-xl bg-[rgba(31,26,20,0.04)] border border-[rgba(31,26,20,0.225)] text-left">
        <p className="text-[0.95rem] text-[#1F1A14] leading-relaxed">
          <strong className="text-[#1F1A14] font-semibold">
            {activeStepData.actor}:{" "}
          </strong>
          {activeStepData.desc}
        </p>
      </div>

      {/* Background Admin Lane (Dashed) */}
      <div className="w-full rounded-xl border border-dashed border-[rgba(31,26,20,0.315)] bg-[rgba(31,26,20,0.04)] p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
        <div className="flex items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded text-[0.68rem] font-mono uppercase tracking-wider bg-[rgba(31,26,20,0.09)] text-[#1F1A14] border border-[rgba(31,26,20,0.27)]">
            Admin Lane (HMSI)
          </span>
          <span className="text-[0.85rem] text-[#3F372F]">
            Sets the checklist for each vehicle model and tracks every vehicle&apos;s PDI.
          </span>
        </div>
        <span className="text-[0.72rem] font-mono text-[#6B6158] shrink-0">
          Governs Steps 1–8
        </span>
      </div>

      {/* 8-Step Grid Diagram */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
        {steps.map((step) => {
          const isCurrent = step.num === currentStep;
          const isHighlighted =
            highlightSteps && highlightSteps.includes(step.num);

          return (
            <div
              key={step.num}
              onClick={() => {
                setIsPlaying(false);
                setCurrentStep(step.num);
              }}
              className={`p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[140px] relative ${
                isCurrent
                  ? "bg-[#FFFFFF] border-[#1F1A14] shadow-lg shadow-[rgba(31,26,20,0.125)] ring-2 ring-[#1F1A14]/50 scale-[1.02]"
                  : isHighlighted
                  ? "bg-[#E2F1FA] border-[#1F1A14]/60 shadow-md ring-1 ring-[#1F1A14]/30"
                  : "bg-[#EEF8FD] border-[rgba(31,26,20,0.112)] hover:border-[rgba(31,26,20,0.28)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`w-6 h-6 rounded-full font-mono text-[0.75rem] font-bold flex items-center justify-center ${
                      isCurrent
                        ? "bg-[#1F1A14] text-white"
                        : "bg-[rgba(31,26,20,0.08)] text-[#3F372F]"
                    }`}
                  >
                    {step.num}
                  </span>
                  <span className="text-[0.68rem] font-mono uppercase tracking-wider text-[#6B6158]">
                    {step.actor}
                  </span>
                </div>
                <h4 className="text-[0.92rem] font-semibold text-[#1F1A14] leading-snug">
                  {step.title}
                </h4>
                <p className="text-[0.78rem] text-[#5E554C] mt-1.5 line-clamp-3 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* Loop back indicator on step 8 */}
              {step.num === 8 && (
                <div className="mt-2.5 pt-2 border-t border-[rgba(31,26,20,0.225)] flex items-center gap-1.5 text-[0.72rem] font-mono text-[#1F1A14] font-semibold">
                  <span>↺ Loop back to Step 2</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Visual Step 8 Loop Banner */}
      <div className="p-3.5 rounded-xl bg-[#EEF8FD] border border-[rgba(31,26,20,0.18)] flex items-center justify-between text-left">
        <div className="flex items-center gap-2.5 text-[0.84rem] text-[#5E554C]">
          <span className="text-[#1F1A14] text-lg font-bold">↺</span>
          <span>
            <strong className="text-[#1F1A14]">Step 8 Loop:</strong> Repaired vehicles return to the supervisor&apos;s main list, get assigned again, and the PDI is repeated from scratch.
          </span>
        </div>
        <span className="text-[0.72rem] font-mono text-[#6B6158] hidden sm:inline">
          Closed-loop accountability
        </span>
      </div>
    </div>
  );
}

export default PdiJourneyDiagram;
