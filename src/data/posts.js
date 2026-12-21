// Exactly three blog articles. Blocks use the markup of src/lib/rich.jsx.
export const posts = [
  {
    slug: 'how-to-leave-a-tv-contract',
    title: 'How to Leave a TV Contract Without a Gap — TellyStudio',
    h1: 'How to leave a TV contract without losing a single evening',
    description: 'TellyStudio on how to leave a TV contract in the right order: find the end date, price the exit, test a replacement while it runs, then give notice.',
    published: '2026-12-20',
    updated: '2026-12-21',
    keyword: 'how to leave a tv contract',
    cta: 'Follow the contract timeline',
    teaser: 'The order that matters: end date, exit cost, a test run on your own telly, then notice. With a week-by-week timeline.',
    lead: 'How to leave a TV contract cleanly? Do four things in order: find the end date and the notice period, work out what leaving early would cost, test your replacement while the contract is still running, and only then give notice. Most people get stuck because they do the last step first and find a gap in their evenings.',
    blocks: [
      { t: 'h2', x: 'How to leave a TV contract: the short version' },
      { t: 'p', x: 'A TV contract is a promise to pay for a minimum number of months. Leaving is simple once you know three dates: when the minimum term ends, how much notice you must give, and when your equipment has to go back. Everything else is timing.' },
      { t: 'p', x: 'This guide on how to leave a TV contract uses plain steps you can follow with your own paperwork in front of you. It is not advice on the law, and your own contract wording always wins over anything written here.' },

      { t: 'h2', x: 'Step 1: find the three dates' },
      { t: 'p', x: 'Look in the welcome email or letter you received when you signed up, then in the account page of your provider. You are searching for the words minimum term, contract end date and notice period.' },
      {
        t: 'table', caption: 'What to find, and where it usually hides', head: ['What you need', 'Where to look', 'Why it matters'],
        rows: [
          ['Minimum term end date', 'Welcome email, account page, annual statement', 'Leaving before it can trigger an exit charge'],
          ['Notice period', 'Terms and conditions, account page', 'Notice given too late can roll your contract on'],
          ['Early exit charge', 'Terms, or ask the provider in writing', 'Decides whether to wait or to pay and go'],
          ['What is bundled', 'Your bill, line by line', 'TV is often sold with broadband or a phone line'],
          ['Equipment to return', 'The delivery note, the account page', 'Unreturned boxes and remotes are often charged for'],
        ],
      },
      { t: 'p', x: 'Write the three dates in your phone calendar the moment you find them, with a reminder two weeks before the notice deadline.' },

      { t: 'h2', x: 'Step 2: price the exit' },
      { t: 'p', x: 'Two questions decide whether you wait or go now. How many months are left, and what does leaving early cost? If the exit charge is more than the months remaining would cost, waiting is cheaper. If it is less, going now can save money. Ask in writing, so the answer is on record.' },
      { t: 'p', x: 'Check the bundle too. If your TV comes with your broadband, you may only be leaving the TV part, and you still need a working internet line. IPTV runs over your broadband, so keep it.' },
      { t: 'note', x: 'Do not cancel your broadband by accident. IPTV needs it. If TV and broadband sit in one bundle, ask for the broadband on its own terms before you give notice.' },

      { t: 'h2', x: 'Three UK rules worth knowing before you ask' },
      { t: 'p', x: 'These come from Ofcom and Citizens Advice, and they cover pay-TV as well as phone and broadband. Your own contract still decides the detail.' },
      { t: 'h3', x: 'Your provider has to warn you before the term ends' },
      { t: 'p', x: 'Since 15 February 2020, Ofcom\'s rules have required phone, broadband and pay-TV providers to contact you between 10 and 40 days before your minimum term ends. The message must give the end date and any notice period, and tell you what you could save on a new deal. With a 30-day notice period the warning can arrive only 10 days before the end, so do not wait for it. Use the dates you found in step 1. Ofcom explains the rule on its [end-of-contract notifications page](https://www.ofcom.org.uk/phones-and-broadband/service-quality/companies-must-tell-customers-about-their-best-deals/).' },
      { t: 'h3', x: 'Fourteen days to change your mind' },
      { t: 'p', x: 'If you signed up online or by phone less than 14 days ago, Citizens Advice says you can cancel for free, although you usually pay for anything you have already used. Signed up in a shop? There is no 14-day right, but it is still worth asking.' },
      { t: 'h3', x: 'Price rises and exit fees' },
      { t: 'p', x: 'If your terms do not allow yearly increases, the provider must give 30 days\' notice of a rise, and you can cancel in that window without a fee. That does not apply if you were told at the start that the price would go up, or if your terms say it can rise every year. Outside these cases you will probably pay to leave early, but you can ask the provider to waive the fee, especially after poor service. The full list is on the [Citizens Advice cancelling guide](https://www.citizensadvice.org.uk/consumer/phone-internet-downloads-or-tv/cancelling-a-phone-tv-internet-or-mobile-contract/).' },

      { t: 'h2', x: 'Step 3: test the replacement while the old contract runs' },
      { t: 'p', x: 'This is the step people skip. You are paying for the old service anyway until the end date, so use the overlap to try the new one on your own telly. A [free trial](/free-trial/) costs nothing to ask for and shows you whether your device, your Wi-Fi and your evenings suit it.' },
      { t: 'p', x: 'Make a list before you test: the ten channels you really watch, the three things you watch on demand, and the one thing you would hate to lose. Check each one on the trial. If something on the list is missing, you have found out while you can still stay.' },
      { t: 'check', items: [
        'Write down your ten most-watched channels and look for each one.',
        'Set up your device with the [device guide](/setup/) and note how long it took.',
        'Watch a live channel for ten minutes on a busy evening.',
        'Start one on-demand film and skip around in it.',
        'Look at tomorrow in the TV guide for your favourites.',
      ] },

      { t: 'h2', x: 'Step 4: pick the day to give notice' },
      { t: 'p', x: 'Count back from the end date by the length of the notice period, then add a few days of slack. Notice given on the last possible day leaves no room for a mistake in how you send it.' },
      {
        t: 'table', caption: 'A timeline that leaves room', head: ['When', 'What to do'],
        rows: [
          ['Weeks 8 to 6 before the end date', 'Find the dates, ask about the exit charge, ask for a free trial'],
          ['Weeks 6 to 4', 'Test on your own telly, on a busy evening as well as a quiet one'],
          ['Week 4', 'Decide, then pick a [plan term](/pricing/) that suits you'],
          ['Notice deadline minus 3 days', 'Send notice in the way the contract says, and keep a copy'],
          ['End date', 'The old service stops, the new one is already running'],
          ['Within the return window', 'Send back the equipment and keep proof of postage'],
        ],
      },

      { t: 'h2', x: 'Step 5: send the box back properly' },
      { t: 'p', x: 'Return what the provider asks for: the box, the remote, power supplies and any smart card. Photograph everything before you pack it, use a tracked service and keep the receipt until your final bill arrives with no equipment charge on it.' },

      { t: 'h2', x: 'What you give up, honestly' },
      { t: 'p', x: 'Leaving a provider means leaving its lineup. Some programmes are exclusive to one provider, and an app or on-demand service bundled with your package may not come with you. That is why the ten-channels list matters. If something essential would be missing, you can stay, or you can keep one small subscription for that one thing and still drop the rest.' },
      { t: 'p', x: 'The other loss is the engineer. If your cable or dish breaks, someone used to come out. With IPTV there is no dish or cable run into the house, so faults are nearly always a device, a Wi-Fi or a login problem, and the [help page](/support/) goes through them by symptom.' },

      { t: 'h2', x: 'What the new setup looks like' },
      { t: 'p', x: 'You keep the telly you have. A player app goes on it or on a Fire TV Stick plugged into it, you type in a login, and the lists load. Ten minutes on most devices. Terms are fixed at 3, 6 or 12 months, and there is no 18 or 24 month agreement.' },

      { t: 'h2', x: 'Questions people ask at this point' },
      {
        t: 'faq', items: [
          { q: 'Do I pay for both during the test?', a: 'You keep paying the old provider until the contract ends. The trial itself is free to request, so the overlap costs you only your time.' },
          { q: 'Can I keep my broadband?', a: 'Yes, and you must. IPTV streams over your internet line. Ask your provider what the broadband costs on its own before you end a bundle.' },
          { q: 'What if I miss the notice date?', a: 'Many contracts roll on for another period. Ask the provider what happens in writing and set the reminder two weeks ahead to avoid it.' },
          { q: 'Is there a plan with no minimum term at all?', a: 'The shortest term we sell is 3 months, at $35 for one screen. After the term ends you are free to stop. See the [price list](/pricing/).' },
        ],
      },
      { t: 'p', x: 'That is how to leave a TV contract without a gap: the dates first, a test run second and notice last.' },
    ],
  },

  {
    slug: 'what-do-i-need-to-watch-iptv',
    title: 'What Do I Need to Watch IPTV? A Home Audit — TellyStudio',
    h1: 'What do I need to watch IPTV at home? Check it in five minutes',
    description: 'TellyStudio answers what do I need to watch IPTV with a five-minute home audit: speed per screen, a device, a player app and a login, plus a planning table.',
    published: '2026-12-20',
    updated: '2026-12-21',
    keyword: 'what do i need to watch iptv',
    cta: 'Run the home audit yourself',
    teaser: 'A five-minute audit of your line, your device and your Wi-Fi, with a speed-per-screen table to plan from.',
    lead: 'What do I need to watch IPTV? Four things: an internet connection that is fast enough for the screens you will run, a device that can install a player app, the app itself and the login your provider sends. You do not need a dish, an aerial or an engineer. This audit shows how to check each one in about five minutes.',
    blocks: [
      { t: 'h2', x: 'What do I need to watch IPTV? The four things, in order' },
      { t: 'p', x: 'Start with the internet, because it is the one thing you cannot fix with an app. Then check the device, then the app and the login. If all four are in place, setup is the easy part.' },

      { t: 'h2', x: '1. Your internet line' },
      { t: 'p', x: 'Video needs a steady stream of data. The faster the picture quality, the more it needs. These are common planning figures, not guarantees, because real streams vary by channel and moment.' },
      {
        t: 'table', caption: 'Planning figures per screen', head: ['Picture', 'Download to plan for, per screen', 'Typical use'],
        rows: [
          ['Standard definition', 'about 3 Mbps', 'Older channels, a phone on the move'],
          ['HD', 'about 8 Mbps', 'Most live channels on most evenings'],
          ['Full HD', 'about 12 Mbps', 'Sport and films on a large telly'],
          ['4K', 'about 25 Mbps', 'Channels and films broadcast in 4K'],
        ],
      },
      { t: 'p', x: 'Multiply by the screens that play at once. Two telly screens in Full HD and a phone in HD need around 32 Mbps for video alone, before anyone else in the house is online. If the sum is more than what your line delivers in the evening, drop the picture quality or the screens, or upgrade the line.' },
      { t: 'h3', x: 'How to measure your real speed' },
      { t: 'ol', items: [
        'Connect a laptop or phone to your home Wi-Fi in the room where the telly is.',
        'Run a speed test between 7 and 10 pm, not at lunchtime. Evening is when lines are busiest.',
        'Write down the download figure and run it twice more, a few minutes apart.',
        'Compare the lowest figure with your planning sum from the table.',
      ] },

      { t: 'h2', x: '2. A device that runs a player app' },
      { t: 'p', x: 'Almost any modern screen will do: a Fire TV Stick, an Android TV set or box, a recent Samsung or LG telly, an Apple TV, a phone, a tablet or a computer. The [devices page](/devices/) lists each one with its login type. If your telly is old, a stick in the HDMI port solves it for a modest price, and the [Firestick guide](/setup/iptv-on-firestick/) is the usual route.' },

      { t: 'h2', x: '3. A player app' },
      { t: 'p', x: 'A player is the program that shows the channels. It does not contain any; it loads them from the login. Choose one that lists Xtream Codes or M3U support in its store description. Each guide on the [setup hub](/setup/) says where to find it on that device.' },

      { t: 'h2', x: '4. The login' },
      { t: 'p', x: 'The login is what turns the empty player into a channel list. It arrives as either three short fields (server address, username and password) or one long web link. Keep it in a message you can copy from, because typing a long link on a remote control is where most mistakes happen.' },

      { t: 'h2', x: 'The Wi-Fi question' },
      { t: 'p', x: 'Wi-Fi is the weak link more often than the line is. A telly at the far end of the house can get half the speed your phone gets next to the router. A network cable gives the most stable result, and if the cable cannot reach, move the router or add an access point closer to the telly.' },
      {
        t: 'table', caption: 'Wi-Fi or cable, by situation', head: ['Situation', 'Better choice', 'Why'],
        rows: [
          ['Telly near the router', 'Wi-Fi is fine', 'Short distance, little loss'],
          ['Telly two rooms away, brick walls', 'Cable if you can', 'Walls cut the signal a lot'],
          ['Several people streaming at once', 'Cable for the main telly', 'Keeps the big screen off the busy Wi-Fi'],
          ['4K on a large telly', 'Cable', 'Needs the steadiest stream'],
        ],
      },

      { t: 'h2', x: 'What you do not need' },
      { t: 'ul', items: [
        'A satellite dish, an aerial or a cable run into the house.',
        'An engineer visit. Setup is done on the device in your hands.',
        'A second box from us. The device you own is the box.',
        'A long contract. Terms are 3, 6 or 12 months, set out on the [price list](/pricing/).',
      ] },

      { t: 'h2', x: 'Your five-minute audit' },
      { t: 'check', items: [
        'Evening speed measured, with the lowest of three tests noted.',
        'Screens that play at once counted, and the sum compared with the speed.',
        'Device chosen from the compatibility table.',
        'Player app found on that device\'s store.',
        'Login copied to a message you can paste from.',
      ] },
      { t: 'p', x: 'If every line is ticked, ask for a [free trial](/free-trial/) and follow the guide for your device. If one is not, you now know which one to fix, and the fix is usually small.' },

      { t: 'h2', x: 'Quick answers' },
      {
        t: 'faq', items: [
          { q: 'Do I need a VPN?', a: 'No. Nothing in the setup steps requires one.' },
          { q: 'What do I need to watch IPTV on a second telly?', a: 'The same four things, and a plan that covers two screens at once. The [two-screen price](/pricing/) is on the prices page.' },
          { q: 'Will it work on a slow line?', a: 'It can, with a lower picture quality and fewer screens. Use the planning table to see what your line supports, and test on a trial in the evening.' },
          { q: 'Do I need to be at home?', a: 'The login works wherever your device has a good internet connection. Setup is done once on each device.' },
        ],
      },
      { t: 'p', x: 'So, what do I need to watch IPTV? A line that holds in the evening, a device that runs an app, a player and a login.' },
    ],
  },

  {
    slug: 'iptv-without-a-set-top-box',
    title: 'IPTV Without a Set Top Box: Six Ways to Do It — TellyStudio',
    h1: 'IPTV without a set-top box: six ways to drop the extra box',
    description: 'TellyStudio on IPTV without a set top box: six devices that replace it, what each needs, and a table of what each does well and less well.',
    published: '2026-12-20',
    updated: '2026-12-21',
    keyword: 'iptv without a set top box',
    cta: 'Compare the six options',
    teaser: 'Six devices that replace the provider box, compared by what they need and what they do less well.',
    lead: 'You can watch IPTV without a set top box by using something you already own: a smart telly app, a Fire TV Stick, an Android TV box, an Apple TV, a phone with a cast button or a computer. The box from your old contract was only a player, and the player is now an app. Here are six ways to do it, with what each needs and what each does less well.',
    blocks: [
      { t: 'h2', x: 'IPTV without a set top box: why the box is not needed' },
      { t: 'p', x: 'A set-top box does two jobs: it receives the signal and it shows the menus. With IPTV the signal arrives over your internet line, and the menus are an app. Any device that can run the app does the second job, which is why a stick the size of a lighter replaces a box the size of a book.' },
      { t: 'p', x: 'That is also the enemy of tidy living rooms: one box per telly, one remote per box, one cable per remote. Dropping it leaves a telly and its own remote.' },

      { t: 'h2', x: 'Six ways, compared' },
      {
        t: 'table', caption: 'Ways to replace the box', head: ['Option', 'What you need', 'Does well', 'Does less well'],
        rows: [
          ['A player app on a smart telly', 'A Samsung or LG set recent enough for its store', 'No extra hardware at all', 'Old sets have no player, and typing on the remote is slow'],
          ['Fire TV Stick', 'A stick and a free HDMI port', 'Fast setup, many players', 'Early sticks can be slow with huge lists'],
          ['Android TV or Google TV box', 'A box or a set with the Play Store', 'Wide choice of players', 'Cheap boxes vary in quality'],
          ['Apple TV', 'An Apple TV box', 'Smooth menus, iPhone keyboard', 'Highest hardware price, and some players are paid apps'],
          ['A phone with Cast or AirPlay', 'A phone and a cast-ready telly', 'No new hardware, quick to try', 'The phone is the remote, and it needs charge'],
          ['A computer on HDMI', 'A laptop and a cable', 'Handy for a trial evening', 'Not a tidy living-room answer'],
        ],
      },
      { t: 'p', x: 'Each row links to a guide. The [Firestick guide](/setup/iptv-on-firestick/), the [Android TV guide](/setup/iptv-on-android-tv/), the [Samsung guide](/setup/iptv-on-samsung-tv/) and the [Apple TV guide](/setup/iptv-on-apple-tv/) cover the four telly routes step by step.' },

      { t: 'h2', x: 'How to choose' },
      { t: 'p', x: 'Pick your route to IPTV without a set top box by the telly you have and by what annoys you today.' },
      { t: 'ul', items: [
        '**Telly under about four years old:** try the built-in store first. It costs nothing and takes ten minutes.',
        '**Older telly, or a store with no player:** buy a stick. It also makes the whole telly feel newer.',
        '**Already in the Apple world:** an Apple TV and your iPhone keyboard make typing painless.',
        '**Just curious:** use your phone and a cast button for the free trial, then decide.',
      ] },

      { t: 'h2', x: 'What you give up when the box goes' },
      { t: 'p', x: 'Be honest with yourself about three things. First, any recording feature on the old box: whether a player can record depends on the player you choose, so check it on a trial. Second, the box remote may have controlled the telly volume, and the new remote may not. Third, the old box may have had a wired connection, so keep a cable if you can.' },
      { t: 'p', x: 'None of these is hard to solve, but each is better found out before the old contract ends than after. The [guide to leaving a TV contract](/blog/how-to-leave-a-tv-contract/) puts the order of events in a timeline.' },

      { t: 'h2', x: 'Setting up without the box, in three steps' },
      {
        t: 'steps', items: [
          { title: 'Install a player on your device', body: 'Each device has its own shop: Appstore on Fire TV, Google Play on Android, App Store on Apple, the Apps panel on Samsung and LG Content Store on LG. Search there for an IPTV player.' },
          { title: 'Type in the login', body: 'Xtream Codes asks for three fields, M3U asks for one link. Copy from a message rather than typing from memory.' },
          { title: 'Check a channel and the guide', body: 'Open one live channel and one future programme in the guide. If both work, you are finished.' },
        ],
      },
      { t: 'p', x: 'The [setup hub](/setup/) has a wizard that gives the same three steps for each device, with the usual time it takes.' },

      { t: 'h2', x: 'Quick answers' },
      {
        t: 'faq', items: [
          { q: 'Do I need to buy a stick?', a: 'Only if your telly has no usable player app. Check the built-in store first, then decide.' },
          { q: 'Can I use two televisions?', a: 'Yes, if your plan covers two screens and you set each one up. The [price list](/pricing/) shows the two-screen price.' },
          { q: 'Does it replace my aerial too?', a: 'The IPTV channels come over the internet. Whether you keep an aerial for anything else is your choice.' },
        ],
      },
      { t: 'p', x: 'Dropping the box is the easy part: IPTV without a set top box is an app on a device you already own, set up in about ten minutes.' },
    ],
  },
];

export const postBySlug = (slug) => posts.find((p) => p.slug === slug);
