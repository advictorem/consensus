import Image from "next/image";
import type { Media, Project } from "@/content/types";

/** Renders **bold** spans inside otherwise plain copy. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-bold text-white">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

/**
 * Summary card: a headline, one paragraph that carries the whole story, and
 * the qualifying detail as bullets, on a brand purple field.
 */
export function TldrCard({ label, tldr }: { label: string; tldr: NonNullable<Project["tldr"]> }) {
  return (
    <div className="mx-auto max-w-[62rem] rounded-[28px] bg-[#754179] p-8 md:p-12" data-reveal>
      <p className="inline-block rounded-md bg-black px-3 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-white">
        {label}
      </p>
      <h2 className="mt-8 text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.1] text-white [text-wrap:balance]">
        {tldr.title}
      </h2>
      <p className="mt-6 text-[1.05rem] leading-[1.6] text-white/90">{tldr.summary}</p>
      <ul className="mt-7 grid gap-2.5">
        {tldr.bullets.map((b) => (
          <li key={b} className="flex gap-3 text-[1.02rem] leading-[1.55] text-white/90">
            <span aria-hidden="true" className="mt-[0.7em] h-[5px] w-[5px] shrink-0 rounded-full bg-white/80" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Challenge / Approach / Impact side by side. */
export function NarrativeColumns({ items }: { items: { label: string; body: string[] }[] }) {
  return (
    <div className="grid gap-x-10 gap-y-14 border-t border-white/12 pt-14 md:grid-cols-3">
      {items.map((it, i) => (
        <section key={it.label} data-reveal style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}>
          <h2 className="display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02]">{it.label}</h2>
          <div className="mt-6">
            {it.body.map((b, j) => (
              <p key={j} className={`text-[1rem] leading-relaxed text-white/75 ${j ? "mt-4" : ""}`}>
                <Rich text={b} />
              </p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/** Results band: oversized figures on a brand field, divided by hairlines. */
export function StatBand({ outcomes }: { outcomes: NonNullable<Project["outcomes"]> }) {
  return (
    <div
      className="mx-auto grid max-w-[62rem] divide-y divide-white/25 overflow-hidden rounded-[28px] bg-[#9e479b] md:grid-cols-3 md:divide-x md:divide-y-0"
      data-reveal
    >
      {outcomes.map((o) => (
        <div key={o.label} className="px-7 py-11 md:px-8 md:py-14">
          <p className="display text-[clamp(3rem,5.4vw,4.6rem)] leading-[0.85] text-white">
            {o.symbol ? (
              <span aria-hidden="true" className="not-italic">
                {o.symbol}
              </span>
            ) : (
              o.value
            )}
          </p>
          <p className="mt-5 max-w-[18ch] text-[clamp(1.15rem,1.7vw,1.5rem)] font-bold leading-[1.15] text-white">{o.label}</p>
          {o.note && <p className="mt-2 text-xs text-white/70">{o.note}</p>}
        </div>
      ))}
    </div>
  );
}

/**
 * Full-bleed photo stream. Pieces keep their own aspect ratio and sit at
 * staggered heights and offsets, so the run reads as masonry rather than a
 * grid, and the whole thing drifts right to left behind an oversized word.
 */
export function PhotoStream({ heading, items }: { heading: string; items: Media[] }) {
  // Row height and vertical offset per item, cycled. Widths follow from each
  // image's own ratio, which is what keeps the artwork uncropped.
  const HEIGHTS = [340, 250, 420, 300, 380, 230, 360, 290, 400, 270];
  const OFFSETS = [0, 90, -40, 140, 30, 180, -20, 110, 60, 160];

  const run = (dup: boolean) =>
    items.map((m, i) => (
      <li
        key={`${m.src}${dup ? "-d" : ""}`}
        className="shrink-0"
        style={{ height: `${HEIGHTS[i % HEIGHTS.length]}px`, transform: `translateY(${OFFSETS[i % OFFSETS.length]}px)` }}
        aria-hidden={dup || undefined}
      >
        <Image
          src={m.src}
          alt={dup ? "" : m.alt}
          width={1600}
          height={1200}
          sizes="40vw"
          className="h-full w-auto max-w-none object-contain"
        />
      </li>
    ));

  return (
    <section className="relative overflow-hidden py-16 md:py-24" aria-label={heading}>
      <h2
        className="display pointer-events-none absolute left-0 top-10 z-0 w-full select-none whitespace-nowrap text-center leading-[0.8] text-white/[0.09]"
        style={{ fontSize: "clamp(5rem, 17vw, 18rem)" }}
        aria-hidden="true"
      >
        {heading}
      </h2>
      <div className="photo-stream-wrap relative z-10">
        <ul className="photo-stream" role="list">
          {run(false)}
          {run(true)}
        </ul>
      </div>
    </section>
  );
}

/** A row of artwork shown whole, never cropped. */
export function ContainRow({ items, label }: { items: Media[]; label: string }) {
  const cols = items.length >= 5 ? "sm:grid-cols-3 lg:grid-cols-5" : "sm:grid-cols-3";
  return (
    <ul className={`grid grid-cols-2 gap-4 md:gap-6 ${cols}`} role="list" aria-label={label}>
      {items.map((m, i) => (
        <li key={m.src} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 5) * 110}ms` }}>
          <Image
            src={m.src}
            alt={m.alt}
            width={1400}
            height={1400}
            sizes="(min-width:1024px) 20vw, (min-width:640px) 33vw, 50vw"
            className="h-auto w-full"
          />
        </li>
      ))}
    </ul>
  );
}

/** 4:5 social graphics, shown whole. */
export function PortraitRow({ items, label }: { items: Media[]; label: string }) {
  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6" role="list" aria-label={label}>
      {items.map((m, i) => (
        <li key={m.src} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 4) * 110}ms` }}>
          <Image
            src={m.src}
            alt={m.alt}
            width={1080}
            height={1350}
            sizes="(min-width:768px) 25vw, 50vw"
            className="h-auto w-full"
          />
        </li>
      ))}
    </ul>
  );
}

/** A single environmental mockup, shown full width. */
export function MockupRow({ item, label }: { item: Media; label: string }) {
  return (
    <div data-reveal aria-label={label}>
      <Image
        src={item.src}
        alt={item.alt}
        width={1800}
        height={1350}
        sizes="100vw"
        className="h-auto w-full"
      />
    </div>
  );
}

/** Oversized section word with video tiles under it. */
export function VideoCampaigns({
  heading,
  videos,
  playLabel,
}: {
  heading: string;
  videos: { href: string; title: string; poster: string }[];
  playLabel: string;
}) {
  return (
    <section aria-label={heading}>
      <h2
        className="display mb-10 leading-[0.85] md:mb-14"
        style={{ fontSize: "clamp(2.8rem, 9.5vw, 10rem)" }}
        data-reveal="wipe"
      >
        <span className="block">{heading}</span>
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3" role="list">
        {videos.map((v, i) => (
          <li key={v.href} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 110}ms` }}>
            <a
              href={v.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
              aria-label={`${playLabel}: ${v.title}`}
            >
              <div className="media-zoom relative aspect-video overflow-hidden bg-near-black">
                <Image src={v.poster} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                <span className="absolute inset-0 bg-black/25 transition-colors duration-500 group-hover:bg-black/10" />
                <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/70 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-white" aria-hidden="true">
                    <path d="M7 4l12 8-12 8z" />
                  </svg>
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Pull quote on a pale cyan field, after the TikTok reference. */
export function QuoteBlock({
  quote,
  name,
  role,
  org,
  flag,
}: {
  quote: string;
  name: string;
  role: string;
  org: string;
  flag?: string;
}) {
  return (
    <figure className="bg-[#d7f0fa] px-7 py-14 md:px-16 md:py-20" data-reveal>
      <div className="mx-auto flex max-w-[78rem] gap-6 md:gap-10">
        <span aria-hidden="true" className="select-none text-[clamp(3.5rem,7vw,6rem)] font-bold leading-[0.7] text-[#3cc1ef]">
          &ldquo;
        </span>
        <div>
          {flag && (
            <p className="mb-6 inline-block rounded-md bg-black px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-white">
              {flag}
            </p>
          )}
          <blockquote className="max-w-[34ch] text-[clamp(1.5rem,3vw,2.6rem)] font-bold leading-[1.18] text-black">
            {quote}
          </blockquote>
          <figcaption className="mt-10">
            <p className="text-[1.05rem] font-bold text-[#c2365e]">
              {name}, {role}
            </p>
            <p className="mt-1 text-[1.05rem] font-bold text-black">{org}</p>
          </figcaption>
        </div>
      </div>
    </figure>
  );
}
