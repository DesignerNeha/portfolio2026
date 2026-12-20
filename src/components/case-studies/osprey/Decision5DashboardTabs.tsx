"use client";

import React, { useState } from "react";
import ImageSlot from "./ImageSlot";
import { ospreyImages } from "./osprey-images";

export function Decision5DashboardTabs() {
  const [activeTab, setActiveTab] = useState<"budget" | "parts" | "prep">("budget");

  return (
    <div className="w-full bg-[#FFFFFF] border border-[rgba(31,26,20,0.168)] rounded-2xl p-6 sm:p-8 flex flex-col gap-8 shadow-xl text-[#1F1A14]">
      {/* 3-Tab Switcher Component */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1F1A14]" />
            <span className="text-[0.8rem] font-semibold uppercase tracking-wider text-[#1F1A14]">
              QM Role Dashboard — Tabbed Module Switcher
            </span>
          </div>
          <span className="text-[0.75rem] font-mono text-[#6B6158]">
            Single-viewport layout
          </span>
        </div>

        {/* Tab Buttons */}
        <div
          role="tablist"
          aria-label="QM Dashboard Section Tabs"
          className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 rounded-xl bg-[#EEF8FD] border border-[rgba(31,26,20,0.112)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "budget"}
            onClick={() => setActiveTab("budget")}
            className={`py-2.5 px-4 rounded-lg text-[0.85rem] font-medium transition-all duration-200 cursor-pointer ${
              activeTab === "budget"
                ? "bg-[#1F1A14] text-[#FFFFFF] shadow-md"
                : "text-[#5E554C] hover:text-[#1F1A14] hover:bg-[rgba(31,26,20,0.07)]"
            }`}
          >
            1. Budget Monitoring
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "parts"}
            onClick={() => setActiveTab("parts")}
            className={`py-2.5 px-4 rounded-lg text-[0.85rem] font-medium transition-all duration-200 cursor-pointer ${
              activeTab === "parts"
                ? "bg-[#1F1A14] text-[#FFFFFF] shadow-md"
                : "text-[#5E554C] hover:text-[#1F1A14] hover:bg-[rgba(31,26,20,0.07)]"
            }`}
          >
            2. Part Details
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "prep"}
            onClick={() => setActiveTab("prep")}
            className={`py-2.5 px-4 rounded-lg text-[0.85rem] font-medium transition-all duration-200 cursor-pointer ${
              activeTab === "prep"
                ? "bg-[#1F1A14] text-[#FFFFFF] shadow-md"
                : "text-[#5E554C] hover:text-[#1F1A14] hover:bg-[rgba(31,26,20,0.07)]"
            }`}
          >
            3. Preparation Status
          </button>
        </div>

        {/* Active Tab Screen Slot */}
        <div className="w-full mt-2">
          {activeTab === "budget" && (
            <ImageSlot
              label="QM dashboard: Budget monitoring"
              aspectRatio="auto"
              maxScrollHeight="600px"
              src={ospreyImages.qmDashboardBudget}
              caption="Tab 1: Budget monitoring shows allocated campaign expenditure, cost burn, and warranty claim tracking in real time."
            />
          )}
          {activeTab === "parts" && (
            <ImageSlot
              label="QM dashboard: Part details"
              aspectRatio="auto"
              maxScrollHeight="600px"
              src={ospreyImages.qmDashboardPartDetails}
              caption="Tab 2: Part details presents replacement kit inventories, superseded part codes, and supplier delivery readiness."
            />
          )}
          {activeTab === "prep" && (
            <ImageSlot
              label="QM dashboard: Field fix preparation status"
              aspectRatio="auto"
              maxScrollHeight="600px"
              src={ospreyImages.qmDashboardPrepStatus}
              caption="Tab 3: Field fix preparation status tracks bulletin readiness, technician training guides, and market sign-offs."
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Decision5DashboardTabs;
