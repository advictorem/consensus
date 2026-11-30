"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Media } from "@/content/types";
import { useUI } from "@/i18n/LocaleProvider";

// Row height and vertical offset per item, cycled. Widths follow from each
// image's own ratio, which is what keeps the artwork uncropped; the offsets
// keep the run off a shared baseline.
const HEIGHTS = [330, 250, 430, 290, 390, 225, 360, 300, 410, 265];
const OFFSETS = [0, 120, -50, 185, 40, 230, -25, 150, 70, 205];

export default function PhotoStream({ items }: { items: Media[] }) {
  const [paused, setPaused] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const ui = useUI();

  // Hovering and turning the wheel scrolls the run sideways. Taking manual
  // control stops the drift so the two don't fight each other.
  const onWheel = useCallback((e: WheelEvent) => {
    const el = wrap.current;
    if (!el) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (!delta) return;
    const max = el.scrollWidth - el.clientWidth;
    // Only swallow the page scroll while there is somewhere left to go.
    if ((delta < 0 && el.scrollLeft > 0) || (delta > 0 && el.scrollLeft < max)) {
      e.preventDefault();
      setPaused(true);
      el.scrollLeft += delta;
    }
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [onWheel]);

  // While the drift runs the track is transformed; once the viewer takes over
  // we hand scrolling to the container instead.
  useEffect(() => {
    const el = wrap.current;
    const tr = track.current;
    if (!el || !tr || !paused) return;
    const m = new DOMMatrixReadOnly(getComputedStyle(tr).transform);
    if (m.m41) {
      tr.style.transform = "none";
      el.scrollLeft = -m.m41;
    }
  }, [paused]);

  const run = (dup: boolean) =>
    items.map((m, i) => (
      <li
        key={`${m.src}${dup ? "-d" : ""}`}
        className="shrink-0"
        style={{ height: `${HEIGHTS[i % HEIGHTS.length]}px`, transform: `translateY(${OFFSETS[i % OFFSETS.length]}px)` }}
        aria-hidden={dup || undefined}
      >
        <Image
          src={m.src}
          alt={dup ? "" : m.alt}
          width={1600}
          height={1200}
          sizes="40vw"
          className="h-full w-auto max-w-none object-contain"
        />
      </li>
    ));

  return (
    <section className="relative py-20 md:py-28" aria-label={ui.common.campaignPhotography}>
      <div ref={wrap} className="photo-stream-wrap relative">
        <ul
          ref={track}
          className="photo-stream"
          style={{ animationPlayState: paused ? "paused" : "running" }}
          role="list"
        >
          {run(false)}
          {run(true)}
        </ul>
      </div>
      {/* WCAG 2.2.2: motion that starts on its own needs a way to stop it. */}
      <div className="container-x relative z-20 mt-6 flex justify-end">
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-pressed={paused}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white/70 transition-colors duration-300 hover:border-white/70 hover:text-white"
        >
          <span className="sr-only">{paused ? ui.common.resumeMotion : ui.common.pauseMotion}</span>
          {paused ? (
            <svg viewBox="0 0 24 24" className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true">
              <path d="M7 4l12 8-12 8z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
              <path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z" />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
}
