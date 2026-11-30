import type { Metadata } from "next";
import Image from "next/image";
import InteriorHero from "@/components/InteriorHero";
import SectionHeader from "@/components/SectionHeader";
import LeadershipRow from "@/components/LeadershipRow";
import { getAbout, getTeam } from "@/content";
import { alternates, isLocale, type Locale } from "@/i18n/config";
import { getUI } from "@/i18n/ui";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const ui = getUI(isLocale(locale) ? locale : "en");
  return {
    title: ui.pages.about.title,
    description: ui.pages.about.description,
    alternates: alternates("/about"),
  };
}

export default async function AboutPage({ params }: Params) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const ABOUT = getAbout(locale);
  const TEAM = getTeam(locale);

  return (
    <>
      <InteriorHero
        lines={ABOUT.hero.lines}
        copy={ABOUT.hero.copy}
        image={{
          src: "/media/about-hero-poster.jpg",
          alt: "Silhouettes of people crossing an urban plaza",
          position: "50% 50%",
        }}
        video={{ src: "/media/about-hero-1080.mp4" }}
      />

      <section
        className="container-x pt-[var(--section)] pb-[clamp(0.5rem,1.5vw,1.25rem)]"
        aria-labelledby="intro"
      >
        <div className="mx-auto flex max-w-[72rem] flex-col items-center text-center">
          <SectionHeader id="intro" lines={ABOUT.intro.lines} className="flex flex-col items-center" headingClassName="text-center" />
          <div className="mt-10 max-w-[58rem]">
            {ABOUT.intro.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`text-[clamp(1.15rem,1.9vw,1.6rem)] leading-[1.5] text-white/80 ${i ? "mt-6" : ""}`}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {ABOUT.pillars.map((pillar) => (
        <section
          key={pillar.number}
          className="container-x pb-[clamp(7rem,14vw,13rem)] pt-0"
          aria-labelledby={`pillar-${pillar.number}`}
        >
          {/* Archive photograph with the headline running across its lower edge. */}
          <div className="relative">
            {/* Plain fade, not the clip mask: a fully clipped element is
                treated as having no visible area, so neither the reveal nor
                the image's lazy load ever fires. */}
            <figure className="relative z-0 w-full max-w-[34rem] lg:w-[40%]" data-reveal>
              <div className="overflow-hidden bg-near-black">
                <Image
                  src={ABOUT.intro.image.src}
                  alt={ABOUT.intro.image.alt}
                  width={1039}
                  height={660}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  loading="eager"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-[0.8rem] text-white/45">
                {ABOUT.intro.image.caption}
              </figcaption>
            </figure>
            <div className="relative z-10 -mt-[clamp(3rem,9vw,9rem)] lg:pl-[27%]">
              <SectionHeader
                id={`pillar-${pillar.number}`}
                lines={pillar.lines}
              />
              <div className="mt-9 max-w-[52ch]">
                {pillar.paragraphs.map((p, j) => (
                  <p
                    key={j}
                    className={`t-body text-white/80 ${j ? "mt-5" : ""}`}
                    data-reveal
                    style={{ ["--reveal-delay" as string]: `${j * 100}ms` }}
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section
        className="container-x section-y border-t border-white/10"
        aria-labelledby="leadership"
      >
        <SectionHeader
          id="leadership"
          lines={ABOUT.leadership.lines}
          className="mb-16 flex flex-col items-center"
          headingClassName="text-center"
        />
        <LeadershipRow members={TEAM.filter((m) => m.leadership)} />
      </section>
    </>
  );
}
