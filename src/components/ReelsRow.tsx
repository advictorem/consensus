"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

export type Reel = { url: string; title: string; src?: string; poster?: string };

const DROP = ["sm:mt-0", "sm:mt-20", "sm:mt-8"];
const SCRIPT_ID = "instagram-embed-script";

/** Self-hosted reel: plays on hover and on focus, like a feed preview. */
function HoverReel({ reel }: { reel: Reel & { src: string } }) {
  const ref = useRef<HTMLVideoElement>(null);

  const play = () => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => {});
  };
  const stop = () => {
    const v = ref.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };

  return (
    <a
      href={reel.url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
      className="group relative block aspect-[9/16] overflow-hidden rounded-[5px] bg-near-black"
    >
      <video
        ref={ref}
        src={reel.src}
        poster={reel.poster}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="absolute inset-0 bg-black/15 transition-opacity duration-500 group-hover:opacity-0" />
      <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-0">
        <svg viewBox="0 0 24 24" className="ml-1 h-5 w-5 fill-white" aria-hidden="true">
          <path d="M7 4l12 8-12 8z" />
        </svg>
      </span>
      <span className="sr-only">{reel.title}</span>
    </a>
  );
}

/**
 * Three vertical social cuts, staggered. Reels with a self-hosted file play on
 * hover; the rest fall back to Instagram's own embed.
 */
export default function ReelsRow({ reels, label }: { reels: Reel[]; label: string }) {
  const needsEmbed = reels.some((r) => !r.src);

  useEffect(() => {
    if (!needsEmbed) return;
    const process = () => window.instgrm?.Embeds.process();
    if (document.getElementById(SCRIPT_ID)) {
      process();
      return;
    }
    const s = document.createElement("script");
    s.id = SCRIPT_ID;
    s.async = true;
    s.src = "https://www.instagram.com/embed.js";
    s.onload = process;
    document.body.appendChild(s);
  }, [needsEmbed]);

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-3 md:gap-8" role="list" aria-label={label}>
      {reels.slice(0, 3).map((r, i) => (
        <li key={r.url} className={DROP[i]} data-reveal style={{ ["--reveal-delay" as string]: `${i * 140}ms` }}>
          {r.src ? (
            <HoverReel reel={r as Reel & { src: string }} />
          ) : (
            <blockquote
              className="instagram-media w-full"
              data-instgrm-permalink={r.url}
              data-instgrm-version="14"
              style={{ background: "#0b0b0b", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 5, margin: 0, padding: 0, width: "100%" }}
            >
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex aspect-[9/16] items-end p-6 text-white/80 transition-colors duration-300 hover:text-white"
              >
                <span className="t-label !text-[0.72rem]">{r.title} ↗</span>
              </a>
            </blockquote>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Laptop mockup with the site scrolling behind a keyed-out screen. */
export function LaptopMockup({
  frame,
  site,
  label,
  href,
}: {
  frame: string;
  site: string;
  label: string;
  href?: string;
}) {
  const stage = useRef<HTMLDivElement>(null);

  // The plane is laid out at the frame's native 1920x1080 so the screen's
  // matrix3d stays in the coordinate space it was solved in; scale it to
  // whatever width the column gives us. (A CSS-only scale would need
  // length-by-length division, which isn't portable yet.)
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const fit = () => el.style.setProperty("--laptop-scale", String(el.clientWidth / 1920));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const inner = (
    <div ref={stage} className="laptop-stage relative w-full">
      <div className="laptop-plane">
        {/* The site sits under the frame; the frame's screen is transparent. */}
        <div className="laptop-screen">
          <Image src={site} alt="" width={720} height={5400} className="laptop-scroll h-auto w-full" />
        </div>
        <Image src={frame} alt={label} width={1920} height={1080} sizes="100vw" className="relative z-10 h-full w-full" />
      </div>
    </div>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block" aria-label={label}>
      {inner}
    </a>
  ) : (
    inner
  );
}
