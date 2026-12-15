"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function MaskReveal({
  children,
  className = "",
  delay = 0,
}: MaskRevealProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const hasPassedStart =
      outer.getBoundingClientRect().top <= window.innerHeight * 0.92;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { yPercent: 120 },
        {
          yPercent: 0,
          duration: 1.1,
          delay,
          ease: "power4.out",
          ...(hasPassedStart
            ? {}
            : {
                scrollTrigger: {
                  trigger: outer,
                  start: "top 92%",
                  once: true,
                },
              }),
        },
      );
    }, outer);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={outerRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="mask-inner will-change-transform">
        {children}
      </div>
    </div>
  );
}
