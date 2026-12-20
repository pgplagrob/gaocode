"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { animate } from "animejs";
import { pick } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

const resumeUrl = "/Weraphat-Pankab-CV.pdf";
const thumbWidth = 36;
const trackInset = 4;
const labels = {
  idle: { en: "Slide to open CV", th: "เลื่อนเพื่อเปิด CV" },
  opening: { en: "Opening CV", th: "กำลังเปิด CV" },
  link: { en: "Open CV (PDF, new tab)", th: "เปิด CV (PDF ในแท็บใหม่)" },
};

interface Drag {
  pointerId: number;
  startX: number;
  startY: number;
  travel: number;
}

function getProgress(event: PointerEvent<HTMLAnchorElement>, drag: Drag) {
  return Math.max(0, Math.min(1, (event.clientX - drag.startX) / drag.travel));
}

function hasMoved(event: PointerEvent<HTMLAnchorElement>, drag: Drag) {
  return Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) >= 6;
}

export default function ResumeSlider() {
  const { locale } = useLanguage();
  const drag = useRef<Drag | null>(null);
  const shimmer = useRef<HTMLSpanElement>(null);
  const suppressClick = useRef(false);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [opening, setOpening] = useState(false);
  const idle = !dragging && !opening;

  useEffect(() => {
    const highlight = shimmer.current;
    if (!idle || !highlight || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animation = animate(highlight, {
      translateX: ["-100%", "175%"],
      ease: "inOutSine",
      duration: 2200,
      loop: 1,
      loopDelay: 350,
    });

    return () => {
      animation.revert();
    };
  }, [idle]);

  useEffect(() => {
    if (!opening) return;
    const timeout = window.setTimeout(() => setOpening(false), 900);
    return () => window.clearTimeout(timeout);
  }, [opening]);

  function startDrag(event: PointerEvent<HTMLAnchorElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick.current = false;
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const travel = event.currentTarget.clientWidth - thumbWidth - trackInset * 2;
    if (travel <= 0) return;

    setOpening(false);
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      travel,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLAnchorElement>) {
    const activeDrag = drag.current;
    if (activeDrag?.pointerId !== event.pointerId) return;

    if (!suppressClick.current && !hasMoved(event, activeDrag)) return;

    suppressClick.current = true;
    setDragging(true);
    setProgress(getProgress(event, activeDrag));
  }

  function resetDrag() {
    drag.current = null;
    setDragging(false);
    setProgress(0);
  }

  function finishDrag(event: PointerEvent<HTMLAnchorElement>) {
    const activeDrag = drag.current;
    if (activeDrag?.pointerId !== event.pointerId) return;

    suppressClick.current ||= hasMoved(event, activeDrag);
    const releasedProgress = getProgress(event, activeDrag);
    resetDrag();
    if (!suppressClick.current || releasedProgress < 0.95) return;

    setOpening(true);
    window.open(resumeUrl, "_blank", "noopener,noreferrer");
  }

  function cancelDrag(event: PointerEvent<HTMLAnchorElement>) {
    if (drag.current?.pointerId !== event.pointerId) return;

    suppressClick.current = true;
    resetDrag();
  }

  const displayProgress = opening ? 1 : progress;
  const fillTransition = dragging
    ? ""
    : "motion-safe:transition-[width] motion-safe:duration-300";
  const thumbTransition = dragging
    ? "motion-safe:transition-[scale] motion-safe:duration-150"
    : "motion-safe:transition-[left,scale] motion-safe:duration-500 motion-safe:ease-[linear(0,0.27_10%,0.69_22%,0.96_35%,1.018_47%,1.009_58%,0.995_75%,1)]";

  return (
    <a
      href={resumeUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={pick(labels.link, locale)}
      draggable={false}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={finishDrag}
      onPointerCancel={cancelDrag}
      onLostPointerCapture={cancelDrag}
      onClick={(event) => {
        if (suppressClick.current && event.detail > 0) {
          event.preventDefault();
          suppressClick.current = false;
          return;
        }
        setOpening(true);
      }}
      className={`group relative flex h-11 w-full max-w-[260px] touch-pan-y cursor-grab items-center justify-center overflow-hidden rounded-full border border-border text-sm font-medium text-muted select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground active:cursor-grabbing xl:h-[52px] ${opening ? "bg-foreground" : "bg-[#f1ede7]"}`}
    >
      {idle && (
        <span
          ref={shimmer}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-3/5 bg-linear-to-r from-transparent via-white/75 to-transparent motion-safe:block"
          style={{ transform: "translateX(-100%)" }}
        />
      )}
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 rounded-full ${opening ? "bg-foreground" : "bg-border"} ${fillTransition}`}
        style={{ width: `${displayProgress * 100}%` }}
      />
      <span
        aria-hidden="true"
        className={`relative ${opening ? "pr-9 text-background" : "pl-9"}`}
        style={{ opacity: opening ? 1 : 1 - progress }}
      >
        {pick(opening ? labels.opening : labels.idle, locale)}
      </span>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 grid -translate-y-1/2 place-items-center rounded-full border border-border bg-card text-foreground shadow-sm motion-safe:group-active:scale-90 ${thumbTransition}`}
        style={{
          width: thumbWidth,
          height: thumbWidth,
          left: `calc(${displayProgress * 100}% + ${trackInset - displayProgress * (thumbWidth + trackInset * 2)}px)`,
        }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d={opening ? "m3.5 8 3 3 6-6" : "m6 3.5 4.5 4.5L6 12.5"}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </a>
  );
}
