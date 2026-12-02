/* ==========================================================================
   Personas — the single place to edit what each rolodex card says.

   visibility:
     "public"  → shown on the rolodex, open to everyone
     "locked"  → shown on the rolodex with a lock; the page is password protected
     "hidden"  → not on the rolodex until unlocked; reachable only by link + password

   A locked page's content is NOT in this file. It lives in private/<slug>.json
   (never published) and is encrypted into js/locked.js by `node tools/lock.mjs <password>`.
   Visitors unlock it by entering the password, or by a direct link that carries it:
     https://<your-site>/?intro=<password>

   Text wrapped in [[double brackets]] renders as a highlighted placeholder
   so it's easy to spot what still needs real copy.
   ========================================================================== */

window.SITE = {
  name: "Emily Maranto Hill",
  email: "eemaranto@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/emilymarantohill/",
    portfolio: "https://emilymhill.portfolial.com/",
    thesis: "https://doi.org/10.25777/67hyyr98"
  }
};

window.ICONS = {
  marketer:
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 20v8h7l15 8V12l-15 8H7z"/><path d="M14 28l3 9h5l-2-8"/><path d="M34 19c1.6 2 1.6 8 0 10"/><path d="M38 15c3.6 4.5 3.6 13.5 0 18"/></svg>',
  executive:
    '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="15" cy="24" r="8"/><circle cx="15" cy="24" r="2.5"/><path d="M23 24h19"/><path d="M36 24v6"/><path d="M41 24v4"/></svg>',
  academic:
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M3 18l21-9 21 9-21 9z"/><path d="M11 22v9c0 3 6 6.5 13 6.5S37 34 37 31v-9"/><path d="M45 18v12"/><circle cx="45" cy="32" r="1.6"/></svg>',
  writer:
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l10 15-4 19H18l-4-19z"/><path d="M24 4v17"/><circle cx="24" cy="24" r="2.6"/><path d="M17 38h14v5H17z"/></svg>',
  lock:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  creator:
    '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="14" width="38" height="25" rx="3"/><circle cx="24" cy="26.5" r="7.5"/><circle cx="24" cy="26.5" r="3"/><path d="M16 14l3-5h10l3 5"/><circle cx="37" cy="19.5" r="1.4"/></svg>'
};

window.PERSONAS = [
  {
    slug: "marketer",
    article: "a",
    title: "Marketer",
    letter: "M",
    visibility: "public",
    tagline: "Brand stories built on how audiences actually behave.",
    summary:
      "Strategy, voice, and campaigns grounded in audience research — the same questions I study as a scholar, put to work for brands.",
    // a wall of old televisions (js/tv-wall.js): each screen's box in the photo, as fractions [left, top, right, bottom];
    // what it shows, and what it changes channel to on hover or tap. Sets without a "face" are switched off until touched.
    tvwall: {
      photo: "assets/tv-wall.jpg", width: 477, height: 612,
      label: "Emily as a Marketer, by the numbers",
      screens: [
        { box: [0.325, 0.730, 0.676, 0.940], ch: 40, face: ["$40M", "Ad spend managed yearly"],
          more: ["$40M a year", "Planned, bought and optimized across CTV, paid social, programmatic and more."] },
        { box: [0.089, 0.194, 0.346, 0.337], ch: 20, face: ["20", "Channels"],
          more: ["20 channels", "Bought across, from the biggest screen in the house to the feed in your pocket."] },
        { box: [0.498, 0.192, 0.723, 0.320], ch: 8, face: ["8", "Years in paid media"],
          more: ["8 years", "Buying media for brands, and watching how audiences really behave."] },
        { box: [0.299, 0.462, 0.493, 0.658], ch: 1, face: ["Lead buyer"], tall: true,
          more: ["Lead buyer", "In CTV, paid social and programmatic. Try the sets around me."] },
        { box: [0.000, 0.429, 0.183, 0.580], ch: 4, face: ["CTV"],
          more: ["CTV", "Connected TV: streaming audiences on the biggest screen in the house."] },
        { box: [0.577, 0.380, 0.755, 0.482], ch: 7, face: ["Paid Social"], fs: 21,
          more: ["Paid social", "Reaching people where they scroll, with creative made for the feed."] },
        { box: [0.577, 0.546, 0.755, 0.650], ch: 9, face: ["Program\u00admatic"], fs: 17,
          more: ["Programmatic", "Automated buying across the open web, aimed and tuned in real time."] },
        // the rest of the wall: off until you touch one
        { box: [0.010, 0.056, 0.178, 0.151], ch: 2, test: "bars" },
        { box: [0.210, 0.051, 0.377, 0.141], ch: 3, test: "card" },
        { box: [0.487, 0.033, 0.658, 0.124], ch: 5, test: "bars" },
        { box: [0.774, 0.033, 0.949, 0.127], ch: 6, test: "card" },
        { box: [0.865, 0.188, 1.000, 0.331], ch: 11, test: "card" },
        { box: [0.844, 0.408, 1.000, 0.549], ch: 13, test: "bars" }
      ]
    },
    sections: [
      {
        heading: "What I do",
        items: [
          "Brand & content strategy",
          "Audience research and social listening",
          "Campaign storytelling across platforms",
          "Community and fandom-driven growth"
        ]
      }
    ]
  },
  {
    slug: "executive",
    article: "an",
    title: "Executive",
    letter: "E",
    visibility: "locked",
    // public teaser only; the page itself is in js/locked.js (encrypted)
    tagline: "Leadership, by proper introduction."
  },
  {
    slug: "academic",
    article: "an",
    title: "Academic",
    letter: "A",
    visibility: "public",
    tagline: "Media studies, fandom, and the platforms in between.",
    summary:
      "Media studies and digital communication scholar. Adjunct Instructor and ePortfolio Coordinator at Old Dominion University, researching fandom, media identity, and platform capitalism.",
    sections: [
      {
        heading: "Teaching & appointments",
        items: [
          "Adjunct Instructor, College of Arts & Letters, Old Dominion University — 2024–present. COM 345: Media Audiences; COM 301: Critical Methodologies.",
          "ePortfolio Coordinator, ePortfolio & Digital Initiatives, Old Dominion University — 2026–present.",
          "Graduate Assistant, ePortfolio & Digital Initiatives, Old Dominion University — 2024–2025.",
          "Editorial Assistant, Palgrave Handbook of Positive Communication for a Livable Future — 2024–2025, under the mentorship of Tom Socha, PhD."
        ]
      },
      {
        heading: "Publications & research",
        items: [
          "Hill, E. M. (2025). <a href=\"https://digitalcommons.odu.edu/communication_etds/35/\"><em>Reading the Romance Reader: BookTok, Algorithmic Subjugation, and the Fight for Cultural Legitimacy.</em></a> MA thesis, Communication &amp; Theatre Arts, Old Dominion University. <a href=\"https://doi.org/10.25777/67hy-yr98\">DOI: 10.25777/67hy-yr98</a>",
          "Socha, T. J., Hill, E., et al. (2026). <a href=\"https://doi.org/10.1007/978-3-032-20388-5_21\">Towards positive food communication systems.</a> In T. J. Socha (Ed.), <em>The Palgrave Handbook of Positive Communication for Livable Futures</em>. Palgrave Macmillan.",
          "Socha, T., & Hill, E. <em>Designing Positive Family Communication.</em> Norfolk, VA: Old Dominion University, in press.",
          "Socha, T. J., Hill, E., et al. Predictors of food-support awareness: An exploratory applied positive communication study. Southern States Communication Association, Norfolk, VA."
        ]
      },
      {
        heading: "Research areas",
        items: [
          "Fandom studies · Participatory culture · Media communities",
          "Media identity · Media criticism",
          "Platform capitalism · Digital communication · Mass communication"
        ]
      },
      {
        heading: "Education",
        items: [
          "M.A. in Lifespan and Digital Communication, Old Dominion University, 2025 — Summa Cum Laude",
          "B.M.C., Louisiana State University, 2021 — Summa Cum Laude; Distinguished Communicator Award"
        ]
      }
    ]
  },
  {
    slug: "writer",
    article: "a",
    title: "Writer",
    pageTitle: "Emily Hill · The Blood of a Begonia",   // the browser tab, in place of "Emily as a Writer"
    // a banner above the page: the call for advance readers of the novel
    promo:
      '<div class="arc-page">' +
      '<section class="arc" aria-labelledby="arc-title">' +
        '<div class="arc__inner">' +
          '<figure class="arc__book"><div class="book3d">' +
            '<div class="book3d__front"><img src="assets/blood-of-a-begonia.jpg" width="600" height="777" alt="The Blood of a Begonia by Emily Hill: a painted hand clutching a strand of pearls at her throat, the title in tall raspberry capitals"></div>' +
            '<div class="book3d__spine" aria-hidden="true"><span class="book3d__spine-title">The Blood of a Begonia</span><span class="book3d__spine-author">Emily Hill</span></div>' +
          '</div></figure>' +
          '<div class="arc__copy">' +
            '<p class="arc__lead">Sign up to be an<br> <abbr title="advance reader copy">ARC</abbr> reader of</p>' +
            '<h2 class="arc__title" id="arc-title">The Blood of<br> a&nbsp;Begonia</h2>' +
            '<button class="arc__btn" type="button" data-open="arc-signup">Sign up</button>' +
            '<p class="arc__count" data-arc-count hidden>Join the <span class="arc__count-n">0</span> other ARC readers excited to read <abbr title="The Blood of a Begonia">TBOAB</abbr></p>' +
          '</div>' +
        '</div>' +
      '</section>' +
      // a line from the novel
      '<section class="arc-quote" aria-label="From the novel">' +
        '<blockquote>' +
          '<p>I must be untangled from these three people; untangled from the man inside of me and outside of me, and the woman between&nbsp;them.</p>' +
          '<footer>The Blood of a Begonia</footer>' +
        '</blockquote>' +
      '</section>' +
      // the back of the book
      '<section class="arc-sheet arc-blurb" aria-labelledby="blurb-title">' +
        '<p class="arc-sheet__kicker" id="blurb-title">About the book</p>' +
        '<p class="arc-blurb__hook">Meredith would do almost anything to save her country-club life in 1999&nbsp;Mississippi.</p>' +
        '<p class="arc-blurb__hook arc-blurb__hook--2">A foursome with her husband, her former lover, and his new wife is asking a&nbsp;lot.</p>' +
        '<div class="arc-blurb__body" data-collapse="Read the full summary">' +
        '<div class="arc-blurb__col">' +
        '<p>Once a promising artist, Meredith spends her days burning the latest <em>Southern Living</em> recipes, overpruning her begonias, and painting mediocre florals. Her creative inspiration has dried up, and so has her marriage to an amputee veteran. When Meredith&rsquo;s first love, Austin&mdash;now a newly elected politician&mdash;moves in next door with his wife, Meredith wants answers from the man who once abandoned her. But when she imagines his mouth, it isn&rsquo;t for talking.</p>' +
        '<p>When her husband starts bouncing checks, Meredith discovers a mountain of debt beneath their manicured life. He has also promised their country club a generous cash donation to its annual gala and silent auction, though there&rsquo;s nothing left in the bank. Meredith&rsquo;s paintings will have to take the place of his check&mdash;and pass for generosity rather than desperation. If only her middling floral paintings were worth bidding on.</p>' +
        '</div><div class="arc-blurb__col">' +
        '<p class="arc-blurb__turn">Luckily, her former muse is just next door.</p>' +
        '<p>Meredith courts temptation with Austin, her old lover, turning their stolen moments into the best paintings of her life. Painting becomes a renewed obsession. The two lovers try to keep their history and desire between them, but their spouses draw themselves into the intimacy Meredith never intended to share. Saving her marriage and her place at the club may cost Meredith the one thing she never offered: <em>herself</em>.</p>' +
        '</div></div>' +
        '<p class="arc-blurb__comps"><span class="sc">The Blood of a Begonia</span> combines the marital disillusionment of Jessica Anthony&rsquo;s <em>The Most</em>, the combustible two-couple dynamics of Olivia Wilde&rsquo;s film <em>The Invite</em>, the female desire and artistic self-determination of Miranda July&rsquo;s <em>All Fours</em>, and the Southern Gothic homecoming and fraught mother-daughter reconciliation of Thao Thai&rsquo;s <em>Banyan Moon</em>.</p>' +
        '<div class="arc-sheet__cta">' +
          '<p>Read it before anyone else.</p>' +
          '<button class="arc__btn arc__btn--dark" type="button" data-open="arc-signup">Sign up</button>' +
          '<p class="arc__count" data-arc-count hidden>Join the <span class="arc__count-n">0</span> other ARC readers excited to read <abbr title="The Blood of a Begonia">TBOAB</abbr></p>' +
        '</div>' +
      '</section>' +
      // questions about the book, each folded under a country-club ornament
      '<section class="arc-sheet arc-faq" aria-labelledby="faq-title">' +
        '' +
        '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><filter id="faq-ink" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.2"/></filter><filter id="faq-wash" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="9"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></defs></svg><div class="arc-faq__grid"><figure class="arc-faq__art"><img src="assets/pearls-painting.jpg" width="900" height="969" alt="" loading="lazy"></figure><div class="arc-faq__main"><p class="arc-sheet__kicker" id="faq-title">Frequently asked questions</p><div class="arc-faq__list">' +
        '<details class="arc-faq__item"><summary>' +
          '<svg class="arc-faq__icon fine" viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="faq-fob"><ellipse cx="19.42" cy="32.10" rx="11.88" ry="10.78" transform="rotate(-18 19.42 32.10)"/></clipPath></defs><g class="w" transform="translate(1 .8)"><path d="M15.02 42.00 L20.08 44.42 L13.92 55.20 L12.16 54.43 L11.28 56.30 L9.96 55.86 L9.52 57.40 L7.98 56.85 L7.76 59.05 L6.00 58.28z" fill="#e6e0d0"/><ellipse cx="19.42" cy="32.10" rx="11.88" ry="10.78" transform="rotate(-18 19.42 32.10)" fill="#3a332c"/><path d="M38.56 17.14 L44.94 14.50 L56.16 35.84 L47.36 39.36z" fill="#a8322b"/><path d="M29.98 19.78 L31.52 19.56 L35.92 46.18 L34.60 47.94 L33.50 46.62z" fill="#e6e0d0"/></g><g class="i"><circle cx="29.32" cy="12.08" r="6.16"/><circle cx="29.32" cy="12.08" r="5.17" class="t"/><circle cx="38.12" cy="12.96" r="3.74"/><circle cx="38.12" cy="12.96" r="2.86" class="t"/><ellipse cx="25.58" cy="18.46" rx="2.42" ry="4.40" transform="rotate(-28 25.58 18.46)"/><ellipse cx="25.58" cy="18.46" rx="1.54" ry="3.52" transform="rotate(-28 25.58 18.46)" class="t"/><g clip-path="url(#faq-fob)"><path d="M-1.58 10.10l26.00 -9.00M-1.08 11.10l26.00 -9.00M-0.58 12.10l26.00 -9.00M-0.08 13.10l26.00 -9.00M0.42 14.10l26.00 -9.00M0.92 15.10l26.00 -9.00M1.42 16.10l26.00 -9.00M1.92 17.10l26.00 -9.00M2.42 18.10l26.00 -9.00M2.92 19.10l26.00 -9.00M3.42 20.10l26.00 -9.00M3.92 21.10l26.00 -9.00M4.42 22.10l26.00 -9.00M4.92 23.10l26.00 -9.00M5.42 24.10l26.00 -9.00M5.92 25.10l26.00 -9.00M6.42 26.10l26.00 -9.00M6.92 27.10l26.00 -9.00M7.42 28.10l26.00 -9.00M7.92 29.10l26.00 -9.00M8.42 30.10l26.00 -9.00M8.92 31.10l26.00 -9.00M9.42 32.10l26.00 -9.00M9.92 33.10l26.00 -9.00M10.42 34.10l26.00 -9.00M10.92 35.10l26.00 -9.00M11.42 36.10l26.00 -9.00M11.92 37.10l26.00 -9.00M12.42 38.10l26.00 -9.00M12.92 39.10l26.00 -9.00M13.42 40.10l26.00 -9.00M13.92 41.10l26.00 -9.00" class="h2"/></g><ellipse cx="19.42" cy="32.10" rx="11.88" ry="10.78" transform="rotate(-18 19.42 32.10)"/><ellipse cx="19.42" cy="32.10" rx="10.22" ry="9.27" transform="rotate(-18 19.42 32.10)" class="t"/><circle cx="19.42" cy="32.10" r="3.74" fill="#f1e3b8"/><circle cx="19.42" cy="32.10" r="2.42" class="t"/><path d="M15.02 42.00 L20.08 44.42 L13.92 55.20 L12.16 54.43 L11.28 56.30 L9.96 55.86 L9.52 57.40 L7.98 56.85 L7.76 59.05 L6.00 58.28z"/><path d="M16.78 45.08L12.16 53.88" class="t"/><path d="M29.98 20.66L34.38 47.06C34.60 48.60 36.14 47.94 35.92 46.40L31.52 20.44"/><circle cx="31.08" cy="18.46" r="1.87"/><circle cx="31.08" cy="18.46" r="0.88" class="t"/><ellipse cx="40.32" cy="16.26" rx="1.10" ry="1.76" transform="rotate(-22 40.32 16.26)"/><path d="M38.56 17.14 L44.94 14.50 L56.16 35.84 L47.36 39.36z"/><circle cx="43.40" cy="26.16" r="3.08" fill="#f1e3b8"/><circle cx="43.40" cy="26.16" r="0.99" class="dt"/><path d="M43.40 26.16L40.76 16.70" class="t"/><path d="M49.49 30.60c-1.6-2.8-5.6-1.8-4.8 1.4.4 1.8 2.8 3.6 4.8 5.8 1.8-2.4 3.8-4.4 4-6.4.2-3-3.4-3.4-4-.8z" fill="#7e2420" style="stroke:#5c1815;stroke-width:.6" transform="translate(49.23 32.10) rotate(-26) scale(.66) translate(-49.23 -32.10)"/></g></svg>' +
          '<span class="arc-faq__q">Is my project in the initial idea stage or do I have a full proposal or manuscript ready?</span>' +
          '<span class="arc-faq__toggle" aria-hidden="true"></span></summary>' +
          '<div class="arc-faq__a">' +
            '<p>The complete, revised manuscript of <em>The Blood of a Begonia</em> is 89,000 words and ready for review. I began querying agents in late October, and two agents are currently reviewing requested material. I&rsquo;m open to further editorial revision.</p>' +
          '</div></details>' +
        '<details class="arc-faq__item"><summary>' +
          '<svg class="arc-faq__icon" viewBox="0 0 64 64" aria-hidden="true"><g class="w" transform="translate(1.4 1.1)"><path d="M8 12h48L34 34v16c6 1 12 3 12 6H18c0-3 6-5 12-6V34z" fill="#f1e3b8"/><ellipse cx="34" cy="22.6" rx="6" ry="4.4" transform="rotate(-45 34 22.6)" fill="#94a24a"/><ellipse cx="41.6" cy="15" rx="6" ry="4.4" transform="rotate(-45 41.6 15)" fill="#94a24a"/></g><g class="i"><path d="M9 12.6c13-1 33-.8 46.6-.3M13.4 15.6l37.8-.4"/><path d="M9 12.6l21.6 21M55.6 12.3L33.4 33.8"/><path d="M30.6 34l.2 16.2M33.4 34l-.2 16.2"/><path d="M28.6 31.4l1.6 3M30.8 30.8l.5 3.4M33.2 30.8l-.5 3.4M35.4 31.4l-1.6 3" class="t"/><path d="M30.8 50.2c-7 .8-11.8 2.8-11.8 5 0 2 26 2 26 0 0-2.2-4.8-4.2-11.8-5"/><path d="M27.4 29.4L50 6" class="t"/><ellipse cx="33.4" cy="22" rx="6" ry="4.4" transform="rotate(-45 33.4 22)"/><ellipse cx="41" cy="14.4" rx="6" ry="4.4" transform="rotate(-45 41 14.4)"/><circle cx="36" cy="19.4" r="1.7" class="p"/><circle cx="43.6" cy="11.8" r="1.7" class="p"/></g></svg>' +
          '<span class="arc-faq__q">Is there something about my position or background that will help a publisher in selling my book?</span>' +
          '<span class="arc-faq__toggle" aria-hidden="true"></span></summary>' +
          '<div class="arc-faq__a">' +
            '<p>I have eight years of professional marketing experience and teach courses on media audiences, pop culture, and fandom as an adjunct instructor at Old Dominion University and Louisiana State University. My master&rsquo;s thesis, which explored BookTok and reader agency in the age of AI, has been downloaded 4,000 times since it was published in February. I&rsquo;ve appeared on podcasts and post regularly on TikTok, where a recent video on media culture drew 50,000 views.</p>' +
            '<p>I&rsquo;d bring both my marketing experience and my background in audience research to the launch of <em>The Blood of a Begonia</em>. I&rsquo;m eager to work with my agent and publisher on short-form videos, podcast interviews, and book-club conversations that connect the novel to the pop-culture debates its readers are already having: who gets to set the terms of intimacy, what it costs a woman to say no, and how much of what we want is shaped by what we&rsquo;ve been taught to want.</p>' +
          '</div></details>' +
        '<details class="arc-faq__item"><summary>' +
          '<svg class="arc-faq__icon" viewBox="0 0 64 64" aria-hidden="true"><g class="w" transform="translate(1.4 1.1)"><ellipse cx="22" cy="19.4" rx="13" ry="8.6" transform="rotate(-14 22 17)" fill="#a8322b"/><ellipse cx="22" cy="17" rx="13" ry="8.6" transform="rotate(-14 22 17)" fill="#f1e3b8"/><ellipse cx="22" cy="17" rx="10.92" ry="7.22" transform="rotate(-14 22 17)" fill="none" stroke="#a8322b" stroke-width="3.90" stroke-dasharray="4.80 4.80"/><ellipse cx="44" cy="33.4" rx="11.6" ry="7.8" transform="rotate(22 44 31)" fill="#94a24a"/><ellipse cx="44" cy="31" rx="11.6" ry="7.8" transform="rotate(22 44 31)" fill="#f1e3b8"/><ellipse cx="44" cy="31" rx="9.74" ry="6.55" transform="rotate(22 44 31)" fill="none" stroke="#94a24a" stroke-width="3.48" stroke-dasharray="4.31 4.31"/><ellipse cx="24" cy="48.4" rx="12" ry="8" transform="rotate(-28 24 46)" fill="#a8322b"/><ellipse cx="24" cy="46" rx="12" ry="8" transform="rotate(-28 24 46)" fill="#f1e3b8"/><ellipse cx="24" cy="46" rx="10.08" ry="6.72" transform="rotate(-28 24 46)" fill="none" stroke="#a8322b" stroke-width="3.60" stroke-dasharray="4.44 4.44"/></g><g class="i"><ellipse cx="22" cy="17" rx="13" ry="8.6" transform="rotate(-14 22 17)"/><path d="M9.0 17.0v2.4" transform="rotate(-14 22 17)"/><path d="M35.0 17.0v2.4" transform="rotate(-14 22 17)"/><path d="M9.0 19.4a13 8.6 0 0 0 26.0 0" transform="rotate(-14 22 17)"/><ellipse cx="22" cy="17" rx="8.58" ry="5.68" transform="rotate(-14 22 17)" class="t"/><path d="M0-3.6C-4.4 0-4.4 2.6-2.2 2.6-1 2.6-.4 2 0 1.4.4 2 1 2.6 2.2 2.6 4.4 2.6 4.4 0 0-3.6zM0 1.4L-1.2 4H1.2z" transform="translate(22 17) rotate(-14) scale(1 0.66)" class="s"/><ellipse cx="44" cy="31" rx="11.6" ry="7.8" transform="rotate(22 44 31)"/><path d="M32.4 31.0v2.4" transform="rotate(22 44 31)"/><path d="M55.6 31.0v2.4" transform="rotate(22 44 31)"/><path d="M32.4 33.4a11.6 7.8 0 0 0 23.2 0" transform="rotate(22 44 31)"/><ellipse cx="44" cy="31" rx="7.66" ry="5.15" transform="rotate(22 44 31)" class="t"/><path d="M0 3.2C-4.4 0-4.4-3.6-2.2-3.6-1-3.6 0-2.8 0-1.6 0-2.8 1-3.6 2.2-3.6 4.4-3.6 4.4 0 0 3.2z" transform="translate(44 31) rotate(22) scale(1 0.67)" class="sr"/><ellipse cx="24" cy="46" rx="12" ry="8" transform="rotate(-28 24 46)"/><path d="M12.0 46.0v2.4" transform="rotate(-28 24 46)"/><path d="M36.0 46.0v2.4" transform="rotate(-28 24 46)"/><path d="M12.0 48.4a12 8 0 0 0 24.0 0" transform="rotate(-28 24 46)"/><ellipse cx="24" cy="46" rx="7.92" ry="5.28" transform="rotate(-28 24 46)" class="t"/><path d="M0-3.8L2.8 0 0 3.8-2.8 0z" transform="translate(24 46) rotate(-28) scale(1 0.67)" class="sr"/></g></svg>' +
          '<span class="arc-faq__q">What books on the same or similar topics have already been written? What makes my book different?</span>' +
          '<span class="arc-faq__toggle" aria-hidden="true"></span></summary>' +
          '<div class="arc-faq__a">' +
            '<ul class="comps" aria-label="Comparable titles">' +
              '<li><img src="assets/comps/the-most.jpg" width="360" alt="Cover of The Most: A woman in a red swimsuit, seen from above in a pool" loading="lazy"><span class="comps__t">The Most</span><span class="comps__by">Jessica Anthony</span></li>' +
              '<li><img src="assets/comps/all-fours.jpg" width="360" alt="Cover of All Fours: A golden landscape painting framed by hand-painted white lettering" loading="lazy"><span class="comps__t">All Fours</span><span class="comps__by">Miranda July</span></li>' +
              '<li><img src="assets/comps/banyan-moon.jpg" width="360" alt="Cover of Banyan Moon: A painted banyan tree with the title in tall white letters" loading="lazy"><span class="comps__t">Banyan Moon</span><span class="comps__by">Thao Thai</span></li>' +
              '<li><img src="assets/comps/the-invite.jpg" width="360" alt="Cover of The Invite: Two couples around a dinner table" loading="lazy"><span class="comps__t">The Invite</span><span class="comps__by">Olivia Wilde, film</span></li>' +
            '</ul>' +
            '<p><em>The Blood of a Begonia</em> shares the marital disillusionment of Jessica Anthony&rsquo;s <em>The Most</em> and the frankness about female desire and artistic self-determination of Miranda July&rsquo;s <em>All Fours</em>. What sets my novel apart is that Meredith&rsquo;s affair revives her painting at the very moment her family needs those paintings to keep up appearances. Her husband is counting on the work to cover a promise he can&rsquo;t afford, even as the affair that inspired it threatens to blow up the life she&rsquo;s painting to save.</p>' +
            '<p>The novel shares the Southern Gothic homecoming and fraught mother-daughter reconciliation of Thao Thai&rsquo;s <em>Banyan Moon</em>, but Meredith&rsquo;s reckoning with her mother begins with an uncomfortable recognition: she&rsquo;s spent decades trying not to become her mama while making some of the same bargains to keep her place. Set at a Mississippi country club in 1999, the book makes that inheritance public as well as personal. Saving face isn&rsquo;t just a family habit; it&rsquo;s part of how Meredith holds on to her standing in the community.</p>' +
            '<p>Olivia Wilde&rsquo;s <em>The Invite</em> is a tonal comp for the combustible dynamics between two couples. Where my novel goes further is into what happens afterward: Meredith&rsquo;s yes to an affair is treated as a yes to a foursome, and the story follows her past that breach of consent to the art and life she makes on her own terms. The foursome is the hook; the question that carries the book is whether the life she&rsquo;s been painting to save is worth saving at all.</p>' +
          '</div></details>' +
        '<details class="arc-faq__item"><summary>' +
          '<svg class="arc-faq__icon" viewBox="0 0 64 64" aria-hidden="true"><g class="w" transform="translate(1.4 1.1)"><path d="M5 46.4C5 39.6 17 36 30 36c10 0 20 .8 24.6 3.4-2.8 1.6-4.4 4-2.4 6.2 2.6 1.6 6.6 2.8 6.6 6.4 0 5.6-13.6 6.6-26.8 6.6C17.2 58.6 5 53.6 5 46.4z" fill="#94a24a"/><path d="M21 45.6L30.6 36" stroke="#5d6e2c" stroke-width="2.6" stroke-linecap="round" opacity=".7"/><ellipse cx="18" cy="47" rx="6.4" ry="2.4" fill="#241f1a"/><path d="M17 6h2.4v41H17z" fill="#dcb35e"/><path d="M19.4 6.6c5.6 1 11.4 2.8 17.6 5.6-5.4 2.2-11.4 5.4-17.6 9.6z" fill="#a8322b"/></g><g class="i"><path d="M5 46.4C5 39.6 17 36 30 36c10 0 20 .8 24.6 3.4-2.8 1.6-4.4 4-2.4 6.2 2.6 1.6 6.6 2.8 6.6 6.4 0 5.6-13.6 6.6-26.8 6.6C17.2 58.6 5 53.6 5 46.4z"/><ellipse cx="18" cy="47" rx="6.4" ry="2.4"/><path d="M17 47V5.6h2.4V46.4"/><path d="M19.4 6.2c5.6 1 11.4 2.8 17.6 5.6-5.4 2.2-11.4 5.4-17.6 9.6"/><path d="M24 12.4c2.4.6 4.6 1.4 6.8 2.2" class="t"/><path d="M33 51.6l.6-1.8M37 53l.4-1.8M42 51.4l.6-1.6M9.6 50.6l.8-1.4" class="t"/></g></svg>' +
          '<span class="arc-faq__q">What&rsquo;s on the back of my book?</span>' +
          '<span class="arc-faq__toggle" aria-hidden="true"></span></summary>' +
          '<div class="arc-faq__a">' +
            '<p class="arc-faq__lead">A foursome with her husband, her former lover, and his new wife is asking a&nbsp;lot.</p>' +
            '<p>Once a promising artist, Meredith spends her days burning the latest <em>Southern Living</em> recipes, overpruning her begonias, and painting mediocre florals. Her creative inspiration has dried up, and so has her marriage to an amputee veteran. When Meredith&rsquo;s first love, Austin&mdash;now a newly elected politician&mdash;moves in next door with his wife, Meredith wants answers from the man who once abandoned her. But when she imagines his mouth, it isn&rsquo;t for talking.</p>' +
            '<p>When her husband starts bouncing checks, Meredith discovers a mountain of debt beneath their manicured life. He has also promised their country club a generous cash donation for its annual gala and silent auction, though there&rsquo;s nothing left in the bank. Meredith&rsquo;s paintings will have to take the place of his check&mdash;and pass for generosity rather than desperation. If only her middling floral paintings were worth bidding on.</p>' +
            '<p class="arc-faq__lead">Luckily, her former muse is just next door.</p>' +
            '<p>Meredith courts temptation with Austin, her old lover, turning their stolen moments into the best paintings of her life. Painting becomes a renewed obsession. The two lovers try to keep their history and desire between them, but their spouses draw themselves into the intimacy Meredith never intended to share. Saving her marriage and her place at the club may cost Meredith the one thing she never offered: <em>herself</em>.</p>' +
            '<p>A darkly funny Southern Gothic about the price of belonging, <em>The Blood of a Begonia</em> follows a woman who thinks her art might save the life she&rsquo;s built&mdash;until the foursome that gets her painting again threatens to blow it all apart.</p>' +
          '</div></details>' +
        '<details class="arc-faq__item"><summary>' +
          '<svg class="arc-faq__icon" viewBox="0 0 64 64" aria-hidden="true"><g transform="translate(4.6 7.4) scale(.86)"><path d="M7 37C6 25 18 17 33 17c15 0 25 8 25 19 0 12-11 20-26 20-8 0-10-4-14-4-6 0-10-6-11-15z" fill="#b99a66" transform="translate(.6 2.2)"/><path d="M7 37C6 25 18 17 33 17c15 0 25 8 25 19 0 12-11 20-26 20-8 0-10-4-14-4-6 0-10-6-11-15z" fill="#ecdcb4"/><path d="M15 22c5-3 11-4.4 18-4.4M50 22c3 2 5.6 5 6.6 8.6M14 49c3 2 6 2.6 9 2.4" stroke="#d6c08e" stroke-width="1" fill="none" stroke-linecap="round"/><path d="M29.4 43.6c3 .6 5.4 2.4 6.2 4.6-2.6-1.4-4.8-1.8-7-1.6z" fill="#a8322b" opacity=".55"/><path d="M32.03 43.80C31.91 44.55 31.10 45.20 30.48 45.80C29.86 46.40 29.16 47.21 28.29 47.39C27.42 47.58 25.95 47.34 25.26 46.91C24.56 46.47 24.42 45.50 24.11 44.79C23.81 44.07 23.24 43.30 23.44 42.62C23.63 41.93 24.47 40.97 25.26 40.69C26.04 40.41 27.14 40.83 28.13 40.93C29.12 41.04 30.56 40.83 31.20 41.31C31.85 41.79 32.15 43.05 32.03 43.80z" fill="#7a1f1a"/><path d="M31.53 43.00C31.41 43.75 30.60 44.40 29.98 45.00C29.36 45.60 28.66 46.41 27.79 46.59C26.92 46.78 25.45 46.54 24.76 46.11C24.06 45.67 23.92 44.70 23.61 43.99C23.31 43.27 22.74 42.50 22.94 41.82C23.13 41.13 23.97 40.17 24.76 39.89C25.54 39.61 26.64 40.03 27.63 40.13C28.62 40.24 30.06 40.03 30.70 40.51C31.35 40.99 31.65 42.25 31.53 43.00z" fill="#a8322b"/><path d="M24.7 42.8q0.6 -2.3 2.7 -2.5" stroke="#fff" stroke-width="1" stroke-linecap="round" fill="none" opacity=".85"/><path d="M40.72 46.80C40.81 47.43 41.02 48.37 40.60 48.88C40.18 49.39 38.96 49.83 38.17 49.86C37.39 49.89 36.63 49.37 35.87 49.05C35.12 48.73 33.92 48.47 33.63 47.93C33.33 47.39 33.74 46.39 34.10 45.81C34.47 45.23 35.11 44.92 35.81 44.46C36.52 44.01 37.61 42.99 38.32 43.09C39.02 43.20 39.63 44.49 40.03 45.10C40.43 45.72 40.62 46.17 40.72 46.80z" fill="#b8862a"/><path d="M40.22 46.00C40.31 46.63 40.52 47.57 40.10 48.08C39.68 48.59 38.46 49.03 37.67 49.06C36.89 49.09 36.13 48.57 35.37 48.25C34.62 47.93 33.42 47.67 33.13 47.13C32.83 46.59 33.24 45.59 33.60 45.01C33.97 44.43 34.61 44.12 35.31 43.66C36.02 43.21 37.11 42.19 37.82 42.29C38.52 42.40 39.13 43.69 39.53 44.30C39.93 44.92 40.12 45.37 40.22 46.00z" fill="#e8b84a"/><path d="M34.9 45.8q0.6 -2.1 2.5 -2.3" stroke="#fff" stroke-width="1" stroke-linecap="round" fill="none" opacity=".85"/><path d="M50.43 39.80C50.31 40.53 49.94 41.18 49.42 41.76C48.89 42.34 48.09 43.17 47.27 43.30C46.46 43.43 45.26 42.94 44.53 42.53C43.79 42.13 43.31 41.54 42.86 40.86C42.42 40.18 41.54 39.03 41.85 38.45C42.16 37.86 43.83 37.58 44.71 37.33C45.60 37.07 46.24 36.89 47.14 36.90C48.04 36.91 49.56 36.89 50.11 37.38C50.66 37.86 50.54 39.07 50.43 39.80z" fill="#66742e"/><path d="M49.93 39.00C49.81 39.73 49.44 40.38 48.92 40.96C48.39 41.54 47.59 42.37 46.77 42.50C45.96 42.63 44.76 42.14 44.03 41.73C43.29 41.33 42.81 40.74 42.36 40.06C41.92 39.38 41.04 38.23 41.35 37.65C41.66 37.06 43.33 36.78 44.21 36.53C45.10 36.27 45.74 36.09 46.64 36.10C47.54 36.11 49.06 36.09 49.61 36.58C50.16 37.06 50.04 38.27 49.93 39.00z" fill="#94a24a"/><path d="M43.8 38.8q0.6 -2.2 2.6 -2.4" stroke="#fff" stroke-width="1" stroke-linecap="round" fill="none" opacity=".85"/><path d="M48.50 28.80C48.43 29.41 47.59 30.02 47.02 30.49C46.46 30.96 45.85 31.46 45.12 31.61C44.39 31.76 43.14 31.76 42.62 31.41C42.09 31.07 42.21 30.13 41.97 29.54C41.73 28.94 41.07 28.38 41.19 27.84C41.31 27.30 42.06 26.50 42.69 26.30C43.33 26.09 44.20 26.52 44.98 26.61C45.77 26.70 46.83 26.47 47.42 26.84C48.01 27.21 48.56 28.19 48.50 28.80z" fill="#c46e62"/><path d="M48.00 28.00C47.93 28.61 47.09 29.22 46.52 29.69C45.96 30.16 45.35 30.66 44.62 30.81C43.89 30.96 42.64 30.96 42.12 30.61C41.59 30.27 41.71 29.33 41.47 28.74C41.23 28.14 40.57 27.58 40.69 27.04C40.81 26.50 41.56 25.70 42.19 25.50C42.83 25.29 43.70 25.72 44.48 25.81C45.27 25.90 46.33 25.67 46.92 26.04C47.51 26.41 48.06 27.39 48.00 28.00z" fill="#ef9c8e"/><path d="M42.0 27.8q0.5 -2.0 2.3 -2.2" stroke="#fff" stroke-width="1" stroke-linecap="round" fill="none" opacity=".85"/><path d="M37.49 31.80C37.52 32.37 36.70 33.16 36.12 33.56C35.55 33.96 34.79 34.02 34.02 34.18C33.26 34.34 32.23 34.73 31.54 34.51C30.86 34.29 30.00 33.42 29.90 32.85C29.80 32.27 30.64 31.64 30.94 31.06C31.24 30.47 31.17 29.70 31.71 29.32C32.25 28.94 33.46 28.65 34.16 28.80C34.87 28.94 35.38 29.67 35.93 30.17C36.48 30.67 37.45 31.23 37.49 31.80z" fill="#cfc6b4"/><path d="M36.99 31.00C37.02 31.57 36.20 32.36 35.62 32.76C35.05 33.16 34.29 33.22 33.52 33.38C32.76 33.54 31.73 33.93 31.04 33.71C30.36 33.49 29.50 32.62 29.40 32.05C29.30 31.47 30.14 30.84 30.44 30.26C30.74 29.67 30.67 28.90 31.21 28.52C31.75 28.14 32.96 27.85 33.66 28.00C34.37 28.14 34.88 28.87 35.43 29.37C35.98 29.87 36.95 30.43 36.99 31.00z" fill="#fbf7ee"/><path d="M31.1 30.8q0.5 -1.9 2.2 -2.0" stroke="#fff" stroke-width="1" stroke-linecap="round" fill="none" opacity=".85"/><ellipse cx="21" cy="33" rx="3.8" ry="3.1" transform="rotate(-20 21 33)" fill="#3a2a1c"/><path d="M20.24 35.66 L9.92 23.41 L13.20 20.46 L24.29 32.00z" fill="#5a3f22" opacity=".22"/><path d="M18.64 34.46 L8.32 22.21 L11.60 19.26 L22.69 30.80z" fill="#a8322b"/><path d="M8.01 22.49 L5.73 19.97 L9.64 16.45 L11.91 18.98z" fill="#d8b35a"/><path d="M5.58 20.11 L3.74 17.59 L4.07 14.20 L7.48 14.22 L9.79 16.31z" fill="#6b4a2e"/><path d="M4.09 17.68 L4.07 14.20 L7.53 14.58z" fill="#a8322b"/><path d="M19.83 34.38 L15.74 15.81 L20.02 14.75 L25.13 33.05z" fill="#5a3f22" opacity=".22"/><path d="M18.23 33.18 L14.14 14.61 L18.42 13.55 L23.53 31.85z" fill="#3f6b52"/><path d="M13.74 14.71 L12.91 11.42 L18.01 10.15 L18.83 13.44z" fill="#d8b35a"/><path d="M12.71 11.47 L12.26 8.38 L14.15 5.54 L17.16 7.16 L18.21 10.09z" fill="#6b4a2e"/><path d="M12.54 8.62 L14.15 5.54 L17.02 7.50z" fill="#94a24a"/><path d="M20.07 33.05 L24.21 18.63 L28.49 19.69 L25.37 34.38z" fill="#5a3f22" opacity=".22"/><path d="M18.47 31.85 L22.61 17.43 L26.89 18.49 L23.77 33.18z" fill="#e0b85c"/><path d="M22.20 17.33 L23.03 14.03 L28.12 15.30 L27.30 18.60z" fill="#d8b35a"/><path d="M22.82 13.98 L23.88 11.04 L26.88 9.42 L28.77 12.26 L28.32 15.35z" fill="#6b4a2e"/><path d="M24.01 11.39 L26.88 9.42 L28.49 12.50z" fill="#ef9c8e"/><path d="M17.4 33.9a3.8 3.1 -20 0 0 7.2 -1.6z" fill="#ecdcb4" stroke="#241f1a" stroke-width="1.4" stroke-linecap="round"/><g class="i"><path d="M7 37C6 25 18 17 33 17c15 0 25 8 25 19 0 12-11 20-26 20-8 0-10-4-14-4-6 0-10-6-11-15z"/><ellipse cx="21" cy="33" rx="3.8" ry="3.1" transform="rotate(-20 21 33)" class="t"/><path d="M18.64 34.46 L8.32 22.21 L11.60 19.26 L22.69 30.80 L5.73 19.97 L9.64 16.45z" class="t"/><path d="M5.58 20.11 L3.74 17.59 L4.07 14.20 L7.48 14.22 L9.79 16.31z" class="t"/><path d="M8.01 22.49L11.91 18.98" class="t"/><path d="M18.23 33.18 L14.14 14.61 L18.42 13.55 L23.53 31.85 L12.91 11.42 L18.01 10.15z" class="t"/><path d="M12.71 11.47 L12.26 8.38 L14.15 5.54 L17.16 7.16 L18.21 10.09z" class="t"/><path d="M13.74 14.71L18.83 13.44" class="t"/><path d="M18.47 31.85 L22.61 17.43 L26.89 18.49 L23.77 33.18 L23.03 14.03 L28.12 15.30z" class="t"/><path d="M22.82 13.98 L23.88 11.04 L26.88 9.42 L28.77 12.26 L28.32 15.35z" class="t"/><path d="M22.20 17.33L27.30 18.60" class="t"/></g></g></svg>' +
          '<span class="arc-faq__q">Who will want to read my book and why?</span>' +
          '<span class="arc-faq__toggle" aria-hidden="true"></span></summary>' +
          '<div class="arc-faq__a">' +
            '<p><em>The Blood of a Begonia</em> is for women who read pop culture closely, for what it reveals about how we live, what we want, and what we&rsquo;re willing to admit to wanting. They read <em>All Fours</em> and argued about it at book club. They watched <em>The Secret Lives of Mormon Wives</em> and noticed how quickly the conversation turned to judging the women. They&rsquo;re curious about swinging, throuples, and polyamory, whether or not they&rsquo;d ever try them, because those arrangements raise questions about marriage that most of us never ask out loud.</p>' +
            '<p>They&rsquo;ll want this novel because it takes on the question at the center of all of it: Who gets to want more, who sets the rules, and what happens when a woman wants something she was never taught to want? And they&rsquo;ll want to talk about it afterward, because the novel doesn&rsquo;t settle that question for them. It&rsquo;s also for Southern women, who will recognize both the pleasure of belonging to a place and the cost of staying in its good graces.</p>' +
          '</div></details>' +
        '</div></div></div>' +
      '</section>' +
      // meet the author
      '<section class="arc-sheet arc-author" aria-labelledby="author-title">' +
        '<figure class="arc-author__portrait"><img src="assets/headshot.jpg" alt="Emily Hill" loading="lazy"></figure>' +
        '<div class="arc-author__text">' +
          '<p class="arc-sheet__kicker">Meet the author</p>' +
          '<h2 class="arc-author__name" id="author-title">Emily Hill</h2>' +
          '<p>I&rsquo;m a Southern belle like Meredith, drawn to how the Deep South demands much and gives little, especially to women.</p>' +
          '<p>A marketing professional with over eight years of experience, I earned my master&rsquo;s at Old Dominion University, where <a href="https://digitalcommons.odu.edu/communication_etds/35/" rel="noopener">my thesis</a> explored BookTok, community agency, and how readers discover books. I also teach audiences, media analysis, and pop culture as an adjunct professor at ODU and LSU.</p>' +
        '</div>' +
      '</section>' +
      '</div>' +
      // the rest of the writing: the thesis in full, then the other published pieces
      '<section class="works" aria-labelledby="works-title">' +
        '<header class="works__head"><p class="kicker">Read me</p><h2 id="works-title">Other Published Work</h2></header>' +
        '<article class="thesis">' +
          '<div class="thesis__head"><div>' +
          '<p class="works__label">Master&rsquo;s thesis &middot; 2025</p>' +
          '<h3 class="thesis__title"><a href="https://digitalcommons.odu.edu/communication_etds/35/" rel="noopener">Reading the Romance Reader: BookTok, Algorithmic Subjugation, and the Fight for Cultural Legitimacy</a></h3>' +
          '<p class="works__cite">Hill, E. M. (2025). Master of Arts thesis, Communication &amp; Theatre Arts, Old Dominion University. <a href="https://doi.org/10.25777/67hy-yr98" rel="noopener">DOI: 10.25777/67hy-yr98</a></p>' +
          '</div>' +
          '<aside class="thesis__side">' +
              '<a class="btn btn--solid thesis__read" href="https://digitalcommons.odu.edu/communication_etds/35/" rel="noopener">Read the thesis</a>' +
              '<div class="thesis__metrics" hidden>' +
                '<h4>Readership</h4>' +
                '<plumx-widget type="artifact" identifier-type="doi" identifier="10.25777/67hy-yr98" display="badge" site="plumx" theme="liberty" config=\'{"hideWhenEmpty":true,"popupDirection":"right","printSize":"large","detailsLinkBaseUrl":"https://plumx.elsevier.com/a"}\'></plumx-widget>' +
              '</div>' +
            '</aside>' +
          '</div>' +
          '<div class="thesis__grid">' +
            '<div class="thesis__abstract" data-collapse="Read the full abstract">' +
              '<h4>Abstract</h4>' +
              '<p>This thesis examines the transformation of romance reader identity through the lens of BookTok, investigating how digital platforms grant cultural legitimacy while simultaneously subjugating community practices to algorithmic control. Romance readers historically developed emotional labor practices, counter-public formation strategies, and fan-driven meaning-making to resist decades of cultural marginalization. Through analysis of TikTok&rsquo;s platform attributes, user behaviors, and the viral Tillie Cole controversy, this study traces how BookTok converts these resistant practices into behavioral data optimized for engagement rather than authentic discourse. The research employs theoretical frameworks including Janice Radway&rsquo;s ethnographic analysis, Shoshana Zuboff&rsquo;s surveillance capitalism, Nick Srnicek&rsquo;s platform capitalism, and Nancy Fraser&rsquo;s counterpublic theory to examine three critical dimensions: first, how romance readers developed emotional labor as cultural resistance; second, how TikTok&rsquo;s technological affordances exploit these historical practices; and third, how platform and surveillance capitalism converge to create an algorithmic hive mind that fragments community solidarity. Findings reveal that while romance readers achieve unprecedented mainstream visibility and influence through BookTok, this cultural legitimacy operates within systems fundamentally indifferent to community welfare.</p>' +
              '<p>This transformation has broader implications for participatory cultures in digital spaces, revealing how surveillance capitalism can weaponize communities&rsquo; greatest strengths of emotional authenticity, defensive solidarity, and collective meaning-making into extractable vulnerabilities. The thesis examines how many romance readers navigate tensions between algorithmic visibility and autonomous community practices, arguing that for significant segments of this community, the pursuit of cultural legitimacy has produced not liberation, but new forms of digital containment and subjugation disguised as empowerment.</p>' +
            '</div>' +
          '</div>' +
          '<div class="thesis__defense">' +
            '<h4>The thesis defense</h4>' +
            // a cover card stands in for Canva's viewer, which is heavy; the deck loads only when asked for
            '<div class="embed16x9 deck" data-src="https://www.canva.com/design/DAG1_LjUa2E/Rus8krM1B10mFc2k1P2zYg/view?embed">' +
              '<button class="deck__cover" type="button" aria-label="View the presentation: Reading the Romance Reader, a thesis defense by Emily Hill">' +
                '<img src="assets/thesis-defense-cover-960.jpg" srcset="assets/thesis-defense-cover-960.jpg 960w, assets/thesis-defense-cover.jpg 1920w" sizes="(max-width: 1100px) 100vw, 1000px" width="1920" height="1080" alt="" loading="lazy">' +
                '<span class="deck__play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>View the presentation</span>' +
              '</button>' +
            '</div>' +
            '<p class="works__credit"><a href="https://www.canva.com/design/DAG1_LjUa2E/Rus8krM1B10mFc2k1P2zYg/view?utm_content=DAG1_LjUa2E&amp;utm_campaign=designshare&amp;utm_medium=embeds&amp;utm_source=link" target="_blank" rel="noopener">Thesis Defense</a> by Emily Hill</p>' +
          '</div>' +
        '</article>' +
        '<ul class="works__list">' +
          '<li class="works__item--cover"><a class="works__cover" href="https://link.springer.com/chapter/10.1007/978-3-032-20388-5_21" rel="noopener" tabindex="-1" aria-hidden="true"><img src="assets/palgrave-handbook.jpg" width="500" height="753" alt="" loading="lazy"></a><div><p class="works__label">Book chapter &middot; 2026</p><h3><a href="https://link.springer.com/chapter/10.1007/978-3-032-20388-5_21" rel="noopener">Towards Positive Food Communication Systems</a></h3><p class="works__cite">Socha, T. J., Hill, E., et al. (2026). In T. J. Socha (Ed.), <em>The Palgrave Handbook of Positive Communication for Livable Futures</em>. Palgrave Macmillan. <a href="https://doi.org/10.1007/978-3-032-20388-5_21" rel="noopener">DOI: 10.1007/978-3-032-20388-5_21</a></p><p class="works__more"><a href="https://link.springer.com/chapter/10.1007/978-3-032-20388-5_21" rel="noopener">Read the chapter on Springer</a></p></div></li>' +
          '<li><p class="works__label">Book &middot; In press</p><h3>Designing Positive Family Communication <span class="works__with">with Thomas Socha</span></h3><p class="works__cite">Socha, T. J., &amp; Hill, E. Old Dominion University.</p></li>' +
        '</ul>' +
      '</section>' +
      '<dialog class="signup" id="arc-signup" aria-labelledby="signup-title">' +
        '<form class="signup__card" id="arc-signup-form" action="https://script.google.com/macros/s/AKfycbwvI33WBWYR7P89TAl43bahbsJ0EIrwF7M3W-RjgMROPPiN7fM4Gkq_hSx6ZOl4qGVQow/exec" method="POST" target="arc-signup-sink" novalidate>' +
          '<button class="signup__close" type="button" data-close aria-label="Close">&times;</button>' +
          '<p class="signup__lead">Be among the first to read</p>' +
          '<h2 class="signup__title" id="signup-title">The Blood of a&nbsp;Begonia</h2>' +
          '<p class="signup__note">Advance reader copies go out before publication. Leave your name and email and I&rsquo;ll write when yours is ready.</p>' +
          '<div class="signup__row">' +
            '<div class="signup__field"><label for="arc-first-name">First name</label><input id="arc-first-name" name="firstName" type="text" autocomplete="given-name" maxlength="100" required autofocus></div>' +
            '<div class="signup__field"><label for="arc-last-name">Last name</label><input id="arc-last-name" name="lastName" type="text" autocomplete="family-name" maxlength="100" required></div>' +
          '</div>' +
          '<div class="signup__field"><label for="arc-email">Email</label><input id="arc-email" name="email" type="email" autocomplete="email" maxlength="254" required></div>' +
          '<label class="signup__consent"><input name="consent" type="checkbox" value="yes" required><span>I&rsquo;d like to receive an advance reader copy of <em>The Blood of a Begonia</em> and occasional emails from Emily Hill about it. I can unsubscribe at any time.</span></label>' +
          '<button class="signup__submit" type="submit">Count me in</button>' +
          '<p class="signup__msg" role="status" aria-live="polite"></p>' +
        '</form>' +
      '</dialog>' +
      // the form posts into this hidden frame, so Google's reply page is never shown
      '<iframe name="arc-signup-sink" title="Sign-up response" hidden></iframe>',
    letter: "W",
    visibility: "public",
    tagline: "Books, essays, and the romance of a good sentence.",
    summary: "Writing about readers, fandom, and the stories communities gather around.",
    sections: []   // the published work is set out in full in the promo above
  },
  {
    slug: "creator",
    article: "a",
    title: "Content Creator",
    letter: "C",
    visibility: "public",
    tagline: "Making the kind of content I also study.",
    summary: "Books, fandom, and the platforms that shape both — made by someone who studies them, too.",
    sections: []
  }
];

/* --------------------------------------------------------------------------
   Shared helpers
   -------------------------------------------------------------------------- */
window.EMH = (function () {
  var KEY = "emh-pass";
  var params = new URLSearchParams(location.search);
  var viaLink = false;

  function bytes(b64) { return Uint8Array.from(atob(b64), function (c) { return c.charCodeAt(0); }); }

  function decrypt(pass, box) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey("raw", enc.encode(pass), "PBKDF2", false, ["deriveKey"])
      .then(function (base) {
        return crypto.subtle.deriveKey({ name: "PBKDF2", salt: bytes(box.salt), iterations: box.iter, hash: "SHA-256" },
          base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      })
      .then(function (key) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(box.iv) }, key, bytes(box.data)); })
      .then(function (buf) { return JSON.parse(new TextDecoder().decode(buf)); });
  }

  // Try a password against every locked persona; resolves true if anything opened.
  function unlock(pass) {
    var locked = window.LOCKED || {};
    if (!pass || !window.crypto || !crypto.subtle) return Promise.resolve(false);
    var jobs = window.PERSONAS.filter(function (p) { return locked[p.slug] && !p.unlocked; }).map(function (p) {
      return decrypt(pass, locked[p.slug]).then(function (content) {
        Object.assign(p, content);
        p.unlocked = true;
        return true;
      }, function () { return false; });
    });
    return Promise.all(jobs).then(function (r) {
      var ok = r.indexOf(true) >= 0;
      if (ok) { try { sessionStorage.setItem(KEY, pass); } catch (e) {} }
      return ok;
    });
  }

  // On load: a password in the link (?intro=...) or one entered earlier this session.
  var fromLink = params.get("intro");
  var stored = null;
  try { stored = sessionStorage.getItem(KEY); } catch (e) {}
  var ready = unlock(fromLink || stored).then(function (ok) {
    if (fromLink) {
      viaLink = ok;
      params.delete("intro");                       // keep the password out of the address bar
      var q = params.toString();
      history.replaceState(null, "", location.pathname + (q ? "?" + q : "") + location.hash);
    }
    return ok;
  });

  function isOpen(p) { return p.visibility === "public" || !!p.unlocked; }
  function isVisible(p) { return p.visibility !== "hidden" || !!p.unlocked; }

  // Wraps [[placeholder]] copy in a visible marker.
  function fill(text) {
    return String(text).replace(/\[\[(.+?)\]\]/g, '<span class="todo">$1</span>');
  }

  return {
    ready: ready, unlock: unlock, isOpen: isOpen, isVisible: isVisible, fill: fill,
    arrivedByLink: function () { return viaLink; }
  };
})();
