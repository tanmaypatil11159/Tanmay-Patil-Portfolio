import { useEffect, useState } from 'react';
import type { SectionId } from '../types';

export function useActiveSection(sectionIds: SectionId[]): SectionId {
  const [activeId, setActiveId] = useState<SectionId>(sectionIds[0] ?? 'home');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleIntersect: IntersectionObserverCallback = (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible[0]?.target.id) {
        setActiveId(visible[0].target.id as SectionId);
      }
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-28% 0px -45% 0px',
      threshold: [0.1, 0.25, 0.5, 0.75],
    });

    elements.forEach((el) => observer.observe(el));

    const handleScrollBottom = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveId(sectionIds[sectionIds.length - 1]);
      }
    };

    window.addEventListener('scroll', handleScrollBottom, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBottom);
    };
  }, [sectionIds]);

  return activeId;
}
