import { useEffect, useLayoutEffect, useRef } from "react";

import { gsap, prefersReducedMotion } from "~/motion/gsap";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type RevealOptions = {
  y?: number;
  duration?: number;
  delay?: number;
};

/** Scroll-triggered fade/rise. Children stay visible when motion is disabled. */
export function useScrollReveal<T extends HTMLElement>(options: RevealOptions = {}) {
  const ref = useRef<T>(null);
  const { y = 28, duration = 0.8, delay = 0 } = options;

  useIsomorphicLayoutEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        element,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration,
          delay,
          ease: "power2.out",
          // Keep content visible until the trigger actually fires.
          immediateRender: false,
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        },
      );
    }, element);

    return () => context.revert();
  }, [y, duration, delay]);

  return ref;
}

/** Clip-path mask reveal for image-led compositions. */
export function useMaskReveal<T extends HTMLElement>(duration = 1.1) {
  const ref = useRef<T>(null);

  useIsomorphicLayoutEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        element,
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration,
          ease: "power3.inOut",
          immediateRender: false,
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            once: true,
          },
        },
      );
    }, element);

    return () => context.revert();
  }, [duration]);

  return ref;
}

/** Gentle, scrubbed parallax. Never hijacks the page scroll. */
export function useParallax<T extends HTMLElement>(amount = 6) {
  const ref = useRef<T>(null);

  useIsomorphicLayoutEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        element,
        { yPercent: -amount / 2 },
        {
          yPercent: amount / 2,
          ease: "none",
          scrollTrigger: {
            trigger: element.parentElement ?? element,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, element);

    return () => context.revert();
  }, [amount]);

  return ref;
}
