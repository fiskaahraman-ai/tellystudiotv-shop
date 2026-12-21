import { notFound } from 'next/navigation';
import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import { Section, CtaBand } from '@/components/Shell';
import { Blocks } from '@/components/Blocks';
import { posts, postBySlug } from '@/data/posts';
import { buildMetadata, organization, website, webpage, breadcrumb, blogPosting, graph } from '@/lib/seo';
import { rich } from '@/lib/rich';

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  const m = buildMetadata({ path: `/blog/${p.slug}/`, title: p.title, description: p.description });
  m.openGraph.type = 'article';
  return m;
}

const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default async function Post({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}/`;
  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }, { label: 'Guide', href: path }];
  const data = graph(organization(), website(), webpage({ path, title: p.title, description: p.description, modified: p.updated }), breadcrumb(crumbs), blogPosting(p, path));
  return (
    <>
      <JsonLd data={data} />
      <div className="tt-onair" aria-hidden="true" />
      <div className="tt-pagehead">
        <div className="tt-wrap tt-narrow">
          <nav className="tt-crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/blog/">Blog</Link></li>
              <li><span aria-current="page">Guide</span></li>
            </ol>
          </nav>
          <h1>{p.h1}</h1>
          <p className="tt-lead">{rich(p.lead)}</p>
          <p className="tt-post-meta">
            <span>By the <Link href="/about/">support team</Link></span>
            <span>Published <time {...{ datetime: p.published }}>{fmtDate(p.published)}</time></span>
            <span>Updated <time {...{ datetime: p.updated }}>{fmtDate(p.updated)}</time></span>
          </p>
        </div>
      </div>
      <Section>
        <div className="tt-post-body tt-prose tt-narrow">
          <Blocks blocks={p.blocks} />
        </div>
      </Section>
      <CtaBand title="Try it on your own telly" text="Request a trial on WhatsApp, then try this guide's checks on the telly or phone in front of you." waText="Hello TellyStudio, I would like a free trial on the telly I already own. The device is: " waLabel="Start a free trial" href="/blog/" hrefLabel="more IPTV guides" />
    </>
  );
}
