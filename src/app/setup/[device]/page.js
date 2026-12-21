import { notFound } from 'next/navigation';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { Steps, Table, Checklist } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { guides, guideByKey } from '@/data/guides';
import { guideMeta } from '@/data/meta';
import { site } from '@/config/site';
import { buildMetadata, organization, website, webpage, breadcrumb, howTo, graph } from '@/lib/seo';
import { rich, plain } from '@/lib/rich';

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ device: `iptv-on-${g.key}` }));

const keyOf = (device) => device.replace(/^iptv-on-/, '');

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = guideByKey(keyOf(device));
  if (!g) return {};
  return buildMetadata({ path: `/setup/iptv-on-${g.key}/`, ...guideMeta[g.key] });
}

const dateLabel = new Date(site.updated + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = guideByKey(keyOf(device));
  if (!g) notFound();
  const path = `/setup/iptv-on-${g.key}/`;
  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Setup', href: '/setup/' }, { label: g.device, href: path }];
  const data = graph(
    organization(), website(), webpage({ path, ...guideMeta[g.key] }), breadcrumb(crumbs),
    howTo({ name: g.h1, description: plain(g.lead), steps: g.steps.map((s) => ({ title: s.title, plain: plain(s.body) })) }),
  );
  return (
    <>
      <JsonLd data={data} />
      <PageHead crumbs={crumbs} h1={g.h1} lead={g.lead} updated={{ iso: site.updated, label: dateLabel }} />
      <Section narrow>
        <aside className="tt-quick" aria-label="The short version">
          <p className="tt-quick-title">The short version: about {g.minutes} minutes</p>
          <ol>{g.quick.map((q) => <li key={q}>{q}</li>)}</ol>
        </aside>
        <h2>What to have ready</h2>
        <Checklist items={g.need} />
      </Section>
      <Section alt narrow>
        <h2>{g.label}: the full steps, with the menu names</h2>
        <p>{g.walk}</p>
        <Steps items={g.steps} />
      </Section>
      <Section narrow>
        <h2>If a step fails</h2>
        <p>Find what you see in the first column. The middle one names the usual cause and the last one the fix that works most often.</p>
        <Table head={['What you see', 'Usual cause', 'What to do']} rows={g.fails} caption={`Fixes for ${g.device}`} />
        <h2>Where to go next</h2>
        <p>{rich(g.related)}</p>
        <p>{g.end}</p>
      </Section>
      <CtaBand
        title={`Stuck on ${g.device}?`}
        text="Tell us the model and which step stopped you. Someone replies on WhatsApp, whatever the hour."
        waText={`Hello TellyStudio, I need help with setup on ${g.device}. I am at step: `}
        waLabel="Get setup help"
      />
    </>
  );
}
