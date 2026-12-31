/* ==========================================================================
   Content loader.
   The site's content lives in two JSON files, edited in Pages CMS (see .pages.yml)
   or by hand:
     data/site.json      profile, links, about text, experience, skills
     data/projects.json  the works, in display order
     data/categories.json  the sections on the Works page (Social Media, ...)
   This file reads them and hands them to js/main.js as window.SITE.
   Note: the JSON is fetched, so open the site through a web server
   (GitHub Pages, or `python3 -m http.server`), not by double-clicking the file.
   ========================================================================== */
(() => {
  const ROOT = document.body.dataset.root || '';
  const get = f => fetch(ROOT + 'data/' + f, { cache: 'no-cache' }).then(r => {
    if (!r.ok) throw new Error(f + ': HTTP ' + r.status);
    return r.json();
  });
  const arr = v => Array.isArray(v) ? v : [];
  const str = v => (v == null ? '' : String(v)).trim();
  // Pages CMS stores uploads as "/images/works/x.jpg"; the site may live in a
  // sub-folder (github.io/Portfolio/), so keep paths relative to the site root.
  const local = p => str(p).replace(/^\/+/, '');
  // account name from a profile link: instagram.com/x, tiktok.com/@x and youtube.com/@x give @x, mailto: gives the address
  const handleOf = u => { const m = u.match(/^mailto:([^?]+)/i); if (m) return m[1];
    const h = u.match(/(?:instagram|tiktok|twitter|x|threads)\.(?:com|net)\/@?([\w.]+)/i) || u.match(/youtube\.com\/@([\w.-]+)/i); return h ? '@' + h[1] : ''; };
  const href = u => /^([a-z][a-z0-9+.-]*:|#)/i.test(str(u)) ? str(u) : local(u) && ROOT + local(u);

  window.SITE_READY = Promise.all([get('site.json'), get('projects.json'), get('categories.json').catch(() => [])]).then(([site, projects, categories]) => {
    const exp = arr(site.experience).filter(e => str(e.title));
    const row = e => [str(e.title), str(e.place)];
    const S = Object.assign({}, site, {
      resume: href(site.resume),
      formEndpoint: str(site.formEndpoint),
      links: arr(site.links).filter(l => str(l.url)).map(l => ({ label: str(l.label) || str(l.url), href: href(l.url), handle: str(l.handle) || handleOf(str(l.url)) })),
      worksIntro: arr(site.worksIntro),
      highlights: arr(site.highlights).filter(h => h && str(h.value)).map(h => ({ value: str(h.value), label: str(h.label), note: str(h.note) })),
      homeBubbles: arr(site.homeBubbles).length ? arr(site.homeBubbles) : ['hi there!'],
      experience: { left: exp.filter(e => e.column !== 'right').map(row), right: exp.filter(e => e.column === 'right').map(row) },
      skills: arr(site.skills).filter(s => str(s.name)).map(s => [str(s.name), str(s.short) || str(s.name).slice(0, 2), s.bg || '#fff', s.fg || '#111']),
      projects: arr(projects).filter(p => str(p.slug) && p.hidden !== true).map(p => Object.assign({}, p, {
        slug: str(p.slug),
        short: str(p.short) || str(p.title),
        letter: str(p.letter) || str(p.title).charAt(0),
        bg: p.bg || '#3f9bd9', fg: p.fg || '#fff',
        images: arr(p.images).filter(m => m && (str(m.src) || str(m.video))).map(m => ({ src: local(m.src), alt: str(m.alt), title: str(m.title), caption: str(m.caption), video: str(m.video) })),
        links: arr(p.links).filter(l => l && str(l.url)).map(l => ({ label: str(l.label) || 'Watch', href: href(l.url) })),
        did: arr(p.did).map(str).filter(Boolean),
        case: (c => ({ challenge: str(c.challenge), approach: str(c.approach), outcome: str(c.outcome) }))(p.case || {}),
        results: arr(p.results).filter(r => r && str(r.value)).map(r => ({ value: str(r.value), label: str(r.label), note: str(r.note) })),
        resultsNote: str(p.resultsNote),
      })),
    });
    // Categories: the ones defined in categories.json, in that order, plus any
    // project category that is missing there; empty categories are left out.
    const slugify = t => str(t).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const cats = arr(categories).filter(c => str(c.name)).map(c => Object.assign({}, c, { name: str(c.name), slug: str(c.slug) || slugify(c.name), description: str(c.description), linkLabel: str(c.linkLabel), linkUrl: href(c.linkUrl) }));
    S.projects.forEach(p => {
      if (str(p.kind) && !cats.some(c => c.name === str(p.kind))) cats.push({ name: str(p.kind), slug: slugify(p.kind), description: '', bg: p.bg, fg: p.fg, board: p.board, letter: p.letter });
    });
    S.categories = cats.map(c => Object.assign(c, {
      letter: str(c.letter) || c.name.charAt(0), bg: c.bg || '#3f9bd9', fg: c.fg || '#fff',
      projects: S.projects.filter(p => str(p.kind) === c.name),
    })).filter(c => c.projects.length);
    window.SITE = S;
    return S;
  });
})();
