"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";

export interface ImageSlotProps {
  label: string;
  aspectRatio?: string; // e.g. "16/9", "16/10", "4/3", "21/9"
  caption?: string;
  src?: string;
  className?: string;
  alignment?: "center" | "left" | "right";
  objectFit?: "cover" | "contain";
  objectPosition?: "top" | "center" | "bottom";
  scrollable?: boolean;
  maxScrollHeight?: string;
  inSlider?: boolean;
  alt?: string;
}

export function ImageSlot({
  label,
  aspectRatio = "16/10",
  caption,
  src,
  className = "",
  alignment = "center",
  objectFit = "cover",
  objectPosition = "top",
  scrollable = false,
  maxScrollHeight,
  inSlider = false,
  alt,
}: ImageSlotProps) {
  const hasImage = Boolean(src && src.trim().length > 0);
  const isAutoRatio = aspectRatio === "auto";
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  const effectiveMaxHeight = maxScrollHeight || (scrollable ? "520px" : "820px");
  const showScrollHeader = scrollable || isOverflowing;

  const checkOverflow = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setIsOverflowing(el.scrollHeight > el.clientHeight + 4);
  }, []);

  useEffect(() => {
    if (!hasImage || inSlider) return;
    checkOverflow();
    const el = scrollContainerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(checkOverflow);
    ro.observe(el);
    return () => ro.disconnect();
  }, [hasImage, inSlider, checkOverflow, src, effectiveMaxHeight]);

  return (
    <figure className={`w-full flex flex-col gap-2.5 ${className}`}>
      <div
        className={`w-full relative overflow-hidden rounded-xl transition-all duration-300 ${
          isAutoRatio && !hasImage ? "aspect-[16/10]" : ""
        } ${inSlider ? "h-full" : ""}`}
        style={
          !hasImage || inSlider
            ? isAutoRatio
              ? undefined
              : { aspectRatio }
            : undefined
        }
      >
        {hasImage ? (
          inSlider ? (
            <div
              className={`w-full relative rounded-xl overflow-hidden bg-[#FFFFFF] shadow-[0_16px_40px_rgba(0,0,0,0.45)] border border-[rgba(31,26,20,0.14)] ${
                isAutoRatio ? "h-auto" : "h-full"
              }`}
            >
              <img
                src={src}
                alt={alt || caption || label}
                className={`w-full block ${
                  isAutoRatio
                    ? "h-auto"
                    : `h-full ${
                        objectFit === "contain" ? "object-contain" : "object-cover"
                      } ${
                        objectPosition === "center"
                          ? "object-center"
                          : objectPosition === "bottom"
                          ? "object-bottom"
                          : "object-top"
                      }`
                }`}
                loading="lazy"
              />
            </div>
          ) : (
            <div
              className="w-full relative rounded-xl overflow-hidden bg-[#FFFFFF] shadow-[0_16px_40px_rgba(0,0,0,0.45)] border border-[rgba(31,26,20,0.14)] flex flex-col"
              style={{ maxHeight: effectiveMaxHeight }}
            >
              {showScrollHeader && (
                <div className="flex items-center justify-between px-3.5 py-2 bg-[#EEF8FD] border-b border-[rgba(31,26,20,0.112)] shrink-0 z-10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[rgba(31,26,20,0.28)]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[rgba(31,26,20,0.28)]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[rgba(31,26,20,0.28)]" />
                  </div>
                  <span className="text-[0.68rem] font-mono text-[#6B6158] tracking-wider uppercase">
                    Scroll to view full page
                  </span>
                </div>
              )}
              {/* Only a scroll box when the image is taller than the frame.
                  No overscroll containment: once the image reaches its top or
                  bottom, the wheel / two-finger scroll carries on to the page. */}
              <div
                ref={scrollContainerRef}
                className={`w-full flex-1 ${showScrollHeader ? "overflow-y-auto" : "overflow-hidden"}`}
              >
                <img
                  src={src}
                  alt={alt || caption || label}
                  onLoad={checkOverflow}
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </div>
            </div>
          )
        ) : (
          <div
            role="img"
            aria-label={`Placeholder frame for ${label}`}
            className={`w-full h-full rounded-xl flex flex-col p-6 select-none ${
              alignment === "left"
                ? "items-start text-left justify-center pl-8 sm:pl-16"
                : alignment === "right"
                ? "items-end text-right justify-center pr-8 sm:pr-16"
                : "items-center text-center justify-center"
            }`}
            style={{
              backgroundColor: "#FFFFFF",
              backgroundImage: `
                linear-gradient(to right, rgba(31, 26, 20, 0.049) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(31, 26, 20, 0.049) 1px, transparent 1px)
              `,
              backgroundSize: "28px 28px",
              border: "1.5px dashed rgba(191, 75, 10, 0.35)",
            }}
          >
            <div
              className={`flex flex-col ${
                alignment === "left"
                  ? "items-start text-left max-w-[280px]"
                  : alignment === "right"
                  ? "items-end text-right max-w-[280px]"
                  : "items-center text-center max-w-md"
              }`}
            >
              {/* Soft decorative frame icon */}
              <div className="w-11 h-11 rounded-lg bg-[rgba(31,26,20,0.048)] border border-[rgba(31,26,20,0.18)] flex items-center justify-center mb-2.5 text-[#1F1A14]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              </div>

              <p className="text-[0.92rem] font-medium text-[#3F372F] tracking-normal leading-snug">
                Add screen: <span className="text-[#1F1A14] font-semibold">{label}</span>
              </p>
              <span className="text-[0.72rem] text-[#6B6158] tracking-wider uppercase mt-1 font-mono">
                {aspectRatio} Frame
              </span>
            </div>
          </div>
        )}
      </div>

      {caption && (
        <figcaption className="text-[0.88rem] text-[#5E554C] leading-relaxed px-1">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export default ImageSlot;
