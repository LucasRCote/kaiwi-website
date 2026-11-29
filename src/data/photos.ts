import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*/*.jpg', { eager: true });

export interface Photo {
  src: ImageMetadata;
  alt: string;
}

export function photo(folder: string, n: number, alt: string): Photo {
  const key = `../assets/photos/${folder}/${folder}-${String(n).padStart(2, '0')}.jpg`;
  const file = files[key];
  if (!file) throw new Error(`Photo not found: ${key}`);
  return { src: file.default, alt };
}

export const carousel: Photo[] = [
  photo('sandy-beach', 1, 'Footprints in golden sand at sunrise on Sandy Beach'),
  photo('makapuu', 2, 'View from the Makapuʻu cliffs over a sandy bay and offshore islets'),
  photo('scenics', 1, 'Waves breaking against black lava rock on the Kaiwi shoreline'),
  photo('peles-chair', 2, 'Pele’s Chair, a stack of lava rock rising from the coastline'),
  photo('kaiwi-mauka', 3, 'A volcanic cone rising above dry grassland on the Kaiwi mauka lands'),
  photo('sandy-beach', 5, 'Sunrise light on the waves at Sandy Beach'),
  photo('makapuu', 9, 'The red-roofed Makapuʻu lighthouse on a rocky point above the deep blue ocean'),
  photo('scenics', 3, 'A rocky tide pool with green hills in the distance'),
  photo('koko-head', 4, 'Sunset over the coast with Koko Head in the distance'),
  photo('peles-chair', 7, 'Turquoise water along the coast below a distant headland'),
  photo('kaiwi-mauka', 8, 'Hikers on a ridge with the coastline in the distance'),
  photo('sandy-beach', 9, 'The sun setting behind a splashing wave'),
  photo('scenics', 4, 'Clear shallow water over golden sand with green hills beyond'),
  photo('iwa-birds', 8, 'An ʻiwa (frigatebird) soaring against a blue sky'),
  photo('makapuu', 8, 'Coastal cliffs and an offshore islet seen from above'),
  photo('koko-head', 8, 'A paved path through coastal grassland leading toward Koko Head'),
  photo('peles-chair', 9, 'A calm sandy cove ringed by lava rock'),
  photo('native-plants', 1, 'A carpet of native groundcover on lava rock with green hills behind'),
  photo('sandy-beach', 10, 'A surfer riding a wave at Sandy Beach'),
  photo('kaiwi-mauka', 6, 'A trail through dry shrubland on the Kaiwi mauka lands'),
  photo('scenics', 6, 'Yellow-green native groundcover with green hills behind'),
  photo('makapuu', 1, 'Small islands off the coast seen from high above the ocean'),
  photo('peles-chair', 1, 'Green headlands and deep blue water along the coast'),
  photo('koko-head', 5, 'A paved path through grassland at sunset'),
];

export const storyPhotos = {
  mauka: photo('kaiwi-mauka', 8, 'Hikers on a ridge in the Kaiwi mauka lands with the coast below'),
  community: photo('makapuu', 6, 'A bronze plaque at Makapuʻu honoring the residents who protected the Ka Iwi coast'),
  living: photo('native-plants', 3, 'Native plant with silvery-green leaves and small white and yellow flowers'),
};

export const volunteerHero = photo('native-plants', 1, '');
export const historyHero = photo('makapuu', 12, '');

export const nativePlants: Photo[] = [
  photo('native-plants', 3, 'Native plant with rosettes of silvery-green leaves and small white and yellow flowers'),
  photo('native-plants', 9, 'A bright yellow flower among silvery, fern-like leaves'),
  photo('native-plants', 12, 'The white, spidery flower of a native coastal shrub'),
  photo('native-plants', 23, 'Small white flowers on a native shrub with thick green leaves'),
  photo('native-plants', 28, 'Clusters of pink-red papery fruits on a native shrub'),
  photo('native-plants', 6, 'An orange-red flower bud among small blue-green leaves'),
];

export const plaque = photo(
  'makapuu', 7,
  'Bronze plaque dated 2018 recognizing the many residents from all parts of Oʻahu who, over four decades, opposed urban development along the Ka Iwi coast from Hanauma to Makapuʻu, mauka to makai',
);
export const communityEvent = photo('save-sandy-beach-event', 1, 'A crowd gathered indoors for a community event about protecting Sandy Beach');
export const communityPanel = photo('save-sandy-beach-event', 2, 'Event speakers wearing flower lei, standing together after the program');
