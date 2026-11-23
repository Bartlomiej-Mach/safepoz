import type { ImageMetadata } from 'astro';

const images = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/services/*.jpg',
  { eager: true }
);

export function getServiceImage(slug: string): ImageMetadata {
  const image = images[`/src/assets/images/services/${slug}.jpg`]?.default;
  if (!image) {
    throw new Error(`Brak obrazu dla usługi: ${slug}`);
  }
  return image;
}
