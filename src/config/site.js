// Central site facts. Only confirmed facts live here (playbook section 4).
export const site = {
  name: 'TellyStudio',
  url: 'https://www.tellystudiotv.shop',
  domain: 'tellystudiotv.shop',
  alternateNames: ['TellyStudio TV', 'Telly Studio', 'TellyStudio IPTV', 'Tellystudio'],
  tagline: 'IPTV for the telly you already own',
  whatsapp: '212753936672', // used only inside wa.me links, never shown as text
  published: '2026-12-20',
  updated: '2026-12-20',
  facts: {
    channels: '40,000+',
    vod: '200,000+',
    uptime: '99.9%',
    refundDays: 5,
    lowestMonthly: '$5.75',
    regions: 'USA, Canada and Europe',
  },
};

export const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const wa = {
  trial: 'Hello TellyStudio, I would like a free trial on the telly I already own. The device is: ',
  help: 'Hello TellyStudio, I am stuck on a setup step. The device is: ',
  general: 'Hello TellyStudio, I have a question before I order: ',
  reseller: 'Hello TellyStudio, please send me the reseller credit packages and how they work: ',
  switching: 'Hello TellyStudio, I am leaving a TV contract and want to test first. My device is: ',
};

export const nav = {
  main: [
    { href: '/pricing/', label: 'Prices' },
    { href: '/setup/', label: 'Setup' },
    { href: '/channels/', label: 'Channels' },
    { href: '/features/', label: 'What you get' },
    { href: '/support/', label: 'Help' },
    { href: '/reseller/', label: 'Reseller' },
  ],
  more: [
    { href: '/devices/', label: 'Devices' },
    { href: '/free-trial/', label: 'Free trial' },
    { href: '/faq/', label: 'Questions' },
    { href: '/blog/', label: 'Blog' },
    { href: '/about/', label: 'About' },
    { href: '/contact/', label: 'Contact' },
  ],
  policies: [
    { href: '/terms/', label: 'Terms of service' },
    { href: '/privacy-policy/', label: 'Privacy policy' },
    { href: '/refund-policy/', label: 'Refund policy' },
    { href: '/dmca/', label: 'DMCA' },
  ],
};
