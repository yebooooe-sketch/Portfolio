/* Portfolio replica — interactions (no dependencies). Content comes from data/*.json via js/config.js */
(window.SITE_READY || Promise.resolve(window.SITE)).then(() => {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const isMobile = () => matchMedia('(max-width: 760px)').matches;
  // phones held sideways (and other very short screens): compact chrome, footer inside the window
  const SHORT = '(max-height: 500px) and (orientation: landscape)';
  const isShort = () => matchMedia(SHORT).matches;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ROOT = document.body.dataset.root || '';
  const SPA = document.body.dataset.page === 'auto';
  const hashName = () => decodeURIComponent(location.hash.slice(1));
  const PAGE = SPA ? (/^work-/.test(hashName()) ? 'project' : /^works\//.test(hashName()) ? 'works' : ['about', 'works', 'contact'].includes(hashName()) ? hashName() : 'home') : document.body.dataset.page;
  if (SPA) document.body.dataset.page = PAGE;
  const pageHref = (k, file) => SPA ? (k === 'home' ? '#home' : '#' + k) : ROOT + file;
  const store = { get: k => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };
  /* canvas colours come from the CSS theme variables (--tint, --trail-a, --trail-b) */
  const THEME = (cs => ({ tint: cs.getPropertyValue('--tint').trim() || '99, 45, 16', a: cs.getPropertyValue('--trail-a').trim() || '255, 247, 238', b: cs.getPropertyValue('--trail-b').trim() || '255, 228, 204' }))(getComputedStyle(document.documentElement));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const ICON_UP = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 8.5 5 5.5l2 2L10.5 4M7.5 4h3v3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ICON_OUT = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3.33 14c-.36 0-.68-.13-.94-.39A1.28 1.28 0 0 1 2 12.67V3.33c0-.36.13-.68.39-.94.26-.26.58-.39.94-.39H8v1.33H3.33v9.34h9.34V8H14v4.67c0 .36-.13.68-.39.94-.26.26-.58.39-.94.39H3.33Zm3.14-3.53-.94-.94 6.2-6.2H9.33V2H14v4.67h-1.33V4.27l-6.2 6.2Z"/></svg>';
  const ICON_ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M4 12 12 4M5.5 4H12v6.5"/></svg>';
  const ICON_DOWN = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M8 2.5v10M3.5 8.5 8 13l4.5-4.5"/></svg>';

  /* rolling-letter label: two stacked copies, each letter staggered */
  const roll = text => {
    const letters = [...text].map((c, i) => `<span style="--i:${i}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('');
    return `<span class="sr-only">${esc(text)}</span><span class="roll" aria-hidden="true"><span class="roll__a">${letters}</span><span class="roll__b">${letters}</span></span>`;
  };

  /* ---------- Avatar (original SVG character; swap for your own art) ---------- */
  let faceId = 0;
  /* Avatar: flat illustrated portrait (blue face, curly hair, beard), redrawn as SVG so it can move.
     data-travel = how far the pupils move (x, up, down) in SVG units. */
  const faceSVG = () => {
    const u = 'f' + (++faceId), BLUE = '#29aae1';
    return `<svg viewBox="130 70 330 426" data-travel="7 1.5 2" aria-hidden="true">
<defs>
  <!-- grain: darker blue speckles, as in the illustration (clean forehead, speckled cheeks and chin) -->
  <filter id="${u}grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="7" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 .02  0 0 0 0 .5  0 0 0 0 .84  0 0 0 -2.6 1.6" result="d"/>
    <feComposite in="d" in2="SourceGraphic" operator="in" result="dd"/>
    <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="dd"/></feMerge>
  </filter>
  <filter id="${u}dots" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="3" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 .02  0 0 0 0 .5  0 0 0 0 .84  0 0 0 -2.6 1.6" result="d"/>
    <feComposite in="d" in2="SourceGraphic" operator="in"/>
  </filter>
  <linearGradient id="${u}fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#000"/><stop offset=".55" stop-color="#fff"/></linearGradient>
  <mask id="${u}lower"><rect x="190" y="232" width="210" height="241" fill="url(#${u}fade)"/></mask>
  <linearGradient id="${u}noseShade" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#0f4f72"/><stop offset="1" stop-color="#0f4f72" stop-opacity="0"/></linearGradient>
  <filter id="${u}shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#103663" flood-opacity=".25"/></filter>
  <clipPath id="${u}eyeL"><path d="M213 290C225 276 264 276 276 290 264 303 225 303 213 290Z"/></clipPath>
  <clipPath id="${u}eyeR"><path d="M315 290C327 276 368 276 380 290 368 303 327 303 315 290Z"/></clipPath>
</defs>
<g filter="url(#${u}shadow)">
  <!-- ears -->
  <ellipse cx="178" cy="312" rx="34" ry="48" fill="#1f95d5" filter="url(#${u}grain)"/><ellipse cx="183" cy="312" rx="19" ry="35" fill="#0f4f72"/>
  <ellipse cx="412" cy="312" rx="34" ry="48" fill="#1f95d5" filter="url(#${u}grain)"/><ellipse cx="407" cy="312" rx="19" ry="35" fill="#0f4f72"/>
  <!-- face -->
  <path d="M190 232H400V395C400 435 360 462 295 473 230 462 190 435 190 395Z" fill="${BLUE}"/>
  <path d="M190 232H400V395C400 435 360 462 295 473 230 462 190 435 190 395Z" fill="${BLUE}" filter="url(#${u}dots)" mask="url(#${u}lower)"/>
  <!-- hair: a cloud of curls -->
  <g fill="#0a0a0a">
    <circle cx="184" cy="180" r="29"/><circle cx="198" cy="144" r="31"/><circle cx="234" cy="120" r="31"/><circle cx="276" cy="109" r="31"/>
    <circle cx="320" cy="109" r="31"/><circle cx="361" cy="119" r="31"/><circle cx="396" cy="142" r="31"/><circle cx="412" cy="180" r="29"/>
    <circle cx="400" cy="214" r="26"/><circle cx="192" cy="214" r="26"/><rect x="190" y="130" width="214" height="112"/>
  </g>
  <g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".95">
    <path d="M206 140c4 8 12 10 19 6"/><path d="M182 178c6 6 8 10 6 18"/><path d="M248 150c3 8 11 11 18 7"/><path d="M262 116c2 8 9 12 16 9"/>
    <path d="M308 140c4 8 12 10 20 6"/><path d="M334 118c3 7 10 10 16 8"/><path d="M386 196c6 2 10 7 10 14"/><path d="M398 170c-6 4-12 4-17 1"/>
  </g>
  <!-- beard + sideburns -->
  <!-- thin sideburns, a moustache line that arches up between two rounded cheek lobes, and a rounded beard -->
  <path d="M190 236H202V356L240 392C248 398 256 388 264 382 276 375 314 375 326 382 334 388 342 398 350 392L388 356V236H400V395C400 435 360 462 295 473 230 462 190 435 190 395Z" fill="#0a0a0a"/>
  <!-- chin patch with the small beard notch -->
  <ellipse cx="295" cy="420" rx="38" ry="25" fill="#1a9ae0" filter="url(#${u}grain)"/>
  <path d="M285 431h20v20h-20Z" fill="#0a0a0a"/>
  <!-- brows -->
  <rect x="226" y="261" width="38" height="11.5" rx="5.75" fill="#0a0a0a"/><rect x="329" y="261" width="38" height="11.5" rx="5.75" fill="#0a0a0a"/>
  <!-- eyes: big black irises that fill the eye's height, a darker blue line under each eye -->
  <path d="M214 291C226 305 263 305 275 291M316 291C328 305 367 305 379 291" fill="none" stroke="#1679b8" stroke-width="3.5"/>
  <g clip-path="url(#${u}eyeL)"><rect x="210" y="274" width="70" height="32" fill="#fff"/>
    <g class="iris"><ellipse cx="246" cy="289" rx="18" ry="12" fill="#0a0a0a"/></g>
    <rect class="lids" x="210" y="274" width="70" height="32" fill="${BLUE}"/></g>
  <g clip-path="url(#${u}eyeR)"><rect x="312" y="274" width="70" height="32" fill="#fff"/>
    <g class="iris"><ellipse cx="347" cy="289" rx="17.5" ry="12" fill="#0a0a0a"/></g>
    <rect class="lids" x="312" y="274" width="70" height="32" fill="${BLUE}"/></g>
  <!-- nose: a dark side plane and a black hooked line with a foot -->
  <path d="M291 266H314C308 276 305 286 305 300V341H291Z" fill="url(#${u}noseShade)"/>
  <path d="M271 267H281Q287 267 287 273V341H306" fill="none" stroke="#0a0a0a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- mouth expressions (neutral = as drawn: no mouth line) -->
  <g class="m m--neutral"></g>
  <g class="m m--smile"><path d="M284 404q11 8 22 0" fill="none" stroke="#0a0a0a" stroke-width="4" stroke-linecap="round"/></g>
  <g class="m m--pout"><path d="M288 405h14" fill="none" stroke="#0a0a0a" stroke-width="4.5" stroke-linecap="round"/></g>
  <g class="m m--o"><ellipse cx="295" cy="406" rx="5" ry="6" fill="#0a0a0a"/></g>
</g></svg>`;
  };
  const makeFace = (cls = '') => `<div class="face ${cls}" data-mood="neutral" role="img" aria-label="${esc(S.firstName)}'s avatar"><div class="face__float"><div class="face__tilt">${faceSVG()}</div></div></div>`;

  /* ---------- Chrome: top bar + footer ---------- */
  const NAV = [['Home', 'index.html', 'home'], ['About', 'about.html', 'about'], ['Works', 'works.html', 'works'], ['Contacts', 'contact.html', 'contact']];
  const curNav = PAGE === 'project' ? 'works' : PAGE;
  const contactPill = `<a class="pill pill--dark" href="${SPA ? '#contact' : 'mailto:' + esc(S.email)}">${roll('Contact Me')}${ICON_OUT}</a>`;
  const statusPill = `<span class="pill"><span class="dot" aria-hidden="true"></span>${esc(S.status)}</span>`;
  const topbar = $('[data-topbar]');
  topbar.className = 'topbar';
  const tickerRun = [esc(S.name), esc(S.role), esc(S.cityLong || S.city), 'Social media · Graphic design · Video editing']
    .map(s => `<span>${s}</span><i aria-hidden="true">✦</i>`).join('');
  // page links live in the explorer window's tabs; the bar keeps the logo (home) and a running line
  topbar.innerHTML = `<nav class="nav" aria-label="Main">
      <a class="nav__logo" href="${pageHref('home', 'index.html')}" aria-label="${esc(S.name)}, home"${curNav === 'home' ? ' aria-current="page"' : ''}><span class="logo"><i></i><span>${esc(S.logo)}</span><i></i></span></a>
      <div class="nav__ticker"><div class="nav__marquee"><p class="nav__run">${tickerRun}</p><p class="nav__run" aria-hidden="true">${tickerRun}</p></div></div>
    </nav>
    <div class="actions"><span class="pill pill--clock" data-clock></span>${statusPill}${contactPill}</div>`;
  const footer = $('[data-footer]');
  footer.className = 'footer';
  footer.innerHTML = `<div class="footer__status">${statusPill}${contactPill}</div>
    <p class="footer__copy">Copyright © ${new Date().getFullYear()} by ${esc(S.name)}.</p>
    <ul class="footer__links">${S.links.map(l => `<li><a href="${esc(l.href)}"${/^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : ''}>${esc(l.label)}</a></li>`).join('')}</ul>`;
  /* ---------- email links: a small menu instead of a bare mailto: ----------
     a mailto: link does nothing on a computer with no mail app set up (common on Windows),
     so clicking one shows the address with Copy / Gmail / mail-app choices */
  let mailPop = null, mailAt = 0;
  const closeMail = () => { if (!mailPop) return; const m = mailPop; mailPop = null; m.classList.remove('is-on'); setTimeout(() => m.remove(), 200); };
  const copyText = async (t) => {
    try { await navigator.clipboard.writeText(t); return true; } catch {
      const ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0';
      document.body.append(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} ta.remove(); return ok; }
  };
  const openMail = (a) => {
    const addr = decodeURIComponent(a.getAttribute('href').slice(7).split('?')[0]) || S.email;
    closeMail();
    const m = document.createElement('div');
    m.className = 'mailpop'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'Email ' + addr);
    m.innerHTML = `<p class="mailpop__addr">${esc(addr)}</p>
      <button class="mailpop__item" type="button" data-copy>Copy address</button>
      <a class="mailpop__item" href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(addr)}" target="_blank" rel="noopener">Write in Gmail</a>
      <a class="mailpop__item" href="mailto:${esc(addr)}">Open mail app</a>`;
    document.body.append(m); mailPop = m; mailAt = performance.now();
    // keep the menu inside the site's card (12px from its edges), not just inside the screen
    const r = a.getBoundingClientRect(), w = m.offsetWidth, h = m.offsetHeight, G = 12;
    const c = ($('.card') || document.documentElement).getBoundingClientRect();
    const L = Math.max(0, c.left) + G, R = Math.min(innerWidth, c.right) - G, T = Math.max(0, c.top) + G, B = Math.min(innerHeight, c.bottom) - G;
    const x = Math.max(L, Math.min(R - w, r.left + r.width / 2 - w / 2));
    const y = r.bottom + 8 + h <= B ? r.bottom + 8 : Math.max(T, Math.min(B - h, r.top - 8 - h));
    m.style.left = x + 'px'; m.style.top = y + 'px';
    requestAnimationFrame(() => m.classList.add('is-on'));
    const btn = m.querySelector('[data-copy]');
    btn.addEventListener('click', async () => { btn.textContent = (await copyText(addr)) ? 'Copied!' : addr; setTimeout(closeMail, 900); });
    m.querySelectorAll('a').forEach(l => l.addEventListener('click', () => setTimeout(closeMail, 50)));
    btn.focus({ preventScroll: true });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="mailto:"]');
    if (a && !a.closest('.mailpop')) { e.preventDefault(); e.stopPropagation(); openMail(a); return; }
    if (mailPop && !e.target.closest('.mailpop')) closeMail();
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMail(); });
  addEventListener('resize', closeMail);
  // a scroll right after opening (the tap settling, momentum) shouldn't close it
  document.addEventListener('scroll', () => { if (performance.now() - mailAt > 400) closeMail(); }, true);

  document.title = { home: `${S.name} — ${S.role}, ${S.city}`, about: `About — ${S.name}`, works: `Works — ${S.name}`, contact: `Contact — ${S.name}` }[PAGE] || document.title;

  /* ---------- File Explorer window: wraps the page's content, with a tab per page ---------- */
  const XP_ICON = {
    folder: '<svg class="xp__ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 4A1.5 1.5 0 0 1 3 2.5h3.2l1.6 1.6H13a1.5 1.5 0 0 1 1.5 1.5V12a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 12Z" fill="#e9a52c"/><path d="M1.5 6.2h13V12a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 12Z" fill="#ffcf5c"/></svg>',
    home: '<svg class="xp__ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.3 7.4 8 2.4l5.7 5V13a.6.6 0 0 1-.6.6H9.6V10H6.4v3.6H2.9a.6.6 0 0 1-.6-.6Z" fill="#3f9bd9"/></svg>',
  };
  const xpSvg = d => `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const XP_LABEL = Object.fromEntries(NAV.map(([t, , k]) => [k, t]));
  // a project opens as a new tab in the same window, after the four folder tabs; closing it goes back to its category
  const PROJ = PAGE === 'project' ? (() => {
    const slug = SPA ? hashName().replace(/^work-/, '') : new URLSearchParams(location.search).get('p');
    const p = S.projects.find(q => q.slug === slug) || S.projects[0], c = (S.categories || []).find(x => x.name === p.kind);
    const fav = `<span class="xp__fav" style="--bg:${p.bg === '#fff' ? '#222' : p.bg};--fg:${p.fg || '#fff'}" aria-hidden="true">${esc(p.letter[0])}</span>`;
    return { p, fav, back: c ? (SPA ? `#works/${c.slug}` : `${ROOT}works.html#${c.slug}`) : pageHref('works', 'works.html') };
  })() : null;
  if (XP_LABEL[PAGE] || PROJ) {
    const mainEl = $('main'), xp = document.createElement('div'), sep = xpSvg('M6 4l4 4-4 4');
    xp.className = PROJ ? 'xp xp--newtab' : 'xp';
    xp.innerHTML = `<div class="xp__chrome">
        <div class="xp__head">
          <nav class="xp__tabs" aria-label="Folders">${NAV.map(([t, h, k]) => `<a class="xp__tab${k === PAGE ? ' is-active' : ''}${PROJ && k === 'works' ? ' was-active' : ''}" href="${pageHref(k, h)}"${k === PAGE ? ' aria-current="page"' : ''}>${XP_ICON[k === 'home' ? 'home' : 'folder']}<span>${t}</span>${k === PAGE ? `<i class="xp__close" aria-hidden="true">${xpSvg('M4.5 4.5l7 7m0-7-7 7')}</i>` : ''}</a>`).join('')}
            ${PROJ ? `<span class="xp__tab is-active xp__tab--new" aria-current="page">${PROJ.fav}<span>${esc(PROJ.p.title)}</span><a class="xp__close" href="${PROJ.back}" aria-label="Close ${esc(PROJ.p.title)}">${xpSvg('M4.5 4.5l7 7m0-7-7 7')}</a></span>` : ''}
            <span class="xp__new" aria-hidden="true">${xpSvg('M8 3.5v9M3.5 8h9')}</span></nav>
          <div class="xp__ctrl" aria-hidden="true"><i>${xpSvg('M3.5 8h9')}</i><i>${xpSvg('M4 4h8v8H4Z')}</i><i>${xpSvg('M4.5 4.5l7 7m0-7-7 7')}</i></div>
        </div>
        <div class="xp__tool">
          <div class="xp__btns">
            <button class="xp__btn" type="button" data-xp="back" aria-label="Back"${history.length > 1 ? '' : ' disabled'}>${xpSvg('M13 8H3m4-4L3 8l4 4')}</button>
            <button class="xp__btn xp__btn--fwd" type="button" data-xp="fwd" aria-label="Forward">${xpSvg('M3 8h10M9 4l4 4-4 4')}</button>
            ${PAGE === 'home' ? `<button class="xp__btn" type="button" aria-label="Up" disabled>${xpSvg('M8 13V3M4 7l4-4 4 4')}</button>`
              : PROJ ? `<a class="xp__btn" href="${PROJ.back}" aria-label="Up to Works">${xpSvg('M8 13V3M4 7l4-4 4 4')}</a>`
              : `<a class="xp__btn" href="${pageHref('home', 'index.html')}" aria-label="Up to Home">${xpSvg('M8 13V3M4 7l4-4 4 4')}</a>`}
            <button class="xp__btn xp__btn--reload" type="button" data-xp="reload" aria-label="Refresh">${xpSvg('M12.8 9.2A5 5 0 1 1 11.6 4.5M12.5 2v3h-3')}</button>
          </div>
          <div class="xp__addr">${PROJ ? PROJ.fav : XP_ICON[PAGE === 'home' ? 'home' : 'folder']}
            <a class="xp__crumb xp__crumb--root" href="${pageHref('home', 'index.html')}">${esc(S.name)}</a><span class="xp__sep xp__crumb--root">${sep}</span>
            <span class="xp__crumb${PROJ ? ' xp__crumb--root' : ''}">Portfolio</span><span class="xp__sep${PROJ ? ' xp__crumb--root' : ''}">${sep}</span>
            ${PROJ ? `<a class="xp__crumb" href="${PROJ.back}">Works</a><span class="xp__sep">${sep}</span><span class="xp__crumb is-here">${esc(PROJ.p.title)}</span>`
              : `<span class="xp__crumb is-here">${XP_LABEL[PAGE]}</span>`}</div>
        </div>
      </div>`;
    // the window fills the screen between top bar and footer; the page scrolls inside it, like a real window
    const xpBody = document.createElement('div');
    xpBody.className = 'xp__body';
    mainEl.before(xp); xpBody.append(mainEl); xp.append(xpBody);
    $('.scroller').classList.add('has-xp');
    // phones: the footer scrolls at the end of the window's content instead of taking height under it
    const footEl = $('[data-footer]'), mq = matchMedia(`(max-width: 760px), ${SHORT}`);
    const placeFoot = () => mq.matches ? xpBody.append(footEl) : xp.after(footEl);
    placeFoot(); mq.addEventListener('change', placeFoot);
    // small screens scroll the tab row: bring the open tab into view
    const tabRow = $('.xp__tabs', xp), openTab = $('.xp__tab.is-active', xp);
    const showTab = () => { const r = openTab.getBoundingClientRect(), rr = tabRow.getBoundingClientRect();
      if (r.right > rr.right) tabRow.scrollTo({ left: tabRow.scrollLeft + r.left - rr.left - 8, behavior: 'smooth' }); };
    if (PROJ && openTab.getAnimations().length) openTab.addEventListener('animationend', showTab, { once: true }); else requestAnimationFrame(showTab);  // the new tab grows in first
    xp.addEventListener('click', e => {
      const b = e.target.closest('[data-xp]'); if (!b) return;
      ({ back: () => history.back(), fwd: () => history.forward(), reload: () => location.reload() })[b.dataset.xp]();
    });
  }

  /* clock */
  const clock = $('[data-clock]');
  const tick = () => {
    const d = new Date(), o = { timeZone: S.timezone };
    const wd = d.toLocaleDateString('en-GB', { ...o, weekday: 'short' }), dm = d.toLocaleDateString('en-GB', { ...o, day: 'numeric', month: 'short' });
    const hm = d.toLocaleTimeString('en-GB', { ...o, hour: '2-digit', minute: '2-digit', hour12: false });
    clock.textContent = `${wd} ${dm}, ${hm}`;
    clock.setAttribute('aria-label', `Local time in ${S.city}`);
  };
  tick(); setInterval(tick, 10000);

  /* glass pills on scroll (pages in the explorer window scroll inside it) */
  const scroller = $('.xp__body') || $('.scroller');
  scroller.addEventListener('scroll', () => topbar.classList.toggle('is-glass', scroller.scrollTop > 8), { passive: true });

  /* ---------- Pixel dust + fluid sheen that trail the cursor ---------- */
  (() => {
    const card = $('.card'), cv = $('.bg-pixels'), fl = $('.bg-fluid');
    if (!cv || reduceMotion) return;
    const cx = cv.getContext('2d'), fx = fl.getContext('2d');
    const CELL = 6, DOT = 3, LIFE = 520, SPREAD = 170, FOLLOW = .07, FS = .5;
    const cells = new Map(), blobs = [], pulses = [];
    let dpr = 1, prev = 0, target = null, em = null, lastMove = 0;
    const fit = () => { dpr = Math.min(2, devicePixelRatio || 1); cv.width = card.clientWidth * dpr; cv.height = card.clientHeight * dpr; fl.width = card.clientWidth * FS; fl.height = card.clientHeight * FS; };
    fit(); addEventListener('resize', fit);
    const bell = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    const local = e => { const r = card.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; target = local(e); em = em || { ...target }; lastMove = performance.now(); }, { passive: true });
    addEventListener('pointerdown', e => { const p = local(e); pulses.push({ ...p, t0: performance.now(), seed: Math.random() * 100 }); });
    const frame = t => {
      const dt = Math.min(64, t - (prev || t)); prev = t;
      if (target && em) {
        const nx = em.x + (target.x - em.x) * FOLLOW, ny = em.y + (target.y - em.y) * FOLLOW, d = Math.hypot(nx - em.x, ny - em.y);
        if (d > 2 && t - lastMove < 90) blobs.push({ x: nx, y: ny, vx: (nx - em.x) * .9, vy: (ny - em.y) * .9, r: 90 + Math.min(80, d * 3.4), l: 1 });
        em = { x: nx, y: ny };
        const n = Math.min(120, Math.round(d * 5));
        for (let i = 0; i < n; i++) {
          const sp = SPREAD * (Math.random() < .55 ? .38 : 1);
          const gx = Math.round((em.x + bell() * sp) / CELL), gy = Math.round((em.y + bell() * sp) / CELL), k = gx * 4096 + gy;
          const c = cells.get(k); if (c) c.l = Math.min(1, c.l + .3); else cells.set(k, { x: gx, y: gy, l: .45 + Math.random() * .55 });
        }
      }
      cx.clearRect(0, 0, cv.width, cv.height); cx.fillStyle = `rgb(${THEME.tint})`;
      for (const [k, c] of cells) {
        c.l -= dt / LIFE; if (c.l <= 0) { cells.delete(k); continue; }
        cx.globalAlpha = c.l * .18 * (.72 + .28 * Math.sin(t * .011 + c.x * .9 + c.y * 1.3));
        cx.fillRect(c.x * CELL * dpr, c.y * CELL * dpr, DOT * dpr, DOT * dpr);
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i], q = (t - p.t0) / 700; if (q >= 1) { pulses.splice(i, 1); continue; }
        const r = 6 + (1 - Math.pow(1 - q, 3)) * 90, steps = Math.max(10, Math.round(2 * Math.PI * r / CELL));
        cx.globalAlpha = (1 - q) * .22;
        for (let k = 0; k < steps; k++) {
          const v = Math.sin(k * 12.9898 + p.seed) * 43758.5453; if (v - Math.floor(v) < .25) continue;
          const a = k / steps * Math.PI * 2;
          cx.fillRect(Math.round((p.x + Math.cos(a) * r) / CELL) * CELL * dpr, Math.round((p.y + Math.sin(a) * r) / CELL) * CELL * dpr, DOT * dpr, DOT * dpr);
        }
      }
      cx.globalAlpha = 1;
      fx.clearRect(0, 0, fl.width, fl.height);
      for (let i = blobs.length - 1; i >= 0; i--) {
        const o = blobs[i], k = dt / 16.7;
        o.x += o.vx * k; o.y += o.vy * k; o.vx *= Math.pow(.93, k); o.vy *= Math.pow(.93, k); o.r += 2 * k; o.l -= dt / 1000;
        if (o.l <= 0) { blobs.splice(i, 1); continue; }
        const sp = Math.hypot(o.vx, o.vy), str = 1 + Math.min(1.6, sp * .12);
        fx.save(); fx.translate(o.x * FS, o.y * FS); fx.rotate(Math.atan2(o.vy, o.vx)); fx.scale(str, 1 / Math.sqrt(str));
        const g = fx.createRadialGradient(0, 0, 0, 0, 0, o.r * FS);
        g.addColorStop(0, `rgba(${THEME.a},${(o.l * o.l * .22).toFixed(3)})`); g.addColorStop(.6, `rgba(${THEME.b},${(o.l * o.l * .1).toFixed(3)})`); g.addColorStop(1, `rgba(${THEME.b},0)`);
        fx.fillStyle = g; fx.beginPath(); fx.arc(0, 0, o.r * FS, 0, Math.PI * 2); fx.fill(); fx.restore();
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  })();

  /* ---------- page transitions: slide/fade out, then navigate ---------- */
  const navIndex = k => NAV.findIndex(n => n[2] === k);
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.closest('.logos') ) return;
    if (SPA) {
      const h = a.getAttribute('href');
      if (!h.startsWith('#')) return;
      e.preventDefault();
      if (h === location.hash || (h === '#home' && PAGE === 'home')) return;
      go(h); return;
    }
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.html$/.test(url.pathname) || url.href === location.href) return;
    e.preventDefault();
    const to = NAV.find(n => url.pathname.endsWith('/' + n[1]));
    const dir = to ? Math.sign(navIndex(to[2]) - navIndex(curNav)) : 0;
    document.body.style.setProperty('--leave', dir < 0 ? '24px' : dir > 0 ? '-24px' : '0px');
    document.body.classList.add('is-leaving');
    setTimeout(() => { location.href = url.href; }, reduceMotion ? 0 : 280);
  });
  function go(h) {
    const k = h.slice(1).replace(/^works?[-/].*/, 'works').replace(/^$/, 'home');
    const dir = Math.sign(navIndex(k) - navIndex(curNav));
    document.body.style.setProperty('--leave', dir < 0 ? '24px' : dir > 0 ? '-24px' : '0px');
    document.body.classList.add('is-leaving');
    setTimeout(() => { location.hash = h; }, reduceMotion ? 0 : 280);
  }
  if (SPA) addEventListener('hashchange', () => location.reload());
  addEventListener('pageshow', e => { if (e.persisted) document.body.classList.remove('is-leaving'); });

  /* ---------- faces: eyes follow the cursor, idle glances, expression loop, boop on click ---------- */
  const pointer = { x: 0, y: 0, t: -1e9 };
  addEventListener('pointermove', e => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.t = performance.now(); }, { passive: true });
  const initFaces = () => {
    const faces = $$('.face').map(el => ({ el, irises: $$('.iris', el), tr: ($('svg', el).dataset.travel || '7 2 3.5').split(' ').map(Number), cur: { x: 0, y: 0 }, tgt: { x: 0, y: 0 } }));
    let glance = { x: 0, y: 0 }, nextGlance = 0;
    const loop = t => {
      faces.forEach(f => {
        const r = f.el.getBoundingClientRect();
        if (r.bottom < -50 || r.top > innerHeight + 50) return;
        if (t - pointer.t < 6000) {
          const dx = pointer.x - (r.left + r.width / 2), dy = pointer.y - (r.top + r.height * .58);
          const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 220) ** .8;
          f.tgt.x = dx / d * k; f.tgt.y = dy / d * k;
        } else {
          if (t > nextGlance) { glance = Math.random() < .35 ? { x: 0, y: 0 } : { x: Math.random() * 2 - 1, y: (Math.random() * 2 - 1) * .6 }; nextGlance = t + 1400 + Math.random() * 2200; }
          f.tgt.x = glance.x; f.tgt.y = glance.y;
        }
        f.cur.x += (f.tgt.x - f.cur.x) * .2; f.cur.y += (f.tgt.y - f.cur.y) * .2;
        const tx = (f.cur.x * f.tr[0]).toFixed(2), ty = (f.cur.y * (f.cur.y > 0 ? f.tr[2] : f.tr[1])).toFixed(2);
        f.irises.forEach(i => i.setAttribute('transform', `translate(${tx} ${ty})`));
        // head tilts a little toward the cursor
        $('.face__tilt', f.el).style.rotate = `${(f.cur.x * 3).toFixed(2)}deg`;
      });
      requestAnimationFrame(loop);
    };
    if (faces.length && !reduceMotion) requestAnimationFrame(loop);
    // expression loop: neutral → smile → neutral → pout → …
    const moods = ['smile', 'neutral', 'pout', 'neutral'];
    let mi = 0;
    setInterval(() => { faces.forEach(f => { if (!f.el.dataset.hold) f.el.dataset.mood = moods[mi % moods.length]; }); mi++; }, 2200);
    faces.forEach(f => {
      if (f.el.closest('.thread')) return;
      f.el.addEventListener('click', () => {
        f.el.classList.remove('is-boop'); void f.el.offsetWidth; f.el.classList.add('is-boop');
        f.el.dataset.hold = 1; f.el.dataset.mood = 'o';
        setTimeout(() => { f.el.dataset.mood = 'smile'; }, 450);
        setTimeout(() => { delete f.el.dataset.hold; }, 1800);
        f.el.dispatchEvent(new CustomEvent('boop', { bubbles: true }));
      });
    });
  };

  /* ---------- artwork: real images sit on a coloured board; `art` is a CSS placeholder ---------- */
  const covers = p => (p.images || []).filter(m => m.src);
  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5Z" fill="currentColor"/></svg>';
  const platKey = m => { const v = videoOf(m.video); return v ? v.host.toLowerCase().replace(/[^a-z]/g, '') : 'video'; };
  const vtile = m => { const v = videoOf(m.video); return `<span class="vtile vtile--${platKey(m)}">${ICON_PLAY}<small>${esc(v ? v.host : 'Video')}</small></span>`; };
  const imgs = (p, max = 2) => covers(p).slice(0, max).map(m => `<img src="${ROOT}${esc(m.src)}" alt="${esc(m.alt || '')}" loading="lazy" decoding="async">`).join('');
  const art = (p, cls = '') => covers(p).length
    ? `<div class="art board ${cls}" style="--board:${esc(p.board || '#eef2f8')}">${imgs(p)}</div>`
    : (p.images || []).length ? `<div class="art board vboard ${cls}" style="--board:${esc(p.board || '#eef2f8')}" role="img" aria-label="${esc(p.title)}: videos">${[p.images.find(m => platKey(m) === 'instagram'), p.images.find(m => platKey(m) !== 'instagram'), ...p.images].filter(Boolean).filter((m, k, a) => a.indexOf(m) === k).slice(0, 2).map(vtile).join('')}</div>`
    : `<div class="art ${cls}" style="--art:${esc(p.art)}" role="img" aria-label="${esc(p.title)} artwork"></div>`;
  const projectHref = p => SPA ? `#work-${p.slug}` : `${ROOT}works/project.html?p=${encodeURIComponent(p.slug)}`;
  const open = f => SPA ? go(f.getAttribute('href')) : (location.href = f.href);
  const stat = (h, cls) => `<li class="${cls}"><b>${esc(h.value)}</b><span>${esc(h.label)}</span>${h.note ? `<small>${esc(h.note)}</small>` : ''}</li>`;
  const workCard = (p, i) => `<a class="work reveal" style="--i:${i}" href="${projectHref(p)}"><div class="work__img">${art(p)}<span class="work__arrow" aria-hidden="true">${ICON_ARROW}</span></div><div class="work__title"><span>${esc(p.title)}</span><span>${esc(p.kind)}</span></div></a>`;
  /* Works page card: title, one-line description and how many designs it holds */
  const designs = n => `${n} design${n === 1 ? '' : 's'}`;
  // "3 designs · 10 videos": items with a video link count as videos, the rest as designs
  const pieces = list => { const n = list.length, v = list.filter(m => m.video).length, dz = n - v;
    return [dz || !v ? designs(dz || (n ? 0 : 1)) : '', v ? `${v} video${v === 1 ? '' : 's'}` : ''].filter(Boolean).join(' · '); };
  const catCard = (p, i) => `<a class="work reveal" style="--i:${i}" href="${projectHref(p)}"><div class="work__img">${art(p)}<span class="work__arrow" aria-hidden="true">${ICON_ARROW}</span></div><div class="work__title"><span>${esc(p.title)}</span>${p.line ? `<span class="work__line">${esc(p.line)}</span>` : ''}${(p.results || [])[0] ? `<span class="work__win">${ICON_UP}${esc(p.results[0].value)} ${esc(p.results[0].label.toLowerCase())}</span>` : ''}<span class="work__count">${pieces(p.images || [])}</span></div></a>`;
  const catOf = p => (S.categories || []).find(c => c.name === p.kind);
  /* Video link of a design -> how to play it.
     YouTube (incl. Shorts), TikTok, Instagram and Google Drive links play inside the page;
     a direct .mp4/.webm file plays in a <video>; anything else (e.g. Shopee) opens in a new tab. */
  const videoOf = raw => {
    if (!raw) return null;
    let u; try { u = new URL(raw); } catch { return null; }
    const host = u.hostname.replace(/^(www|m)\./, ''), path = u.pathname;
    const id = (re, s = path) => (s.match(re) || [])[1];
    let src = null, type = 'iframe', ratio = 0; // ratio = width / height; 0 = keep the cover's size
    if (host === 'youtu.be') src = id(/^\/([\w-]{6,})/);
    else if (/(^|\.)youtube\.com$/.test(host)) src = u.searchParams.get('v') || id(/^\/(?:shorts|embed|live)\/([\w-]{6,})/);
    if (src) ratio = /^\/shorts\//.test(path) ? 9 / 16 : 16 / 9;
    if (src) src = `https://www.youtube-nocookie.com/embed/${src}?autoplay=1&rel=0&playsinline=1`;
    else if (/(^|\.)tiktok\.com$/.test(host) && id(/\/video\/(\d+)/)) ratio = 9 / 16, src = `https://www.tiktok.com/embed/v2/${id(/\/video\/(\d+)/)}`;
    else if (host === 'instagram.com' && id(/^\/(?:[\w.]+\/)?(?:reels?|p|tv)\/([\w-]+)/)) ratio = 9 / 16, src = `https://www.instagram.com/p/${id(/^\/(?:[\w.]+\/)?(?:reels?|p|tv)\/([\w-]+)/)}/embed`;
    else if (host === 'drive.google.com' && id(/\/file\/d\/([\w-]+)/)) src = `https://drive.google.com/file/d/${id(/\/file\/d\/([\w-]+)/)}/preview`;
    else if (/\.(mp4|webm|mov)$/i.test(path)) { src = u.href; type = 'video'; }
    else type = 'link';
    const names = [['shopee', 'Shopee'], ['shp.ee', 'Shopee'], ['tiktok', 'TikTok'], ['instagram', 'Instagram'], ['youtu', 'YouTube'], ['drive.google', 'Google Drive'], ['facebook', 'Facebook'], ['fb.', 'Facebook']];
    return { type, src, ratio, url: u.href, host: (names.find(([k]) => host.includes(k)) || [0, host])[1] };
  };
  const catHref = c => SPA ? `#works/${c.slug}` : `${ROOT}works.html#${c.slug}`;

  /* ==========================================================================
     HOME
     ========================================================================== */
  if (PAGE === 'home') {
    const main = $('main');
    main.innerHTML = `<h1 class="sr-only">${esc(S.name)} — ${esc(S.role)} based in ${esc(S.cityLong)}</h1>
      <div class="stage"><div class="stage__origin">
        <nav class="logos" aria-label="Selected projects">${S.projects.map(p => `<a class="file is-hidden" href="${projectHref(p)}" data-slug="${esc(p.slug)}"><span class="file__icon"><span class="appicon" style="--bg:${p.bg};--fg:${p.fg}">${esc(p.letter)}</span></span><span class="file__label">${esc(p.short)}</span><span class="sr-only"> — view the ${esc(p.title)} case study</span></a>`).join('')}</nav>
        <div class="hero">
          <div class="bubble-wrap" aria-live="polite"><p class="bubble"><span class="bubble__text">loading 0%</span></p>
            <svg class="bubble-tail" viewBox="42 44 19 14" aria-hidden="true"><path d="M43.25 45.57c6.58-1.38 10.52-1.06 16.5.09.62.12.66 1.02.07 1.26-3.26 1.28-5.14 3.4-5.39 9.53-.02.53-.67.8-1.05.43L42.96 46.57c-.34-.33-.17-.9.29-1Z"/></svg></div>
          ${makeFace()}
          <div class="hero__intro-wrap"><p class="hero__intro">Hello, my name is ${esc(S.firstName)}. I am a<br> ${esc(S.role)} based in ${esc(S.city)}.</p></div>
        </div>
      </div></div>`;
    initFaces();

    const stage = $('.stage'), origin = $('.stage__origin'), hero = $('.hero');
    // sideways phones: the icons stand in two blocks left and right of the avatar (2 rows each)
    const WCOL = 100, WGAP = 190;
    const wideCols = () => Math.max(1, Math.ceil(Math.ceil($$('.logos .file').length / 2) / 2));
    const wideW = () => 2 * (WGAP + wideCols() * WCOL + 20);
    const wide = (i) => { const side = i % 2 ? 1 : -1, k = i >> 1, col = k >> 1, row = k % 2, cols = wideCols();
      const jx = ((i * 37) % 21) - 10, jy = ((i * 53) % 25) - 12;
      const x = side > 0 ? WGAP + col * WCOL + jx : -WGAP - 70 - (cols - 1 - col) * WCOL + jx;
      return [x, (row ? 18 : -118) + jy]; };
    const fitStage = () => {
      const [bw, bh] = isShort() ? [wideW(), 330] : isMobile() ? [350, 770] : [940, 640];
      origin.style.setProperty('--s', Math.min(1, stage.clientWidth / bw, stage.clientHeight / bh).toFixed(3));
    };
    fitStage(); addEventListener('resize', fitStage);
    const scale = () => parseFloat(origin.style.getPropertyValue('--s')) || 1;

    // scatter layouts (top-left of each icon relative to the hero centre)
    // desktop layouts hold 10 icons; phones use 3+3 rows up to 6 icons, 4+4 up to 8, 5+5 up to 10
    const LAYOUTS = {
      d: [[[-300, 180], [250, -60], [350, -280], [-440, -20], [290, 190], [-450, -280], [-200, -250], [120, -300], [400, 20], [-480, 170]],
          [[-410, -230], [200, -290], [370, -110], [280, 190], [-310, -10], [-440, 200], [-170, -300], [400, 40], [400, -280], [-480, 50]],
          [[-320, 150], [-270, -260], [330, -30], [270, -300], [-450, -90], [270, 210], [-20, -320], [-470, 160], [400, -170], [-480, -290]]],
      m: [[[-150, -330], [-25, -300], [105, -345], [-150, 225], [-20, 255], [105, 215]],
          [[100, -340], [-28, -301], [103, 215], [-26, 240], [-154, 262], [-157, -340]]],
      m8: [[[-160, -330], [-160, 225], [-75, -292], [-75, 262], [10, -335], [10, 220], [95, -295], [95, 258]],
           [[95, -335], [95, 222], [10, -295], [10, 260], [-75, -338], [-75, 218], [-160, -298], [-160, 256]]],
      m10: [[[-172, -335], [-172, 222], [-102, -292], [-102, 262], [-32, -335], [-32, 222], [38, -292], [38, 262], [108, -335], [108, 222]],
            [[108, -292], [108, 262], [38, -335], [38, 222], [-32, -292], [-32, 262], [-102, -335], [-102, 222], [-172, -292], [-172, 262]]],
    };
    const pick = (k) => { const list = LAYOUTS[k]; let i = Math.floor(Math.random() * list.length); if (store.get('lay' + k) == i) i = (i + 1) % list.length; store.set('lay' + k, i); return list[i]; };
    const logos = $$('.logos .file');
    // more icons than a layout has slots: spread the rest on a wide ring around the avatar
    const ring = (i, rx, ry) => { const a = i * 2.39996 + .6; return [Math.cos(a) * rx - 35, Math.sin(a) * ry - 46]; };
    const place = () => {
      const sc = scale(), SW = stage.clientWidth / sc, SH = stage.clientHeight / sc;
      const ex = clamp((SW - 80) / 900, 1, 1.6), ey = clamp((SH - 40) / 620, 1, 1.25);
      const desk = pick('d').map(([x, y]) => [(x + 35) * ex - 35, (y + 46) * ey - 46]), mob = pick(logos.length > 8 ? 'm10' : logos.length > 6 ? 'm8' : 'm');
      logos.forEach((l, i) => {
        const [x, y] = desk[i] || ring(i, 520 * ex, 300 * ey), [mx, my] = mob[i] || ring(i, 150, 300);
        l.style.setProperty('--x', x + 'px'); l.style.setProperty('--y', y + 'px');
        l.style.setProperty('--mx', mx + 'px'); l.style.setProperty('--my', my + 'px');
        const [wx, wy] = wide(i); l.style.setProperty('--wx', wx + 'px'); l.style.setProperty('--wy', wy + 'px');
        const [fx, fy] = isShort() ? [-wx - 35, -wy - 35] : isMobile() ? [-mx - 26, -my - 26] : [-x - 35, -y - 35];
        l.style.setProperty('--fx', fx + 'px'); l.style.setProperty('--fy', fy + 'px');
        l.style.setProperty('--fr', (i % 2 ? -12 : 12) + 'deg');
      });
    };
    place();

    // bubble: loading 0% → 100% (blue fades to white), then "welcome!"
    const bubble = $('.bubble'), txt = $('.bubble__text'), wrap = $('.bubble-wrap');
    const setText = s => {
      const from = bubble.offsetWidth; txt.textContent = s; bubble.style.width = 'auto';
      const to = bubble.offsetWidth; bubble.style.width = from + 'px'; void bubble.offsetWidth; bubble.style.width = to + 'px';
    };
    const swap = s => { txt.classList.add('is-swap'); setTimeout(() => { setText(s); txt.classList.remove('is-swap'); }, 180); };

    // typing the intro line
    const intro = $('.hero__intro'), chars = [];
    [...intro.childNodes].forEach(n => {
      if (n.nodeType !== 3) return;
      const frag = document.createDocumentFragment();
      [...n.textContent].forEach(c => { const sp = document.createElement('span'); sp.className = 'ch'; sp.textContent = c; frag.append(sp); chars.push(sp); });
      n.replaceWith(frag);
    });
    const typeIn = () => new Promise(res => {
      hero.classList.add('is-typed');
      const caret = document.createElement('span'); caret.className = 'caret'; caret.setAttribute('aria-hidden', 'true');
      let i = 0;
      const step = () => {
        chars[i].classList.add('on'); chars[i].after(caret); i++;
        if (i < chars.length) setTimeout(step, chars[i - 1].textContent === '.' ? 260 : 38);
        else { setTimeout(() => caret.remove(), 1800); res(); }
      };
      setTimeout(step, 450);
    });
    const burst = () => logos.forEach((l, i) => {
      l.style.setProperty('--d', (i * 70) + 'ms');
      l.classList.add('is-in'); requestAnimationFrame(() => l.classList.remove('is-hidden'));
    });

    const seen = store.get('introPlayed');
    if (seen || reduceMotion) {
      txt.textContent = 'welcome!'; wrap.style.setProperty('--lp', 1); wrap.classList.add('is-light');
      chars.forEach(c => c.classList.add('on')); hero.classList.add('is-typed');
      setTimeout(burst, 200);
    } else {
      const T = 1700, t0 = performance.now();
      const load = t => {
        const p = Math.min(1, (t - t0) / T), e = 1 - Math.pow(1 - p, 3);
        txt.textContent = `loading ${Math.round(e * 100)}%`;
        wrap.style.setProperty('--lp', Math.pow(e, 2.5).toFixed(3));
        wrap.classList.toggle('is-light', e > .76);
        if (p < 1) requestAnimationFrame(load);
        else setTimeout(() => { swap('welcome!'); setTimeout(burst, 350); setTimeout(typeIn, 700); store.set('introPlayed', 1); }, 250);
      };
      requestAnimationFrame(load);
    }

    // boop → bubble says something
    let bi = 0;
    hero.addEventListener('boop', () => swap(S.homeBubbles[bi++ % S.homeBubbles.length]));

    // Finder-style icons: click selects, double-click opens, drag to move, hover/space = Quick Look
    const ql = document.createElement('div');
    ql.className = 'ql'; ql.setAttribute('aria-hidden', 'true');
    $('.card').append(ql);
    let qlFor = null, hideT = 0;
    const showQL = f => {
      clearTimeout(hideT);
      const p = S.projects.find(x => x.slug === f.dataset.slug);
      if (qlFor !== f) ql.innerHTML = `${art(p, 'ql__img')}<div class="ql__head"><span>${esc(p.title)}</span><span>${esc(p.kind)}</span></div><p class="ql__line">${esc(p.line)}</p><p class="ql__hint">${matchMedia('(hover:hover)').matches ? 'Double-click to open' : 'Tap again to open'}</p>`;
      qlFor = f;
      const c = $('.card').getBoundingClientRect(), r = $('.file__icon', f).getBoundingClientRect();
      const w = ql.offsetWidth, h = ql.offsetHeight;
      let x = r.right + 18 - c.left; if (x + w > c.width - 12) x = r.left - 18 - w - c.left;
      x = clamp(x, 12, c.width - w - 12);
      const y = clamp(r.top + r.height / 2 - h / 2 - c.top, 70, c.height - h - 12);
      ql.style.left = x + 'px'; ql.style.top = y + 'px';
      ql.classList.add('is-on');
    };
    const hideQL = (now) => { clearTimeout(hideT); hideT = setTimeout(() => { ql.classList.remove('is-on'); }, now ? 0 : 120); };
    const select = f => { logos.forEach(l => l.classList.toggle('is-selected', l === f)); };
    let drag = null;
    logos.forEach(f => {
      f.addEventListener('click', e => e.preventDefault());
      f.addEventListener('dblclick', () => open(f));
      f.addEventListener('keydown', e => {
        if (e.key === 'Enter') open(f);
        if (e.key === ' ') { e.preventDefault(); ql.classList.contains('is-on') && qlFor === f ? hideQL(true) : showQL(f); }
      });
      f.addEventListener('focus', () => select(f));
      f.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !drag) showQL(f); });
      f.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !drag) hideQL(); });
      f.addEventListener('pointerdown', e => {
        if (e.button !== 0) return;
        const cs = getComputedStyle(f);
        drag = { f, x0: e.clientX, y0: e.clientY, lx: parseFloat(cs.left), ly: parseFloat(cs.top), moved: false, wasSel: f.classList.contains('is-selected'), touch: e.pointerType !== 'mouse' };
        f.setPointerCapture(e.pointerId);
      });
      f.addEventListener('pointermove', e => {
        if (!drag || drag.f !== f) return;
        const sc = scale(), dx = (e.clientX - drag.x0) / sc, dy = (e.clientY - drag.y0) / sc;
        if (!drag.moved && Math.hypot(dx, dy) < 4) return;
        if (!drag.moved) { drag.moved = true; f.classList.add('is-dragging'); f.classList.remove('is-in'); hideQL(true); select(f); }
        // keep it inside the stage
        const W = stage.clientWidth / 2 / sc, H = stage.clientHeight / 2 / sc;
        const nx = clamp(drag.lx + dx, -W + 8, W - f.offsetWidth - 8), ny = clamp(drag.ly + dy, -H + 60, H - f.offsetHeight - 8);
        const [kx, ky] = isShort() ? ['--wx', '--wy'] : isMobile() ? ['--mx', '--my'] : ['--x', '--y'];
        f.style.setProperty(kx, nx + 'px'); f.style.setProperty(ky, ny + 'px');
      });
      const end = () => {
        if (!drag || drag.f !== f) return;
        f.classList.remove('is-dragging');
        if (!drag.moved) {
          if (drag.touch && drag.wasSel) { open(f); }
          else { select(f); if (drag.touch) showQL(f); }
        }
        drag = null;
      };
      f.addEventListener('pointerup', end); f.addEventListener('pointercancel', end);
    });
    stage.addEventListener('pointerdown', e => { if (!e.target.closest('.file')) { select(null); hideQL(true); } });
  }

  /* ==========================================================================
     ABOUT
     ========================================================================== */
  if (PAGE === 'about') {
    const col = arr => arr.map(([a, b]) => `<li class="exp__item"><span>${esc(a)}</span><span>${esc(b)}</span></li>`).join('');
    $('main').innerHTML = `<section class="about-flow" aria-labelledby="about-title">
        ${makeFace('about-face')}
        <h1 id="about-title" class="about-hero__text">${S.aboutText.split(' ').map((w, i) => `<span class="w" style="--i:${i}">${esc(w)}</span>`).join(' ')}</h1>
        <button class="pill pill--dark pill--scroll" type="button">Scroll${ICON_DOWN}</button>
        ${(S.highlights || []).length ? (() => { const h = S.highlights, n = Math.ceil(h.length / 2); return `<section class="wins" aria-labelledby="wins-title"><h2 class="section-label" id="wins-title">Results</h2>
          <div class="exp__list wins__list"><ul class="exp__col exp__col--l">${h.slice(0, n).map(x => stat(x, 'win')).join('')}</ul><ul class="exp__col exp__col--r">${h.slice(n).map(x => stat(x, 'win')).join('')}</ul></div></section>`; })() : ''}
        <section class="exp" aria-labelledby="exp-title"><h2 class="section-label" id="exp-title">My experience</h2>
          <div class="exp__list"><ul class="exp__col exp__col--l">${col(S.experience.left)}</ul><ul class="exp__col exp__col--r">${col(S.experience.right)}</ul></div></section>
        ${S.links.length ? (() => { const L = S.links, n = Math.ceil(L.length / 2), li = l => `<li class="exp__item"><a href="${esc(l.href)}"${/^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : ''}><span>${esc(l.handle || l.label)}</span><span>${esc(l.label)}</span></a></li>`;
          return `<section class="exp socials" aria-labelledby="social-title"><h2 class="section-label" id="social-title">My social media</h2>
          <div class="exp__list"><ul class="exp__col exp__col--l">${L.slice(0, n).map(li).join('')}</ul><ul class="exp__col exp__col--r">${L.slice(n).map(li).join('')}</ul></div></section>`; })() : ''}
        <section class="skills" aria-labelledby="skills-title"><h2 class="section-label" id="skills-title">My skills</h2>
          <ul class="stack">${S.skills.map(([n, s, bg, fg]) => `<li><span class="tool" style="--bg:${bg};--fg:${fg}" title="${esc(n)}" role="img" aria-label="${esc(n)}">${esc(s)}</span></li>`).join('')}</ul></section>
      </section>
      ${S.resume ? `<div class="resume"><a class="file" href="${esc(S.resume)}" target="_blank" rel="noopener">
        <span class="file__icon"><svg class="doc-icon" viewBox="0 0 58 70" aria-hidden="true"><path d="M4 0h36l18 18v48a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4Z" fill="#fff"/><path d="M40 0v14a4 4 0 0 0 4 4h14Z" fill="#dfe6f2"/><rect x="8" y="44" width="30" height="14" rx="3" fill="#e5322d"/><text x="23" y="54.5" font-size="9" font-weight="700" text-anchor="middle" fill="#fff" font-family="system-ui">PDF</text></svg></span>
        <span class="file__label">View my resume</span></a></div>` : ''}`;
    initFaces();
    requestAnimationFrame(() => setTimeout(() => $('.about-hero__text').classList.add('is-in'), 150));
    const sb = $('.pill--scroll');
    scroller.addEventListener('scroll', () => { const off = scroller.scrollTop > 40; sb.style.opacity = off ? 0 : ''; sb.style.pointerEvents = off ? 'none' : ''; }, { passive: true });
    $('.pill--scroll').addEventListener('click', () => scroller.scrollBy({ top: scroller.clientHeight * .85, behavior: 'smooth' }));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { root: scroller, rootMargin: '0px 0px -12% 0px' });
    $$('.exp__item, .win').forEach((el, i) => { el.querySelectorAll('span').forEach(s => s.style.transitionDelay = `${(i % 4) * 60}ms`); io.observe(el); });
    // the skills box opens in the middle so the pinned head can pass through it
    const face = $('.about-face'), stack = $('.stack');
    const onScroll = () => {
      if (isMobile()) return;
      const fr = face.getBoundingClientRect(), sr = stack.getBoundingClientRect();
      const overlap = fr.bottom > sr.top - 30 && fr.top < sr.bottom + 30;
      stack.style.setProperty('--split', overlap ? (fr.width + 24) + 'px' : '0px');
    };
    scroller.addEventListener('scroll', onScroll, { passive: true });
    // resume: select on click, open on double-click (like a file)
    const rf = $('.resume .file');
    if (rf) rf.addEventListener('click', e => { if (!rf.classList.contains('is-selected')) { e.preventDefault(); rf.classList.add('is-selected'); } });
    if (rf) document.addEventListener('pointerdown', e => { if (!rf.contains(e.target)) rf.classList.remove('is-selected'); });
  }

  /* ==========================================================================
     WORKS
     ========================================================================== */
  if (PAGE === 'works') {
    const cats = S.categories || [];
    const count = c => c.projects.reduce((n, p) => n + ((p.images || []).length || 1), 0);
    $('main').innerHTML = `<h1 class="page-intro reveal">${esc((S.worksIntro || [])[0] || '')} <span>${esc((S.worksIntro || [])[1] || '')}</span></h1>
      <nav class="cat-nav reveal" style="--rd:.08s" aria-label="Categories">${cats.map(c => `<a class="cat-chip" href="${catHref(c)}" data-cat="${esc(c.slug)}"><span class="appicon" style="--bg:${esc(c.bg)};--fg:${esc(c.fg)}">${esc(c.letter)}</span>${esc(c.name)}<small>${count(c)}</small></a>`).join('')}</nav>
      ${cats.map(c => `<section class="cat" id="${esc(c.slug)}" aria-labelledby="cat-${esc(c.slug)}">
        <header class="cat__head reveal">
          <div class="cat__name"><span class="appicon" style="--bg:${esc(c.bg)};--fg:${esc(c.fg)}">${esc(c.letter)}</span>
            <div><h2 id="cat-${esc(c.slug)}">${esc(c.name)}</h2><p>${c.projects.length} project${c.projects.length === 1 ? '' : 's'} · ${pieces(c.projects.flatMap(p => (p.images || []).length ? p.images : [{}]))}</p></div></div>
          ${c.description ? `<p class="cat__desc">${esc(c.description)}</p>` : ''}
          ${c.linkUrl ? `<a class="pill pill--dark cat__link" href="${esc(c.linkUrl)}"${/^https?:/.test(c.linkUrl) ? ' target="_blank" rel="noopener"' : ''}>${roll(c.linkLabel || 'See more')}${ICON_OUT}</a>` : ''}
        </header>
        <div class="works-grid">${c.projects.map(catCard).join('')}</div>
      </section>`).join('')}`;
    // land the category a little below the top of the window's content
    const toCat = (slug, smooth) => {
      const el = document.getElementById(slug); if (!el) return;
      const top = el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - 30;
      scroller.scrollTo({ top, behavior: smooth && !reduceMotion ? 'smooth' : 'auto' });
    };
    // chips scroll within the page instead of navigating
    $$('.cat-chip').forEach(a => a.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation(); toCat(a.dataset.cat, true);
      if (!SPA) history.replaceState(null, '', '#' + a.dataset.cat);
    }));
    const start = SPA ? hashName().replace(/^works\/?/, '') : decodeURIComponent(location.hash.slice(1));
    // wait for the window's open animation: positions measured while it is scaled come out short
    const opening = $('.xp') ? $('.xp').getAnimations().map(an => an.finished.catch(() => {})) : [];
    if (start) Promise.all(opening).then(() => setTimeout(() => toCat(start, false), 30));
  }

  /* ==========================================================================
     CONTACT — message thread
     ========================================================================== */
  if (PAGE === 'contact') {
    $('main').innerHTML = `<div class="contact-wrap"><h1 class="contact-intro reveal">Get in touch with me! <span>I’m taking on new work.</span></h1>
      <section class="thread reveal" style="--rd:.1s" aria-label="Message ${esc(S.firstName)}">
        <div class="thread__head">${makeFace()}<p class="thread__name">${esc(S.firstName)}<svg viewBox="0 0 4 7" aria-hidden="true"><path d="M.5.5 3 3.5.5 6.5" fill="none" stroke="currentColor"/></svg></p></div>
        <div class="thread__body" aria-live="polite">
          <p class="thread__time"><b>Today</b> at <span data-now></span></p>
          <div class="msg-group"><p class="msg">Hey there!</p><p class="msg">Please send a message here along with your email address.</p><p class="msg has-tail">For more contacts, check the bottom right hand corner of the page :)</p></div>
        </div>
        <form class="composer" autocomplete="on">
          <span class="composer__add" aria-hidden="true"><svg viewBox="0 0 14 14"><path d="M7 1v12M1 7h12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span>
          <label class="composer__field"><span class="sr-only">Your message, including your email address</span>
            <textarea name="message" rows="1" placeholder="iMessage" enterkeyhint="send" required></textarea>
            <span class="composer__mic" aria-hidden="true"><svg viewBox="0 0 12 16"><rect x="3.5" y="1" width="5" height="9" rx="2.5" fill="currentColor"/><path d="M1.5 7.5a4.5 4.5 0 0 0 9 0M6 12v3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg></span>
            <button class="composer__send" type="submit" aria-label="Send"><svg viewBox="0 0 14 14"><path d="M7 12V2M2.5 6.5 7 2l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></label>
        </form>
      </section></div>`;
    initFaces();
    $('[data-now]').textContent = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    const body = $('.thread__body'), form = $('.composer'), ta = $('textarea', form);
    const toBottom = () => body.scrollTo({ top: body.scrollHeight, behavior: 'smooth' });
    const autosize = () => { ta.style.height = 'auto'; ta.style.height = Math.min(96, ta.scrollHeight) + 'px'; form.classList.toggle('has-text', ta.value.trim().length > 0); };
    ta.addEventListener('input', autosize);
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
    let theirs = $('.msg-group:last-child', body);
    const mine = text => {
      $$('.msg.has-tail', body).forEach(m => m.closest('.msg-group--me') && m.classList.remove('has-tail'));
      $$('.msg-status', body).forEach(s => s.remove());
      let g = body.lastElementChild; if (!g.classList.contains('msg-group--me')) { g = document.createElement('div'); g.className = 'msg-group msg-group--me'; body.append(g); }
      const b = document.createElement('p'); b.className = 'msg has-tail pop-in'; b.textContent = text; g.append(b); toBottom(); return b;
    };
    const reply = (text, delay = 650) => new Promise(res => setTimeout(() => {
      const g = document.createElement('div'); g.className = 'msg-group'; body.append(g);
      const t = document.createElement('p'); t.className = 'msg has-tail typing pop-in'; t.setAttribute('aria-label', `${S.firstName} is typing`); t.innerHTML = '<i></i><i></i><i></i>'; g.append(t); toBottom();
      setTimeout(() => { t.className = 'msg has-tail pop-in'; t.removeAttribute('aria-label'); t.textContent = text; toBottom(); res(); }, 1100);
    }, delay));
    const status = (b, text, failed) => { const s = document.createElement('p'); s.className = 'msg-status' + (failed ? ' is-failed' : ''); s.textContent = text; b.parentElement.after(s); toBottom(); };
    let busy = false;
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const text = ta.value.trim(); if (!text || busy) return;
      busy = true; ta.value = ''; autosize();
      const b = mine(text);
      const email = (text.match(/[^\s@]+@[^\s@]+\.[^\s@]+/) || [])[0];
      if (!email) { b.classList.add('is-failed'); status(b, 'Not Delivered', true); await reply('Please send through your email address as well!'); busy = false; return; }
      let ok = true;
      if (S.formEndpoint) {
        try { const r = await fetch(S.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ email, message: text, _subject: `Portfolio message from ${email}` }) }); ok = r.ok; } catch { ok = false; }
      }
      if (ok) { status(b, 'Delivered'); await reply('Your message has been received. I’ll get back to you ASAP!', 900); }
      else { b.classList.add('is-failed'); status(b, 'Not Delivered', true); await reply(`Hmm, that didn’t go through. You can email me directly at ${S.email}`); }
      busy = false;
    });
  }

  /* ==========================================================================
     PROJECT (case study inside a browser window)
     ========================================================================== */
  if (PAGE === 'project') {
    const slug = SPA ? hashName().replace(/^work-/, '') : new URLSearchParams(location.search).get('p');
    const i = Math.max(0, S.projects.findIndex(p => p.slug === slug)), p = S.projects[i];
    document.title = `${p.title} — ${S.name}`;
    // per-project description / share text / canonical, for search results and link previews
    const setMeta = (sel, attr, val) => { let m = document.head.querySelector(sel); if (!m) { m = document.createElement(sel.startsWith('link') ? 'link' : 'meta'); sel.replace(/\[(\w+)="([^"]+)"\]/g, (_, k, v) => m.setAttribute(k, v)); document.head.append(m); } m.setAttribute(attr, val); };
    const desc = (p.about || p.line || '').slice(0, 300);
    if (desc) { setMeta('meta[name="description"]', 'content', desc); setMeta('meta[property="og:description"]', 'content', desc); }
    setMeta('meta[property="og:title"]', 'content', document.title);
    if (!SPA && /^https?:/.test(location.href)) setMeta('link[rel="canonical"]', 'href', `${location.origin}${location.pathname}?p=${encodeURIComponent(p.slug)}`);
    const others = [1, 2, 3].map(k => S.projects[(i + k) % S.projects.length]);
    // case study: challenge, approach and outcome, each shown only when filled in
    const caseRows = [['The challenge', p.case.challenge], ['My approach', p.case.approach], ['The result', p.case.outcome]].filter(r => r[1]);
    const meta = [['Category', p.kind], ['Role', p.role], ['Year', p.year], ['Platform', p.platform], ['Tools', p.tools]].filter(m => m[1]);
    $('main').innerHTML = `<h1 class="sr-only">${esc(p.title)}</h1>
        <article class="doc">
          <section id="overview"><span class="tag"><small>1</small>Overview</span>
            <div class="doc__title"><h2>${esc(p.line)}</h2></div>
            ${p.about ? `<p>${esc(p.about)}</p>` : ''}
            ${(p.results || []).length ? `<div class="results"><ul class="results__list">${p.results.map(r => stat(r, 'result')).join('')}</ul>${p.resultsNote ? `<p class="results__note">${esc(p.resultsNote)}</p>` : ''}</div>` : ''}
            <ul class="meta">${meta.map(([k, v]) => `<li><span>${k}:</span>${esc(v)}</li>`).join('')}</ul>
            ${(p.links || []).length ? `<div class="watch">${p.links.map(l => `<a class="pill pill--dark" href="${esc(l.href)}"${/^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : ''}>${roll(l.label)}${ICON_OUT}</a>`).join('')}</div>` : ''}</section>
          <section id="gallery"><span class="tag"><small>2</small>Gallery</span>
            <div class="gallery" style="--board:${esc(p.board || '#eef2f8')}">${(p.images || []).length ? p.images.map((m, k) => { const v = videoOf(m.video); const img = `<img src="${ROOT}${esc(m.src)}" alt="${esc(m.alt || '')}" loading="lazy" decoding="async">`;
              const label = m.title || `${v ? v.host : 'Video'} video ${k + 1}`;
              if (!m.src && v) return `<figure class="is-video">${v.type === 'link'
                ? `<a class="vcard vtile--${platKey(m)}" href="${esc(v.url)}" target="_blank" rel="noopener" aria-label="Watch ${esc(label)} on ${esc(v.host)} (opens in a new tab)"><span class="vcard__play">${ICON_PLAY}</span><b>${esc(v.host)} Video</b><span class="vcard__cta">Watch on ${esc(v.host)} ↗</span></a>`
                : `<div class="design__player is-inline is-${platKey(m)}">${v.type === 'video' ? `<video src="${esc(v.src)}" controls playsinline preload="metadata"></video>` : `<iframe src="${esc(v.src.replace('autoplay=1', 'autoplay=0'))}" title="${esc(label)}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`}</div>`}${m.title || m.caption ? `<figcaption>${m.title ? `<b>${esc(m.title)}</b>` : ''}${m.caption ? `<span>${esc(m.caption)}</span>` : ''}</figcaption>` : ''}</figure>`;
              return `<figure>${v ? `<a class="design__play" href="${esc(v.url)}" target="_blank" rel="noopener" data-k="${k}" aria-label="Play video: ${esc(m.title || p.title)}${v.type === 'link' ? ' (opens in a new tab)' : ''}">${img}<span class="design__btn" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5Z" fill="currentColor"/></svg></span>${v.type === 'link' ? `<span class="design__note">${esc(v.host)} ↗</span>` : ''}</a>` : img}${m.title || m.caption ? `<figcaption>${m.title ? `<b>${esc(m.title)}</b>` : ''}${m.caption ? `<span>${esc(m.caption)}</span>` : ''}</figcaption>` : ''}</figure>`; }).join('') : art(p, 'full')}</div></section>
          <section id="process"><span class="tag"><small>3</small>${caseRows.length ? 'Case study' : 'What I did'}</span>
            ${caseRows.length ? `<ol class="case">${caseRows.map(([h, t], k) => `<li class="case__item"><span class="case__k"><small>0${k + 1}</small>${h}</span><p>${esc(t)}</p></li>`).join('')}</ol>` : ''}
            ${(p.did || []).length ? `<div class="parts">${caseRows.length ? '<span class="case__k">My part</span>' : ''}<ul class="parts__list">${p.did.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>` : ''}</section>
        </article>
      <section class="more" aria-labelledby="more-title"><h2 class="section-label" id="more-title">More works</h2>
        <div class="more__grid">${others.map(workCard).join('')}</div></section>`;
    // never blow a small image up past ~1.2x its own size; wide designs (banners) size by width
    $$('.gallery img').forEach(i => {
      const mark = () => { const f = i.closest('figure'); f.style.setProperty('--nw', i.naturalWidth + 'px'); f.style.setProperty('--nh', i.naturalHeight + 'px'); if (i.naturalWidth > i.naturalHeight * 1.6) f.classList.add('is-wide'); };
      i.complete ? mark() : i.addEventListener('load', mark, { once: true });
    });
    // play a design's video in place of its cover image
    $$('.design__play').forEach(a => a.addEventListener('click', e => {
      const v = videoOf(p.images[+a.dataset.k].video);
      if (!v || v.type === 'link' || e.metaKey || e.ctrlKey) return; // plain link: open in a new tab
      e.preventDefault();
      const r = a.getBoundingClientRect(), box = document.createElement('div');
      // vertical videos keep the cover's height, wide ones its width
      const ig = v.host === 'Instagram';  // Instagram's player has a fixed header/footer: its height comes from CSS
      const w = v.ratio && v.ratio < 1 && !ig ? Math.min(r.width, r.height * v.ratio) : r.width, h = v.ratio ? w / v.ratio : r.height;
      box.className = 'design__player' + (ig ? ' is-instagram' : ''); box.style.width = w + 'px'; if (!ig) box.style.height = h + 'px';
      if (v.ratio) box.style.setProperty('--ar', v.ratio);
      box.innerHTML = v.type === 'video'
        ? `<video src="${esc(v.src)}" controls autoplay playsinline></video>`
        : `<iframe src="${esc(v.src)}" title="${esc(a.getAttribute('aria-label'))}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      a.replaceWith(box);
    }));
  }
}).catch(err => {
  console.error(err);
  const m = document.querySelector('main');
  if (m) m.innerHTML = '<p class="load-error">Content could not be loaded. Open the site through a web server (for example GitHub Pages), not as a local file.</p>';
});
