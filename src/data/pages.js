// Content pages rendered by app/[slug]/page.js through components/ContentPage.jsx.
// Block markup: see src/lib/rich.jsx ([label](/path/) links, [label](wa:key) WhatsApp links, **bold**).
const home = { label: 'Home', href: '/' };

export const faqItems = [
  { q: 'Is there a contract?', a: 'No. You pick a fixed term of 3, 6 or 12 months and pay for that term. There is no 18 or 24 month agreement, no engineer visit and no box to send back. The [IPTV prices](/pricing/) show every term side by side.' },
  { q: 'Do I need to buy a new box or a new telly?', a: 'Usually not. If your telly, stick, box, phone or computer can run a player app, it can run the service. The [devices page](/devices/) lists what the guides cover.' },
  { q: 'How long does setup take?', a: 'Allow about 5 minutes on a phone or computer and 10 to 15 minutes on a telly, stick or box. The wizard on the [IPTV setup hub](/setup/) gives the time for each device before you start.' },
  { q: 'How many screens does one plan cover?', a: 'The number you choose when you order: 1, 2 or 3 screens playing at the same time. Count the screens that play together, not the number of devices you own. Reselling to your own clients is a separate scheme: see the [reseller packs](/reseller/).' },
  { q: 'Can I try it before I pay?', a: 'Yes. Ask on WhatsApp for a free trial, say which device you have and test it on your own telly. The [IPTV free trial page](/free-trial/) has a short checklist for the test.' },
  { q: 'What if it does not work on my set?', a: 'Send us the device model and the step you reached. If a technical fault stays unresolved, the 5-day refund window applies. The [refund policy](/refund-policy/) says exactly what counts as a fault.' },
  { q: 'Which channels and films are included?', a: 'All plans share one lineup: 40,000+ live channels from every region, and 200,000+ films and series to start whenever you like. Picture is 4K or Full HD where the channel supplies it. The [IPTV channel lineup](/channels/) shows the groups.' },
  { q: 'Is it written TellyStudio or TellyStudio TV?', a: 'The name is TellyStudio. Some people type Telly Studio with a space or add TV on the end, and you still land in the right place. The web address is tellystudiotv.shop.' },
  { q: 'Can you tell me what the law says where I live?', a: 'No, we cannot advise on that. IPTV is a way of delivering television over the internet, and the rules about content differ from country to country. Check the position where you live, and read our [terms of service](/terms/) for what we expect from customers.' },
];

export const pages = {
  channels: {
    meta: 'channels',
    crumbs: [home, { label: 'Channels', href: '/channels/' }],
    h1: 'IPTV channels: what 40,000+ live channels means on a normal evening',
    lead: 'With TellyStudio you get 40,000+ IPTV channels from every region, plus 200,000+ films and series on demand and a TV guide. That is more than anyone watches, so this page shows how the lineup is grouped and how to find your own ten favourites in the player in a couple of minutes.',
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'Six groups of IPTV channels most homes use' },
          { t: 'p', x: 'Every player shows IPTV channels in groups. These are the six that most households end up living in. We name the kind of programme, not individual channels, because the lineup is large and changes.' },
          {
            t: 'cards', cols: 3, items: [
              { icon: 'ball', title: 'Sport', body: 'Football and other live sport from many countries, with kick-off times in the TV guide.' },
              { icon: 'film', title: 'Films and series', body: 'Linear film channels, plus the on-demand library of 200,000+ films and series you can start whenever you like.' },
              { icon: 'news', title: 'News and documentaries', body: 'National and international news in several languages, plus nature, history and science channels.' },
              { icon: 'kids', title: 'Children', body: 'Cartoon and learning channels, so the afternoon does not depend on one streaming app.' },
              { icon: 'note', title: 'Music and entertainment', body: 'Music channels, talent shows, reality, cooking and lifestyle.' },
              { icon: 'globe', title: 'Other countries', body: 'Channels from across USA, Canada and Europe and beyond, handy for family abroad or language practice.' },
            ],
          },
        ],
      },
      {
        alt: true,
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Find what you watch: a quick finder' },
          { t: 'p', x: 'Big lists feel overwhelming for about five minutes and then you settle on a handful. This table says where to look first, depending on what you watch.' },
          {
            t: 'table', caption: 'Where to look in the player', head: ['If you want', 'Look first in', 'Quickest route'],
            rows: [
              ['Tonight\'s match', 'Sport group', 'Open the TV guide, filter by sport, pick the kick-off time'],
              ['A film you have not seen', 'On-demand films', 'Use search in the VOD tab, then filter by genre'],
              ['The six o\'clock news', 'News group', 'Search the channel name, then add it to favourites'],
              ['Something for the children', 'Children group', 'Add three cartoon channels to a favourites list'],
              ['A series from the start', 'On-demand series', 'Open the title and choose season one, episode one'],
              ['Channels in another language', 'Country groups', 'Pick the country group, then sort A to Z'],
            ],
          },
          { t: 'h2', x: 'The on-demand library and the TV guide' },
          { t: 'p', x: 'The 200,000+ on-demand titles sit in their own tab, apart from the live IPTV channels. The TV guide (EPG) lines up what is on now and next. A guide that looks empty on day one is usually still downloading: see the [help page](/support/) for the quick fix.' },
          { t: 'note', x: 'Picture quality follows the source. Where a channel is broadcast in 4K you get 4K, and Full HD or HD where it is not. The [IPTV feature details](/features/) say more.' },
          { t: 'p', x: 'Streams that stall in the evening are covered in [what you need to watch IPTV at home](/blog/what-do-i-need-to-watch-iptv/), and the quickest way to see the groups yourself is a [free IPTV trial](/free-trial/).' },
        ],
      },
    ],
    cta: { title: 'See the lineup on your own telly', text: 'Ask for a free trial and look through the IPTV channels yourself before you pay anything.', waText: 'Hello TellyStudio, I would like to see the channel groups on a free trial. My device is: ', waLabel: 'Start a free trial', href: '/pricing/', hrefLabel: 'see the prices' },
  },

  features: {
    meta: 'features',
    crumbs: [home, { label: 'What you get', href: '/features/' }],
    h1: 'IPTV features in every plan, with nothing kept back for a dearer one',
    lead: 'All the IPTV features below come with every TellyStudio plan, whether you take 3, 6 or 12 months. Only the number of screens and the length change. This page says what each feature means in practice, including the login types you will meet during [setup](/setup/).',
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Which IPTV features come with every plan' },
          { t: 'p', x: 'Each of these IPTV features is the same on the 3, 6 and 12 month terms, and the table says where you will notice it.' },
          {
            t: 'table', caption: 'Included in every plan', head: ['Feature', 'In plain words', 'Where you notice it'],
            rows: [
              ['40,000+ live channels', 'The live lineup, grouped by type and country', 'The Live TV tab of your player'],
              ['200,000+ films and series', 'On-demand titles you start when you like', 'The VOD or Movies and Series tab'],
              ['4K and Full HD', 'The best quality the source provides', 'Picture on channels that are broadcast in 4K'],
              ['TV guide (EPG)', 'What is on now and next, by channel', 'The guide screen, and the now-and-next bar'],
              ['Xtream Codes and M3U', 'Two ways to log in a player app', 'The first screen of the player'],
              ['99.9% server uptime', 'Our servers are up almost all the time', 'Fewer evenings when the whole list is down'],
              ['24/7 WhatsApp support', 'A person answers at any hour', 'The green button on every page'],
              ['Free trial on request', 'A test on your own telly first', 'Ask on WhatsApp'],
              ['5-day refund window', 'Money back for a fault we cannot fix', 'The [refund policy](/refund-policy/)'],
            ],
          },
        ],
      },
      {
        alt: true,
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Xtream Codes or M3U: which login will you use?' },
          { t: 'p', x: 'We send you one of two kinds of login. Players that can use either will ask you to choose, so here is the difference.' },
          {
            t: 'table', caption: 'The two login types', head: ['', 'Xtream Codes', 'M3U link'],
            rows: [
              ['What you receive', 'Server address, username, password', 'One long web link'],
              ['TV guide', 'Built in, loads with the list', 'Often needs a separate guide address'],
              ['Typing effort', 'Three short fields', 'One long link to paste'],
              ['Best on', 'Firestick, Android TV, phones, Apple TV', 'Samsung and LG sets, VLC on a computer'],
            ],
          },
          { t: 'p', x: 'MAG boxes are the exception: they use a portal address tied to the box, so you send us the box\'s MAC address and we send the address back. The [MAG box guide](/setup/iptv-on-mag-box/) shows how. Apple TV and phones usually take Xtream Codes, because three short fields are easier to type with a phone keyboard than one long link.' },
          { t: 'h2', x: 'What is not on the list' },
          { t: 'p', x: 'No lock-in appears among the IPTV features because there is none, and neither does a free box, because you do not need one. The value is the service on a device you own.' },
        ],
      },
    ],
    cta: { title: 'Want to see it working first?', text: 'Every one of these IPTV features can be tested on a free trial, on your own device.', waText: 'Hello TellyStudio, I would like a free trial to check the features. My device is: ', waLabel: 'Ask for a free trial', href: '/pricing/', hrefLabel: 'compare the plans' },
  },

  devices: {
    meta: 'devices',
    crumbs: [home, { label: 'Devices', href: '/devices/' }],
    h1: 'IPTV devices: which telly, stick, box or phone will run it',
    lead: 'Most IPTV devices you already own will work: a Firestick, an Android TV set, a Samsung or LG telly, an Apple TV, a MAG box, a phone or a computer. This page lists each one with the login it uses, how long setup takes and the guide to follow, so you can check before you pay.',
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Which IPTV devices work, at a glance' },
          { t: 'p', x: 'Every one of these IPTV devices runs a player app, and the login type decides which app you pick.' },
          {
            t: 'table', caption: 'Devices, logins and setup time', head: ['Device', 'Login type', 'Usual time', 'Guide'],
            rows: [
              ['Firestick and Fire TV', 'Xtream Codes or M3U', '15 minutes', '[Firestick IPTV steps](/setup/iptv-on-firestick/)'],
              ['Android TV and Google TV', 'Xtream Codes or M3U', '10 minutes', '[Android TV IPTV steps](/setup/iptv-on-android-tv/)'],
              ['Samsung Smart TV', 'M3U or Xtream, by player', '10 minutes', '[Samsung TV IPTV steps](/setup/iptv-on-samsung-tv/)'],
              ['LG Smart TV (webOS)', 'M3U or Xtream, by player', '10 minutes', '[LG TV IPTV steps](/setup/iptv-on-lg-tv/)'],
              ['Apple TV', 'Xtream Codes or M3U', '10 minutes', '[Apple TV IPTV steps](/setup/iptv-on-apple-tv/)'],
              ['MAG box', 'Portal address for the box', '10 minutes', '[MAG box IPTV steps](/setup/iptv-on-mag-box/)'],
              ['iPhone and iPad', 'Xtream Codes or M3U', '5 minutes', '[iPhone IPTV steps](/setup/iptv-on-iphone/)'],
              ['Android phone and tablet', 'Xtream Codes or M3U', '5 minutes', '[Android phone IPTV steps](/setup/iptv-on-android-phone/)'],
              ['Windows PC', 'M3U in VLC, or Xtream', '5 minutes', '[Windows PC IPTV steps](/setup/iptv-on-windows-pc/)'],
              ['Mac', 'M3U in VLC, or Xtream', '5 minutes', '[Mac IPTV steps](/setup/iptv-on-mac/)'],
            ],
          },
        ],
      },
      {
        alt: true,
        narrow: true,
        blocks: [
          { t: 'h2', x: 'When your telly is too old' },
          { t: 'p', x: 'Smart TV players depend on the model year and the maker\'s store. If your Samsung or LG set has no player in its store, the set is the limit, not the subscription. A Fire TV Stick or an Android TV box plugged into the HDMI port fixes it and keeps the telly you like, because both count among the IPTV devices that run a player app. The [Firestick guide](/setup/iptv-on-firestick/) is the usual route, and the blog explains [IPTV without a set-top box](/blog/iptv-without-a-set-top-box/) completely.' },
          { t: 'h2', x: 'Screens, not devices' },
          { t: 'p', x: 'A plan covers 1, 2 or 3 screens playing at the same time. You can install on more devices than that, but only that many can play together. See the [plans for one to three screens](/pricing/) before you choose. If you are unsure whether the screens in your house will ever play at the same moment, count the busiest evening of the week: two children on tablets and a film on the main telly is three screens, even though five devices are installed.' },
        ],
      },
    ],
    cta: { title: 'Not sure about your model?', text: 'Send us the make and model and we will say whether it is one of the IPTV devices that work, and which route to take.', waText: 'Hello TellyStudio, will it work on this device? Make and model: ', waLabel: 'Check my device', href: '/setup/', hrefLabel: 'open the setup hub' },
  },

  'free-trial': {
    meta: 'freeTrial',
    crumbs: [home, { label: 'Free trial', href: '/free-trial/' }],
    h1: 'IPTV free trial: test it on your own telly before you pay',
    lead: 'An IPTV free trial from TellyStudio runs on the telly, stick or phone you already own, so you learn how it behaves in your own house. Ask on WhatsApp, say which device you have and follow the five checks below. Keep your current TV package running until you are sure.',
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'How to ask for your IPTV free trial' },
          { t: 'ol', items: [
            'Press the WhatsApp button and say which device you will use. The message is already written for you.',
            'We send a trial login. Follow the [IPTV setup steps](/setup/) for that device.',
            'Run the five checks below on an ordinary evening.',
            'Decide. If you like it, pick a term on the [IPTV price list](/pricing/).',
          ] },
          { t: 'h2', x: 'Five checks that tell you something' },
          { t: 'check', items: [
            '**Setup time.** Did the guide for your device take about as long as it said?',
            '**A live channel for ten minutes.** Does it hold, with sound and picture together?',
            '**Peak evening.** Try again between 7 and 10 pm, when your house and street are busiest.',
            '**One film from the on-demand tab.** Start it, skip ahead and see whether it responds.',
            '**The TV guide.** Does it show later today and tomorrow for channels you care about?',
          ] },
        ],
      },
      {
        alt: true,
        narrow: true,
        blocks: [
          { t: 'h2', x: 'If you are leaving a contract' },
          { t: 'p', x: 'Do not cancel yet. Test for a few evenings while your old package is still running, then check your notice period and any early exit charge. The blog post on [how to leave a TV contract](/blog/how-to-leave-a-tv-contract/) walks through the order of things.' },
          { t: 'h2', x: 'What to look at during the trial' },
          { t: 'p', x: 'During your IPTV free trial, open the groups of [IPTV channels](/channels/) in the player and look for your ten favourites. The [IPTV features page](/features/) explains the guide and the two login types you will meet.' },
          { t: 'h2', x: 'What the trial does not do' },
          { t: 'p', x: 'A trial shows you the service on your equipment. It cannot make a very old telly run a new player. If a step fails, tell us where and see the [help page](/support/) first.' },
        ],
      },
    ],
    cta: { title: 'Ready to try it on your telly?', text: 'One message with your device in it, and we will send the login for your IPTV free trial.', waText: 'Hello TellyStudio, I would like a free trial on the telly I already own. The device is: ', waLabel: 'Ask for a free trial' },
  },

  reseller: {
    meta: 'reseller',
    crumbs: [home, { label: 'Reseller', href: '/reseller/' }],
    h1: 'IPTV reseller credits: how the packs work and what to ask first',
    lead: 'The TellyStudio IPTV reseller scheme sells credit packs from 120 to 600 credits, priced from $399 to $1,999. One credit covers one month of one client connection. This page explains the arithmetic and the questions worth asking before you buy a pack.',
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'IPTV reseller credits, counted' },
          { t: 'p', x: 'A credit is one month on one connection. Multiply clients by months to see what you would use. The figures below are plain arithmetic, not promises about what you will sell.' },
          {
            t: 'table', caption: 'Credits needed for some example client lists', head: ['Clients', 'Months each', 'Credits used'],
            rows: [['10', '3', '30'], ['20', '6', '120'], ['25', '12', '300'], ['50', '12', '600']],
          },
          { t: 'h2', x: 'Questions to ask before you buy' },
          { t: 'check', items: [
            'Which pack suits the number of clients I have today?',
            'How do I hand each client their login and the right setup guide?',
            'What happens when a client has a fault: who do they contact?',
            'Can I see the service myself first on a [free trial](/free-trial/)?',
          ] },
        ],
      },
      {
        alt: true,
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Why your clients need the guides' },
          { t: 'p', x: 'Most IPTV reseller support requests are setup questions. Our [device guides](/setup/) name every menu, so you can point a client at a page instead of explaining the same steps by message.' },
          { t: 'p', x: 'Ask for the pack list on WhatsApp and we will answer with the credits, the prices and how handover works. For plain retail prices, see the [price list](/pricing/). If you are weighing up an IPTV reseller scheme, test the service yourself first.' },
        ],
      },
    ],
    cta: { title: 'Want the pack list?', text: 'Message us and say roughly how many clients you expect.', waText: 'Hello TellyStudio, please send me the reseller credit packages and how they work: ', waLabel: 'Ask for the packs', href: '/faq/', hrefLabel: 'read the questions' },
  },

  support: {
    meta: 'support',
    crumbs: [home, { label: 'Help', href: '/support/' }],
    h1: 'IPTV not working? Start with what you can see on the telly',
    lead: 'IPTV not working nearly always comes down to one cause from a short list, and most fixes take a minute. Find what you see in the table, try the fix, and if it still fails send us the device and the step. Help is on WhatsApp, 24/7.',
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'IPTV not working: symptom, cause and fix' },
          {
            t: 'table', caption: 'Common faults', head: ['What you see', 'Most likely cause', 'What to do'],
            rows: [
              ['Black screen, sound plays', 'The player is decoding badly', 'Switch the player to hardware decoding in its settings, then restart it'],
              ['Login failed or invalid details', 'A typo or an added space', 'Retype the address and username by hand, check the password capitals'],
              ['Channels load, list is empty', 'Wrong tab or not refreshed', 'Open Live TV, refresh the playlist from settings'],
              ['Stalls in the evening only', 'Busy home network or street', 'Use a cable on the telly, then read the [home network checklist](/blog/what-do-i-need-to-watch-iptv/)'],
              ['Only some channels play', 'The player has just started', 'Wait two minutes, restart the app and try again'],
              ['Picture, no sound', 'Audio track or output setting', 'Change the audio track in the player, then check the telly\'s sound output'],
              ['TV guide is blank', 'Still downloading', 'Wait for the first download, then refresh the guide once'],
              ['The app closes at start', 'A damaged cache', 'Clear the app cache and data, then open it again'],
              ['It worked yesterday, not today', 'A reset device or a changed Wi-Fi', 'Check the network first, then re-enter the login'],
            ],
          },
        ],
      },
      {
        alt: true,
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What to send us' },
          { t: 'p', x: 'A message that says only "IPTV not working" makes us ask questions first. Send these details instead and we can usually answer straight away.' },
          { t: 'check', items: [
            'The device and model, for example Fire TV Stick 4K or Samsung 2022',
            'The player app you are using',
            'The step you reached in the [IPTV setup guide](/setup/)',
            'What you see on screen, ideally as a photo of the telly',
            'The time it happened, and whether it was the evening peak',
          ] },
          { t: 'h2', x: 'When a refund applies' },
          { t: 'p', x: 'If IPTV not working turns out to be a technical fault that stays unresolved after we have worked through it with you, the 5-day refund window applies. The [refund policy](/refund-policy/) lists what counts as a technical fault and what does not.' },
        ],
      },
    ],
    cta: { title: 'Still stuck?', text: 'If IPTV is still not working, send us the device and the step. A person answers, at any hour.', waText: 'Hello TellyStudio, I am stuck on a setup step. The device is: ', waLabel: 'Get help on WhatsApp', href: '/contact/', hrefLabel: 'other ways to reach us' },
  },

  faq: {
    meta: 'faq',
    faq: true,
    crumbs: [home, { label: 'Questions', href: '/faq/' }],
    h1: 'IPTV FAQ for people leaving a contract',
    lead: 'This IPTV FAQ covers what people ask before they leave a TV contract: whether there is one, which devices work, how many screens a plan covers and how a trial or a refund works. If your question is missing, WhatsApp is the quickest way to get an answer.',
    sections: [{ narrow: true, blocks: [{ t: 'h2', x: 'Our IPTV FAQ: the questions we hear most' }, { t: 'p', x: 'This IPTV FAQ starts with contracts and boxes, then covers setup time, screens, trials, refunds and the lineup.' }, { t: 'faq', items: faqItems }] }],
    cta: { title: 'A question that is not here?', text: 'If this IPTV FAQ misses it, ask on WhatsApp. Most answers take a minute.', waText: 'Hello TellyStudio, I have a question before I order: ', waLabel: 'Ask your question', href: '/pricing/', hrefLabel: 'see the prices' },
  },

  about: {
    meta: 'about',
    crumbs: [home, { label: 'About', href: '/about/' }],
    h1: 'About TellyStudio and the people who answer your messages',
    lead: 'TellyStudio sells IPTV subscriptions for the telly you already own, with no contract and a fixed term of 3, 6 or 12 months. The support team writes the guides and answers WhatsApp. This page says what we sell, what we do not and how to reach us.',
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What we sell' },
          { t: 'p', x: 'One thing: an [IPTV subscription](/) with access to 40,000+ live channels and 200,000+ films and series, in 4K and Full HD where the source allows, for 1, 2 or 3 screens at once. You watch through a player app on your own device. Plans and fixed terms are on the [IPTV price list](/pricing/).' },
          { t: 'h2', x: 'What we do not do' },
          { t: 'ul', items: [
            'We do not tie you to a long contract or send an engineer to your house.',
            'We do not post ratings, review counts or customer numbers we cannot show.',
            'We do not advise on the law in your country. Our [terms of service](/terms/) set out what we expect of customers.',
          ] },
          { t: 'h2', x: 'How the name is written' },
          { t: 'p', x: 'The name is TellyStudio, one word with two capitals. Some people type Telly Studio with a space, or add TV or IPTV on the end. Any of them gets you to this site, at tellystudiotv.shop.' },
          { t: 'h2', x: 'Who writes the guides' },
          { t: 'p', x: 'The support team, from questions customers actually asked. Every article carries a published date and an updated date, and we change the update date only when the content changes. Read the [blog](/blog/), look at the [reseller credit packs](/reseller/) if you sell to others, or send a message through the [contact page](/contact/). Copyright concerns go through the [DMCA page](/dmca/).' },
        ],
      },
    ],
    cta: { title: 'Say hello', text: 'The quickest way to meet the team is a message about your device.', waText: 'Hello TellyStudio, I have a question: ', waLabel: 'Message the team' },
  },

  contact: {
    meta: 'contact',
    crumbs: [home, { label: 'Contact', href: '/contact/' }],
    h1: 'Contact TellyStudio on WhatsApp, day or night',
    lead: 'WhatsApp is how we talk to customers: it is quick, you can send a photo of the screen and we keep the thread. Pick the message that fits, add your device and send. The button opens a chat with the text already written.',
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Pick the message that fits' },
          { t: 'cards', cols: 3, items: [
            { icon: 'tv', title: 'I need setup help', body: '[Send the device and the step you reached](wa:help). A photo of the screen helps.' },
            { icon: 'film', title: 'I want to try it first', body: '[Ask for a free trial](wa:trial) and tell us which device you will use.' },
            { icon: 'note', title: 'I am leaving a contract', body: '[Tell us your device](wa:switching) and we will help you test before you cancel anything.' },
          ] },
          { t: 'h2', x: 'Before you write' },
          { t: 'p', x: 'If [IPTV is still not working](/support/), the fix table solves most faults in a minute, and the [FAQ](/faq/) answers the billing questions. Selling to your own clients? Read about the [reseller credit packs](/reseller/). Our [privacy policy](/privacy-policy/) says what we keep from your messages. We never show a phone number on this site, so the buttons are the way in.' },
        ],
      },
    ],
    cta: { title: 'Prefer to look at plans first?', text: 'The price list shows every term and screen count on one page.', waText: 'Hello TellyStudio, I have a question before I order: ', waLabel: 'Ask a question', href: '/pricing/', hrefLabel: 'view the prices' },
  },

  terms: {
    meta: 'terms',
    crumbs: [home, { label: 'Terms of service', href: '/terms/' }],
    h1: 'Terms of service',
    lead: 'These terms describe what a TellyStudio subscription covers and what we ask of customers. By ordering, you accept them.',
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'The service' },
          { t: 'p', x: 'A subscription gives you a login to a live channel and on-demand service, for the term and the number of screens you chose, to be used through a player app on your own devices. Channel and title availability can change over time.' },
          { t: 'h2', x: 'Screens and sharing' },
          { t: 'p', x: 'Your plan allows 1, 2 or 3 screens to play at the same time. Logins are for your household. Reselling or publishing a login outside the reseller scheme can lead to its removal.' },
          { t: 'h2', x: 'Terms and billing' },
          { t: 'p', x: 'Plans run for a fixed term of 3, 6 or 12 months at the price shown when you order. We confirm the order and take payment by the method we agree with you on WhatsApp.' },
          { t: 'h2', x: 'Acceptable use' },
          { t: 'p', x: 'You agree to use the service lawfully in your country, not to attack or overload our servers, and not to use it to infringe anyone\'s rights. You are responsible for checking the rules that apply where you live.' },
          { t: 'h2', x: 'Support and refunds' },
          { t: 'p', x: 'Support is on WhatsApp, 24/7. A 5-day refund window applies to technical faults we cannot fix, as set out in the [refund policy](/refund-policy/).' },
          { t: 'h2', x: 'Ending the arrangement' },
          { t: 'p', x: 'You can stop at the end of your term. We may suspend a login that breaks these terms. We may update the terms, and the updated date at the foot of each version applies from the day it is published.' },
          { t: 'h2', x: 'Contact' },
          { t: 'p', x: 'Questions about these terms: use the [contact page](/contact/).' },
        ],
      },
    ],
  },

  'privacy-policy': {
    meta: 'privacy',
    crumbs: [home, { label: 'Privacy policy', href: '/privacy-policy/' }],
    h1: 'Privacy policy',
    lead: 'We hold very little about you. This page says what, why and how to ask us to delete it.',
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What we collect' },
          { t: 'ul', items: [
            'The WhatsApp number you message us from, and the messages and photos you send.',
            'Order details: the plan, the term, the number of screens and the login we issued.',
            'Basic technical data when you visit this site, as any web host records it.',
          ] },
          { t: 'h2', x: 'Why we use it' },
          { t: 'p', x: 'To answer you, set up and support your subscription, handle refunds and keep records of orders. We do not sell your data and we do not use it for advertising.' },
          { t: 'h2', x: 'How long we keep it' },
          { t: 'p', x: 'For as long as we need it to support your subscription and to keep our order records. Ask us to delete a conversation and we will, apart from records we must keep.' },
          { t: 'h2', x: 'Cookies' },
          { t: 'p', x: 'This site uses no advertising or tracking cookies. One small browser setting remembers that you closed the help tip, and it expires when you close the tab.' },
          { t: 'h2', x: 'Your choices' },
          { t: 'p', x: 'You may ask what we hold about you, ask us to correct it or ask us to delete it. Message us through the [contact page](/contact/).' },
        ],
      },
    ],
  },

  'refund-policy': {
    meta: 'refund',
    crumbs: [home, { label: 'Refund policy', href: '/refund-policy/' }],
    h1: 'Refund policy: the 5-day fault window',
    lead: 'If a technical fault with the service stays unresolved after we have worked on it with you, you can claim a refund within 5 days. This page says what counts and how to claim.',
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What counts as a technical fault' },
          { t: 'ul', items: [
            'The service does not play on a supported device after the setup steps and our help.',
            'A fault on our side that we cannot fix within the window.',
          ] },
          { t: 'h2', x: 'What does not count' },
          { t: 'ul', items: [
            'A change of mind after the service has worked as described.',
            'A device that cannot run any player app. A [free trial](/free-trial/) is the way to check before you order.',
            'A home network that is too slow for the picture quality you chose.',
          ] },
          { t: 'h2', x: 'How to claim' },
          { t: 'p', x: 'Message us on WhatsApp within 5 days of the start of your subscription, with the device, the player and what happens. We work through the fixes on the [help page](/support/) with you first. If the fault remains, we refund the plan.' },
        ],
      },
    ],
  },

  dmca: {
    meta: 'dmca',
    crumbs: [home, { label: 'DMCA', href: '/dmca/' }],
    h1: 'DMCA and copyright notices',
    lead: 'If you believe content or a link on this site infringes your copyright, send us a notice and we will look at it promptly.',
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What to include' },
          { t: 'ul', items: [
            'Your name and a way to contact you.',
            'The work you say has been infringed.',
            'The exact page on this site you are complaining about.',
            'A note confirming that you are acting in good faith and that what you wrote is correct.',
          ] },
          { t: 'h2', x: 'Where to send it' },
          { t: 'p', x: 'Message us on WhatsApp through the [contact page](/contact/) and put DMCA at the start of the message. We reply, and where a notice is valid we remove or disable the material.' },
          { t: 'h2', x: 'Repeat infringers' },
          { t: 'p', x: 'We may end the service of a customer who is shown to infringe repeatedly. Our general conditions are in the [terms of service](/terms/).' },
        ],
      },
    ],
  },
};
