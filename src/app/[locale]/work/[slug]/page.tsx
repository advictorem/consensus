import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import InteriorHero from "@/components/InteriorHero";
import SectionHeader from "@/components/SectionHeader";
import ProjectCard from "@/components/ProjectCard";
import VimeoEmbed from "@/components/VimeoEmbed";
import FilmPlayer from "@/components/FilmPlayer";
import YouTubePlayer from "@/components/YouTubePlayer";
import GhostButton from "@/components/GhostButton";
import { TldrCard, NarrativeColumns, StatBand, GallerySet } from "@/components/CaseStudyBlocks";
import { PROJECTS } from "@/content/projects";
import { getProject, getProjects } from "@/content";
import { alternates, isLocale, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";

type Params = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const p = getProject(locale, slug);
  if (!p) return {};
  return {
    title: `${p.client} — ${p.title.replace("\n", " ")}`,
    description: p.intro,
    alternates: alternates(`/work/${p.slug}`),
    openGraph: { images: [{ url: p.hero.src, alt: p.hero.alt }] },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug, locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const ui = getUI(locale);
  const p = getProject(locale, slug);
  if (!p) notFound();
  const all = getProjects(locale);
  const related = (p.related ?? all.filter((x) => x.slug !== p.slug).slice(0, 2).map((x) => x.slug))
    .map((s) => getProject(locale, s))
    .filter(Boolean)
    .slice(0, 2);

  // Challenge / Approach / Impact. Execution folds into Approach so the three
  // read across one band instead of three stacked blocks.
  const narrative = [
    p.challenge && { label: ui.common.challenge, body: [p.challenge] },
    (p.strategy || p.execution) && {
      label: ui.common.approach,
      body: [p.strategy, p.execution].filter(Boolean) as string[],
    },
    p.impact && { label: ui.common.impact, body: [p.impact] },
  ].filter(Boolean) as { label: string; body: string[] }[];

  const services = p.services ?? p.tags;
  const [leadFilm, ...moreFilms] = p.youtube ?? [];

  return (
    <>
      {/* The client is the headline; the campaign line sits under it. */}
      <InteriorHero eyebrow={ui.common.caseStudy} lines={[p.client]} copy={p.title.replace("\n", " ")} image={p.hero} compact />

      <section className="container-x pt-[clamp(3.5rem,7vw,6rem)]">
        {p.tldr ? (
          <TldrCard label={ui.common.tldr} tldr={p.tldr} />
        ) : (
          <p className="t-lead max-w-[60ch] text-white/90" data-reveal>
            {p.intro}
          </p>
        )}
      </section>

      {leadFilm && (
        <section className="container-x pt-[clamp(2.5rem,5vw,4rem)]" aria-label={ui.common.campaignVideo}>
          <YouTubePlayer id={leadFilm.id} title={leadFilm.title} poster={leadFilm.poster} priority />
        </section>
      )}

      {narrative.length > 0 && (
        <section className="container-x pt-[clamp(3.5rem,7vw,6rem)]">
          <NarrativeColumns items={narrative} />
        </section>
      )}

      <section className="container-x pt-[clamp(3rem,6vw,5rem)]">
        <div className="grid gap-8 border-t border-white/12 pt-10 md:grid-cols-12" data-reveal>
          <div className="md:col-span-3">
            <p className="t-label text-white/40">{ui.common.client}</p>
            <p className="t-sub mt-2 text-[1.15rem] text-[#3cc1ef]">{p.client}</p>
          </div>
          <div className="md:col-span-8 md:col-start-5">
            <p className="t-label text-white/40">{ui.common.servicesLabel}</p>
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-2">
              {services.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-white/20 px-4 py-2 text-[0.85rem] leading-none text-white/85"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {p.outcomes && p.outcomes.length > 0 && (
        <section className="container-x pt-[clamp(3.5rem,7vw,6rem)]" aria-label={ui.common.impact}>
          <StatBand outcomes={p.outcomes} note={p.outcomesNote} />
        </section>
      )}

      {p.film && (
        <section className="container-x pt-[clamp(3rem,6vw,5rem)]" aria-label={ui.common.campaignVideo}>
          <FilmPlayer src={p.film.src} poster={p.film.poster} title={p.film.title} />
        </section>
      )}

      {p.gallerySets && p.gallerySets.length > 0 && (
        <section className="container-x pt-[clamp(2rem,4vw,3.5rem)]">
          {p.gallerySets.map((g) => (
            <GallerySet key={g.label} label={g.label} layout={g.layout} items={g.items} />
          ))}
        </section>
      )}

      {moreFilms.length > 0 && (
        <section className="container-x pt-[clamp(3.5rem,7vw,6rem)]" aria-label={ui.common.campaignFilms}>
          <p className="eyebrow mb-7 text-white/45" data-reveal>
            {ui.common.campaignFilms}
          </p>
          <div className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {moreFilms.map((v, i) => (
              <div key={v.id} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 110}ms` }}>
                <YouTubePlayer id={v.id} title={v.title} poster={v.poster} />
              </div>
            ))}
          </div>
        </section>
      )}

      {p.vimeo && p.vimeo.length > 0 && (
        <section className="container-x pt-[clamp(2.5rem,5vw,4rem)]" aria-label={ui.common.campaignVideo}>
          <div className="grid gap-8">
            {p.vimeo.map((v) =>
              v.videoId ? (
                <VimeoEmbed key={v.videoId} videoId={v.videoId} title={v.title} poster={p.hero.src} />
              ) : (
                <a key={v.title} href={v.showcase} target="_blank" rel="noopener noreferrer" className="btn self-start">
                  <span>{v.title}</span>
                </a>
              ),
            )}
          </div>
        </section>
      )}

      {p.gallery && p.gallery.length > 0 && (
        <section className="container-x pt-12">
          <div className="grid gap-6 md:grid-cols-12">
            {p.gallery.map((g, i) => (
              <div
                key={g.src + i}
                className={`relative overflow-hidden bg-near-black ${i % 3 === 0 ? "aspect-[16/9] md:col-span-12" : "aspect-[4/3] md:col-span-6"}`}
                data-reveal="mask"
              >
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: g.position }} />
              </div>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="container-x section-y" aria-label={ui.common.moreWork}>
          {/* Oversized heading with the tiles pulled up over it, as on the homepage. */}
          <div className="relative">
            <h2
              className="display relative z-0 whitespace-nowrap leading-[0.82]"
              style={{ fontSize: "clamp(3.6rem, 13vw, 14rem)" }}
              data-reveal="wipe"
            >
              <span className="block">{ui.common.moreWork}</span>
            </h2>
            <div className="relative z-10 -mt-[clamp(1.2rem,3.8vw,4.4rem)] grid gap-x-10 gap-y-16 md:grid-cols-2">
              {related.map((r) => (
                <ProjectCard key={r!.slug} locale={locale} project={r!} aspect="aspect-[4/3]" sizes="(min-width:768px) 50vw, 100vw" />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-x pb-[var(--section)]">
        <div className="flex flex-col gap-8 border-t border-white/10 pt-16 md:flex-row md:items-end md:justify-between">
          <SectionHeader lines={ui.common.haveStory} size="h3" />
          <div data-reveal>
            <GhostButton href="/contact" size="lg">
              {ui.common.letsTalk}
            </GhostButton>
          </div>
        </div>
      </section>
    </>
  );
}
