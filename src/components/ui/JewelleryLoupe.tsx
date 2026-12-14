'use client';

import React, { useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import { ZoomIn, X } from 'lucide-react';

interface JewelleryLoupeProps {
  src: string;
  alt: string;
  zoom?: number;
  lensSize?: number;
  priority?: boolean;
  quality?: number;
}

export default function JewelleryLoupe({
  src,
  alt,
  zoom = 2.5,
  lensSize = 172,
  priority = false,
  quality = 95,
}: JewelleryLoupeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [isMouseActive, setIsMouseActive] = useState(false);
  const [isTouchLoupeOn, setIsTouchLoupeOn] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0, width: 0, height: 0 });

  const measureAndSetPoint = useCallback((clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const y = Math.max(0, Math.min(clientY - rect.top, rect.height));
    setCoords({ x, y, width: rect.width, height: rect.height });
  }, []);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion) return;
    measureAndSetPoint(e.clientX, e.clientY);
    setIsMouseActive(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion) return;
    measureAndSetPoint(e.clientX, e.clientY);
    if (!isMouseActive) setIsMouseActive(true);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    setIsMouseActive(false);
  };

  // Tap-to-inspect positioning on touchscreens without blocking vertical scroll
  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isTouchLoupeOn) return;
    measureAndSetPoint(e.clientX, e.clientY);
  };

  const toggleTouchLoupe = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const nextState = !isTouchLoupeOn;
    if (nextState && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      // Default focal point { x: 50%, y: 36% } so gemstones sit centered in the loupe on tap
      setCoords({
        x: rect.width * 0.5,
        y: rect.height * 0.36,
        width: rect.width,
        height: rect.height,
      });
    }
    setIsTouchLoupeOn(nextState);
  };

  const showLens = (isMouseActive || isTouchLoupeOn) && coords.width > 0 && coords.height > 0;

  // Responsive lens size on compact 375px screens
  const effectiveLensSize = coords.width > 0 && coords.width < 420 ? Math.min(lensSize, 136) : lensSize;
  const lensX = coords.x - effectiveLensSize / 2;
  const lensY = coords.y - effectiveLensSize / 2;
  const innerTranslateX = effectiveLensSize / 2 - coords.x * zoom;
  const innerTranslateY = effectiveLensSize / 2 - coords.y * zoom;

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleContainerClick}
      className={`relative w-full h-full select-none ${
        isMouseActive ? 'cursor-none' : 'cursor-zoom-in'
      }`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        quality={quality}
        sizes="(max-width: 1024px) 100vw, 60vw"
        className="object-cover"
      />

      {/* Subtle velvet vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/40 via-transparent to-black/20 pointer-events-none" />

      {/* GPU-accelerated circular macro loupe lens reusing the preloaded Next.js image */}
      {showLens && (
        <div
          aria-hidden="true"
          style={{
            width: effectiveLensSize,
            height: effectiveLensSize,
            transform: `translate3d(${lensX}px, ${lensY}px, 0)`,
          }}
          className="pointer-events-none absolute top-0 left-0 z-20 rounded-full overflow-hidden border border-[#c5a059]/75 ring-1 ring-[#f4e8cb]/25 shadow-[0_18px_45px_rgba(0,0,0,0.9)] bg-[#070709] will-change-transform"
        >
          <div
            style={{
              width: coords.width,
              height: coords.height,
              transformOrigin: '0 0',
              transform: `translate3d(${innerTranslateX}px, ${innerTranslateY}px, 0) scale(${zoom})`,
            }}
            className="relative will-change-transform"
          >
            <Image
              src={src}
              alt=""
              fill
              priority
              quality={quality}
              sizes="(max-width: 1024px) 100vw, 60vw"
              draggable={false}
              className="object-cover"
            />
          </div>

          {/* Subtle brushed-gold reticle & magnification badge inside lens */}
          <div className="absolute inset-0 rounded-full border border-white/10 shadow-[inset_0_0_20px_rgba(0,0,0,0.45)] pointer-events-none" />
          <span className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-black/75 border border-[#c5a059]/40 text-[8px] font-sans tracking-[0.2em] uppercase text-[#e5c378] whitespace-nowrap">
            {zoom.toFixed(1)}× Macro
          </span>
        </div>
      )}

      {/* Desktop hover hint */}
      {!isMouseActive && !isTouchLoupeOn && (
        <div className="hidden md:flex items-center gap-1.5 absolute bottom-4 left-4 z-10 px-3 py-1.5 bg-black/65 backdrop-blur-md border border-white/10 text-[9.5px] font-sans tracking-[0.18em] uppercase text-[#d6d0c4] pointer-events-none">
          <ZoomIn className="w-3 h-3 text-[#c5a059]" />
          <span>Hover for {zoom.toFixed(1)}× Loupe</span>
        </div>
      )}

      {/* Mobile tap-to-toggle loupe button (keeps vertical page scrolling smooth) */}
      <button
        type="button"
        onClick={toggleTouchLoupe}
        aria-label={isTouchLoupeOn ? 'Exit macro loupe' : 'Activate macro loupe'}
        className="md:hidden absolute bottom-3 left-3 z-30 min-h-[40px] px-3 py-1.5 bg-black/75 backdrop-blur-md border border-[#c5a059]/45 text-[9.5px] font-sans tracking-[0.18em] uppercase text-[#f4e8cb] flex items-center gap-1.5 shadow-lg"
      >
        {isTouchLoupeOn ? (
          <>
            <X className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>Exit Loupe • Tap to Pan</span>
          </>
        ) : (
          <>
            <ZoomIn className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>{zoom.toFixed(1)}× Macro Loupe</span>
          </>
        )}
      </button>
    </div>
  );
}
