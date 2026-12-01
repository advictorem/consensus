"use client";

import Image from "next/image";
import { useState } from "react";
import { useUI } from "@/i18n/LocaleProvider";

/**
 * Film hosted on YouTube, shown behind a facade so nothing is loaded from
 * YouTube until the viewer asks for it. Matches FilmPlayer's treatment: a
 * poster, the film's title, and a play ring. The embed uses the nocookie
 * host and `rel=0` so the end screen stays inside the channel.
 */
export default function YouTubeFilm({
  id,
  poster,
  title,
}: {
  id: string;
  poster: string;
  title: string;
}) {
  const [active, setActive] = useState(false);
  const ui = useUI();

  return (
    <div className="relative aspect-video overflow-hidden bg-near-black">
      {active ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="group absolute inset-0 flex items-end justify-between p-6 text-left md:p-8"
          aria-label={`${ui.common.play}: ${title}`}
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(min-width: 1024px) 80vw, 100vw"
            className="object-cover"
          />
          <span className="absolute inset-0 bg-black/40 transition-colors duration-500 group-hover:bg-black/25" />
          <span className="relative">
            <span className="display block text-[clamp(1.4rem,2.4vw,2.2rem)] leading-none">
              {title}
            </span>
          </span>
          <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/70 transition-transform duration-500 group-hover:scale-110 md:h-20 md:w-20">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-white" aria-hidden="true">
              <path d="M7 4l12 8-12 8z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
