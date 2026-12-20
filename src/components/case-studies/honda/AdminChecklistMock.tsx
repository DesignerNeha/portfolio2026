"use client";

import React from "react";
import ImageSlot from "../osprey/ImageSlot";
import { pdiImages } from "./pdi-images";

export function AdminChecklistMock() {
  return (
    <div className="w-full bg-[#FFFFFF] border border-[rgba(31,26,20,0.168)] rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-xl text-[#1F1A14]">
      {/* Header */}
      <div className="flex flex-col gap-1 text-left">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#1F1A14]" />
          <span className="text-[0.82rem] font-mono uppercase tracking-wider text-[#1F1A14] font-semibold">
            Admin Master Management Screens
          </span>
        </div>
        <p className="text-[0.88rem] text-[#5E554C] mt-1">
          HMSI admins manage the central checklist, assign rules per vehicle model, and track showroom PDI health.
        </p>
      </div>

      {/* Visual Slots: 2 Admin Screens Side-by-Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        <ImageSlot
          label="Admin checklist configuration"
          aspectRatio="auto"
          src={pdiImages.adminPerModelCheckpoints}
          caption="1. Admin checklist: Central repository of inspection checkpoints and per-model assignment rules."
        />
        <ImageSlot
          label="Admin vehicle tracking"
          aspectRatio="auto"
          src={pdiImages.adminVehicleTracking}
          caption="2. Vehicle tracking: Pan-India monitoring of showroom PDI throughput and pending repair cycles."
        />
      </div>
    </div>
  );
}

export default AdminChecklistMock;
