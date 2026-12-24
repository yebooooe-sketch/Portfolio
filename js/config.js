/* ==========================================================================
   Content loader.
   The site's content lives in two JSON files, edited in Pages CMS (see .pages.yml)
   or by hand:
     data/site.json      profile, links, about text, experience, skills
     data/projects.json  the works, in display order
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
  const href = u => /^([a-z][a-z0-9+.-]*:|#)/i.test(str(u)) ? str(u) : local(u) && ROOT + local(u);

  window.SITE_READY = Promise.all([get('site.json'), get('projects.json')]).then(([site, projects]) => {
    const exp = arr(site.experience).filter(e => str(e.title));
    const row = e => [str(e.title), str(e.place)];
    const S = Object.assign({}, site, {
      resume: href(site.resume),
      formEndpoint: str(site.formEndpoint),
      links: arr(site.links).filter(l => str(l.url)).map(l => ({ label: str(l.label) || str(l.url), href: href(l.url) })),
      worksIntro: arr(site.worksIntro),
      homeBubbles: arr(site.homeBubbles).length ? arr(site.homeBubbles) : ['hi there!'],
      experience: { left: exp.filter(e => e.column !== 'right').map(row), right: exp.filter(e => e.column === 'right').map(row) },
      skills: arr(site.skills).filter(s => str(s.name)).map(s => [str(s.name), str(s.short) || str(s.name).slice(0, 2), s.bg || '#fff', s.fg || '#111']),
      projects: arr(projects).filter(p => str(p.slug) && p.hidden !== true).map(p => Object.assign({}, p, {
        slug: str(p.slug),
        short: str(p.short) || str(p.title),
        letter: str(p.letter) || str(p.title).charAt(0),
        bg: p.bg || '#3f9bd9', fg: p.fg || '#fff',
        images: arr(p.images).filter(m => m && str(m.src)).map(m => ({ src: local(m.src), alt: str(m.alt) })),
        links: arr(p.links).filter(l => l && str(l.url)).map(l => ({ label: str(l.label) || 'Watch', href: href(l.url) })),
        did: arr(p.did).map(str).filter(Boolean),
      })),
    });
    window.SITE = S;
    return S;
  });
})();
