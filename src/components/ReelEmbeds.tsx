"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

const SCRIPT_ID = "instagram-embed-script";

/**
 * Instagram reels in a staggered row. Each card is a standard Instagram
 * blockquote, upgraded by Instagram's own embed script; until that runs (or
 * if it is blocked) the blockquote still shows a link to the reel, so the
 * section never renders empty.
 */
export default function ReelEmbeds({ reels, label }: { reels: { url: string; title: string }[]; label: string }) {
  useEffect(() => {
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
  }, []);

  const DROP = ["md:mt-0", "md:mt-20", "md:mt-8"];

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-3 md:gap-8" role="list" aria-label={label}>
      {reels.slice(0, 3).map((r, i) => (
        <li key={r.url} className={DROP[i]} data-reveal style={{ ["--reveal-delay" as string]: `${i * 140}ms` }}>
          <blockquote
            className="instagram-media w-full"
            data-instgrm-permalink={r.url}
            data-instgrm-version="14"
            style={{ background: "#0b0b0b", border: "1px solid rgba(255,255,255,0.14)", margin: 0, padding: 0, width: "100%" }}
          >
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex aspect-[4/5] items-end p-6 text-white/80 transition-colors duration-300 hover:text-white"
            >
              <span className="t-label !text-[0.72rem]">{r.title} ↗</span>
            </a>
          </blockquote>
        </li>
      ))}
    </ul>
  );
}
