import Link from '@/components/Link';

export const metadata = { title: 'Page not found | TellyStudio', robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <section className="tt-sec">
      <div className="tt-wrap tt-narrow">
        <h1>No signal on this address</h1>
        <p className="tt-lead">The page may have moved or the address may have a typo. Here are the places most people start.</p>
        <p><Link className="tt-btn" href="/">Back to TellyStudio</Link> <Link className="tt-btn tt-btn--line" href="/setup/">Pick your device</Link></p>
      </div>
    </section>
  );
}
