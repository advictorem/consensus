"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useUI } from "@/i18n/LocaleProvider";

/**
 * Lead film. A silent preview loop runs behind the poster once the tile is on
 * screen; pressing play swaps in the full film with sound and controls.
 */
export default function FeatureVideo({
  src,
  preview,
  poster,
  title,
  priority = false,
}: {
  src: string;
  preview?: string;
  poster: string;
  title: string;
  priority?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const [looping, setLooping] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const loop = useRef<HTMLVideoElement>(null);
  const full = useRef<HTMLVideoElement>(null);
  const ui = useUI();

  useEffect(() => {
    const el = box.current;
    if (!el || !preview) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLooping(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [preview]);

  useEffect(() => {
    if (looping) loop.current?.play().catch(() => {});
  }, [looping]);

  const start = () => {
    setPlaying(true);
    requestAnimationFrame(() => {
      const v = full.current;
      if (!v) return;
      v.muted = false;
      v.play().catch(() => {});
    });
  };

  return (
    <div ref={box} className="relative aspect-video overflow-hidden bg-near-black">
      <video
        ref={full}
        src={playing ? src : undefined}
        poster={poster}
        controls={playing}
        playsInline
        preload="none"
        title={title}
        className={`absolute inset-0 h-full w-full object-cover ${playing ? "" : "pointer-events-none opacity-0"}`}
      />
      {!playing && (
        <>
          <Image
            src={poster}
            alt=""
            fill
            sizes="100vw"
            priority={priority}
            className={`object-cover transition-opacity duration-700 ${looping ? "opacity-0" : "opacity-100"}`}
          />
          {preview && looping && (
            <video
              ref={loop}
              src={preview}
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <button
            type="button"
            onClick={start}
            className="group absolute inset-0 block w-full cursor-pointer text-left"
            aria-label={`${ui.common.play}: ${title}`}
          >
            <span className="absolute inset-0 bg-black/30 transition-colors duration-500 group-hover:bg-black/15" />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 md:p-7">
              <span className="t-sub max-w-[36ch] text-[0.95rem] leading-snug text-white md:text-[1.1rem]">{title}</span>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/70 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110 md:h-16 md:w-16">
                <svg viewBox="0 0 24 24" className="ml-1 h-5 w-5 fill-white md:h-6 md:w-6" aria-hidden="true">
                  <path d="M7 4l12 8-12 8z" />
                </svg>
              </span>
            </span>
          </button>
        </>
      )}
    </div>
  );
}
