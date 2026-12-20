'use client';
import { Fragment, ViewTransition, startTransition, useState } from 'react';
import Link from '@/components/Link';
import { guides, guideByKey } from '@/data/guides';
import { waLink } from '@/config/site';
import { deviceIcon, IconChat, IconArrow, IconCheck } from './Icons';

// Signature element: "What's under your telly?". Choose the device, get its three steps, the app type,
// the usual time and a WhatsApp button prefilled with that device. The result swaps inside a <ViewTransition>.
const Swap = ViewTransition || Fragment;

export default function Wizard({ full = false, idPrefix = 'wiz' }) {
  const [key, setKey] = useState('firestick');
  const g = guideByKey(key);
  const choose = (k) => startTransition(() => setKey(k));
  const msg = `Hello TellyStudio, I am setting up on ${g.device}. I have the login and I am at step: `;

  return (
    <div className={`tt-wiz${full ? ' tt-wiz--full' : ''}`}>
      <p className="tt-wiz-q" id={`${idPrefix}-q`}>Choose the device under your telly</p>
      <div className="tt-wiz-grid" role="radiogroup" aria-labelledby={`${idPrefix}-q`}>
        {guides.map((d) => {
          const Icon = deviceIcon[d.key];
          return (
            <button key={d.key} type="button" role="radio" aria-checked={key === d.key} className={`tt-dev${key === d.key ? ' tt-on' : ''}`} onClick={() => choose(d.key)}>
              <Icon width={22} height={22} /> <span>{d.pick}</span>
            </button>
          );
        })}
      </div>

      <div className="tt-wiz-out" aria-live="polite">
        <Swap key={key} {...(ViewTransition ? { default: 'tt-swap' } : {})}>
          <div className="tt-wiz-card">
            <h3>{g.device}: three steps, about {g.minutes} minutes</h3>
            <ol className="tt-wiz-steps">
              {g.quick.map((s) => <li key={s}>{s}</li>)}
            </ol>
            <p className="tt-wiz-login"><IconCheck width={18} height={18} /> You will type in: {g.login}.</p>
            {full && (
              <ul className="tt-wiz-need">
                {g.need.map((n) => <li key={n}>{n.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')}</li>)}
              </ul>
            )}
            <div className="tt-wiz-actions">
              <Link className="tt-btn" href={`/setup/iptv-on-${g.key}/`}>Open the full guide <IconArrow width={18} height={18} /></Link>
              <a className="tt-btn tt-btn--line" href={waLink(msg)} target="_blank" rel="noopener noreferrer"><IconChat width={20} height={20} /> Ask us on WhatsApp</a>
            </div>
          </div>
        </Swap>
      </div>
    </div>
  );
}
