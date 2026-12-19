/* ==========================================================================
   EDIT THIS FILE to make the site yours.
   Everything personal (name, links, projects, experience) lives here.
   ========================================================================== */
window.SITE = {
  name: 'Nara Putri',
  firstName: 'Nara',
  logo: 'na.p',                       // text inside the "selection box" logo
  role: 'Product Designer',
  city: 'Jakarta, ID',
  cityLong: 'Jakarta, Indonesia',
  timezone: 'Asia/Jakarta',           // used by the clock pill
  status: 'Open to new roles',
  email: 'hello@example.com',
  resume: '#',                        // link to your resume PDF
  formEndpoint: '',                   // optional: a Formspree/Getform URL; empty = messages are only simulated
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Behance', href: 'https://www.behance.net/' },
    { label: 'Email', href: 'mailto:hello@example.com' },
    { label: 'Resume', href: '#' },
  ],
  aboutText: 'Hello, my name is Nara. I’m a Product Designer at Studio Laut, based in Jakarta, ID. I love creating interactive and inclusive designs that make products feel effortless to use.',
  homeBubbles: ['hi there!', 'that tickles :)', 'click an icon!', 'welcome!', 'hehe', 'nice to meet you'],
  experience: {
    left: [
      ['Product Designer (2026 ~)', '@ Studio Laut'],
      ['Digital Designer (2024 - 2026)', '@ Arunika'],
      ['UX Designer (2024)', '@ Kopi Lab'],
      ['UX/UI Designer (2023)', '@ Tunas'],
    ],
    right: [
      ['UI Designer (2026)', '@ Halo Works'],
      ['Data UX Designer (2024 - 2025)', '@ Pasar Data'],
      ['Graphic Designer (2023 - 2024)', '@ Rumah Studio'],
      ['Marketing Intern (2022 - 2023)', '@ Rumah Studio'],
    ],
  },
  skills: [   // [label, short, background, text colour]
    ['Figma', 'Fi', '#1e1e1e', '#fff'], ['Illustrator', 'Ai', '#330000', '#ff9a00'], ['Photoshop', 'Ps', '#001e36', '#31a8ff'],
    ['ChatGPT', 'GP', '#fff', '#000'], ['Claude', 'Cl', '#d97757', '#fff'], ['Notion', 'N', '#fff', '#000'], ['Framer', 'Fr', '#000', '#fff'],
  ],
  // Six projects. `art` is a CSS background used as placeholder artwork — replace with `image: 'images/x.jpg'`.
  projects: [
    { slug: 'harbor', title: 'Harbor', short: 'Harbor', kind: 'Product Design', line: 'Two portals, one system.', letter: 'H', bg: '#0b33f2', fg: '#fff',
      art: 'radial-gradient(28% 22% at 68% 30%, rgba(255,255,255,.95), transparent 70%), radial-gradient(140% 55% at 25% 100%, #2c3a1f 0 60%, transparent 61%), linear-gradient(180deg, #e3e9ec, #b9c6cc 62%, #6b7a52)', role: 'Product Designer', duration: '7 months', tools: 'Figma', platform: 'Desktop & mobile app' },
    { slug: 'kilau', title: 'kilau', short: 'kilau', kind: 'UI Design', line: 'Crafted to captivate.', letter: 'k·', bg: '#fff', fg: '#000',
      art: 'linear-gradient(90deg, transparent 45%, #1b1b1b 45% 55%, transparent 55%) 50% 30% / 100% 50% no-repeat, radial-gradient(22% 6% at 50% 82%, #a99f90, transparent 70%), linear-gradient(160deg, #f3efe9, #d9d2c6)', role: 'UI Designer', duration: '1 year', tools: 'Figma, Photoshop', platform: 'Web' },
    { slug: 'studio-201', title: 'Studio Seribu', short: 'Seribu', kind: 'UI Design', line: 'From moodboards to live code.', letter: '—', bg: '#ef7300', fg: '#fff',
      art: 'linear-gradient(#fbfaf8, #ecebe8) 50% 44% / 52% 30% no-repeat, linear-gradient(#202020, #202020) 50% 42% / 56% 35% no-repeat, linear-gradient(#d4d4d4, #8f8f8f) 50% 64% / 70% 2.5% no-repeat, linear-gradient(180deg, #f7f5f2 0 78%, #101010 78%)', role: 'UI Designer', duration: '3 months', tools: 'Figma, Framer', platform: 'Web' },
    { slug: 'badak', title: 'Badak', short: 'Badak', kind: 'UX Design', line: 'Making networking feel effortless.', letter: 'B', bg: '#ff2bc2', fg: '#fff',
      art: 'linear-gradient(#fff, #f4f4f6) 50% 50% / 28% 58% no-repeat, linear-gradient(#141414, #141414) 50% 50% / 31% 62% no-repeat, linear-gradient(135deg, #ffd6f2, #f6a6d9)', role: 'UX Designer', duration: '4 months', tools: 'Figma', platform: 'iOS & Android' },
    { slug: 'pinus', title: 'Pinus & Co', short: 'P&C', kind: 'Product Design', line: 'One dashboard, built for every role.', letter: '❦', bg: '#fff', fg: '#3d7a2a',
      art: 'radial-gradient(45% 60% at 30% 70%, #2f4a1c, transparent 70%), radial-gradient(40% 55% at 75% 65%, #1f3312, transparent 70%), linear-gradient(180deg, #e8e6dc 0%, #c9c38a 40%, #2b3a17 100%)', role: 'Product Designer', duration: '6 months', tools: 'Figma', platform: 'Web dashboard' },
    { slug: 'renjana', title: 'Renjana', short: 'Renjana', kind: 'Product Design', line: 'Studio craft, reimagined.', letter: 'R', bg: '#1e1e1e', fg: '#fff',
      art: 'radial-gradient(35% 45% at 45% 60%, #c99a2e, #8a6516 70%, transparent 71%), linear-gradient(160deg, #f4e3c3, #d8b885)', role: 'Product Designer', duration: '5 months', tools: 'Figma, Illustrator', platform: 'E-commerce web' },
  ],
};
