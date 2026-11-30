"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { TeamMember } from "@/content/types";
import { useUI } from "@/i18n/LocaleProvider";

function LinkedInMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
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
      <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3" role="list">
        {members.map((m, i) => (
          <li key={m.slug} data-reveal style={{ ["--reveal-delay" as string]: `${i * 140}ms` }}>
            <button
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setOpenSlug(m.slug);
              }}
              aria-haspopup="dialog"
              className="group block w-full cursor-pointer text-left"
            >
              <div className="media-zoom relative aspect-[4/5] overflow-hidden bg-near-black">
                {m.portrait ? (
                  <Image
                    src={m.portrait.src}
                    alt={m.portrait.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: m.portrait.position ?? "50% 18%" }}
                  />
                ) : (
                  <div className="absolute inset-0 grid place-items-center" data-placeholder="portrait">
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
              <h3 className="display mt-6 text-[clamp(1.7rem,2.8vw,2.8rem)] leading-[0.95]">{m.name}</h3>
              <p className="t-sub mt-2 text-[1.05rem] leading-tight text-[#3cc1ef] md:text-[1.15rem]">{m.title}</p>
            </button>
          </li>
        ))}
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
        className={`fixed inset-y-0 left-0 z-[160] flex w-full flex-col bg-near-black shadow-2xl outline-none transition-transform duration-700 ease-[var(--ease-out)] lg:w-[80vw] ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {open && (
          <>
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-6 py-4 md:px-10" data-print-hide>
              <button type="button" onClick={close} className="btn btn--sm" aria-label={ui.common.closeBio}>
                <span className="relative z-[2]">{ui.common.close}</span>
              </button>
              <button type="button" onClick={printBio} className="btn btn--sm">
                <span className="relative z-[2]">{ui.common.printBio}</span>
              </button>
            </div>

            <div className="flex min-h-0 flex-1 flex-col lg:flex-row" data-bio-body>
              {/* Portrait — fixed; only the bio scrolls. */}
              <div className="relative h-[42vh] shrink-0 bg-black lg:h-auto lg:w-[38%]" data-bio-portrait>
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

              <div ref={bioRef} className="min-h-0 flex-1 overflow-y-auto px-6 py-10 md:px-12 lg:py-14">
                <div className="max-w-[62ch]">
                  <h2 className="display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.95]">{open.name}</h2>
                  <p className="t-sub mt-3 text-[1.15rem] text-[#3cc1ef]">{open.title}</p>
                  <div className="mt-8">
                    {(open.fullBio ?? [open.bio]).map((p, i) => (
                      <p key={i} className={`t-body text-white/80 ${i ? "mt-5" : ""}`}>
                        {p}
                      </p>
                    ))}
                  </div>
                  {open.linkedin && (
                    <a
                      href={open.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-10 inline-flex items-center gap-3 text-[#3cc1ef] transition-colors duration-300 hover:text-white"
                    >
                      <LinkedInMark className="h-6 w-6" />
                      <span className="t-label !text-[0.95rem]">{ui.common.connectLinkedIn}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
