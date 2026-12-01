"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Tile still that plays a YouTube film on hover, for work whose master we
 * don't host ourselves. Nothing is loaded from YouTube until the pointer
 * arrives; the player is mounted muted, chromeless and looping behind the
 * still, and only faded up once it reports ready, so the tile never flashes
 * black. It unmounts again on leave, so a pass across the grid doesn't leave
 * a row of players running.
 */
export default function HoverYouTube({
  id,
  poster,
  alt,
  position,
  sizes,
  priority = false,
}: {
  id: string;
  poster: string;
  alt: string;
  position?: string;
  sizes: string;
  priority?: boolean;
}) {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  /**
   * Listen on the tile's media frame rather than on this element: the card
   * stacks a gradient and an arrow badge over the artwork, and a pointer
   * that lands on one of those never enters this subtree.
   */
  useEffect(() => {
    const frame = wrap.current?.closest(".media-zoom");
    if (!frame) return;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const start = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setMounted(true);
      // The iframe fires load as soon as its document exists, well before the
      // first frame is painted, so hold the fade a beat rather than cutting
      // to the player's own black backdrop.
      clearTimeout(timer);
      timer = setTimeout(() => setShown(true), 900);
    };
    const stop = () => {
      clearTimeout(timer);
      setShown(false);
      setMounted(false);
    };

    frame.addEventListener("pointerenter", start);
    frame.addEventListener("pointerleave", stop);
    frame.addEventListener("focusin", start);
    frame.addEventListener("focusout", stop);
    return () => {
      clearTimeout(timer);
      frame.removeEventListener("pointerenter", start);
      frame.removeEventListener("pointerleave", stop);
      frame.removeEventListener("focusin", start);
      frame.removeEventListener("focusout", stop);
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Image
        src={poster}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={{ objectPosition: position ?? "center" }}
      />
      {mounted && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-500 ${
            shown ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Sized for a 16:9 frame and nudged a few percent past it, so the
              player's own edges fall outside the tile without cropping the
              picture to speak of. */}
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&playsinline=1&disablekb=1&fs=0&iv_load_policy=3&cc_load_policy=0`}
            title=""
            tabIndex={-1}
            className="absolute left-1/2 top-1/2 h-[104%] w-[104%] -translate-x-1/2 -translate-y-1/2 border-0"
          />
        </div>
      )}
    </div>
  );
}
