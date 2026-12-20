"use client";

import React, { useState } from "react";

interface RoleInfo {
  id: string;
  title: string;
  tagline: string;
  description: string;
  onboardingNeeds: string[];
}

const ROLES: RoleInfo[] = [
  {
    id: "manufacturer",
    title: "Manufacturer",
    tagline: "Factory operations & production floor",
    description:
      "Sets up factory production capacity, machinery lines, minimum batch lead times, and initial product catalogs.",
    onboardingNeeds: [
      "Machinery lines & daily unit capacity",
      "Factory address & manufacturing license",
      "GSTIN & direct bank settlement details",
    ],
  },
  {
    id: "vendor",
    title: "Vendor",
    tagline: "Fabric & trims supplier",
    description:
      "Uploads raw material inventory, mill certifications, volume pricing tiers, and Minimum Order Quantities (MOQs).",
    onboardingNeeds: [
      "Fabric & trims catalog upload",
      "Graded bulk pricing discount brackets",
      "GSTIN & trade license verification",
    ],
  },
  {
    id: "buyer",
    title: "Buyer",
    tagline: "Retail store owner & procurement lead",
    description:
      "Bypasses catalog publishing entirely. Flow captures retail store footprint, preferred product categories, and billing info.",
    onboardingNeeds: [
      "Retail store name & business location",
      "Preferred categories (menswear, womenswear, essentials)",
      "GSTIN for tax-compliant wholesale invoices",
    ],
  },
];

export function RoleSelector() {
  const [activeRole, setActiveRole] = useState<string>("buyer");

  const current = ROLES.find((r) => r.id === activeRole) || ROLES[2];

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Role Selection Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {ROLES.map((role) => {
          const isActive = activeRole === role.id;

          return (
            <button
              key={role.id}
              type="button"
              onClick={() => setActiveRole(role.id)}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-1.5 ${
                isActive
                  ? "bg-[#E2F1FA] border-[#1F1A14] shadow-lg ring-1 ring-[#1F1A14]"
                  : "bg-[#FFFFFF] border-[rgba(31,26,20,0.112)] hover:border-[rgba(31,26,20,0.28)] text-[#5E554C]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[1.02rem] font-bold text-[#1F1A14]">
                  {role.title}
                </span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    isActive ? "bg-[#1F1A14]" : "bg-[rgba(31,26,20,0.28)]"
                  }`}
                />
              </div>
              <span className="text-[0.78rem] text-[#6B6158] font-mono">
                {role.tagline}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Role Summary */}
      <div className="p-5 rounded-xl bg-[#EEF8FD] border border-[rgba(31,26,20,0.112)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left">
        <div className="flex flex-col gap-1 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="text-[0.74rem] font-mono uppercase tracking-wider text-[#1F1A14] font-semibold">
              Onboarding Path: {current.title}
            </span>
          </div>
          <p className="text-[0.88rem] text-[#5E554C] leading-relaxed">
            {current.description}
          </p>
        </div>

        <div className="flex flex-col gap-1 sm:text-right shrink-0">
          <span className="text-[0.7rem] font-mono uppercase text-[#6B6158]">
            Key Onboarding Requisite
          </span>
          <span className="text-[0.82rem] font-mono text-[#1F1A14] bg-[#FFFFFF] px-2.5 py-1 rounded border border-[rgba(31,26,20,0.112)]">
            GSTIN & Business Verification
          </span>
        </div>
      </div>
    </div>
  );
}

export default RoleSelector;
