import { useEffect, useState } from 'react';

export function useScrollState(threshold = 40): {
  isScrolled: boolean;
  progress: number;
} {
  const [state, setState] = useState({ isScrolled: false, progress: 0 });

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      setState((prev) => {
        const isScrolled = scrollY > threshold;
        if (prev.isScrolled === isScrolled && Math.abs(prev.progress - progress) < 0.002) {
          return prev;
        }
        return { isScrolled, progress };
      });
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [threshold]);

  return state;
}
