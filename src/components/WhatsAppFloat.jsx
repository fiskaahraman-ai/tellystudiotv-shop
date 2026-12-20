'use client';
import { useEffect, useState } from 'react';
import { IconChat, IconClose } from './Icons';
import { waLink, wa } from '@/config/site';

export default function WhatsAppFloat() {
  const [tip, setTip] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('tt-tip-closed')) return;
    const t = setTimeout(() => setTip(true), 5000);
    return () => clearTimeout(t);
  }, []);

  const closeTip = () => { setTip(false); sessionStorage.setItem('tt-tip-closed', '1'); };

  return (
    <div className="tt-float">
      {tip && (
        <div className="tt-float-tip" role="status">
          <p>Stuck on a step? Tell us the device and the menu you are on. We answer on WhatsApp, day or night.</p>
          <button type="button" onClick={closeTip} aria-label="Dismiss this tip"><IconClose width={18} height={18} /></button>
        </div>
      )}
      <a className="tt-float-btn" href={waLink(wa.general)} target="_blank" rel="noopener noreferrer" aria-label="Message TellyStudio on WhatsApp"><IconChat width={28} height={28} /></a>
    </div>
  );
}
