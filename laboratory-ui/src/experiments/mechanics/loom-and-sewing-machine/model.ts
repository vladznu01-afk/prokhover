export const sewingDefaults = { stitchLength: 3, stitchesPerMinute: 60 };

export function stitching({ stitchLength, stitchesPerMinute }: typeof sewingDefaults) {
  return { density: 100 / stitchLength, feed: stitchLength * stitchesPerMinute };
}
