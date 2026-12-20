"use client";

import React, { useState } from "react";
import PhoneSlot from "./PhoneSlot";
import ImageSlot from "../osprey/ImageSlot";
import { pdiImages } from "./pdi-images";

interface RoleConfig {
  id: "supervisor" | "technician" | "admin";
  name: string;
  badge: string;
  whatItDoes: string;
  primaryAction: string;
  location: string;
  slotLabel: string;
  isPhone: boolean;
  src: string;
}

const roles: RoleConfig[] = [
  {
    id: "supervisor",
    name: "Supervisor",
    badge: "Showroom floor",
    whatItDoes:
      "Hands out the work. Sees all vehicles in the showroom, assigns them to a technician, handles vehicles that are not OK, and creates job cards for repair.",
    primaryAction: "Assign vehicles, review Not OK list, generate job cards",
    location: "Dealership Showroom",
    slotLabel: "Supervisor vehicle list",
    isPhone: true,
    src: pdiImages.supervisorVehicleList,
  },
  {
    id: "technician",
    name: "Technician",
    badge: "Workshop inspection bay",
    whatItDoes:
      "Does the inspection. Sees only the vehicles assigned to them and works through the three parts.",
    primaryAction: "Run 3-part guided inspection, flag issues, complete PDI",
    location: "Inspection Bay",
    slotLabel: "Technician assigned list",
    isPhone: true,
    src: pdiImages.technicianAssignedList,
  },
  {
    id: "admin",
    name: "Admin (HMSI)",
    badge: "Headquarters",
    whatItDoes:
      "Looks after the checklist. Decides which checkpoints apply to each vehicle model and tracks every vehicle's PDI.",
    primaryAction: "Configure model checklists & monitor global dealer PDI status",
    location: "HMSI Headquarters",
    slotLabel: "Admin checklist",
    isPhone: false,
    src: pdiImages.adminChecklist,
  },
];

export function PdiRoleSwitcher() {
  const [activeRoleId, setActiveRoleId] = useState<"supervisor" | "technician" | "admin">("supervisor");

  const activeRole = roles.find((r) => r.id === activeRoleId) || roles[0];

  return (
    <div className="w-full bg-[#FFFFFF] border border-[rgba(31,26,20,0.168)] rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-xl text-[#1F1A14]">
      {/* 3-Role Tab Buttons */}
      <div
        role="tablist"
        aria-label="PDI User Roles"
        className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-1.5 rounded-xl bg-[#EEF8FD] border border-[rgba(31,26,20,0.112)]"
      >
        {roles.map((role) => {
          const isActive = role.id === activeRoleId;
          const isDashed = role.id === "admin";
          return (
            <button
              key={role.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveRoleId(role.id)}
              className={`py-3 px-4 rounded-lg text-[0.88rem] font-medium transition-all duration-200 cursor-pointer flex flex-col items-center justify-center gap-1 ${
                isActive
                  ? "bg-[#1F1A14] text-[#FFFFFF] shadow-lg shadow-[rgba(31,26,20,0.15)]"
                  : `text-[#5E554C] hover:text-[#1F1A14] hover:bg-[rgba(31,26,20,0.07)] ${
                      isDashed ? "border border-dashed border-[rgba(31,26,20,0.28)]" : ""
                    }`
              }`}
            >
              <span className="font-semibold">{role.name}</span>
              <span
                className={`text-[0.68rem] tracking-wider uppercase font-mono ${
                  isActive ? "text-white/80" : "text-[#6B6158]"
                }`}
              >
                {role.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Role Summary Card + Screen Slot */}
      <div
        className={`p-6 sm:p-8 rounded-xl bg-[#EEF8FD] border flex flex-col lg:flex-row items-center gap-8 ${
          activeRole.id === "admin"
            ? "border-dashed border-[rgba(31,26,20,0.36)]"
            : "border-[rgba(31,26,20,0.14)]"
        }`}
      >
        {/* Left: Role Details */}
        <div className="flex-1 flex flex-col gap-4 text-left">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[0.72rem] font-mono uppercase tracking-wider bg-[rgba(31,26,20,0.09)] text-[#1F1A14] border border-[rgba(31,26,20,0.27)]">
              {activeRole.location}
            </span>
            {activeRole.id === "admin" && (
              <span className="px-2.5 py-0.5 rounded text-[0.68rem] font-mono uppercase tracking-wider bg-white/10 text-[#3F372F]">
                Dashed Border: Non-Showroom
              </span>
            )}
          </div>

          <h3 className="text-[1.3rem] font-bold text-[#1F1A14]">
            {activeRole.name}
          </h3>

          <div className="p-4 rounded-lg bg-[#FFFFFF] border border-[rgba(31,26,20,0.084)]">
            <span className="text-[0.72rem] font-mono uppercase tracking-wider text-[#6B6158] block mb-1">
              What this role does
            </span>
            <p className="text-[0.94rem] text-[#1F1A14] leading-relaxed">
              {activeRole.whatItDoes}
            </p>
          </div>

          <div className="text-[0.84rem] text-[#5E554C] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1F1A14]" />
            <span>Key actions: <strong className="text-[#1F1A14]">{activeRole.primaryAction}</strong></span>
          </div>
        </div>

        {/* Right: Screen Slot (PhoneSlot for Supervisor & Technician, ImageSlot for HMSI Admin) */}
        <div
          className={`w-full shrink-0 flex justify-center transition-all duration-300 ${
            activeRole.isPhone ? "lg:w-[320px]" : "lg:w-[480px]"
          }`}
        >
          {activeRole.isPhone ? (
            <PhoneSlot
              label={activeRole.slotLabel}
              src={activeRole.src}
              caption={`${activeRole.name} view: Focused solely on what this role needs.`}
            />
          ) : (
            <div className="w-full">
              <ImageSlot
                label={activeRole.slotLabel}
                aspectRatio="auto"
                src={pdiImages.adminChecklist || activeRole.src}
                caption="HMSI Admin portal: Web-based checklist & per-model rule manager."
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PdiRoleSwitcher;
