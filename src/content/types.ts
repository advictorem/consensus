export type Media = {
  src: string;
  alt: string;
  /** CSS object-position, e.g. "50% 30%" */
  position?: string;
  /** Optional video (mp4) for hover/preview */
  video?: string;
  /** Optional YouTube film played on hover, where we host no master. */
  youtubeId?: string;
};

export type Discipline =
  | "Campaigns"
  | "Creative"
  | "Community"
  | "Digital"
  | "Strategy"
  | "Public Relations";

export type Capability = {
  number: string;
  slug: string;
  title: string;
  short: string;
  description: string;
  services: string[];
  image: Media;
  relatedProjects: string[]; // project slugs
};

export type Project = {
  slug: string;
  client: string;
  title: string;
  descriptor: string;
  disciplines: Discipline[];
  tags: string[];
  featured?: boolean;
  featuredOrder?: number;
  size?: "xl" | "lg" | "md" | "sm";
  hero: Media;
  thumb: Media;
  intro: string;
  /** Summary card at the top of the case study. */
  tldr?: { title: string; summary: string; bullets: string[]; bulletsTitle?: string };
  /** Flat service list shown on the case study, in place of disciplines. */
  services?: string[];
  challenge?: string;
  strategy?: string;
  execution?: string;
  impact?: string;
  outcomes?: { value: string; label: string; note?: string; symbol?: string }[];
  outcomesNote?: string;
  vimeo?: { showcase?: string; videoId?: string; title: string; poster?: string }[];
  /** Instagram reels, embedded on the case study. */
  reels?: { title: string; src: string; poster?: string }[];
  /** Small white client mark shown under the client name. */
  clientMark?: Media;
  /** Scrolling site shot shown inside the laptop mockup. */
  siteMockup?: { shot: string; href?: string };
  /** Pull quote. `flag` marks copy that is a placeholder, not a real statement. */
  quote?: {
    text: string;
    name: string;
    role: string;
    org: string;
    flag?: string;
  };
  /** YouTube videos; the first is the lead film. Posters are stored locally. */
  youtube?: { id: string; title: string; poster: string }[];
  /** Self-hosted campaign film, played from our own origin (no third party). */
  film?: { src: string; poster: string; title: string };
  /** Campaign film hosted on YouTube, loaded only when the viewer plays it. */
  youtubeFilm?: { id: string; poster: string; title: string };
  /** Lead film at the top of the case study, self-hosted. */
  leadFilm?: { src: string; preview?: string; poster: string; title: string };
  gallery?: Media[];
  /** Grouped image sets, each laid out to suit its aspect ratio. */
  gallerySets?: { label: string; layout: "stream" | "contain" | "portrait" | "mockup" | "coda"; items: Media[] }[];
  related?: string[];
  /** Internal: items the client must approve before publishing. */
  approvals?: string[];
};

export type Sector = {
  number: string;
  slug: string;
  title: string;
  positioning: string;
  summary: string;
  context: string;
  challenges: string[];
  perspective: string;
  capabilities: string[]; // capability slugs
  caseStudies: string[]; // case-study slugs
  image: Media;
};

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  sector: string;
  overview: string;
  challenge: string;
  insight: string;
  strategy: string;
  execution: string;
  impact: string;
  impactStats?: { value: string; label: string }[];
  relatedCapabilities: string[];
  image: Media;
  approvals?: string[];
};

export type TeamMember = {
  slug: string;
  name: string;
  title: string;
  /** Short summary used in listings. */
  bio: string;
  /** Full profile, one string per paragraph, shown in the bio panel. */
  fullBio?: string[];
  /** Full-length portrait, shown in the bio panel. */
  portrait?: Media;
  /** Square headshot for the leadership tile; falls back to `portrait`. */
  tile?: Media;
  linkedin?: string;
  /** Shown in the leadership row on the About page. */
  leadership?: boolean;
  verified: boolean;
};

export type Article = {
  slug: string;
  title: string;
  category:
    | "Strategy"
    | "Technology & AI"
    | "Creative & Culture"
    | "Public Affairs"
    | "Community"
    | "Insights & Perspectives";
  excerpt: string;
  date?: string; // ISO; undefined for drafts
  author?: string;
  readingTime: number;
  image: Media;
  status: "published" | "draft";
  sourceUrl?: string;
  body: string[]; // paragraphs
};

export type ClientLogo = {
  name: string;
  /** Path under /public/images/clients. undefined = not yet sourced. */
  src?: string;
  width?: number;
  height?: number;
  priority?: boolean;
};
