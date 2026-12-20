"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import ImageSlot from "./ImageSlot";

export interface BeforeAfterSliderProps {
  beforeLabel: string;
  afterLabel: string;
  beforeSrc?: string;
  afterSrc?: string;
  aspectRatio?: string;
  caption?: string;
  initialPosition?: number; // 0 to 100
  className?: string;
  /**
   * Size the box to the before image (its full height shows) and let a taller
   * after image scroll inside it.
   */
  fitToBefore?: boolean;
}

export function BeforeAfterSlider({
  beforeLabel,
  afterLabel,
  beforeSrc,
  afterSrc,
  aspectRatio = "16/9",
  caption,
  initialPosition = 50,
  className = "",
  fitToBefore = false,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(initialPosition);
  const [beforeRatio, setBeforeRatio] = useState<string | null>(null);

  // the box takes the before image's own shape once its size is known
  useEffect(() => {
    if (!fitToBefore || !beforeSrc) return;
    const img = new Image();
    img.onload = () => {
      if (img.naturalWidth && img.naturalHeight) setBeforeRatio(`${img.naturalWidth}/${img.naturalHeight}`);
    };
    img.src = beforeSrc;
    return () => {
      img.onload = null;
    };
  }, [fitToBefore, beforeSrc]);
  const boxRatio = (fitToBefore && beforeRatio) || aspectRatio;
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(Math.round(pct * 10) / 10);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // a press on the after image's scrollbar scrolls it, it does not move the divider
    const t = e.target as HTMLElement;
    if (t.dataset.afterScroll !== undefined && e.nativeEvent.offsetX > t.clientWidth) return;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      updatePosition(e.clientX);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already lost
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      setPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      setPosition((prev) => Math.min(100, prev + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div className={`w-full flex flex-col gap-2.5 ${className}`}>
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="w-full relative rounded-xl overflow-hidden select-none cursor-ew-resize group border border-[rgba(31,26,20,0.168)] bg-[#EEF8FD]"
        style={{ aspectRatio: boxRatio }}
      >
        {/* AFTER Layer (Base / Background) */}
        {fitToBefore && afterSrc ? (
          <>
            <div
              data-after-scroll=""
              className="absolute inset-0 w-full h-full overflow-y-auto bg-[#FFFFFF]"
              style={{ touchAction: "pan-y" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={afterSrc} alt={caption || afterLabel} className="w-full h-auto block pointer-events-none" draggable={false} loading="lazy" />
            </div>
            <div className="absolute top-3.5 right-3.5 z-10 pointer-events-none">
              <span className="px-3 py-1 rounded-full text-[0.75rem] font-semibold uppercase tracking-wider bg-[#1F1A14] text-[#FFFFFF] shadow-[0_4px_12px_rgba(31,26,20,0.2)] backdrop-blur-md">
                After: {afterLabel}
              </span>
            </div>
          </>
        ) : (
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <ImageSlot
            label={afterLabel}
            alt={caption}
            aspectRatio={aspectRatio}
            src={afterSrc}
            alignment="right"
            objectFit="contain"
            objectPosition="top"
            inSlider
            className="w-full h-full"
          />
          {/* After Tag */}
          <div className="absolute top-3.5 right-3.5 z-10 pointer-events-none">
            <span className="px-3 py-1 rounded-full text-[0.75rem] font-semibold uppercase tracking-wider bg-[#1F1A14] text-[#FFFFFF] shadow-[0_4px_12px_rgba(31,26,20,0.2)] backdrop-blur-md">
              After: {afterLabel}
            </span>
          </div>
        </div>
        )}

        {/* BEFORE Layer (Clipped / Foreground) */}
        <div
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          {fitToBefore && beforeSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={beforeSrc} alt={caption || beforeLabel} className="w-full h-full block object-cover object-top" draggable={false} loading="lazy" />
          ) : (
          <ImageSlot
            label={beforeLabel}
            alt={caption}
            aspectRatio={aspectRatio}
            src={beforeSrc}
            alignment="left"
            objectFit="contain"
            objectPosition="top"
            inSlider
            className="w-full h-full"
          />
          )}
          {/* Before Tag */}
          <div className="absolute top-3.5 left-3.5 z-10 pointer-events-none">
            <span className="px-3 py-1 rounded-full text-[0.75rem] font-semibold uppercase tracking-wider bg-[rgba(22,20,15,0.85)] text-[#F2EEE6] border border-[rgba(255,255,255,0.2)] shadow-md backdrop-blur-md">
              Before: {beforeLabel}
            </span>
          </div>
        </div>

        {/* DRAGGABLE DIVIDER LINE */}
        <div
          className="absolute top-0 bottom-0 z-20 pointer-events-none"
          style={{
            left: `${position}%`,
            transform: "translateX(-50%)",
          }}
        >
          {/* Vertical line with subtle glow */}
          <div className="w-[2px] h-full bg-[#1F1A14] shadow-[0_0_12px_rgba(31,26,20,0.4)]" />

          {/* Draggable Thumb / Handle */}
          <div
            role="slider"
            aria-label="Before and after comparison slider"
            aria-valuenow={Math.round(position)}
            aria-valuemin={0}
            aria-valuemax={100}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="pointer-events-auto absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#FFFFFF] border-2 border-[#1F1A14] shadow-[0_4px_16px_rgba(0,0,0,0.6)] flex items-center justify-center text-[#1F1A14] transition-transform duration-150 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF4B0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] cursor-grab active:cursor-grabbing"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="15 18 9 12 15 6" />
              <polyline points="9 18 3 12 9 6" className="hidden" />
              <polyline points="9 18 15 12 9 6" className="hidden" />
            </svg>
            <div className="w-[1px] h-3 bg-[rgba(31,26,20,0.35)] mx-0.5" />
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>
        </div>
      </div>

      {caption && (
        <p className="text-[0.88rem] text-[#5E554C] leading-relaxed px-1">
          {caption}
        </p>
      )}
    </div>
  );
}

export default BeforeAfterSlider;
