import { preload } from 'react-dom';
import manifest from '@/data/image-manifest.json';

const set = (base, widths, ext) => widths.map((w) => `/img/${base}-${w}.${ext} ${w}w`).join(', ');

// Responsive image for a static export: srcset + sizes from build-time widths, explicit width/height (no layout shift).
// The hero entry renders <picture> with AVIF + WebP.
export default function Img({ name, alt, sizes = '100vw', priority = false, className, style }) {
  const m = manifest[name];
  if (!m) throw new Error(`Unknown image ${name}`);
  const fallback = m.widths[Math.min(1, m.widths.length - 1)];
  const img = (
    <img
      src={`/img/${name}-${fallback}.webp`}
      srcSet={m.hero ? undefined : set(name, m.widths, 'webp')}
      sizes={m.hero ? undefined : sizes}
      width={m.width}
      height={m.height}
      alt={alt}
      className={className}
      style={style}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? 'sync' : 'async'}
    />
  );
  if (!m.hero) return img;
  return (
    <picture>
      <source type="image/avif" srcSet={set(name, m.widths, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set(name, m.widths, 'webp')} sizes={sizes} />
      {img}
    </picture>
  );
}

// Call from the page that shows the hero (server component): a preload hint for the AVIF set.
export function preloadHero(name, sizes) {
  const m = manifest[name];
  if (!m?.hero) return;
  preload(`/img/${name}-${m.widths[1] || m.widths[0]}.avif`, { as: 'image', type: 'image/avif', imageSrcSet: set(name, m.widths, 'avif'), imageSizes: sizes, fetchPriority: 'high' });
}
