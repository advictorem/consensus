import type { TeamMember } from "./types";

/**
 * Names, titles and bio facts verified against consensusinc.com/our-team and
 * individual profile pages (Nov 2026). Titles on the live site differ from the
 * redesign brief — the live-site titles are used here and flagged in HANDOFF.md.
 *
 * `fullBio` and the portraits for the three `leadership` members are taken
 * verbatim from their consensusinc.com profile pages (Nov 2026). The remaining
 * members have no portrait or full bio yet and are not rendered on the About
 * page; see HANDOFF.md.
 */
export const TEAM: TeamMember[] = [
  {
    slug: "josh-gertler",
    name: "Josh Gertler",
    title: "President & CEO",
    bio: "Josh leads Consensus and has spent his career building communications strategies that help clients work across business, government, community, and media. He joined the firm in 2001 and became president in 2007 after nearly a decade at Hill & Knowlton and Fleishman-Hillard. He serves on the board of the Los Angeles Area Chamber of Commerce and is active in the Urban Land Institute.",
    fullBio: [
      "Josh is the president and CEO of Consensus, a Los Angeles-based public relations firm founded in 1986. The firm ranks among the largest independently-owned public relations firms in Southern California and the top 100 in the nation. Josh has spent his entire career developing and delivering communications strategies for corporations, governments, brands, projects, places and ideas.",
      "Consensus has been pioneering consensus-building approaches and applying them to major issues and challenges since the firm’s founding. The company’s innovative engagement methods are designed to create value, develop meaningful connections, bolster or repair perception, and frequently evoke an action. Josh’s specific expertise is focused on helping clients navigate the intersection of business, government, community and the media. He provides strategic communications counsel and engagement strategies to some of the nation’s largest and most respected companies, developers, landowners and government officials.",
      "Josh joined Consensus in January 2001 and was named president in January 2007. Previously, he spent nearly a decade at two of the world’s largest public relations firms, Hill & Knowlton and Fleishman-Hillard, where he counseled clients on public affairs and media strategies. He actively participates in many business and civic organizations.",
      "He is a member of the board of directors of the Los Angeles Area Chamber of Commerce, the largest business organization in America’s second largest city, and he is active in the Urban Land Institute (ULI). Josh graduated with distinction with a Bachelor of Arts degree in Communications from Sonoma State University.",
    ],
    portrait: { src: "/images/team/josh.jpg", alt: "Portrait of Josh Gertler", position: "50% 18%" },
    tile: { src: "/images/team/josh-tile.jpg", alt: "Portrait of Josh Gertler" },
    linkedin: "https://www.linkedin.com/in/josh-gertler-8364b84/",
    leadership: true,
    verified: true,
  },
  {
    slug: "nazan-armenian",
    name: "Nazan Armenian",
    title: "Executive Vice President, Partner",
    bio: "Nazan provides strategic communications counsel that engages stakeholders and builds supportive environments for client initiatives, and leads the firm's digital, social, video, creative content, and media relations work. Since joining in 2002 she has directed hundreds of programs across housing, transportation, infrastructure, land use, environmental remediation, water, and commercial real estate. Her earlier career spans Burson-Marsteller, Fleishman-Hillard, and international development campaigns on three continents.",
    fullBio: [
      "Nazan provides strategic communications counsel to engage stakeholders, communicate ideas, and build supportive environments for client initiatives. Recognized for her intense creativity and innovative approaches, Nazan is responsible for growing the firm’s award-winning capabilities in digital and social media strategies, video production, creative content, and strategic media relations. Since joining Consensus in 2002, she has designed and directed hundreds of communications programs for complex and controversial projects toward successful outcomes in housing, transportation, infrastructure, land use, environmental remediation, water, and commercial real estate. Her clients include large multi-national Fortune 500 companies, privately held enterprises, and government agencies throughout California.",
      "Nazan moved to Los Angeles in 1999 during the dot-com boom and found a new career trajectory in the Technology Practice at global PR firm, Fleishman-Hillard. She quickly cultivated relationships with venture capital firms and start-ups, assisting with brand-building and preparing companies for IPOs. She soon built a reputation for conducting highly successful business media and industry analyst tours, securing coverage in top-tier business media including The Wall Street Journal, The New York Times, Time, Business Week, Newsweek, Fast Company, Los Angeles Times, and The Washington Post.",
      "Prior to building her expertise in tech public relations, Nazan began her career in Washington, D.C. at another large reputable PR firm, Burson-Marsteller. While there, she was immersed in corporate media relations for varied product launches by Coca-Cola (the New Coke), McDonnell-Douglas (C-17), Eli-Lilly (Prozac), and Motorola. She continued honing her media relations skills working on behalf of the Government of Mexico for the passage of the historic North American Free Trade Agreement (NAFTA).",
      "When the firm decided to launch a practice devoted to privatization and economic development, Nazan was assigned to work with a renowned leader in the field brought on from The World Bank’s International Finance Corporation. Together they grew the team and the practice to a value of more than $9 million.",
      "During this time in her career, Nazan developed extensive knowledge and skills in implementing communications strategies for international economic development programs funded by the U.S. Agency for International Development (USAID) and The World Bank. In the 1990s, she spent several years traveling to implement communications campaigns in support of privatization and capital market development in Africa, Eastern Europe, Russia, Ukraine, Kazakhstan, Georgia and Armenia.",
      "Her skillset led her to specialize in trade and investment promotion and in 1998 she co-founded an international trade consultancy, which organized the first-ever U.S.-Cuba Business Summit in Havana, Cuba. She and her business partner subsequently organized more than a dozen licensed trips to Cuba through 2017 for U.S. business executives from numerous Chambers of Commerce, the American Growers Association, and the National League of Cities, among other groups.",
      "Nazan has been active in the Urban Land Institute, Los Angeles District Council, serving on the communications committee for their annual conference, FutureBuild. She also participates in the Los Angeles Area Chamber of Commerce and the Central City Association of Los Angeles. She is a past member of the Board of Directors for Genesis LA, an organization dedicated to bringing financial and economic solutions to Los Angeles underserved communities.",
      "Nazan earned her Bachelor of Arts degree in History and a minor degree in Philosophy from George Mason University in Fairfax, Virginia.",
    ],
    portrait: { src: "/images/team/nazan.jpg", alt: "Portrait of Nazan Armenian", position: "50% 18%" },
    tile: { src: "/images/team/nazan-tile.jpg", alt: "Portrait of Nazan Armenian" },
    linkedin: "https://www.linkedin.com/in/nazan-armenian-42661014",
    leadership: true,
    verified: true,
  },
  {
    slug: "ara-soudjian",
    name: "Ara Soudjian",
    title: "Executive Creative Director",
    bio: "Ara directs and produces storytelling for Consensus Creative, working with high-profile real estate and transportation clients. An award-winning filmmaker, he has collaborated with Sony Music, Warner Bros. Records, and Gatorade, and his short film A Nice Old-Fashioned Romance premiered at the LA Shorts Festival.",
    fullBio: [
      "Ara serves as video director and producer for Consensus Creative. He has extensive experience creating compelling storytelling productions designed to engage communities on behalf of high-profile brands in the real estate industry and transportation sectors. Ara is an award-winning filmmaker whose creative vision and talent have garnered him several awards and a reputable role in the commercial and music video industry. Throughout his career, he has worked with big names such as Sony Music, Warner Bros. Records, Gatorade, and Adonit (recently acquired by Adobe).",
      "In 2010, Ara directed and produced a short film, “A Nice Old-Fashioned Romance,” which premiered at the prestigious Los Angeles Shorts Festival along with several other festivals in the U.S. and Canada. Ara has also produced commercials for the Latino rock band, Kinky, for the Rock the Vote Campaign and for Perez Hilton’s La Coacha Music Video Parodies. Ara is part Armenian-American and part Mexican-American with a rich understanding of the history, culture and heritage of both communities.",
    ],
    portrait: { src: "/images/team/ara.jpg", alt: "Portrait of Ara Soudjian", position: "50% 18%" },
    tile: { src: "/images/team/ara-tile.jpg", alt: "Portrait of Ara Soudjian" },
    leadership: true,
    verified: true,
  },
  {
    slug: "anthony-wiktor",
    name: "Anthony Wiktor",
    title: "Creative Art Director",
    bio: "Anthony directs creative strategy for Consensus Creative, bringing traditional marketing and advertising experience to digital design and interactive experiences. His portfolio includes campaigns for national brands, multiple awards for web design and branding, and a feature as an Industry Expert in Web Designer Magazine's Hot 100.",
    verified: true,
  },
  {
    slug: "sarah-hansen",
    name: "Sarah Hansen",
    title: "Director of Digital Strategy",
    bio: "Sarah leads digital strategy for Consensus, connecting audience intelligence, analytics, and platform expertise to the firm's engagement and campaign work. Full biography pending.",
    verified: false, // Listed in the redesign brief; not on the current consensusinc.com team page. Confirm before publishing.
  },
  {
    slug: "garen-mirzaian",
    name: "Garen Mirzaian",
    title: "Motion Graphics / Animator",
    bio: "Garen produces imagery, infographics, project identities, and renderings for real estate and public outreach programs with Consensus Creative. He contributed to award-winning campaigns including Help House LA Vets and I Heart Burbank, and animated videos for LA Metro's active transportation programs. He is a writer-director and cinematographer with a Director's Certificate from UCLA Extension.",
    verified: true,
  },
];
