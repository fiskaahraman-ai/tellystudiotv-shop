'use client';
import { Fragment, ViewTransition, startTransition, useState } from 'react';
import { activePlans, screenOptions, fmt, perMonth, included } from '@/config/pricing';
import { waLink } from '@/config/site';
import { IconCheck } from './Icons';

// Switching the screen count re-keys the cards inside a React <ViewTransition>: prices cross-fade where the browser
// supports view transitions and simply swap everywhere else.
const Swap = ViewTransition || Fragment;
const base3 = (screens) => activePlans.find((p) => p.months === 3).prices[screens];

export default function PricingCards({ idPrefix = 'plans', defaultScreens = 1 }) {
  const [screens, setScreens] = useState(defaultScreens);
  const choose = (n) => startTransition(() => setScreens(n));
  const word = (n) => (n === 1 ? 'screen' : 'screens');

  return (
    <div className="tt-plans">
      <div className="tt-screens">
        <p id={`${idPrefix}-label`}>How many screens play at the same time?</p>
        <div className="tt-pills" role="radiogroup" aria-labelledby={`${idPrefix}-label`}>
          {screenOptions.map((n) => (
            <button key={n} type="button" role="radio" aria-checked={screens === n} className={`tt-pill${screens === n ? ' tt-on' : ''}`} onClick={() => choose(n)}>
              {n} {word(n)}
            </button>
          ))}
        </div>
      </div>

      <Swap key={screens} {...(ViewTransition ? { default: 'tt-swap' } : {})}>
        <div className="tt-plan-grid">
          {activePlans.map((p) => {
            const price = p.prices[screens];
            const full = base3(screens) * (p.months / 3);
            const saving = p.months === 3 ? 0 : Math.round((1 - price / full) * 100);
            const twoOff = screens === 2 ? p.prices[1] * 2 - price : 0;
            const msg = `Hello TellyStudio, I would like the ${p.months}-month plan for ${screens} ${word(screens)} (${fmt(price)}). My device is: `;
            return (
              <article key={p.id} className={`tt-plan${p.recommended ? ' tt-pick' : ''}`}>
                <div className="tt-plan-top">
                  <h3>{p.months} months</h3>
                  {p.recommended && <span className="tt-tag">Best per month</span>}
                </div>
                <p className="tt-plan-price"><span>{fmt(price)}</span> in total</p>
                <p className="tt-plan-month">{perMonth(price, p.months)} a month, fixed for {p.months} months</p>
                <p className="tt-plan-note">
                  {saving > 0 ? `${saving}% cheaper per month than the 3-month plan` : 'The lowest-commitment way in'}
                  {twoOff > 0 ? `. Two screens save ${fmt(twoOff)} on two single plans` : ''}
                </p>
                <ul className="tt-plan-list">
                  <li><IconCheck width={18} height={18} />{screens} {word(screens)} at once</li>
                  {included.map((t) => <li key={t}><IconCheck width={18} height={18} />{t}</li>)}
                </ul>
                <a className={p.recommended ? 'tt-btn tt-btn--wa' : 'tt-btn tt-btn--line'} href={waLink(msg)} target="_blank" rel="noopener noreferrer" aria-label={`Get started with the ${p.months}-month plan`}>Get started</a>
              </article>
            );
          })}
        </div>
      </Swap>
    </div>
  );
}
