"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenis } from "@/lib/lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: { offset: -72 },
      lerp: 0.1,
    });

    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
