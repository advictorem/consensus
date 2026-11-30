"use client";

import { useRef, useState } from "react";
import { useUI } from "@/i18n/LocaleProvider";

export type Reel = { title: string; src: string; poster?: string };

const DROP = ["sm:mt-0", "sm:mt-16", "sm:mt-6", "sm:mt-20", "sm:mt-10"];

/**
 * Vertical reel that plays on hover and on keyboard focus, like a feed
 * preview. Sound is off until the viewer turns it on with the speaker.
 */
function HoverReel({ reel, labels }: { reel: Reel; labels: { mute: string; unmute: string } }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const play = () => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => {});
  };
  const stop = () => {
    const v = ref.current;
    if (!v || !muted) return; // leave it running once the viewer unmutes it
    v.pause();
    v.currentTime = 0;
  };
  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    setMuted(next);
    if (!next) v.play().catch(() => {});
  };

  return (
    <div
      onMouseEnter={play}
      onMouseLeave={stop}
      className="group relative block aspect-[9/16] overflow-hidden rounded-[18px] bg-near-black"
    >
      <video
        ref={ref}
        src={reel.src}
        poster={reel.poster}
        muted
        loop
        playsInline
        preload="metadata"
        onFocus={play}
        onBlur={stop}
        aria-label={reel.title}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="pointer-events-none absolute inset-0 bg-black/15 transition-opacity duration-500 group-hover:opacity-0" />
      <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-0">
        <svg viewBox="0 0 24 24" className="ml-1 h-5 w-5 fill-white" aria-hidden="true">
          <path d="M7 4l12 8-12 8z" />
        </svg>
      </span>
      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={!muted}
        aria-label={muted ? labels.unmute : labels.mute}
        className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-black/80"
      >
        {muted ? (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
            <path d="M11 5 6.5 9H3v6h3.5L11 19V5Zm4.3 3.3 1.4-1.4L19 9.2l2.3-2.3 1.4 1.4L20.4 10.6l2.3 2.3-1.4 1.4L19 12l-2.3 2.3-1.4-1.4 2.3-2.3-2.3-2.3Z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
            <path d="M11 5 6.5 9H3v6h3.5L11 19V5Zm4.6 1.8a7 7 0 0 1 0 10.4l-1.3-1.5a5 5 0 0 0 0-7.4l1.3-1.5Zm-2.3 2.6a3.5 3.5 0 0 1 0 5.2L12 13.1a1.5 1.5 0 0 0 0-2.2l1.3-1.5Z" />
          </svg>
        )}
      </button>
    </div>
  );
}

/** Three vertical social cuts, staggered the way they sit in a feed. */
export default function ReelsRow({
  reels,
  label,
}: {
  reels: Reel[];
  label: string;
}) {
  const ui = useUI();
  const labels = { mute: ui.common.mute, unmute: ui.common.unmute };
  return (
    <div className="mx-auto max-w-[64rem]" aria-label={label}>
      <ul
        className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:gap-7"
        role="list"
      >
        {reels.slice(0, 3).map((r, i) => (
          <li
            key={r.src}
            className={DROP[i]}
            data-reveal
            style={{ ["--reveal-delay" as string]: `${i * 140}ms` }}
          >
            <HoverReel reel={r} labels={labels} />
          </li>
        ))}
      </ul>
      {reels.length > 3 && (
        <ul
          className="mx-auto mt-5 grid max-w-[42rem] grid-cols-2 gap-5 md:mt-7 md:gap-7"
          role="list"
        >
          {reels.slice(3, 5).map((r, i) => (
            <li
              key={r.src}
              className={i === 1 ? "mt-8" : ""}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 140}ms` }}
            >
              <HoverReel reel={r} labels={labels} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
