import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { meta } from '@/data/meta';
import { posts } from '@/data/posts';
import { buildMetadata, organization, website, webpage, breadcrumb, graph } from '@/lib/seo';

export const metadata = buildMetadata(meta.blog);

const crumbs = [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog/' }];
const fmtDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function BlogIndex() {
  const data = graph(organization(), website(), webpage({ path: '/blog/', title: meta.blog.title, description: meta.blog.description }, 'CollectionPage'), breadcrumb(crumbs));
  return (
    <>
      <JsonLd data={data} />
      <PageHead
        crumbs={crumbs}
        h1="IPTV guides for the weeks around leaving a contract"
        lead="Three practical IPTV guides, arranged in the order a switch usually happens: leave the contract, check the house, lose the box. Each guide includes a worksheet table for your own figures."
      />
      <Section>
        <h2>Three IPTV guides, in the order a switch happens</h2>
        <p>Read the IPTV guides in order, or jump to the one that matches your week.</p>
        <div className="tt-post-list">
          {posts.map((p) => (
            <article key={p.slug} className="tt-card">
              <h2 className="tt-post-title">{p.h1}</h2>
              <p>{p.teaser}</p>
              <p className="tt-post-meta">
                <span>By the support team</span>
                <span>Published <time {...{ datetime: p.published }}>{fmtDate(p.published)}</time></span>
                <span>Updated <time {...{ datetime: p.updated }}>{fmtDate(p.updated)}</time></span>
              </p>
              <Link className="tt-card-link" href={`/blog/${p.slug}/`}>{p.cta}</Link>
            </article>
          ))}
        </div>
      </Section>
      <CtaBand title="A question the guides miss?" text="Ask us on WhatsApp, or go from these IPTV guides straight to the steps for your device." waText="Hello TellyStudio, I have a question: " waLabel="Ask the support team" href="/setup/" hrefLabel="open the setup hub" />
    </>
  );
}
