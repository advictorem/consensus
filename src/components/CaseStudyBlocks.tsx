import Image from "next/image";
import type { Media, Project } from "@/content/types";
import QuoteMark from "./QuoteMark";

/** Renders **bold** spans inside otherwise plain copy. */
function Rich({
  text,
  emphasis = "body",
}: {
  text: string;
  emphasis?: "body" | "tldr";
}) {
  const strong =
    emphasis === "tldr" ? "font-bold text-white" : "font-bold text-white";
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className={strong}>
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
 * Summary card: a headline, one paragraph that carries the whole story, the
 * headline figures, and the qualifying detail as bullets — all on one field.
 */
export function TldrCard({
  label,
  tldr,
}: {
  label: string;
  tldr: NonNullable<Project["tldr"]>;
}) {
  return (
    <div
      className="mx-auto max-w-[62rem] rounded-[5px] bg-[#754179] p-8 md:p-12"
      data-reveal
    >
      <p className="inline-block rounded-[5px] bg-black px-3 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-white">
        {label}
      </p>
      <h2 className="mt-8 text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.1] text-white [text-wrap:balance]">
        {tldr.title}
      </h2>
      {/* Body copy to the supplied spec: Roboto 21px, weight 700, #FFF.
          Line height is opened to 1.35 — the 21px in the spec is the font
          size, and matching it exactly would overlap wrapped lines. */}
      <p className="mt-6 text-[21px] font-bold leading-[1.35] tracking-normal text-white">
        <Rich text={tldr.summary} emphasis="tldr" />
      </p>
      {tldr.bullets.length > 0 && (
        <ul className="mt-7 grid gap-3">
          {tldr.bullets.map((b) => (
            <li
              key={b}
              className="flex gap-3 text-[21px] font-bold leading-[1.35] text-white"
            >
              <span
                aria-hidden="true"
                className="mt-[0.62em] h-[5px] w-[5px] shrink-0 rounded-full bg-white/80"
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Challenge / Approach / Impact side by side. */
export function NarrativeColumns({
  items,
}: {
  items: { label: string; body: string[] }[];
}) {
  return (
    <div className="grid gap-x-10 gap-y-14 border-t border-white/12 pt-14 md:grid-cols-3">
      {items.map((it, i) => (
        <section
          key={it.label}
          data-reveal
          style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}
        >
          <h2 className="display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02]">
            {it.label}
          </h2>
          <div className="mt-6">
            {it.body.map((b, j) => (
              <p
                key={j}
                className={`text-[1rem] leading-relaxed text-white/75 ${j ? "mt-4" : ""}`}
              >
                <Rich text={b} />
              </p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/**
 * Full-bleed photo stream. Pieces keep their own aspect ratio and sit at
 * staggered heights and offsets, so the run reads as masonry rather than a
 * grid, and the whole thing drifts right to left behind an oversized word.
 * The drift does not stop on hover — a small control pauses it instead, which
 * is what WCAG 2.2.2 asks for on motion that starts automatically.
 */
export { default as PhotoStream } from "./PhotoStream";

/** A row of artwork shown whole, never cropped. */
const STAGGER = ["md:mt-0", "md:mt-14", "md:mt-5", "md:mt-20", "md:mt-8"];

export function ContainRow({
  items,
  label,
}: {
  items: Media[];
  label: string;
}) {
  const cols =
    items.length >= 5 ? "sm:grid-cols-3 lg:grid-cols-5" : "sm:grid-cols-3";
  return (
    <ul
      className={`grid grid-cols-2 items-start gap-4 md:gap-6 ${cols}`}
      role="list"
      aria-label={label}
    >
      {items.map((m, i) => (
        <li
          key={m.src}
          className={STAGGER[i % STAGGER.length]}
          data-reveal
          style={{ ["--reveal-delay" as string]: `${(i % 5) * 110}ms` }}
        >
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
export function PortraitRow({
  items,
  label,
}: {
  items: Media[];
  label: string;
}) {
  return (
    <ul
      className="grid grid-cols-2 items-start gap-4 md:grid-cols-4 md:gap-6"
      role="list"
      aria-label={label}
    >
      {items.map((m, i) => (
        <li
          key={m.src}
          className={STAGGER[i % STAGGER.length]}
          data-reveal
          style={{ ["--reveal-delay" as string]: `${(i % 4) * 110}ms` }}
        >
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
  const keyArt = item.src.endsWith(".png");
  return (
    <div
      data-reveal
      aria-label={label}
      className={keyArt ? "mx-auto max-w-[46rem]" : undefined}
    >
      <Image
        src={item.src}
        alt={item.alt}
        width={1800}
        height={1350}
        sizes={keyArt ? "(min-width: 768px) 46rem, 100vw" : "100vw"}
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
      <ul
        className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3"
        role="list"
      >
        {videos.map((v, i) => (
          <li
            key={v.href}
            data-reveal
            style={{ ["--reveal-delay" as string]: `${(i % 3) * 110}ms` }}
          >
            <a
              href={v.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
              aria-label={`${playLabel}: ${v.title}`}
            >
              <div className="media-zoom relative aspect-video overflow-hidden bg-near-black">
                <Image
                  src={v.poster}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute inset-0 bg-black/25 transition-colors duration-500 group-hover:bg-black/10" />
                <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/70 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
                  <svg
                    viewBox="0 0 24 24"
                    className="ml-0.5 h-4 w-4 fill-white"
                    aria-hidden="true"
                  >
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

/** Pull quote on a pale cyan field, with the campaign's results beneath it. */
export function QuoteBlock({
  quote,
  name,
  role,
  org,
  flag,
  outcomes,
  resultsLabel,
}: {
  quote: string;
  name: string;
  role: string;
  org: string;
  flag?: string;
  outcomes?: Project["outcomes"];
  resultsLabel?: string;
}) {
  return (
    <figure
      className="rounded-[5px] bg-[#d7f0fa] px-7 py-14 md:px-16 md:py-20"
      data-reveal
    >
      <div className="mx-auto max-w-[78rem]">
        <div className="flex gap-6 md:gap-10">
          {/* Traced from the supplied artwork, 10% larger than the glyph it
              replaces (which inked 34px wide at the 96px top of its clamp). */}
          <QuoteMark className="mt-[0.45em] h-auto w-[clamp(1.37rem,2.73vw,2.34rem)] shrink-0 self-start text-[#ad87d4]" />
          <div>
            {flag && (
              <p className="mb-6 inline-block rounded-[5px] bg-black px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-white">
                {flag}
              </p>
            )}
            <blockquote className="max-w-[52ch] text-[clamp(1.5rem,2.7vw,2.3rem)] font-bold leading-[1.22] text-black">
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

        {outcomes && outcomes.length > 0 && (
          <div className="mt-14 border-t border-black/15 pt-12">
            {resultsLabel && (
              <p className="mb-9 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-black/50">
                {resultsLabel}
              </p>
            )}
            <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-3">
              {outcomes.map((o) => (
                <div key={o.label}>
                  <dt className="text-[clamp(2.8rem,5.4vw,4.4rem)] font-bold leading-[0.9] text-black">
                    {o.symbol ? (
                      <span aria-hidden="true" className="not-italic">
                        {o.symbol}
                      </span>
                    ) : (
                      o.value
                    )}
                  </dt>
                  <dd className="mt-4 max-w-[20ch] text-[clamp(1rem,1.4vw,1.2rem)] font-bold leading-[1.25] text-black">
                    {o.label}
                  </dd>
                  {o.note && (
                    <p className="mt-1.5 text-xs text-black/50">{o.note}</p>
                  )}
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </figure>
  );
}
