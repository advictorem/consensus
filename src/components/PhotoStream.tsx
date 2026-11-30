"use client";

import Image from "next/image";
import { useState } from "react";
import type { Media } from "@/content/types";
import { useUI } from "@/i18n/LocaleProvider";

// Row height and vertical offset per item, cycled. Widths follow from each
// image's own ratio, which is what keeps the artwork uncropped.
const HEIGHTS = [340, 250, 420, 300, 380, 230, 360, 290, 400, 270];
const OFFSETS = [0, 90, -40, 140, 30, 180, -20, 110, 60, 160];

export default function PhotoStream({ heading, items }: { heading: string; items: Media[] }) {
  const [paused, setPaused] = useState(false);
  const ui = useUI();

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
    <section className="relative overflow-hidden py-16 md:py-24" aria-label={heading}>
      <h2
        className="display pointer-events-none absolute left-0 top-10 z-0 w-full select-none whitespace-nowrap text-center leading-[0.8] text-white/[0.09]"
        style={{ fontSize: "clamp(5rem, 17vw, 18rem)" }}
        aria-hidden="true"
      >
        {heading}
      </h2>
      <div className="photo-stream-wrap relative z-10">
        <ul className="photo-stream" style={{ animationPlayState: paused ? "paused" : "running" }} role="list">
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
