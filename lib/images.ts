import cloudinaryMap from "./cloudinary-images.json";

export type ImagePath = keyof typeof cloudinaryMap;

export function getImageUrl(path: ImagePath): string {
  return cloudinaryMap[path];
}
