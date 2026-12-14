'use client';

import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { useShop } from '@/context/ShopContext';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const {
    isCartOpen,
    isWishlistOpen,
    quickViewProduct,
    isVIPModalOpen,
    isSearchOpen,
    isCheckoutOpen,
  } = useShop();

  const isOverlayOpen =
    isCartOpen ||
    isWishlistOpen ||
    Boolean(quickViewProduct) ||
    isVIPModalOpen ||
    isSearchOpen ||
    isCheckoutOpen;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.35,
    });

    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause smooth scrolling whenever any modal or drawer is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (isOverlayOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isOverlayOpen]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
