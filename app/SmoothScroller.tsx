"use client";

import { ReactLenis } from 'lenis/react';
import gsap from 'gsap';
import React, { useEffect, useRef } from 'react';

// 1. Define the props interface to tell TypeScript what 'children' is
interface SmoothScrollProps {
  children: React.ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  // 2. Type the ref. We use 'any' here because Lenis's internal 
  // instance types can sometimes clash, but we know it returns an object with a 'lenis' property.
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    // 3. Explicitly type the 'time' parameter as a number
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);

    // Turn off GSAP's default lag smoothing so it doesn't fight Lenis
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis 
      ref={lenisRef} 
      autoRaf={false} 
      root 
      options={{
        lerp: 0.1,        // The amount of smoothing (lower = smoother/heavier)
        duration: 2.5,    // Duration of the scroll momentum
      }}
    >
      {children}
    </ReactLenis>
  );
}