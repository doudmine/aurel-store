export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: string;
  publishedAt: string;
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "the-room-is-a-component",
    title: "The room is a component.",
    excerpt:
      "Why the space around your system shapes what you hear as much as the equipment itself.",
    category: "Listening",
    readingTime: "6 min",
    publishedAt: "2026-09-18",
    body: [
      "A loudspeaker does not produce a sound in isolation. It excites a room, and the room answers back. Reflections, absorption and geometry decide which details survive the journey from driver to ear.",
      "Begin with the listening position. An equilateral triangle between the two speakers and the listener gives a stable centre image. Move the speakers away from walls where possible, and treat the first reflection points before reaching for cable changes.",
      "The goal is not a sterile room. It is a room that stops adding its own voice to the recording, so the intention of the performance remains intact.",
    ],
  },
  {
    slug: "on-vinyl-and-patience",
    title: "On vinyl and patience.",
    excerpt:
      "The rituals of analogue playback are not nostalgia. They are a way of paying attention.",
    category: "Analog",
    readingTime: "5 min",
    publishedAt: "2026-08-30",
    body: [
      "A record asks for a sequence of small decisions: choose a side, clean the surface, lower the arm, set the level. Each step is a moment of anticipation before the music begins.",
      "That patience changes how we listen. Side lengths encourage sustained attention, and the linear nature of the medium resists the impulse to skip ahead.",
      "A well-set turntable is less about spectacle than repeatability: correct tracking force, a level plinth and a clean stylus will reveal more than any upgrade further down the chain.",
    ],
  },
  {
    slug: "what-impedance-actually-means",
    title: "What impedance actually means.",
    excerpt:
      "A measured explanation of the number that governs how an amplifier and a loudspeaker meet.",
    category: "Technical",
    readingTime: "8 min",
    publishedAt: "2026-08-04",
    body: [
      "Impedance is the opposition a loudspeaker presents to the alternating current delivered by an amplifier. It varies with frequency; the quoted figure is a nominal reference, not a constant.",
      "A lower nominal impedance asks for more current from the amplifier. A mismatched pairing can sound constrained at higher levels or cause a protection circuit to engage.",
      "Use published specifications as a starting point rather than a guarantee. The only reliable test is listening at realistic levels with the equipment in the room it will actually occupy.",
    ],
  },
  {
    slug: "the-case-for-one-good-system",
    title: "The case for one good system.",
    excerpt:
      "Against accumulation: why a single, considered system teaches more than a shelf of components.",
    category: "Philosophy",
    readingTime: "4 min",
    publishedAt: "2026-07-21",
    body: [
      "It is easy to treat a system as a collection of upgrades. Each component arrives with the promise of a final improvement, and the listening room slowly becomes a storeroom.",
      "A more useful approach is to choose a coherent whole and live with it long enough to understand its character. Familiarity reveals subtleties that constant switching obscures.",
      "Restraint is not a limitation. It is the condition for hearing what you already own.",
    ],
  },
  {
    slug: "designing-for-quiet",
    title: "Designing for quiet.",
    excerpt:
      "How material, mass and restraint shape the industrial language of high-fidelity equipment.",
    category: "Design",
    readingTime: "7 min",
    publishedAt: "2026-06-12",
    body: [
      "In audio design, surface is never only surface. Brushed aluminium, glass and dense composites each change how a chassis resonates and how it reflects the room around it.",
      "The most convincing objects tend to be visually quiet. Controls are legible, interfaces recede, and the geometry serves the acoustics rather than competing with them.",
      "Aurel's design direction borrows from architecture: clear proportions, honest materials and detail that rewards repeated use rather than immediate attention.",
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
