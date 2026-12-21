import JsonLd from '@/components/JsonLd';
import PricingCards from '@/components/PricingCards';
import { PageHead, Section, SectionHead, CtaBand } from '@/components/Shell';
import { Table, Checklist } from '@/components/Blocks';
import { meta } from '@/data/meta';
import { activePlans, fmt, included } from '@/config/pricing';
import { rich } from '@/lib/rich';
import { buildMetadata, organization, website, webpage, breadcrumb, service, graph } from '@/lib/seo';

export const metadata = buildMetadata(meta.pricing);

const crumbs = [{ label: 'Home', href: '/' }, { label: 'Prices', href: '/pricing/' }];
const rows = activePlans.map((p) => [`${p.months} months`, fmt(p.prices[1]), fmt(p.prices[2]), fmt(p.prices[3]), `$${(p.prices[1] / p.months).toFixed(2)}`]);

export default function PricingPage() {
  const data = graph(organization(), website(), webpage({ path: '/pricing/', title: meta.pricing.title, description: meta.pricing.description }), breadcrumb(crumbs), service());
  return (
    <>
      <JsonLd data={data} />
      <PageHead
        crumbs={crumbs}
        h1="IPTV prices: three terms, one to three screens, no contract"
        lead="TellyStudio IPTV prices start at $35 for 3 months on one screen, $49 for 6 months and $69 for 12 months, which works out at $5.75 a month. You choose a fixed term, not a contract, and the same lineup comes with every one. Pick the term, then the number of screens."
      />
      <Section>
        <SectionHead title="Pick a term, then a screen count" />
        <PricingCards idPrefix="pp" />
      </Section>
      <Section alt narrow>
        <h2>Every IPTV price in one table</h2>
        <p>These IPTV prices are in US dollars. Two screens cost twice the single price minus 10%. Three screens cost three times the single price. The last column is the one-screen price spread over the term.</p>
        <Table caption="Total prices in US dollars" head={['Term', '1 screen', '2 screens', '3 screens', 'Per month, 1 screen']} rows={rows} />
        <h2>Which term suits you?</h2>
        <Table
          caption="Choosing a term"
          head={['Term', 'Suits you if', 'Watch out for']}
          rows={[
            ['3 months', 'You are leaving a contract and want a short first step', 'The highest price per month of the three'],
            ['6 months', 'You have tested it and want a lower monthly figure', 'Check the end date so you can choose again'],
            ['12 months', 'The telly is staying and you want the lowest monthly price', 'The biggest payment up front'],
          ]}
        />
      </Section>
      <Section narrow>
        <h2>Included in every plan</h2>
        <Checklist items={included} />
        <h2>No contract, in plain words</h2>
        <p>{rich('The [no-contract IPTV subscription](/) here has no 18 or 24 month agreement, no engineer and no box to send back. Not sure yet? Ask for a [free IPTV trial](/free-trial/) first, or read the [IPTV FAQ](/faq/) on terms and refunds. A fault we cannot fix falls under the [refund policy](/refund-policy/). Every plan includes the [IPTV features](/features/) listed above, and the IPTV prices on this page are for the service only: there is no box to hire or send back.')}</p>
      </Section>
      <CtaBand title="Not sure which screen count?" text="Count the screens that play at the same time on a normal evening. Tell us and we will suggest one." waText="Hello TellyStudio, I am choosing a plan. At home we watch on this many screens at once: " waLabel="Ask which plan fits" href="/setup/" hrefLabel="check your device" />
    </>
  );
}
