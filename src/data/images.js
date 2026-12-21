// Image registry. Sources live in assets/source (real Pexels photos, commercial licence, copied and re-encoded).
// scripts/images.mjs writes public/img/<name>-<width>.webp (+ avif for the hero) and src/data/image-manifest.json.
export const images = [
  // Hero card: 4:3 crop of the daylight room photo, AVIF + WebP.
  { name: 'room', source: 'room-a.jpg', hero: true, ratio: [4, 3], widths: [480, 640, 828, 1080, 1280], quality: 80, avifQuality: 50 },
  // "On the telly tonight" tiles: generic scene photos, graded to the palette. No film posters, no titles, no logos.
  { name: 'tile-hall', source: 'tile-1.jpg', widths: [320, 480], ratio: [2, 3], position: 'centre' },
  { name: 'tile-pitch', source: 'tile-2.jpg', widths: [320, 480], ratio: [2, 3], position: 'attention' },
  { name: 'tile-lake', source: 'tile-3.jpg', widths: [320, 480], ratio: [2, 3], position: 'attention' },
  { name: 'tile-rain', source: 'tile-4.jpg', widths: [320, 480], ratio: [2, 3], position: 'attention' },
  { name: 'tile-lion', source: 'tile-5.jpg', widths: [320, 480], ratio: [2, 3], position: 'attention' },
  { name: 'tile-pan', source: 'tile-6.jpg', widths: [320, 480], ratio: [2, 3], position: 'attention' },
];

export const imageAlt = {
  room: 'A man in a check shirt on a beige sofa points his remote at the telly, ready to watch his IPTV subscription',
  'tile-hall': 'Rows of empty red seats in a dark cinema hall',
  'tile-pitch': 'A floodlit football pitch at dusk with players training',
  'tile-lake': 'A mountain lake at dawn with the sky reflected in the water',
  'tile-rain': 'A rainy Tokyo street at night with neon signs reflected on the road',
  'tile-lion': 'A lion walking across dry grassland in Tanzania',
  'tile-pan': 'A chef flaming a pan in a professional kitchen',
};
