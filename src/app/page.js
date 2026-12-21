import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import Img, { preloadHero } from '@/components/Img';
import Wizard from '@/components/Wizard';
import PricingCards from '@/components/PricingCards';
import { Section, SectionHead, CtaBand, TileStrip } from '@/components/Shell';
import { Table, Cards, Faq } from '@/components/Blocks';
import { IconArrow } from '@/components/Icons';
import { meta } from '@/data/meta';
import { imageAlt } from '@/data/images';
import { posts } from '@/data/posts';
import { wa } from '@/config/site';
import { buildMetadata, organization, website, webpage, service, faqPage, graph } from '@/lib/seo';
import { plain, rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.home);

const faq = [
  { q: 'Is it really no contract?', a: 'Yes. You choose 3, 6 or 12 months and pay for that term. There is no 18 or 24 month agreement. The [IPTV price list](/pricing/) shows each term and screen count.' },
  { q: 'Do I need a new box?', a: 'Usually no. The telly, stick, phone or computer you own runs a player app. The [IPTV device list](/devices/) names the ones we have guides for.' },
  { q: 'What if I get stuck on a step?', a: 'Message us on WhatsApp with the device and the step. A person replies, and the fix table for [IPTV not working](/support/) covers the usual faults first.' },
  { q: 'Can I test before I commit?', a: 'Yes. Ask for a [trial run](/free-trial/) and try it on your own telly, ideally on a busy evening.' },
];
const HERO_SIZES = '(max-width: 900px) 92vw, 560px';

export default function Home() {
  preloadHero('room', HERO_SIZES);
  const data = graph(
    organization(), website(), webpage({ path: '/', title: meta.home.title, description: meta.home.description }), service(),
    faqPage(faq.map((f) => ({ q: f.q, a: plain(f.a) }))),
  );
  return (
    <>
      <JsonLd data={data} />

      <section className="tt-hero">
        <div className="tt-wrap tt-hero-grid">
          <div className="tt-hero-copy">
            <p className="tt-kicker">No contract. No engineer. No extra box.</p>
            <h1>TellyStudio: an IPTV subscription for the telly you already own</h1>
            <p className="tt-lead">
              TellyStudio is an IPTV subscription with no contract: 40,000+ channels and 200,000+ films and series in 4K and Full HD, on the telly, stick, box or phone you already have. Plans start at $35 for 3 months, and the 12-month plan costs $5.75 a month.
            </p>
            <div className="tt-hero-actions">
              <a className="tt-btn tt-btn--lg" href="#device">Pick your device <IconArrow width={20} height={20} /></a>
              <Link className="tt-btn tt-btn--line tt-btn--lg" href="/pricing/">See the prices</Link>
            </div>
            <ul className="tt-facts">
              <li><strong>40,000+</strong> live channels</li>
              <li><strong>$5.75</strong> a month on 12 months</li>
              <li><strong>5 days</strong> refund for unfixed faults</li>
            </ul>
          </div>
          <figure className="tt-hero-card">
            <Img name="room" alt={imageAlt.room} sizes={HERO_SIZES} priority />
            <figcaption className="tt-chip"><span className="tt-dot" aria-hidden="true" /> Your remote, your telly</figcaption>
          </figure>
        </div>
      </section>

      <Section id="device">
        <SectionHead kicker="Setup wizard" title="What is under your telly?" intro="Your telly already has the hard part built in. Choose the device and see the three steps, the kind of login and the usual time. The [full IPTV setup hub](/setup/) has a guide for each one." />
        <Wizard idPrefix="home" />
      </Section>

      <Section alt>
        <SectionHead kicker="Prices" title="Pick the term for your IPTV subscription, not a contract" intro="Start with 3 months for $35 on one screen, or take 12 months and pay $5.75 a month. Every term has the same lineup, and an [IPTV free trial](/free-trial/) is there if you want to test first." />
        <PricingCards idPrefix="hp" />
      </Section>

      <Section>
        <SectionHead title="The contract package against TellyStudio" intro="The aim is simple: keep the telly, lose the paperwork. This is how the two compare on the points people leave over." />
        <Table
          caption="A long contract package compared with TellyStudio"
          head={['', 'A long contract package', 'TellyStudio']}
          rows={[
            ['How long you commit', 'Often 18 or 24 months', '3, 6 or 12 months, your choice'],
            ['Who sets it up', 'Often an engineer visit', 'You, with a guide for your device'],
            ['What sits under the telly', 'A provider box', 'The stick, telly or box you already own'],
            ['What goes back at the end', 'Box, remote and cables', 'Nothing'],
            ['If something fails', 'Wait for a callback or a visit', '[Fix table](/support/) first, then WhatsApp, 24/7'],
          ]}
        />
      </Section>

      <Section alt>
        <SectionHead kicker="On the telly tonight" title="40,000+ channels, grouped so you find yours" intro="Sport, films, news, children and shows from many countries, with 200,000+ films and series on demand, all in one IPTV subscription. The [IPTV channel groups](/channels/) show how to find your ten favourites quickly." />
        <TileStrip />
      </Section>

      <Section>
        <SectionHead title="Three things you need at home" intro="That is the whole shopping list. See [what you need to watch IPTV](/blog/what-do-i-need-to-watch-iptv/) for a five-minute check of all three." />
        <Cards cols={3} items={[
          { icon: 'globe', title: 'An internet line that holds in the evening', body: 'About 8 Mbps per HD screen is a common planning figure. Measure yours between 7 and 10 pm.' },
          { icon: 'tv', title: 'A device that runs an app', body: 'Telly, stick, box, phone or computer. See which one suits among the [supported IPTV devices](/devices/).' },
          { icon: 'note', title: 'Your login from us', body: 'Three fields or one link, sent on WhatsApp. [Ask for it](wa:trial) with your device in the message.' },
        ]} />
      </Section>

      <Section alt>
        <SectionHead title="Leaving a contract? Start here" intro="Three guides from the support team, written for the weeks around cancelling." />
        <div className="tt-post-list">
          {posts.map((p) => (
            <article key={p.slug} className="tt-card">
              <h3 className="tt-post-title">{p.h1}</h3>
              <p>{p.teaser}</p>
              <Link className="tt-card-link" href={`/blog/${p.slug}/`}>{p.cta} <IconArrow width={16} height={16} /></Link>
            </article>
          ))}
        </div>
      </Section>

      <Section narrow>
        <h2>Quick answers</h2>
        <Faq items={faq} />
        <p>{rich('More on the [IPTV FAQ page](/faq/), or [message us](wa:general) with your own.')}</p>
      </Section>

      <CtaBand title="Set it up on my TV" text="Tell us the device under your telly. We send the login and the steps that start your IPTV subscription." waText={wa.trial} waLabel="Ask us on WhatsApp" href="/setup/" hrefLabel="pick your device" />
    </>
  );
}
