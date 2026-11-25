import { useEffect, useRef } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { useReducedMotion } from '../lib/useReducedMotion';

// Lenis runs on GSAP's clock, so smooth scrolling and ScrollTrigger move in the same frame.
export default function SmoothScroll() {
  const reduced = useReducedMotion();
  const lenisRef = useRef(null);

  useEffect(() => {
    if (reduced) return undefined;
    const update = time => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(update);
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, [reduced]);

  useLenis(() => ScrollTrigger.update());

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  if (reduced) return null;
  return <ReactLenis root options={{ autoRaf: false, lerp: 0.1, anchors: true }} ref={lenisRef} />;
}
