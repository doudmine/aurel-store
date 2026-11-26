/**
 * AUREL merchandising overlay.
 *
 * mock.shop exposes a single vendor ("Sonic Haven") and four source collections.
 * This module supplies the fictional AUREL brand/collection structure required by
 * the prototype. All records here are explicitly sample data.
 */
import type { CategoryId } from "~/commerce/models/product";

export type Brand = {
  handle: string;
  name: string;
  description: string;
};

export const brands: Brand[] = [
  {
    handle: "aurel-reference",
    name: "AUREL Reference",
    description: "The house's own line of personal listening instruments.",
  },
  {
    handle: "northline-audio",
    name: "Northline Audio",
    description: "Precision loudspeakers for measured listening rooms.",
  },
  {
    handle: "atlas-dynamics",
    name: "Atlas Dynamics",
    description: "Amplification built around clean, sustained power.",
  },
  {
    handle: "meridian-works",
    name: "Meridian Works",
    description: "Analogue playback with a tactile, mechanical discipline.",
  },
  {
    handle: "vantage-labs",
    name: "Vantage Labs",
    description: "Digital conversion and capture tools for the modern studio.",
  },
  {
    handle: "studio-north",
    name: "Studio North",
    description: "Studio-grade capture for voice and instrument.",
  },
  {
    handle: "form-and-field",
    name: "Form & Field",
    description: "Considered studio accessories and mounting hardware.",
  },
  {
    handle: "quiet-geometry",
    name: "Quiet Geometry",
    description: "Cables and connections engineered to disappear.",
  },
  {
    handle: "kestrel-acoustics",
    name: "Kestrel Acoustics",
    description: "Furniture and surfaces for the listening space.",
  },
];

export type CollectionSeed = {
  handle: CategoryId;
  title: string;
  description: string;
  sourceCollectionHandles: string[];
};

export const collectionSeeds: CollectionSeed[] = [
  {
    handle: "loudspeakers",
    title: "Loudspeakers",
    description:
      "Acoustic projection systems designed for deep, unhurried listening.",
    sourceCollectionHandles: ["immersive-sonic-environments"],
  },
  {
    handle: "amplification",
    title: "Amplification",
    description:
      "Stereo receivers, integrated amplifiers and dedicated headphone stages.",
    sourceCollectionHandles: [
      "immersive-sonic-environments",
      "precision-personal-sound",
    ],
  },
  {
    handle: "analog",
    title: "Analog",
    description:
      "Turntables and tactile playback systems for the vinyl ritual.",
    sourceCollectionHandles: ["analog-vinyl-foundations"],
  },
  {
    handle: "digital-audio",
    title: "Digital audio",
    description:
      "Interfaces, converters and capture tools for precise signal paths.",
    sourceCollectionHandles: ["reference-monitor-series"],
  },
  {
    handle: "headphones",
    title: "Headphones",
    description:
      "Private listening instruments with a focus on clarity and comfort.",
    sourceCollectionHandles: ["precision-personal-sound"],
  },
  {
    handle: "accessories",
    title: "Accessories",
    description:
      "Cables, stands, studio hardware and considered listening-room objects.",
    sourceCollectionHandles: [
      "analog-vinyl-foundations",
      "reference-monitor-series",
    ],
  },
];

const CATEGORY_TAGS: Record<string, CategoryId> = {
  speakers: "loudspeakers",
  "audio & video receivers": "amplification",
  "headphone amplifiers": "amplification",
  turntables: "analog",
  "audio interfaces": "digital-audio",
  microphones: "digital-audio",
  "microphone accessories": "accessories",
  "audio & video cables": "accessories",
  "coffee tables": "accessories",
  "desk lamps": "accessories",
  "over-ear headphones": "headphones",
};

export function categoryFromSourceCollection(handle: string): CategoryId {
  return (
    collectionSeeds.find((seed) =>
      seed.sourceCollectionHandles.includes(handle),
    )?.handle ?? "accessories"
  );
}

export function categoryForTags(tags: string[]): CategoryId {
  for (const tag of tags) {
    const category = CATEGORY_TAGS[tag.toLowerCase()];
    if (category) return category;
  }
  return "accessories";
}

export function brandFor(handle: string, tags: string[]): string {
  const tagList = tags.map((tag) => tag.toLowerCase());

  if (tagList.includes("speakers")) return "northline-audio";
  if (
    tagList.includes("audio & video receivers") ||
    tagList.includes("headphone amplifiers")
  ) {
    return "atlas-dynamics";
  }
  if (tagList.includes("turntables")) return "meridian-works";
  if (tagList.includes("audio interfaces")) return "vantage-labs";
  if (tagList.includes("microphones")) {
    return handle.includes("condenser") ? "studio-north" : "vantage-labs";
  }
  if (tagList.includes("microphone accessories")) return "form-and-field";
  if (tagList.includes("audio & video cables")) return "quiet-geometry";
  if (
    tagList.includes("coffee tables") ||
    tagList.includes("desk lamps")
  ) {
    return "kestrel-acoustics";
  }
  if (tagList.includes("over-ear headphones")) {
    return handle.includes("studio") ? "studio-north" : "aurel-reference";
  }

  return "aurel-reference";
}

export function brandName(handle: string): string {
  return brands.find((brand) => brand.handle === handle)?.name ?? "AUREL";
}
