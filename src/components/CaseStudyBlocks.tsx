import Image from "next/image";
import type { Media, Project } from "@/content/types";

/**
 * Summary card at the top of a case study: a headline, one paragraph that
 * carries the whole story, and the qualifying detail as bullets.
 */
export function TldrCard({ label, tldr }: { label: string; tldr: NonNullable<Project["tldr"]> }) {
  return (
    <div className="relative overflow-hidden border border-white/12 bg-white/[0.03] p-7 md:p-12" data-reveal>
      <div className="gradient-rule absolute inset-x-0 top-0" />
      <p className="eyebrow mb-6 text-white/45">{label}</p>
      <h2 className="display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02] [text-wrap:balance]">{tldr.title}</h2>
      <p className="t-body mt-6 max-w-[78ch] text-white/85">{tldr.summary}</p>
      <ul className="mt-8 grid gap-3 border-t border-white/10 pt-8">
        {tldr.bullets.map((b) => (
          <li key={b} className="flex gap-3 text-[0.95rem] leading-relaxed text-white/65">
            <span aria-hidden="true" className="mt-[0.62em] h-[5px] w-[5px] shrink-0 rounded-full bg-[#3cc1ef]" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Challenge / Approach / Impact side by side — one read across the page
 * instead of three full-height stacked blocks.
 */
export function NarrativeColumns({ items }: { items: { label: string; body: string[] }[] }) {
  return (
    <div className="grid gap-x-10 gap-y-12 border-t border-white/12 pt-12 md:grid-cols-3">
      {items.map((it, i) => (
        <section key={it.label} data-reveal style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}>
          <h2 className="t-label flex items-baseline gap-3 text-white">
            <span aria-hidden="true" className="gradient-text font-bold">
              {String(i + 1).padStart(2, "0")}
            </span>
            {it.label}
          </h2>
          <div className="mt-5">
            {it.body.map((b, j) => (
              <p key={j} className={`text-[0.97rem] leading-relaxed text-white/75 ${j ? "mt-4" : ""}`}>
                {b}
              </p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/**
 * Results band: oversized figures on a brand field, divided by hairlines.
 */
export function StatBand({
  outcomes,
  note,
}: {
  outcomes: NonNullable<Project["outcomes"]>;
  note?: string;
}) {
  return (
    <div data-reveal>
      <div className="grid divide-y divide-white/25 border-y border-white/25 bg-[#9e479b] md:grid-cols-3 md:divide-x md:divide-y-0">
        {outcomes.map((o) => (
          <div key={o.label} className="px-7 py-12 md:px-9 md:py-16">
            <p className="display flex items-baseline gap-2 text-[clamp(3.2rem,6.4vw,6rem)] leading-[0.85] text-white">
              {o.symbol ? (
                <span aria-hidden="true" className="not-italic">
                  {o.symbol}
                </span>
              ) : (
                o.value
              )}
            </p>
            <p className="t-sub mt-6 max-w-[20ch] text-[1.05rem] leading-tight text-white md:text-[1.15rem]">{o.label}</p>
            {o.note && <p className="mt-2 text-xs text-white/70">{o.note}</p>}
          </div>
        ))}
      </div>
      {note && <p className="mt-6 max-w-[80ch] text-xs text-white/40">{note}</p>}
    </div>
  );
}

const LAYOUTS = {
  wide: { grid: "sm:grid-cols-2 lg:grid-cols-3", aspect: "aspect-[3/2]", sizes: "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" },
  square: { grid: "sm:grid-cols-2 lg:grid-cols-3", aspect: "aspect-square", sizes: "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" },
  tall: { grid: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5", aspect: "aspect-square", sizes: "(min-width:1024px) 20vw, (min-width:640px) 33vw, 50vw" },
  portrait: { grid: "sm:grid-cols-2 lg:grid-cols-3", aspect: "aspect-[4/5]", sizes: "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" },
} as const;

export function GallerySet({
  label,
  layout,
  items,
}: {
  label: string;
  layout: keyof typeof LAYOUTS;
  items: Media[];
}) {
  const L = LAYOUTS[layout];
  return (
    <section className="pt-14" aria-label={label}>
      <p className="eyebrow mb-7 text-white/45" data-reveal>
        {label}
      </p>
      <div className={`grid gap-4 md:gap-5 ${L.grid}`}>
        {items.map((m, i) => (
          <div
            key={m.src}
            className={`media-zoom relative overflow-hidden bg-near-black ${L.aspect}`}
            data-reveal
            style={{ ["--reveal-delay" as string]: `${(i % 4) * 110}ms` }}
          >
            <Image
              src={m.src}
              alt={m.alt}
              fill
              sizes={L.sizes}
              className="object-cover"
              style={{ objectPosition: m.position ?? "center" }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
