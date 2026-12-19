import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapConfig';
import { SectionHeader } from '../../components/common/SectionHeader';
import { skillCategories } from '../../data';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SkillCategory } from './SkillCategory';

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  // Subtle stagger-free entrance animation when the Skills section first enters the viewport
  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content || prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, [prefersReduced]);

  const totalSkillsCount = skillCategories.reduce(
    (sum, category) => sum + category.skills.length,
    0,
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative border-t border-line py-24 sm:py-28 lg:py-32"
    >
      <div ref={contentRef} className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="02"
          eyebrow="Skills & Technologies"
          title="My Tech Arsenal"
          description={`${totalSkillsCount} technologies across ${skillCategories.length} domains. Hover any card to reveal its official brand color.`}
        />

        {/* Responsive 3-column category layout: 3 uniform 108x98px cards per category row where space permits */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-12">
          {skillCategories.map((category) => (
            <SkillCategory key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
