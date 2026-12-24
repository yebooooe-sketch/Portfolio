/* ==========================================================================
   EDIT THIS FILE to make the site yours.
   Everything personal (name, links, projects, experience) lives here.
   ========================================================================== */
window.SITE = {
  name: 'Fahmi Puarada',
  firstName: 'Fahmi',
  logo: 'fh.p',                       // text inside the "selection box" logo
  role: 'Social Media Officer',
  city: 'Purwokerto, ID',
  cityLong: 'Purwokerto, Indonesia',
  timezone: 'Asia/Jakarta',           // used by the clock pill
  status: 'Open to new roles',
  email: 'puarada.fahmi@gmail.com',
  resume: '',                         // link to your resume PDF (e.g. 'files/cv.pdf'); empty hides the resume icon
  formEndpoint: '',                   // optional: a Formspree/Getform URL; empty = messages are only simulated
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohammad-fahmi-fauzi-puarada-8642b5283' },
    { label: 'Email', href: 'mailto:puarada.fahmi@gmail.com' },
  ],
  worksIntro: ['Ideas into stories.', 'Stories into content people watch.'],
  aboutText: 'Hello, my name is Fahmi. I’m a Social Media Officer and Video Editor at Ethos Kreatif Indonesia, based in Purwokerto, ID. A Sociology graduate who plans, scripts and edits content that connects with people.',
  homeBubbles: ['hi there!', 'that tickles :)', 'click an icon!', 'welcome!', 'hehe', 'nice to meet you'],
  experience: {
    left: [
      ['Video Editor (2026 ~)', '@ Ethos Kreatif Indonesia'],
      ['Product Designer (2021 - 2022)', '@ Elsey.Co'],
      ['Equipment Coordinator (2019)', '@ Banyumas Volleyball Championship'],
      ['Sociology, S1 (2016 - 2023)', '@ Universitas Jenderal Soedirman'],
    ],
    right: [
      ['Social Media Officer (2024 - 2026)', '@ Ethos Kreatif Indonesia'],
      ['Internship (2019)', '@ Dinas Sosial Kab. Ciamis'],
      ['Training & Development Staff (2018)', '@ Unsoed Volleyball Unit'],
    ],
  },
  skills: [   // [label, short, background, text colour]
    ['Microsoft Office', 'Of', '#d83b01', '#fff'], ['Google Workspace', 'G', '#fff', '#4285f4'], ['CorelDRAW', 'Cd', '#1a1a1a', '#7dc242'],
    ['Photoshop', 'Ps', '#001e36', '#31a8ff'], ['Illustrator', 'Ai', '#330000', '#ff9a00'], ['CapCut', 'Cc', '#000', '#fff'], ['Spreadsheet', 'Sh', '#0f9d58', '#fff'],
  ],
  // Six work samples. These describe the kinds of work in the CV; swap in real samples when ready.
  // `art` is a CSS background used as placeholder artwork — replace with `image: 'images/x.jpg'`.
  projects: [
    { slug: 'short-form-video', title: 'Short-form Video', short: 'Reels', kind: 'Video Editing', line: 'Hooks, pacing and captions that hold attention.', letter: '▶', bg: '#111', fg: '#fff',
      art: 'linear-gradient(#fff, #f4f4f6) 50% 50% / 28% 58% no-repeat, linear-gradient(#141414, #141414) 50% 50% / 31% 62% no-repeat, linear-gradient(135deg, #ffd6f2, #f6a6d9)', role: 'Video Editor', duration: '2026 – now', tools: 'CapCut', platform: 'Instagram Reels, Shopee Video' },
    { slug: 'live-stream', title: 'Live Stream Content', short: 'Live', kind: 'Social Media', line: 'Planning and reviewing live sessions that sell.', letter: '●', bg: '#ee4d2d', fg: '#fff',
      art: 'radial-gradient(28% 22% at 68% 30%, rgba(255,255,255,.95), transparent 70%), radial-gradient(140% 55% at 25% 100%, #2c3a1f 0 60%, transparent 61%), linear-gradient(180deg, #e3e9ec, #b9c6cc 62%, #6b7a52)', role: 'Social Media Officer', duration: '2024 – 2026', tools: 'Spreadsheet, Google tools', platform: 'Shopee Live' },
    { slug: 'content-strategy', title: 'Content Strategy', short: 'Strategy', kind: 'Social Media', line: 'Content plans built on trends and data.', letter: '↗', bg: '#0b33f2', fg: '#fff',
      art: 'radial-gradient(45% 60% at 30% 70%, #2f4a1c, transparent 70%), radial-gradient(40% 55% at 75% 65%, #1f3312, transparent 70%), linear-gradient(180deg, #e8e6dc 0%, #c9c38a 40%, #2b3a17 100%)', role: 'Social Media Officer', duration: '2024 – 2026', tools: 'Spreadsheet, Google tools', platform: 'Instagram, Shopee' },
    { slug: 'scripts-briefs', title: 'Scripts & Briefs', short: 'Scripts', kind: 'Copywriting', line: 'From idea to script to shoot-ready brief.', letter: '✎', bg: '#fff', fg: '#000',
      art: 'linear-gradient(90deg, transparent 45%, #1b1b1b 45% 55%, transparent 55%) 50% 30% / 100% 50% no-repeat, radial-gradient(22% 6% at 50% 82%, #a99f90, transparent 70%), linear-gradient(160deg, #f3efe9, #d9d2c6)', role: 'Social Media Officer', duration: '2024 – 2026', tools: 'Google Docs', platform: 'Short-form video' },
    { slug: 'logo-merch', title: 'Logo & Merchandise', short: 'Elsey.Co', kind: 'Graphic Design', line: 'Logos, ID cards and merch for a growing brand.', letter: 'E', bg: '#ef7300', fg: '#fff',
      art: 'radial-gradient(35% 45% at 45% 60%, #c99a2e, #8a6516 70%, transparent 71%), linear-gradient(160deg, #f4e3c3, #d8b885)', role: 'Product Designer', duration: '2021 – 2022', tools: 'CorelDRAW, Illustrator', platform: 'Print & merchandise' },
    { slug: 'banner-design', title: 'Banner Design', short: 'Banners', kind: 'Graphic Design', line: 'Promotional visuals that read at a glance.', letter: 'B', bg: '#ff2bc2', fg: '#fff',
      art: 'linear-gradient(#fbfaf8, #ecebe8) 50% 44% / 52% 30% no-repeat, linear-gradient(#202020, #202020) 50% 42% / 56% 35% no-repeat, linear-gradient(#d4d4d4, #8f8f8f) 50% 64% / 70% 2.5% no-repeat, linear-gradient(180deg, #f7f5f2 0 78%, #101010 78%)', role: 'Product Designer', duration: '2021 – 2022', tools: 'Photoshop, Illustrator', platform: 'Print & digital' },
  ],
};
