"use client";

import Image from "next/image";
import { useState } from "react";
import { useUI } from "@/i18n/LocaleProvider";

/**
 * Click-to-load YouTube player. The poster is served from our own origin and
 * nothing is requested from YouTube until the viewer presses play, so the page
 * sets no third-party cookies on load.
 */
export default function YouTubePlayer({
  id,
  title,
  poster,
  priority = false,
  className = "",
}: {
  id: string;
  title: string;
  poster: string;
  priority?: boolean;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const ui = useUI();

  return (
    <div className={`media-zoom relative aspect-video overflow-hidden bg-near-black ${className}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 block w-full cursor-pointer text-left"
          aria-label={`${ui.common.play}: ${title}`}
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(min-width: 1024px) 70vw, 100vw"
            priority={priority}
            className="object-cover"
          />
          <span className="absolute inset-0 bg-black/35 transition-colors duration-500 group-hover:bg-black/20" />
          <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 md:p-7">
            <span className="t-sub max-w-[36ch] text-[0.95rem] leading-snug text-white md:text-[1.1rem]">{title}</span>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/70 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110 md:h-16 md:w-16">
              <svg viewBox="0 0 24 24" className="ml-1 h-5 w-5 fill-white md:h-6 md:w-6" aria-hidden="true">
                <path d="M7 4l12 8-12 8z" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
