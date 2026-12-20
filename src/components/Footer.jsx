import Link from '@/components/Link';
import Logo from './Logo';
import { nav, site } from '@/config/site';
import { guides } from '@/data/guides';

export default function Footer() {
  return (
    <footer className="tt-footer">
      <div className="tt-wrap tt-footer-grid">
        <div className="tt-footer-brand">
          <Link href="/" className="tt-logo-link" aria-label="TellyStudio home"><Logo /></Link>
          <p>{site.tagline}. Plans from 3 months, no contract, with help on WhatsApp around the clock.</p>
        </div>
        <nav aria-label="Explore" className="tt-footer-col">
          <p className="tt-footer-title">Explore</p>
          {nav.main.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          <Link href="/free-trial/">Free trial</Link>
        </nav>
        <nav aria-label="Set up your device" className="tt-footer-col">
          <p className="tt-footer-title">Set up on</p>
          {guides.slice(0, 5).map((g) => <Link key={g.key} href={`/setup/iptv-on-${g.key}/`}>{g.pick}</Link>)}
          <Link href="/devices/">All devices</Link>
        </nav>
        <nav aria-label="Company and policies" className="tt-footer-col">
          <p className="tt-footer-title">Company</p>
          {nav.more.slice(2).map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          {nav.policies.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
      </div>
      <div className="tt-wrap tt-footer-base">
        <p>&copy; {new Date().getFullYear()} TellyStudio. All rights reserved. Page content reviewed December 2026.</p>
      </div>
    </footer>
  );
}
