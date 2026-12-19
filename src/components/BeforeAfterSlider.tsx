import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  alt: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  alt,
  beforeLabel = 'قبل',
  afterLabel = 'بعد',
  className = '',
}) => {
  const [position, setPosition] = useState(50);

  return (
    <div
      className={`relative select-none overflow-hidden bg-slate-200 touch-pan-y ${className}`}
      dir="ltr"
    >
      {/* After Image (Full Background) */}
      <img
        src={afterImage}
        alt={`${alt} - ${afterLabel}`}
        className="w-full h-full object-cover pointer-events-none"
        loading="lazy"
      />

      {/* Before Image (Clipped Overlay) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={`${alt} - ${beforeLabel}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Divider Line & Handle */}
      <div
        className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#d97706] text-white border-2 border-white shadow-lg flex items-center justify-center">
          <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
        </div>
      </div>

      {/* Labels */}
      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-lg bg-slate-900/80 text-white text-[11px] font-black pointer-events-none backdrop-blur-xs">
        {beforeLabel}
      </span>
      <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-lg bg-[#d97706] text-white text-[11px] font-black pointer-events-none shadow-sm">
        {afterLabel}
      </span>

      {/* Accessible Range Input covering the image for smooth mouse/touch/keyboard dragging */}
      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`اسحب للمقارنة بين قبل وبعد: ${alt}`}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10 m-0"
      />
    </div>
  );
};
