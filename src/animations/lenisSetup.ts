import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsapConfig';

export interface LenisController {
  lenis: Lenis;
  destroy: () => void;
}

/**
 * Integrates Lenis smooth scrolling cleanly with GSAP's ticker and ScrollTrigger.
 * Properly cleans up RAF callbacks and event listeners on unmount.
 */
export function initLenisWithGSAP(): LenisController {
  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
    syncTouch: false, // Keep native momentum on touch devices
  });

  lenis.on('scroll', ScrollTrigger.update);

  const onTick = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  const destroy = () => {
    gsap.ticker.remove(onTick);
    lenis.off('scroll', ScrollTrigger.update);
    lenis.destroy();
  };

  return { lenis, destroy };
}
