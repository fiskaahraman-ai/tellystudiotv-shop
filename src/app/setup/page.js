import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import Wizard from '@/components/Wizard';
import { PageHead, Section, SectionHead, CtaBand } from '@/components/Shell';
import { Checklist } from '@/components/Blocks';
import { guides } from '@/data/guides';
import { meta } from '@/data/meta';
import { deviceIcon, IconArrow } from '@/components/Icons';
import { rich } from '@/lib/rich';
import { buildMetadata, organization, website, webpage, breadcrumb, graph } from '@/lib/seo';

export const metadata = buildMetadata(meta.setup);

const crumbs = [{ label: 'Home', href: '/' }, { label: 'Setup', href: '/setup/' }];
const label = {
  firestick: 'IPTV on Firestick', 'android-tv': 'IPTV on Android TV', 'samsung-tv': 'IPTV on Samsung TV', 'lg-tv': 'IPTV on LG TV', 'apple-tv': 'IPTV on Apple TV',
  'mag-box': 'IPTV on MAG box', iphone: 'IPTV on iPhone', 'android-phone': 'IPTV on Android phone', 'windows-pc': 'IPTV on Windows PC', mac: 'IPTV on Mac',
};

export default function SetupHub() {
  const data = graph(organization(), website(), webpage({ path: '/setup/', title: meta.setup.title, description: meta.setup.description }, 'CollectionPage'), breadcrumb(crumbs));
  return (
    <>
      <JsonLd data={data} />
      <PageHead
        crumbs={crumbs}
        h1="IPTV setup in three steps: start with what is under your telly"
        lead="A good IPTV setup begins with the device, because the app and the login change from one to the next. Pick yours below to see the three steps, the kind of login and the usual time, then open the full guide for the menu names."
      />
      <Section>
        <SectionHead kicker="Setup wizard" title="What is under your telly?" intro="Choose a device and the three steps appear. Each answer links to the full guide and to a WhatsApp message with your device already typed in." />
        <Wizard full idPrefix="hub" />
      </Section>
      <Section alt>
        <SectionHead title="All ten IPTV setup guides" intro="Every IPTV setup guide names the menus, lists what to have ready and ends with a table of fixes." />
        <div className="tt-guide-grid">
          {guides.map((g) => {
            const Icon = deviceIcon[g.key];
            return (
              <Link key={g.key} href={`/setup/iptv-on-${g.key}/`} className="tt-guide-card">
                <Icon width={26} height={26} />
                <span className="tt-guide-name">{label[g.key]}</span>
                <span className="tt-guide-time">About {g.minutes} minutes</span>
                <IconArrow width={18} height={18} />
              </Link>
            );
          })}
        </div>
      </Section>
      <Section narrow>
        <h2>Before you start any guide</h2>
        <Checklist items={[
          'Your login from us: three fields or one link. Not received it? [Ask on WhatsApp](wa:trial).',
          'A connection that holds in the evening. Check [what you need to watch IPTV](/blog/what-do-i-need-to-watch-iptv/) in five minutes.',
          'The device switched on, on your network, with a little free storage.',
          'A phone close by, to copy the login from and to message us if a step fails.',
        ]} />
        <p>{rich('Not sure your telly can take an app at all? The [IPTV devices](/devices/) page lists what works, and the [blog](/blog/) explains [IPTV without the set-top box](/blog/iptv-without-a-set-top-box/).')}</p>
      </Section>
      <CtaBand title="Name the device, we name the steps" text="If yours is not on the list, tell us the make and model and we will say how the IPTV setup goes on it." waText="Hello TellyStudio, my device is not on the list. Make and model: " waLabel="Ask about my device" href="/pricing/" hrefLabel="see the prices" />
    </>
  );
}
