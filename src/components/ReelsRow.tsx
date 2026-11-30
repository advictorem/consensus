"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type Reel = { title: string; src: string; poster?: string };

const DROP = ["sm:mt-0", "sm:mt-16", "sm:mt-6", "sm:mt-20", "sm:mt-10"];

/** Vertical reel that plays on hover and on keyboard focus, like a feed preview. */
function HoverReel({ reel }: { reel: Reel }) {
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
    <div
      tabIndex={0}
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
      aria-label={reel.title}
      className="group relative block aspect-[9/16] overflow-hidden rounded-[18px] bg-near-black outline-none ring-offset-2 ring-offset-black focus-visible:ring-2 focus-visible:ring-white/70"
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
    </div>
  );
}

/** Three vertical social cuts, staggered the way they sit in a feed. */
export default function ReelsRow({ reels, label }: { reels: Reel[]; label: string }) {
  return (
    <ul className="mx-auto grid max-w-[64rem] grid-cols-2 gap-5 sm:grid-cols-3 md:gap-7" role="list" aria-label={label}>
      {reels.map((r, i) => (
        <li
          key={r.src}
          className={DROP[i % DROP.length]}
          data-reveal
          style={{ ["--reveal-delay" as string]: `${(i % 3) * 140}ms` }}
        >
          <HoverReel reel={r} />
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
  const [started, setStarted] = useState(false);

  // The plane is laid out at the frame's native 1920x1080 so the screen's
  // matrix3d stays in the coordinate space it was solved in; scale it to
  // whatever width the column gives us. (A CSS-only scale would need
  // length-by-length division, which isn't portable yet.)
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const fit = () => el.style.setProperty("--laptop-scale", String(el.clientWidth / 1800));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Hold the scroll until the mockup is actually on screen.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const inner = (
    <div ref={stage} className="laptop-stage relative w-full">
      <div className="laptop-plane">
        {/* The site sits under the frame; the frame's screen is transparent. */}
        <div className="laptop-screen">
          <Image
            src={site}
            alt=""
            width={720}
            height={5400}
            className="laptop-scroll h-auto w-full"
            style={{ animationPlayState: started ? "running" : "paused" }}
          />
        </div>
        <Image src={frame} alt={label} width={1800} height={1200} sizes="100vw" className="relative z-10 h-full w-full" />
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
