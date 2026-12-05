"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useUI } from "@/i18n/LocaleProvider";

/**
 * Small play control under the hero paragraph, opening the brand film with
 * sound in an overlay. The hero's own background loop is the same film,
 * silent and trimmed before its end card; this is the whole thing, with
 * the viewer in charge of it.
 */
export default function HeroFilm({
  src,
  poster,
}: {
  src: string;
  poster: string;
}) {
  const [open, setOpen] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const scrollbar = window.innerWidth - root.clientWidth;
    const prevOverflow = root.style.overflow;
    const prevPad = root.style.paddingRight;
    root.style.overflow = "hidden";
    if (scrollbar > 0) root.style.paddingRight = `${scrollbar}px`;

    // Captured now: by cleanup time the overlay has unmounted and the refs
    // are null, but the opener is still on the page to hand focus back to.
    const film = video.current;
    const toRefocus = opener.current;
    film?.play().catch(() => {});
    panel.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      // Keep tabbing inside the overlay while it's open.
      const focusables = panel.current.querySelectorAll<HTMLElement>(
        'button, video, [href], [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = prevOverflow;
      root.style.paddingRight = prevPad;
      if (film) {
        film.pause();
        film.currentTime = 0;
      }
      toRefocus?.focus();
    };
  }, [open, close]);

  const ui = useUI();

  return (
    <>
      <button
        ref={opener}
        type="button"
        onClick={() => setOpen(true)}
        className="group inline-flex items-center gap-4 text-left"
      >
        <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/70 transition-transform duration-500 group-hover:scale-110 md:h-14 md:w-14">
          <svg
            viewBox="0 0 24 24"
            className="ml-[3px] h-4 w-4 fill-white md:h-5 md:w-5"
            aria-hidden="true"
          >
            <path d="M7 4l12 8-12 8z" />
          </svg>
        </span>
        <span className="t-label !text-[1.25rem] text-white">
          {ui.common.watchFilm}
        </span>
      </button>

      {/* The hero paragraph sits inside a parallax wrapper that carries a
          transform, and a transformed ancestor becomes the containing block
          for `position: fixed` — so the overlay goes to the body rather than
          being trapped inside the hero and scrolling away with it. The
          overlay only ever opens on a click, so `document` is always there. */}
      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 px-4 py-6 backdrop-blur-sm md:px-10"
            role="dialog"
            aria-modal="true"
            aria-label={ui.common.watchFilm}
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div
              ref={panel}
              tabIndex={-1}
              className="w-full max-w-[82rem] outline-none"
            >
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={close}
                  aria-label={ui.common.closeFilm}
                  className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 stroke-current"
                    fill="none"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M5 5l14 14M19 5L5 19" />
                  </svg>
                </button>
              </div>
              <video
                ref={video}
                src={src}
                poster={poster}
                controls
                playsInline
                preload="metadata"
                className="aspect-video w-full bg-black"
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
