"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { TeamMember } from "@/content/types";
import { useUI } from "@/i18n/LocaleProvider";

function LinkedInMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.71h.05c.53-.95 1.83-1.95 3.76-1.95C21.6 8.76 23 11 23 14.3V21h-4v-5.9c0-1.4-.03-3.2-2-3.2-2 0-2.3 1.52-2.3 3.1V21h-4V9Z" />
    </svg>
  );
}

/**
 * Leadership tiles with a bio panel that slides in from the left and covers
 * about 80% of the viewport. The portrait column is fixed to the panel height;
 * only the bio column scrolls.
 */
export default function LeadershipRow({ members }: { members: TeamMember[] }) {
  const ui = useUI();
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const open = members.find((m) => m.slug === openSlug) ?? null;

  const close = useCallback(() => {
    setOpenSlug(null);
    lastTrigger.current?.focus();
  }, []);

  // The print stylesheet keys off this class, so only the open panel prints.
  const printBio = useCallback(() => {
    const root = document.documentElement;
    root.classList.add("printing-bio");
    const cleanup = () => root.classList.remove("printing-bio");
    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
    // Safari doesn't always fire afterprint.
    window.setTimeout(cleanup, 1500);
  }, []);

  // Lock the page behind the panel, close on Escape, and keep focus inside it.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    bioRef.current?.scrollTo(0, 0);
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <ul
        className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        role="list"
      >
        {members.map((m, i) => {
          const face = m.tile ?? m.portrait;
          return (
            <li
              key={m.slug}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 140}ms` }}
            >
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setOpenSlug(m.slug);
                }}
                aria-haspopup="dialog"
                className="group block w-full cursor-pointer text-left"
              >
                <div className="media-zoom relative aspect-square overflow-hidden bg-near-black">
                  {face ? (
                    <Image
                      src={face.src}
                      alt={face.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: face.position ?? "center" }}
                    />
                  ) : (
                    <div
                      className="absolute inset-0 grid place-items-center"
                      data-placeholder="portrait"
                    >
                      <span className="display text-[4rem] text-white/15">
                        {m.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                  )}
                  <div className="gradient-rule absolute inset-x-0 bottom-0 origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100" />
                </div>
                {/* Name matches the project-tile titles; role matches the client names. */}
                <h3 className="display mt-6 text-[clamp(1.7rem,2.8vw,2.8rem)] leading-[0.95]">
                  {m.name}
                </h3>
                <p className="t-sub mt-2 text-[1.05rem] leading-tight text-[#3cc1ef] md:text-[1.15rem]">
                  {m.title}
                </p>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Backdrop */}
      <div
        onClick={close}
        aria-hidden="true"
        className={`fixed inset-0 z-[150] bg-black/75 transition-opacity duration-500 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      {/* Bio panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={open ? `${open.name} — ${open.title}` : undefined}
        aria-hidden={!open}
        tabIndex={-1}
        data-bio-panel
        className={`fixed inset-y-0 left-0 z-[160] flex w-full flex-col bg-white text-black shadow-2xl outline-none transition-transform duration-700 ease-[var(--ease-out)] lg:w-[80vw] ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {open && (
          <>
            <div
              className="flex min-h-0 flex-1 flex-col lg:flex-row"
              data-bio-body
            >
              {/* Portrait — fixed; only the bio scrolls. */}
              <div
                className="relative h-[46vh] shrink-0 bg-[#e9e9e9] lg:h-auto lg:w-[38%]"
                data-bio-portrait
              >
                {open.portrait && (
                  <Image
                    src={open.portrait.src}
                    alt={open.portrait.alt}
                    fill
                    sizes="(min-width: 1024px) 32vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: "50% 15%" }}
                  />
                )}
              </div>

              <div
                ref={bioRef}
                className="relative min-h-0 flex-1 overflow-y-auto px-6 py-10 md:px-14 lg:py-16"
              >
                <button
                  type="button"
                  onClick={close}
                  aria-label={ui.common.closeBio}
                  data-print-hide
                  className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center text-black/45 transition-colors duration-300 hover:text-black md:right-8 md:top-8"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-7 w-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="M5 5l14 14M19 5L5 19" />
                  </svg>
                </button>

                <div className="max-w-[64ch] pr-10 md:pr-14">
                  <h2 className="display text-[clamp(2rem,3.6vw,3.2rem)] leading-[0.95] text-black">
                    {open.name}
                  </h2>
                  <p className="mt-3 text-[1.1rem] font-bold text-[#3cc1ef]">
                    {open.title}
                  </p>
                  <div className="mt-8">
                    {(open.fullBio ?? [open.bio]).map((p, i) => (
                      <p
                        key={i}
                        className={`text-[1.02rem] leading-[1.65] text-black/80 ${i ? "mt-6" : ""}`}
                      >
                        {p}
                      </p>
                    ))}
                  </div>

                  <div className="mt-10 flex flex-col items-start gap-5 border-t border-black/10 pt-8">
                    {open.linkedin && (
                      <a
                        href={open.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 text-[#3cc1ef] transition-colors duration-300 hover:text-black"
                      >
                        <LinkedInMark className="h-6 w-6" />
                        <span className="text-[0.98rem] font-bold">
                          {ui.common.connectLinkedIn}
                        </span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={printBio}
                      data-print-hide
                      className="t-label inline-flex items-center rounded-full border border-black/25 px-6 py-3 !text-[0.78rem] text-black transition-colors duration-300 hover:bg-black hover:text-white"
                    >
                      {ui.common.printBio}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
