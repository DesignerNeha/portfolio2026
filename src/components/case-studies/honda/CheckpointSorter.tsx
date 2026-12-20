"use client";

import React from "react";
import PhoneSlot from "./PhoneSlot";
import { pdiImages } from "./pdi-images";

export function CheckpointSorter() {
  return (
    <div className="w-full bg-[#FFFFFF] border border-[rgba(31,26,20,0.168)] rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-xl text-[#1F1A14]">
      <div className="flex flex-col gap-1 text-left">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#1F1A14]" />
          <span className="text-[0.82rem] font-mono uppercase tracking-wider text-[#1F1A14] font-semibold">
            The 3 Inspection Interfaces
          </span>
        </div>
        <p className="text-[0.88rem] text-[#5E554C] mt-1">
          Technicians move through Initial check, Functional check, and Road test in strict sequence.
        </p>
      </div>

      {/* the 3 screens side by side, each with its own caption */}
      <div className="w-full py-4 flex flex-col sm:flex-row sm:flex-wrap items-center sm:items-start justify-center gap-8 sm:gap-x-8 sm:gap-y-10">
        <div className="shrink-0 transition-transform duration-300 hover:-translate-y-1.5">
          <PhoneSlot
            label="Initial check screen"
            src={pdiImages.initialCheckScreen}
            caption="Part 1: Body condition, tool kit, battery, fuses, MIL code."
            className="w-[240px] sm:w-[260px]"
          />
        </div>

        <div className="shrink-0 transition-transform duration-300 hover:-translate-y-1.5">
          <PhoneSlot
            label="Functional check screen"
            src={pdiImages.functionalCheckScreen}
            caption="Part 2: Handlebars, brakes, tyres, lights, switches, horn."
            className="w-[240px] sm:w-[260px]"
          />
        </div>

        <div className="shrink-0 transition-transform duration-300 hover:-translate-y-1.5">
          <PhoneSlot
            label="Road test screen"
            src={pdiImages.roadTestScreen}
            caption="Part 3: Driving performance, suspension, leaks, emission check."
            className="w-[240px] sm:w-[260px]"
          />
        </div>
      </div>
    </div>
  );
}

export default CheckpointSorter;
