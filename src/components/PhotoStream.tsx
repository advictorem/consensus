"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Media } from "@/content/types";
import { useUI } from "@/i18n/LocaleProvider";

function Arrow({ dir, disabled, label, onClick }: { dir: 1 | -1; disabled: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition-[opacity,border-color] duration-300 hover:border-white disabled:pointer-events-none disabled:opacity-25"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
        <path d={dir === 1 ? "M9 5l7 7-7 7" : "M15 5l-7 7 7 7"} />
      </svg>
    </button>
  );
}

/**
 * Full-width filmstrip: one row of campaign photography at a shared height,
 * scrolled by wheel, drag, swipe or the two arrows. Nothing moves on its own.
 */
export default function PhotoStream({ items }: { items: Media[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const ui = useUI();

  const sync = useCallback(() => {
    const el = wrap.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 2);
  }, []);

  const nudge = (dir: 1 | -1) => {
    const el = wrap.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.6, 320), behavior: "smooth" });
  };

  // Hovering and turning the wheel scrolls the row sideways.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!delta) return;
      const max = el.scrollWidth - el.clientWidth;
      if ((delta < 0 && el.scrollLeft > 0) || (delta > 0 && el.scrollLeft < max)) {
        e.preventDefault();
        el.scrollLeft += delta;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", sync);
    };
  }, [sync]);

  // Click and drag, for mouse users who don't think to scroll sideways.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let down = false;
    let startX = 0;
    let startLeft = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      el.scrollLeft = startLeft - (e.clientX - startX);
    };
    const onUp = () => {
      down = false;
      el.style.cursor = "";
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <section className="py-[clamp(3rem,6vw,5rem)]" aria-label={ui.common.campaignPhotography}>
      <div ref={wrap} className="photo-rail">
        <ul className="flex w-max items-stretch gap-4 px-[var(--gutter)] md:gap-6" role="list">
          {items.map((m) => (
            <li key={m.src} className="h-[clamp(16rem,34vw,30rem)] shrink-0">
              <Image
                src={m.src}
                alt={m.alt}
                width={1600}
                height={1200}
                sizes="45vw"
                draggable={false}
                className="pointer-events-none h-full w-auto max-w-none select-none object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
      <div className="container-x mt-8 flex justify-center gap-4">
        <Arrow dir={-1} disabled={atStart} label={ui.common.previous} onClick={() => nudge(-1)} />
        <Arrow dir={1} disabled={atEnd} label={ui.common.next} onClick={() => nudge(1)} />
      </div>
    </section>
  );
}
