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
  // Six projects, two per category (orange = Social Media, blue = Graphic Design, green = Video Editing).
  // `images` are shown on a `board` colour; `did` is the "What I did" list on the case study page.
  projects: [
    { slug: 'zymuno-flash-sale', title: 'Zymuno Kartini Days Flash Sale', short: 'Flash Sale', kind: 'Social Media', letter: '%', bg: '#e8673a', fg: '#fff', board: '#f8eeea',
      line: 'A Kartini Days flash sale post for Zymuno Official Store.', about: 'A promo post for Zymuno Official Store’s Kartini Days flash sale, pairing the products with a Kartini portrait and the discount and free-shipping offer.',
      role: 'Social Media Officer', year: '2024 – now', platform: 'Social media',
      did: ['Content idea tied to the campaign moment', 'Copy and visual layout in Zymuno’s brand style'],
      images: [{ src: 'images/works/zymuno-kartini.jpg', alt: 'Kartini Days flash sale poster with Zymuno products beside a Kartini portrait in a gold frame' }] },
    { slug: 'sweet-after-tears', title: 'Sweet After Tears × Silentum', short: 'Silentum', kind: 'Graphic Design', letter: 'S', bg: '#3f9bd9', fg: '#fff', board: '#d7f7f6',
      line: 'Posters for a limited collab and its pre-order close.', about: 'Two posters for the Sweet After Tears × Silentum collab: the launch visual and a thank-you post announcing that pre-orders had closed.',
      role: 'Visual Designer', year: '2024 – now', platform: 'Poster & social media',
      did: ['Visual concept and layout', 'Typography and photo treatment'],
      images: [{ src: 'images/works/sat-poster.jpg', alt: 'Sweet After Tears poster with three people sitting under large yellow headline text' }, { src: 'images/works/sat-preorder-closed.jpg', alt: 'Blue calendar poster announcing that pre-orders are officially closed' }] },
    { slug: 'zymuno-explainers', title: 'Zymuno Explainer Videos', short: 'Explainers', kind: 'Video Editing', letter: '?', bg: '#1a5632', fg: '#dff7e4', board: '#d9f8e2',
      line: 'Short videos on product facts and how to check out.', about: 'Vertical short-form videos for Zymuno: a “Banyak yang gak sadar” product fact video and a step-by-step guide to checking out.',
      role: 'Video Editor', year: '2024 – now', platform: 'Short-form video (9:16)',
      did: ['Hook and opening for the first seconds', 'Editing: pacing, text overlays and subtitles'],
      images: [{ src: 'images/works/video-gak-sadar.jpg', alt: 'Video cover reading Banyak yang gak sadar with a presenter pointing up' }, { src: 'images/works/video-cara-checkout.jpg', alt: 'Video cover reading Cara checkout Zymuno with a presenter in a thinking pose' }] },
    { slug: 'zymuno-seasonal', title: 'Zymuno Seasonal Posts', short: 'Seasonal', kind: 'Social Media', letter: '☾', bg: '#e8673a', fg: '#fff', board: '#f8eeea',
      line: 'Ramadhan and Easter posts for Zymuno’s feed.', about: 'Seasonal posts for Zymuno Official Store: a Ramadhan “Takjil Favorit” engagement post asking followers to vote in the comments, and an Easter greeting.',
      role: 'Social Media Officer', year: '2024 – now', platform: 'Social media',
      did: ['Engagement idea and caption prompt', 'Copy and visual layout in Zymuno’s brand style'],
      images: [{ src: 'images/works/zymuno-takjil.jpg', alt: 'Ramadhan post Takjil Favorit Sobat Zymuno showing onde-onde, es campur and risoles' }, { src: 'images/works/zymuno-paskah.jpg', alt: 'Easter greeting poster with eggs in a nest and candlelight' }] },
    { slug: 'teras-sore-matcha', title: 'Teras Sore Matcha Series', short: 'Teras Sore', kind: 'Graphic Design', letter: 'm', bg: '#3f9bd9', fg: '#fff', board: '#d7f7f6',
      line: 'An illustrated drink menu for a matcha series.', about: 'A menu for Teras Sore’s matcha series with six drinks, each shown as a cut-out glass with a hand-lettered label.',
      role: 'Visual Designer', year: '2024 – now', platform: 'Menu design',
      did: ['Menu layout and hierarchy', 'Hand-lettered labels and colour coding per drink'],
      images: [{ src: 'images/works/teras-sore-matcha.jpg', alt: 'Teras Sore matcha series menu with six drinks such as matcha latte, hojicha latte and strawberry milk' }] },
    { slug: 'zymuno-bundling', title: 'Zymuno Bundle Promo', short: 'Bundling', kind: 'Video Editing', letter: '▶', bg: '#1a5632', fg: '#dff7e4', board: '#d9f8e2',
      line: 'A short promo video for Zymuno Fit bundle packages.', about: 'A vertical promo video announcing Zymuno Fit bundle packages, with a presenter over a bold orange branded background.',
      role: 'Video Editor', year: '2024 – now', platform: 'Short-form video (9:16)',
      did: ['Hook and opening for the first seconds', 'Editing: pacing, text overlays and subtitles'],
      images: [{ src: 'images/works/video-paket-bundling.jpg', alt: 'Video cover reading Paket Bundling with a presenter pointing up on an orange background' }] },
  ],
};
