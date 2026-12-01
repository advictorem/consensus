"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type YTPlayer = {
  mute: () => void;
  playVideo: () => void;
  unloadModule: (name: string) => void;
  setOption: (module: string, option: string, value: unknown) => void;
  destroy: () => void;
};
type YTApi = {
  Player: new (
    el: HTMLElement,
    opts: {
      videoId: string;
      width: string;
      height: string;
      playerVars: Record<string, string | number>;
      events: {
        onReady: (e: { target: YTPlayer }) => void;
        onStateChange: (e: { data: number; target: YTPlayer }) => void;
      };
    },
  ) => YTPlayer;
  PlayerState: { PLAYING: number };
};
declare global {
  interface Window {
    YT?: YTApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YTApi> | null = null;

/**
 * Turns captions off every way the player allows. A viewer whose YouTube
 * account always shows captions overrides `cc_load_policy=0`, and subtitles
 * across a silent hover preview read as a bug.
 */
function killCaptions(p: YTPlayer) {
  for (const mod of ["captions", "cc"]) {
    try {
      p.setOption(mod, "track", {});
      p.unloadModule(mod);
    } catch {
      /* module not present on this player build */
    }
  }
}

/** Loads YouTube's iframe API once, on the first hover of the session. */
function loadApi(): Promise<YTApi> {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise<YTApi>((resolve) => {
    if (window.YT?.Player) return resolve(window.YT);
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve(window.YT as YTApi);
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(s);
  });
  return apiPromise;
}

/**
 * Tile still that plays a YouTube film on hover, for work whose master we
 * don't host ourselves. Nothing is loaded from YouTube until the pointer
 * arrives; the film then plays muted, chromeless and looping behind the
 * still, and is only faded up once it actually reports PLAYING, so the tile
 * never flashes black. It is torn down again on leave, so a pass across the
 * grid doesn't leave a row of players running.
 *
 * It goes through the iframe API rather than a plain embed so the captions
 * module can be unloaded: `cc_load_policy=0` alone is overridden by a
 * viewer whose YouTube account always shows captions, and subtitles across
 * a silent hover preview look like a bug.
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
  const wrap = useRef<HTMLDivElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const [hovered, setHovered] = useState(false);
  const [shown, setShown] = useState(false);

  /**
   * Listen on the tile's media frame rather than on this element: the card
   * stacks a gradient and an arrow badge over the artwork, and a pointer
   * that lands on one of those never enters this subtree.
   */
  useEffect(() => {
    const frame = wrap.current?.closest(".media-zoom");
    if (!frame) return;
    const on = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setHovered(true);
    };
    const off = () => {
      setHovered(false);
      setShown(false);
    };

    frame.addEventListener("pointerenter", on);
    frame.addEventListener("pointerleave", off);
    frame.addEventListener("focusin", on);
    frame.addEventListener("focusout", off);
    return () => {
      frame.removeEventListener("pointerenter", on);
      frame.removeEventListener("pointerleave", off);
      frame.removeEventListener("focusin", on);
      frame.removeEventListener("focusout", off);
    };
  }, []);

  useEffect(() => {
    if (!hovered) {
      player.current?.destroy();
      player.current = null;
      return;
    }
    let dead = false;
    loadApi().then((YT) => {
      const host = mount.current;
      if (dead || !host || player.current) return;
      player.current = new YT.Player(host, {
        videoId: id,
        width: "100%",
        height: "100%",
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          loop: 1,
          playlist: id,
          playsinline: 1,
          disablekb: 1,
          fs: 0,
          rel: 0,
          iv_load_policy: 3,
          cc_load_policy: 0,
        },
        events: {
          onReady: (e) => {
            e.target.mute();
            killCaptions(e.target);
            e.target.playVideo();
          },
          onStateChange: (e) => {
            if (e.data !== YT.PlayerState.PLAYING) return;
            // The captions module isn't loaded until playback starts, so the
            // call in onReady can land too early to take.
            killCaptions(e.target);
            setShown(true);
          },
        },
      });
    });
    return () => {
      dead = true;
    };
  }, [hovered, id]);

  // Tear the player down if the tile unmounts mid-hover.
  useEffect(() => () => player.current?.destroy(), []);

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
      {hovered && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-500 ${
            shown ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Sized for a 16:9 frame and nudged a few percent past it, so the
              player's own edges fall outside the tile without cropping the
              picture to speak of. */}
          <div
            ref={mount}
            className="absolute left-1/2 top-1/2 h-[104%] w-[104%] -translate-x-1/2 -translate-y-1/2 [&>iframe]:h-full [&>iframe]:w-full [&>iframe]:border-0"
          />
        </div>
      )}
    </div>
  );
}
