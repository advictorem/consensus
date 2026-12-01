import type { Project } from "./types";

/**
 * PORTFOLIO (visual work).
 *
 * Imagery note: campaign photography/stills were not supplied in this
 * environment. Where a project has verified video media (Vimeo) the thumbnail
 * uses supplied Los Angeles photography as a stand-in and is flagged under
 * `approvals`. Replace with authentic campaign stills before launch.
 */
export const PROJECTS: Project[] = [
  {
    slug: "california-lottery",
    client: "California Lottery",
    title: "Real People. Real Stories. Real Impact.",
    descriptor: "A statewide campaign connecting communities with the real impact of Lottery contributions on public education.",
    disciplines: ["Campaigns", "Creative", "Digital"],
    tags: ["Integrated Campaign", "Public Awareness", "Creative Storytelling", "Digital Media"],
    featured: true,
    featuredOrder: 1,
    size: "xl",
    hero: { src: "/images/work/california-lottery-hero.jpg", alt: "A teacher laughing with students working on tablets in a classroom", position: "50% 45%" },
    thumb: { src: "/media/lottery-football-poster.jpg", alt: "California Lottery campaign film: a high-school football scene", position: "50% 40%", video: "/media/lottery-football.mp4" },
    intro:
      "Behind every contribution is a story worth telling. We brought the California Lottery's commitment to public education to life through authentic voices, real classrooms, and a statewide campaign designed to connect communities with the impact of their schools.",
    tldr: {
      title: "We put a face to school funding.",
      summary:
        "We transformed the California Lottery's \u201cYou Play, Schools Win\u201d campaign into a human-centered storytelling platform featuring real teachers, students, and school staff. Through bilingual films, photography, print, social content, and earned media coverage on CBS Sacramento, NBC Los Angeles, and Good Day LA, we made the Lottery's impact personal, visible, and relatable. **Statewide trust climbed from 37% to 60%, and Hispanic audience trust from 35% to 59%.**",
      bullets: [],
    },
    services: ["Integrated Campaign", "Public Awareness", "Creative Storytelling", "Digital Media"],
    clientMark: { src: "/images/clients/calottery-white.png", alt: "California Lottery" },
    challenge:
      "Californians knew the Lottery existed. Far fewer understood\u2014or believed\u2014that playing contributes to public schools. The campaign had to turn an abstract funding mechanism into something tangible, credible, and personal, across English- and Spanish-speaking audiences statewide.",
    strategy:
      "We produced a series of integrated campaigns from commercials, mini-documentaries, paid media assets, organic social content and public corporate messaging across broadcast, digital, social, and community channels.",
    impact:
      "Statewide market trust rose from **37% to 60%**, and trust in the Hispanic market from **35% to 59%**, alongside directional gains in positive sentiment and play intent. Figures are as reported in the Consensus 2025 capabilities presentation.",
    leadFilm: {
      src: "/media/lottery-sizzle.mp4",
      preview: "/media/lottery-sizzle-preview.mp4",
      poster: "/images/work/lottery/sizzle-poster.jpg",
      title: "You Play, Schools Win \u2014 earned media sizzle",
    },
    vimeo: [
      { showcase: "https://vimeo.com/showcase/12364580?video=1217814087", videoId: "1217814087", title: "California Lottery \u2014 Anthem", poster: "/images/work/lottery/vimeo/1217814087.jpg" },
      { showcase: "https://vimeo.com/showcase/12364580?video=1217813011", videoId: "1217813011", title: "Sacramento State \u2014 MJ Vincent", poster: "/images/work/lottery/vimeo/1217813011.jpg" },
      { showcase: "https://vimeo.com/showcase/12364580?video=1217813178", videoId: "1217813178", title: "Sacramento State \u2014 Greg Shaw", poster: "/images/work/lottery/vimeo/1217813178.jpg" },
      { showcase: "https://vimeo.com/showcase/12364580?video=1217813179", videoId: "1217813179", title: "Sacramento State \u2014 Nate Dutra", poster: "/images/work/lottery/vimeo/1217813179.jpg" },
      { showcase: "https://vimeo.com/showcase/12364580?video=1226412168", videoId: "1226412168", title: "Sacramento State \u2014 Michael Nguyen", poster: "/images/work/lottery/vimeo/1226412168.jpg" },
      { showcase: "https://vimeo.com/showcase/12364580?video=1229215831", videoId: "1229215831", title: "Sacramento State \u2014 CBS media event sizzle", poster: "/images/work/lottery/vimeo/1229215831.jpg" },
    ],
    reels: [
      { title: "California Lottery reel", src: "/media/reels/reel1.mp4", poster: "/images/work/lottery/reel1-poster.jpg" },
      { title: "California Lottery reel", src: "/media/reels/reel2.mp4", poster: "/images/work/lottery/reel2-poster.jpg" },
      { title: "California Lottery reel", src: "/media/reels/reel3.mp4", poster: "/images/work/lottery/reel3-poster.jpg" },
      { title: "California Lottery reel", src: "/media/reels/reel4.mp4", poster: "/images/work/lottery/reel4-poster.jpg" },
      { title: "California Lottery reel", src: "/media/reels/reel5.mp4", poster: "/images/work/lottery/reel5-poster.jpg" },
    ],
    gallerySets: [
      {
        label: "Funds in action",
        layout: "stream",
        items: [
          { src: "/images/work/lottery/ward-elementary-1.jpg", alt: "A teacher and a young student laughing together over a tablet in a classroom" },
          { src: "/images/work/lottery/stream-molecules.jpg", alt: "Children outdoors on the grass building molecular models" },
          { src: "/images/work/lottery/price-elementary.jpg", alt: "A student smiling at the camera while working on a tablet at her desk" },
          { src: "/images/work/lottery/stream-culinary.jpg", alt: "A culinary student in chef's whites in a teaching kitchen" },
          { src: "/images/work/lottery/ward-elementary-2.jpg", alt: "A teacher leaning in to help students working on tablets" },
          { src: "/images/work/lottery/stream-automotive.jpg", alt: "An automotive instructor in a college teaching garage" },
          { src: "/images/work/lottery/tierra-del-sol.jpg", alt: "A Tierra del Sol staff member walking between students at their laptops" },
          { src: "/images/work/lottery/stream-symphony.jpg", alt: "A conductor leading a student symphony in rehearsal" },
          { src: "/images/work/lottery/dream-academy-faculty.jpg", alt: "Five Dream Academy faculty members with arms outstretched in a classroom" },
          { src: "/images/work/lottery/stream-firetech.jpg", alt: "A fire academy captain in front of two engines" },
          { src: "/images/work/lottery/el-sol-academy.jpg", alt: "Students in folklorico costume dancing in a school yard" },
        ],
      },
      {
        label: "Heritage and theme months",
        layout: "contain",
        items: [
          { src: "/images/work/lottery/month-black-history.jpg", alt: "California Lottery Black History Month graphic" },
          { src: "/images/work/lottery/month-womens-history.jpg", alt: "California Lottery Women's History Month graphic" },
          { src: "/images/work/lottery/month-aapi.jpg", alt: "California Lottery Asian American Pacific Islander Month graphic" },
          { src: "/images/work/lottery/month-latino-heritage.jpg", alt: "California Lottery Latino Heritage Month graphic" },
          { src: "/images/work/lottery/month-pride.jpg", alt: "California Lottery Pride Month graphic" },
        ],
      },
      {
        label: "Testimonial graphics",
        layout: "portrait",
        items: [
          { src: "/images/work/lottery/testimonials/lorie-sims.jpg", alt: "Testimonial graphic: Lorie Sims, Staff American Sign Language/English Interpreter, Sacramento State University" },
          { src: "/images/work/lottery/testimonials/evelyn-serrano-es.jpg", alt: "Spanish testimonial graphic: Evelyn Serrano, Directora de Integracion de las Artes, CalCreative Learning Academy" },
          { src: "/images/work/lottery/testimonials/greg-perez.jpg", alt: "Testimonial graphic: Greg Perez, Community Outreach Coordinator, Alliance Burton Tech High School" },
          { src: "/images/work/lottery/testimonials/lourdes-guzman-es.jpg", alt: "Spanish testimonial graphic: Lourdes Guzman, Maestra de arte, Ballington Academy" },
        ],
      },
      {
        label: "Out of home",
        layout: "mockup",
        items: [
          { src: "/images/work/lottery/poster-mockup.jpg", alt: "Three You Play, Schools Win student-athletics posters displayed on street furniture" },
        ],
      },
      {
        label: "Campaign key art",
        layout: "coda",
        items: [
          { src: "/images/work/lottery/key-art.png", alt: "You Play, Schools Win key art: a sunburst of California educators, students and school staff" },
        ],
      },
    ],
    outcomes: [
      { value: "37\u219260%", label: "Statewide market trust", note: "Reported in the 2025 capabilities deck" },
      { value: "35\u219259%", label: "Hispanic market trust", note: "Reported in the 2025 capabilities deck" },
      { symbol: "\ud83d\udc4d", value: "Up", label: "Positive sentiment and play intent", note: "Directional; figures pending" },
    ],
    quote: {
      // Client-supplied wording, attributed to a named public official.
      // Not yet confirmed by the California Lottery — see HANDOFF.md.
      text:
        "Consensus helped us bring clarity and vision to our mission through powerful storytelling and compelling creative. Their ability to capture the real-world impact of Lottery funding on students, educators, and school communities across California has helped us communicate our purpose in a way that is authentic, meaningful, and memorable.",
      name: "Harjinder K. Shergill Chima",
      role: "Director",
      org: "California Lottery",
    },
    related: ["hollywood-bowl", "imagine-town-center"],
    approvals: ["Client approval of published results", "Confirm campaign dates and scope"],
  },
  {
    slug: "goodman-north-america",
    client: "Goodman North America",
    title: "Positioning a Global\nReal Estate Icon",
    descriptor: "Agency-of-record counsel positioning a global industrial property group with the business press and the communities where it builds.",
    disciplines: ["Strategy", "Public Relations"],
    tags: ["Agency of Record", "Corporate Reputation", "Media Relations", "Positioning"],
    featured: true,
    featuredOrder: 2,
    hero: { src: "/images/work/goodman.jpg", alt: "Goodman logistics facility at dusk with illuminated façade and traffic light trails", position: "50% 50%" },
    thumb: { src: "/images/work/goodman.jpg", alt: "Goodman logistics facility at dusk", position: "50% 50%" },
    intro:
      "As agency of record, Consensus provides Goodman North America with strategic communications counsel—shaping corporate positioning, earning credible coverage in the business and trade press, and supporting relationships in the markets where Goodman develops and operates.",
    challenge:
      "A global industrial property group entering and expanding in North American markets needed a consistent corporate narrative, a disciplined approach to media, and a reputation that would hold up with investors, partners, and local communities alike.",
    strategy:
      "Position Goodman on substance: the quality of its assets, its long-term approach, and its role in the logistics infrastructure communities depend on. Prioritize relationships with the business press over volume.",
    execution: "Ongoing media relations, executive positioning, announcement strategy, and corporate communications support.",
    related: ["nestle", "california-lottery"],
    approvals: ["Case detail and any outcomes to be drawn from the capabilities deck and approved by Goodman"],
  },
  {
    slug: "hollywood-bowl",
    client: "Hollywood Bowl",
    title: "Keeping a Landmark\na Good Neighbor",
    descriptor: "Keeping one of the world's most beloved venues a good neighbor—for the Los Angeles Philharmonic and Live Nation Hewitt Silva.",
    disciplines: ["Community", "Strategy", "Public Relations"],
    tags: ["Community Relations", "Stakeholder Management", "Communications Strategy", "Neighborhood Engagement"],
    featured: true,
    featuredOrder: 3,
    hero: { src: "/images/work/hollywood-bowl.jpg", alt: "Fireworks over the Hollywood Bowl shell with a full audience", position: "50% 55%" },
    thumb: { src: "/images/work/hollywood-bowl.jpg", alt: "Fireworks over the Hollywood Bowl", position: "50% 55%" },
    intro:
      "The Hollywood Bowl is a civic treasure that lives in a residential neighborhood. Consensus supports the Los Angeles Philharmonic and Live Nation Hewitt Silva with community relationships, neighborhood engagement, and the communications strategy that keeps the venue and its neighbors in conversation.",
    challenge:
      "A busy summer season brings traffic, noise, and operational change to the surrounding hillside communities. Sustaining goodwill requires listening early, communicating clearly, and resolving issues before they become headlines.",
    strategy:
      "Treat residents, neighborhood councils, and city agencies as ongoing partners rather than audiences—with consistent, transparent communication and real responsiveness.",
    execution: "Stakeholder mapping, neighborhood outreach, community meetings, and strategic communications support across the season.",
    related: ["california-lottery", "pershing-square-renew"],
    approvals: ["Scope and outcomes to be confirmed against the capabilities deck and approved by the LA Phil / Live Nation Hewitt Silva"],
  },
  {
    slug: "nestle",
    client: "Nestlé",
    title: "Clear Answers in\na Critical Moment",
    descriptor: "Clear, credible public information and issue management on an environmental matter in the City of Ripon.",
    disciplines: ["Strategy", "Public Relations", "Community"],
    tags: ["Crisis Communications", "Issue Management", "Stakeholder Communications", "Public Information"],
    featured: true,
    featuredOrder: 4,
    hero: { src: "/images/work/nestle.jpg", alt: "Nestlé sign on a glass office building at dusk", position: "50% 40%" },
    thumb: { src: "/images/work/nestle.jpg", alt: "Nestlé sign on a glass office building", position: "50% 40%" },
    intro:
      "When environmental concerns surface, silence reads as guilt and spin reads as contempt. Consensus supported Nestlé with stakeholder communications, public information, and issue management in the City of Ripon—communicating what was known, what was being done, and what came next.",
    challenge:
      "Environmental questions draw regulators, residents, the press, and advocates into the same conversation at once. The company needed to be accurate, responsive, and visible without getting ahead of the facts.",
    strategy:
      "Lead with transparency and consistency: one set of facts, communicated to every stakeholder, coordinated with regulators and legal counsel, and updated as the situation evolved.",
    execution: "Crisis response, message development, public information materials, community communications, and stakeholder engagement.",
    related: ["goodman-north-america", "hollywood-bowl"],
    approvals: ["Factual sensitivity: case detail must be approved by Nestlé before publication"],
  },
  {
    slug: "sepulveda-transit-corridor",
    client: "Metro Los Angeles",
    title: "The People\nand the Pass",
    descriptor:
      "An animated explainer bringing people to the community meetings on the Sepulveda Transit Corridor.",
    disciplines: ["Community", "Creative", "Campaigns"],
    tags: ["Animated Explainer", "Community Engagement", "Transit", "Public Meetings"],
    services: ["Animated explainer", "Community engagement", "Public meeting promotion"],
    featured: true,
    featuredOrder: 6,
    size: "sm",
    hero: {
      src: "/images/work/sepulveda-people-and-the-pass.jpg",
      alt: "Illustrated hourglass over a map of the Sepulveda Pass, from Metro's animated explainer",
      position: "50% 50%",
    },
    thumb: {
      src: "/images/work/sepulveda-405-pass.jpg",
      alt: "Traffic on the 405 freeway through the Sepulveda Pass",
      position: "50% 55%",
      youtubeId: "JKgJgUn08ys",
    },
    intro:
      "The Sepulveda Transit Corridor would improve transit between the San Fernando Valley and the Westside, with connections to the rest of the Metro system. Consensus made an animated explainer to bring people to a community town hall, learn more about the project, and give public comment.",
    youtubeFilm: {
      id: "JKgJgUn08ys",
      poster: "/images/work/sepulveda-people-and-the-pass.jpg",
      title: "The People and the Pass",
    },
    related: ["california-lottery", "imagine-town-center"],
    approvals: [
      "Supply campaign narrative — challenge, approach, impact — and any approved results",
      "Confirm rights to the supplied 405/Sepulveda Pass photograph used on the tile",
      "Hero still is a frame lifted from the film at 1280x720 — a larger still would sharpen it",
      "Confirm the services list",
    ],
  },
  {
    slug: "imagine-town-center",
    client: "City of Aliso Viejo",
    title: "Imagining a\nCity's Future",
    descriptor: "Community outreach and a video campaign that invited residents into the design charrette for the Town Center master plan.",
    disciplines: ["Community", "Creative", "Digital"],
    tags: ["Community Outreach", "Video", "Planning", "Public Participation"],
    featured: true,
    featuredOrder: 5,
    hero: { src: "/images/work/aliso-viejo.jpg", alt: "Aerial view of Aliso Viejo Town Center and surrounding hills", position: "50% 50%" },
    thumb: { src: "/images/work/aliso-viejo.jpg", alt: "Aerial view of Aliso Viejo Town Center", position: "50% 55%" },
    intro:
      "Consensus led community outreach and produced a video campaign for the City of Aliso Viejo during the design charrette for its Town Center master plan—giving residents a clear picture of what was possible and a real way to shape it.",
    execution: "Outreach program, campaign video, and a dedicated engagement website (imaginetowncenter.com).",
    vimeo: [{ videoId: "208376908", title: "Imagine Town Center — campaign video" }],
    related: ["innovation-lives-here", "pershing-square-renew"],
  },
  {
    slug: "innovation-lives-here",
    client: "Equity Office — Colorado Center",
    title: "Innovation\nLives Here",
    descriptor: "A video and digital brochure capturing the amenities and culture of a Santa Monica creative campus.",
    disciplines: ["Creative", "Digital"],
    tags: ["Video Production", "Digital Brochure", "Brand Content", "Commercial Real Estate"],
    hero: { src: "/images/la/venice-coast-aerial.jpg", alt: "Coastal Santa Monica from above", position: "40% 50%" },
    thumb: { src: "/images/la/venice-coast-aerial.jpg", alt: "Coastal Santa Monica from above", position: "30% 45%" },
    intro:
      "For Equity Office's Colorado Center in Santa Monica, Consensus Creative produced a brand film and digital brochure showcasing the campus's amenities and culture—part of a broader relationship that also included the 'Evolve Your Commute' transportation demand management program.",
    execution: "Brand video, digital brochure, identity work, and the 'Evolve Your Commute' TDM website and campaign.",
    vimeo: [{ videoId: "213707382", title: "Innovation Lives Here — brand film" }],
    related: ["imagine-town-center", "california-lottery"],
    approvals: ["Replace stand-in imagery with stills from the brand film"],
  },
  {
    slug: "pershing-square-renew",
    client: "Pershing Square Renew",
    title: "Pershing Square\nRenew",
    descriptor: "Retooled digital communications for the downtown LA nonprofit behind the park's international design competition.",
    disciplines: ["Digital", "Community", "Creative"],
    tags: ["Digital Communications", "Social Media", "Public Facilities", "Civic"],
    hero: { src: "/media/hero-poster.jpg", alt: "Historic downtown Los Angeles architecture", position: "50% 50%" },
    thumb: { src: "/media/hero-poster.jpg", alt: "Historic downtown Los Angeles architecture", position: "50% 50%" },
    intro:
      "Consensus retooled digital communications for Pershing Square Renew, the nonprofit leading the reimagining of downtown Los Angeles's oldest park, supporting its international design competition and growing its community of supporters.",
    execution: "Digital strategy, social media program, content, and video.",
    vimeo: [{ videoId: "218552430", title: "Pershing Square Renew" }],
    outcomes: [{ value: "+50%", label: "Social following in six months", note: "As stated on consensusinc.com" }],
    related: ["hollywood-bowl", "imagine-town-center"],
    approvals: ["Replace stand-in imagery with project photography"],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const getFeaturedProjects = (n = 5) =>
  [...PROJECTS].sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)).slice(0, n);
