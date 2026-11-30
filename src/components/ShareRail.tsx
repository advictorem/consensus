"use client";

import { useState } from "react";
import { useUI } from "@/i18n/LocaleProvider";

const ICONS = {
  facebook: "M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H16.7V3.6c-.3 0-1.3-.1-2.45-.1-2.4 0-4.05 1.5-4.05 4.2v2.2H7.5V13h2.7v8h3.3Z",
  x: "M17.5 3h3l-6.6 7.5L21.8 21h-5.9l-4.3-5.6L6.6 21h-3l7.1-8.1L2.6 3h6l3.9 5.2L17.5 3Zm-1.05 16.1h1.65L8.1 4.8H6.3l10.15 14.3Z",
  link: "M10.6 13.4a3.9 3.9 0 0 0 5.5 0l2.6-2.6a3.9 3.9 0 1 0-5.5-5.5l-1.3 1.3 1.4 1.4 1.3-1.3a1.9 1.9 0 1 1 2.7 2.7l-2.6 2.6a1.9 1.9 0 0 1-2.7 0l-1.4 1.4Zm2.8-2.8a3.9 3.9 0 0 0-5.5 0l-2.6 2.6a3.9 3.9 0 1 0 5.5 5.5l1.3-1.3-1.4-1.4-1.3 1.3a1.9 1.9 0 1 1-2.7-2.7l2.6-2.6a1.9 1.9 0 0 1 2.7 0l1.4-1.4Z",
  mail: "M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11Zm2.1.5 6.9 5 6.9-5H5.1ZM19 8.4l-6.45 4.7a1 1 0 0 1-1.1 0L5 8.4V17h14V8.4Z",
  linkedin: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.71h.05c.53-.95 1.83-1.95 3.76-1.95C21.6 8.76 23 11 23 14.3V21h-4v-5.9c0-1.4-.03-3.2-2-3.2-2 0-2.3 1.52-2.3 3.1V21h-4V9Z",
} as const;

function Glyph({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/**
 * Vertical share rail, pinned alongside the case study on wide screens and
 * laid out as a row underneath on narrow ones.
 */
export default function ShareRail({ title }: { title: string }) {
  const ui = useUI();
  const [copied, setCopied] = useState(false);
  const url = typeof window === "undefined" ? "" : window.location.href;
  const enc = encodeURIComponent;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable; the other links still work */
    }
  };

  return (
    <nav
      aria-label={ui.common.share}
      className="share-rail hidden xl:fixed xl:left-3 xl:top-1/2 xl:z-30 xl:flex xl:-translate-y-1/2 xl:flex-col xl:items-center xl:gap-2"
    >
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${ui.common.share}: Facebook`}
      >
        <Glyph d={ICONS.facebook} />
      </a>
      <a
        href={`https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${ui.common.share}: X`}
      >
        <Glyph d={ICONS.x} />
      </a>
      <button type="button" onClick={copy} aria-label={copied ? ui.common.linkCopied : ui.common.copyLink}>
        <Glyph d={ICONS.link} />
      </button>
      <a href={`mailto:?subject=${enc(title)}&body=${enc(url)}`} aria-label={`${ui.common.share}: ${ui.common.email}`}>
        <Glyph d={ICONS.mail} />
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${ui.common.share}: LinkedIn`}
      >
        <Glyph d={ICONS.linkedin} />
      </a>
    </nav>
  );
}
