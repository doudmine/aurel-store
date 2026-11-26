export type Guide = {
  slug: string;
  title: string;
  excerpt: string;
  readingTime: string;
  steps: Array<{ title: string; body: string }>;
};

export const guides: Guide[] = [
  {
    slug: "listening-room",
    title: "Building a first listening room.",
    excerpt:
      "A measured sequence for choosing a room, positioning a system and judging the result.",
    readingTime: "9 min",
    steps: [
      {
        title: "Choose the room before the equipment",
        body: "A room with some symmetry and enough space behind the speakers will outperform a treated but cramped alternative. Avoid placing a system directly in a corner.",
      },
      {
        title: "Set the geometry",
        body: "Form an equilateral triangle between the speakers and the listening position. Keep tweeters close to ear height and start with speakers at least half a metre from the rear wall.",
      },
      {
        title: "Add absorption where it matters",
        body: "Treat the first reflection points on the side walls and ceiling before considering broader acoustic panels elsewhere.",
      },
      {
        title: "Listen to familiar material",
        body: "Use recordings you know well and resist making more than one change at a time. Give each adjustment a full listen.",
      },
    ],
  },
  {
    slug: "matching-amplifier-speakers",
    title: "Matching an amplifier to speakers.",
    excerpt:
      "How to read published power and impedance figures without overstating what they prove.",
    readingTime: "7 min",
    steps: [
      {
        title: "Read the nominal impedance",
        body: "Check that the amplifier is specified to drive the speaker's nominal impedance. Treat this as a compatibility question, not a sound-quality prediction.",
      },
      {
        title: "Compare power conservatively",
        body: "An amplifier with a continuous power rating in the same range as the speaker's handling figure is a sensible starting point. Headroom matters more than peak numbers.",
      },
      {
        title: "Check connections",
        body: "Confirm that both components share a practical connection type. Where a specification is not published, treat the pairing as unknown rather than compatible.",
      },
      {
        title: "Audition in your room",
        body: "Specified compatibility is a floor, not a conclusion. Listen at realistic levels and check that the amplifier stays composed as the volume rises.",
      },
    ],
  },
  {
    slug: "analog-setup",
    title: "Setting up a turntable.",
    excerpt:
      "The small mechanical adjustments that make the largest difference to analogue playback.",
    readingTime: "6 min",
    steps: [
      {
        title: "Level the plinth",
        body: "Place the turntable on a stable, level surface. A shim under a foot is usually enough to correct a slight tilt.",
      },
      {
        title: "Balance the arm",
        body: "Set tracking force according to the cartridge manufacturer, then verify with a stylus force gauge rather than relying on the counterweight markings alone.",
      },
      {
        title: "Align the cartridge",
        body: "Use the alignment method specified for the tonearm. Small angular errors are audible as distortion at the beginning and end of a record.",
      },
      {
        title: "Keep the stylus clean",
        body: "Clean the stylus before each listening session. It is the single most effective maintenance habit.",
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
