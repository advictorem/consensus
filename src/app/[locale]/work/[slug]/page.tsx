import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import InteriorHero from "@/components/InteriorHero";
import SectionHeader from "@/components/SectionHeader";
import ProjectCard from "@/components/ProjectCard";
import FilmPlayer from "@/components/FilmPlayer";
import YouTubeFilm from "@/components/YouTubeFilm";
import FeatureVideo from "@/components/FeatureVideo";
import GhostButton from "@/components/GhostButton";
import {
  TldrCard,
  NarrativeColumns,
  PhotoStream,
  ContainRow,
  PortraitRow,
  MockupRow,
  VideoCampaigns,
  QuoteBlock,
} from "@/components/CaseStudyBlocks";
import ReelsRow from "@/components/ReelsRow";
import ShareRail from "@/components/ShareRail";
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
  const sets = p.gallerySets ?? [];
  const streamItems = sets.filter((g) => g.layout === "stream").flatMap((g) => g.items);
  const containSets = sets.filter((g) => g.layout === "contain");
  const portraitSets = sets.filter((g) => g.layout === "portrait");
  const mockupSets = sets.filter((g) => g.layout === "mockup");
  // Sign-off artwork, placed after the client quote.
  const codaSets = sets.filter((g) => g.layout === "coda");
  const showcaseFilms = (p.vimeo ?? [])
    .filter((v) => v.poster && v.showcase)
    .slice(0, 6)
    .map((v) => ({ href: v.showcase!, title: v.title, poster: v.poster! }));

  return (
    <>
      <ShareRail title={`${p.client} — ${p.title.replace("\n", " ")}`} />

      <InteriorHero lines={[p.client]} copy={p.title.replace("\n", " ")} image={p.hero} compact nowrap />

      {/* Client and services, top right. */}
      <section className="container-x pt-[clamp(5rem,10vw,9rem)]">
        <div className="grid gap-10 md:grid-cols-12" data-reveal>
          <p className="t-lead max-w-[46ch] text-white/90 md:col-span-6">{p.intro}</p>
          <div className="grid gap-8 sm:grid-cols-2 md:col-span-5 md:col-start-8">
            <div>
              <p className="t-label !text-[1.25rem] text-white/40">{ui.common.client}</p>
              {p.clientMark ? (
                <Image
                  src={p.clientMark.src}
                  alt={p.clientMark.alt}
                  width={160}
                  height={195}
                  className="mt-4 h-auto w-[91px] opacity-90"
                />
              ) : (
                /* No mark on file for this client — name it rather than
                   leaving the column empty under its label. */
                <p className="mt-4 text-[1.05rem] text-white/85">{p.client}</p>
              )}
            </div>
            <div>
              <p className="t-label !text-[1.25rem] text-white/40">{ui.common.servicesLabel}</p>
              <ul className="mt-4 grid gap-1.5">
                {services.map((s) => (
                  <li key={s} className="text-[1rem] leading-snug text-white/85">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {p.leadFilm && (
        <section className="container-x pt-[clamp(5rem,10vw,9rem)]" aria-label={ui.common.campaignVideo}>
          <FeatureVideo
            src={p.leadFilm.src}
            preview={p.leadFilm.preview}
            poster={p.leadFilm.poster}
            title={p.leadFilm.title}
            priority
          />
        </section>
      )}

      {p.tldr && (
        <section className="container-x pt-[clamp(5rem,10vw,9rem)]">
          <TldrCard label={ui.common.tldr} tldr={p.tldr} />
        </section>
      )}

      {narrative.length > 0 && (
        <section className="container-x pt-[clamp(5rem,10vw,9rem)]">
          <NarrativeColumns items={narrative} />
        </section>
      )}

      {streamItems.length > 0 && <PhotoStream items={streamItems} />}

      {showcaseFilms.length > 0 && (
        <section className="container-x pt-[clamp(5rem,10vw,9rem)]">
          <VideoCampaigns heading={ui.common.videoCampaigns} videos={showcaseFilms} playLabel={ui.common.play} />
        </section>
      )}

      {p.reels && p.reels.length > 0 && (
        <section className="container-x pt-[clamp(5rem,10vw,9rem)]">
          <ReelsRow reels={p.reels} label={ui.common.socialCuts} />
        </section>
      )}

      {mockupSets.map((g) => (
        <section key={g.label} className="container-x pt-[clamp(5rem,10vw,9rem)]">
          <MockupRow item={g.items[0]} label={g.label} />
        </section>
      ))}

      {portraitSets.map((g) => (
        <section key={g.label} className="container-x pt-[clamp(5rem,10vw,9rem)]">
          <PortraitRow items={g.items} label={g.label} />
        </section>
      ))}

      {containSets.map((g) => (
        <section key={g.label} className="container-x pt-[clamp(5rem,10vw,9rem)]">
          <ContainRow items={g.items} label={g.label} />
        </section>
      ))}

      {p.film && (
        <section className="container-x pt-[clamp(5rem,10vw,9rem)]" aria-label={ui.common.campaignVideo}>
          <FilmPlayer src={p.film.src} poster={p.film.poster} title={p.film.title} />
        </section>
      )}

      {p.youtubeFilm && (
        <section className="container-x pt-[clamp(5rem,10vw,9rem)]" aria-label={ui.common.campaignVideo}>
          <YouTubeFilm
            id={p.youtubeFilm.id}
            poster={p.youtubeFilm.poster}
            title={p.youtubeFilm.title}
          />
        </section>
      )}

      {p.quote && (
        <section className="container-x pt-[clamp(5rem,10vw,9rem)]">
          <QuoteBlock
            quote={p.quote.text}
            name={p.quote.name}
            role={p.quote.role}
            org={p.quote.org}
            flag={p.quote.flag}
          />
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

      {codaSets.map((g) => (
        <section key={g.label} className="container-x pt-[clamp(5rem,10vw,9rem)]">
          <MockupRow item={g.items[0]} label={g.label} />
        </section>
      ))}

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
