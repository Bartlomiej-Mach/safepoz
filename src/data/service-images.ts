import type { ImageMetadata } from 'astro';

const images = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/services/*.{jpg,jpeg,webp}',
  { eager: true }
);

const serviceImageFiles: Record<string, string> = {
  'projekt-serwis-przeglad-oddymiania': 'oddymianie.webp',
  'instrukcja-bezpieczenstwa-pozarowego': 'instrukcja audyt.jpg',
  'symulacja-oddymiania-cfd': 'CFD.jpg',
  'audyt-ppoz': 'instrukcja audyt.jpg',
  'szkolenia-ppoz': 'szkoelnie.jpg',
  'przygotowanie-do-odbioru-psp': 'odbior-oznakowanie.jpeg',
  'oznakowanie-budynku-znakami-bezpieczenstwa': 'odbior-oznakowanie.jpeg',
};

export function getServiceImage(slug: string): ImageMetadata {
  const fileName = serviceImageFiles[slug] ?? `${slug}.jpg`;
  const image = images[`/src/assets/images/services/${fileName}`]?.default;
  if (!image) {
    throw new Error(`Brak obrazu dla usługi: ${slug}`);
  }
  return image;
}
