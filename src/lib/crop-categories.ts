// The six crop categories defined by the KrishiHaat assignment.
// Keep these values exact because they are also used in URL query parameters.
export const CROP_CATEGORIES = [
  "Fruit",
  "Vegetable",
  "Rice & Grain",
  "Fish",
  "Honey & Dairy",
  "Spice",
] as const;

export type CropCategory = (typeof CROP_CATEGORIES)[number];

export function isCropCategory(value: string): value is CropCategory {
  return (CROP_CATEGORIES as readonly string[]).includes(value);
}
