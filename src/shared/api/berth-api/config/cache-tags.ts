/** Cache tags grouped by request family. A family provides and invalidates its own. */
const TAGS = {
  showcase: ['Showcases'],
} as const;

export type BerthApiTag = (typeof TAGS)[keyof typeof TAGS][number];

export const cacheTags = Object.values(TAGS).flat();
