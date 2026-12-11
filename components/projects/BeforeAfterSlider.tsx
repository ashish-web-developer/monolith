"use client";

import { useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  beforeAlt: string;
  beforeLabel: string;
  afterSrc: string;
  afterAlt: string;
  afterLabel: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  beforeAlt,
  beforeLabel,
  afterSrc,
  afterAlt,
  afterLabel,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="font-technical text-[11px] tracking-[0.16em] uppercase text-stone">
          Interactive Restoration Comparison
        </span>
        <span className="font-technical text-[11px] tracking-[0.12em] text-charcoal">
          Drag slider or use arrow keys ({position}%)
        </span>
      </div>

      <div className="relative aspect-[16/9] w-full overflow-hidden bg-obsidian border border-hairline select-none">
        {/* After layer (full width underneath) */}
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          sizes="100vw"
          className="object-cover"
        />

        {/* Before layer (clipped from left) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt={beforeAlt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Vertical divider & handle */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 w-[2px] bg-ivory shadow-lg pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-obsidian text-ivory border border-ivory/60 flex items-center justify-center">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Labels */}
        <div className="absolute bottom-4 left-4 bg-obsidian/80 backdrop-blur-sm text-ivory px-3 py-1.5 font-technical text-[10px] tracking-[0.14em] uppercase pointer-events-none">
          {beforeLabel}
        </div>
        <div className="absolute bottom-4 right-4 bg-obsidian/80 backdrop-blur-sm text-ivory px-3 py-1.5 font-technical text-[10px] tracking-[0.14em] uppercase pointer-events-none">
          {afterLabel}
        </div>

        {/* Accessible range input */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare before and after architectural state"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        />
      </div>
    </div>
  );
}
