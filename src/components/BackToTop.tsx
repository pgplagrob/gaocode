"use client";

import { getLenis } from "@/lib/lenis";

export default function BackToTop() {
  const scrollToTop = () => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0 });
    }
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="rounded-full border border-border px-4 py-2 text-sm text-muted transition-colors hover:border-foreground/40 hover:text-foreground"
    >
      Back to top ↑
    </button>
  );
}
