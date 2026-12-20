import Link from '@/components/Link';
import Breadcrumbs from './Breadcrumbs';
import Img from './Img';
import { IconChat, IconArrow } from './Icons';
import { waLink } from '@/config/site';
import { imageAlt } from '@/data/images';
import { rich } from '@/lib/rich';

// Top of every inner page: breadcrumbs, one H1, a lead paragraph, an optional "updated" line.
export function PageHead({ crumbs, h1, lead, updated }) {
  return (
    <div className="tt-pagehead">
      <div className="tt-wrap tt-narrow">
        <Breadcrumbs crumbs={crumbs} />
        <h1>{h1}</h1>
        {lead && <p className="tt-lead">{rich(lead)}</p>}
        {updated && <p className="tt-updated">Last updated <time {...{ datetime: updated.iso }}>{updated.label}</time></p>}
      </div>
    </div>
  );
}

export function Section({ alt = false, narrow = false, children, className = '', id }) {
  return (
    <section id={id} className={`tt-sec${alt ? ' tt-sec--alt' : ''} ${className}`}>
      <div className={`tt-wrap${narrow ? ' tt-narrow tt-prose' : ''}`}>{children}</div>
    </section>
  );
}

export function SectionHead({ title, intro, kicker }) {
  return (
    <div className="tt-sechead">
      {kicker && <p className="tt-kicker">{kicker}</p>}
      <h2>{rich(title)}</h2>
      {intro && <p>{rich(intro)}</p>}
    </div>
  );
}

// Closing band: one heading, one line, a WhatsApp button and an optional internal link.
export function CtaBand({ title, text, waText, waLabel = 'Ask us on WhatsApp', href, hrefLabel }) {
  return (
    <section className="tt-sec tt-cta">
      <div className="tt-wrap tt-cta-row">
        <div>
          <h2>{title}</h2>
          <p>{rich(text)}</p>
        </div>
        <div className="tt-cta-actions">
          <a className="tt-btn tt-btn--wa" href={waLink(waText)} target="_blank" rel="noopener noreferrer">
            <IconChat width={20} height={20} /> {waLabel}
          </a>
          {href && <Link className="tt-btn tt-btn--line" href={href}>{hrefLabel} <IconArrow width={18} height={18} /></Link>}
        </div>
      </div>
    </section>
  );
}

// Horizontal auto-scrolling strip of generic scene photos, graded to the palette. Never film posters.
const tiles = ['tile-hall', 'tile-pitch', 'tile-lake', 'tile-rain', 'tile-lion', 'tile-pan'];
export function TileStrip() {
  return (
    <div className="tt-strip" role="group" aria-label="Scenes from the channel lineup, scrolling sideways">
      <div className="tt-strip-track">
        {tiles.map((n) => (
          <figure key={n} className="tt-tile"><Img name={n} alt={imageAlt[n]} sizes="(max-width: 640px) 150px, 200px" /></figure>
        ))}
        {tiles.map((n) => (
          <figure key={`${n}-b`} className="tt-tile" aria-hidden="true"><Img name={n} alt="" sizes="(max-width: 640px) 150px, 200px" /></figure>
        ))}
      </div>
    </div>
  );
}
