'use client';

import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

function cx(...parts: Array<string | undefined | false | null>): string {
  return parts.filter(Boolean).join(' ');
}

export interface FlowSectionProps {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  'aria-label'?: string;
}

export const FlowSection: React.FC<FlowSectionProps> = ({
  className,
  style = {},
  children,
  'aria-label': ariaLabel,
}) => (
  <section
    data-flow-section
    aria-label={ariaLabel}
    className={cx('relative w-full overflow-hidden lg:min-h-[100svh]', className)}
  >
    <div
      data-flow-inner
      className="flow-art-container relative flex w-full flex-col justify-between gap-6 px-5 py-10 sm:px-8 sm:py-12 lg:min-h-[100svh] lg:px-[4vw] lg:pb-[4vw] lg:pt-[clamp(2rem,8vw,4vw)]"
      style={{ transformOrigin: 'bottom left', ...style }}
    >
      {children}
    </div>
  </section>
);

export interface FlowArtProps {
  children: React.ReactNode;
  className?: string;
  'aria-label'?: string;
}

const childCount = (children: React.ReactNode) => React.Children.count(children);

const FlowArt: React.FC<FlowArtProps> = ({
  children,
  className,
  'aria-label': ariaLabel = 'Story scroll',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const motion = gsap.matchMedia();
      // Pinned panels overlap by design. On small or touch screens, or when
      // reduced motion is requested, let content determine each panel height.
      motion.add(
        '(min-width: 1024px) and (min-height: 780px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
        () => {
          const sections = Array.from(container.querySelectorAll<HTMLElement>('[data-flow-section]'));
          sections.forEach((section, i) => {
            gsap.set(section, { zIndex: i + 1 });

            const inner = section.querySelector<HTMLElement>('[data-flow-inner]');
            if (inner && i > 0) {
              gsap.fromTo(inner, { rotation: 30 }, {
                rotation: 0,
                ease: 'none',
                scrollTrigger: {
                  trigger: section,
                  start: 'top bottom',
                  end: 'top 25%',
                  scrub: true,
                },
              });
            }

            if (i < sections.length - 1) {
              ScrollTrigger.create({
                trigger: section,
                start: 'bottom bottom',
                end: 'bottom top',
                pin: true,
                pinSpacing: false,
              });
            }
          });

          ScrollTrigger.refresh();
        },
        container,
      );

      return () => motion.revert();
    },
    { scope: containerRef, dependencies: [childCount(children)], revertOnUpdate: true },
  );

  return (
    <div
      ref={containerRef}
      aria-label={ariaLabel}
      className={cx('w-full overflow-x-clip', className)}
    >
      {children}
    </div>
  );
};

export default FlowArt;
