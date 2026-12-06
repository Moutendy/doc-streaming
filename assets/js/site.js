/* =========================================================================
   Streaming Platform — documentation : comportements communs
   - en-tête, menu latéral et sommaire construits ici (une seule définition)
   - blocs de code : <script type="text/plain" class="code" data-lang="java" data-file="…">
   - onglets : <div class="tabs" data-group="stack"><section data-tab="Spring Boot">…</section>…</div>
   - recherche dans les titres de toutes les pages, mode sombre
   Aucune dépendance externe.
   ========================================================================= */
(() => {
  'use strict';

  const ICONS = {
    logo: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 8-8"/><path d="M7.5 12A4.5 4.5 0 0 1 12 7.5"/><circle cx="12" cy="12" r="1.6" fill="#fff"/><path d="M20 12a8 8 0 0 1-8 8"/><path d="M16.5 12a4.5 4.5 0 0 1-4.5 4.5"/></svg>',
    rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
    live: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49M7.76 16.24a6 6 0 0 1 0-8.49M19.07 4.93a10 10 0 0 1 0 14.14M4.93 19.07a10 10 0 0 1 0-14.14"/></svg>',
    conference: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    call: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    message: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>',
    webhook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2"/><path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06"/><path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.38c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
    danger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg>',
    tip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.74V17h8v-2.26A7 7 0 0 0 12 2z"/></svg>',
  };

  /** Plan du site : une seule définition pour le menu, la navigation précédent / suivant et la recherche. */
  const NAV = [
    { group: 'Bien démarrer', items: [
      { id: 'accueil', title: 'Accueil', href: 'index.html', icon: 'rocket', color: 'ic-navy' },
      { id: 'demarrage', title: 'Installation et concepts', href: 'demarrage.html', icon: 'book', color: 'ic-teal' },
    ] },
    { group: 'Services', items: [
      { id: 'directs', title: 'Directs (live)', href: 'directs.html', icon: 'live', color: 'ic-pink' },
      { id: 'conferences', title: 'Conférences / cours', href: 'conferences.html', icon: 'conference', color: 'ic-violet' },
      { id: 'appels', title: 'Appels audio / vidéo', href: 'appels.html', icon: 'call', color: 'ic-blue' },
      { id: 'messages', title: 'Messages directs', href: 'messages.html', icon: 'message', color: 'ic-teal' },
    ] },
    { group: 'Intégration', items: [
      { id: 'webhooks', title: 'Webhooks', href: 'webhooks.html', icon: 'webhook', color: 'ic-amber' },
      { id: 'reference', title: 'Erreurs, quotas, sécurité', href: 'reference.html', icon: 'shield', color: 'ic-navy' },
    ] },
  ];
  const PAGES = NAV.flatMap((g) => g.items);
  const REPO = 'https://github.com/Moutendy/doc-streaming';

  const page = document.body.dataset.page || 'accueil';
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------------- Thème ---------------- */
  const themeStocke = (() => { try { return localStorage.getItem('theme'); } catch { return null; } })();
  if (themeStocke === 'dark' || (!themeStocke && matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.dataset.theme = 'dark';
  }
  function basculerTheme() {
    const sombre = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = sombre ? 'dark' : 'light';
    try { localStorage.setItem('theme', sombre ? 'dark' : 'light'); } catch { /* navigation privée */ }
    majBoutonTheme();
  }
  function majBoutonTheme() {
    const b = document.getElementById('theme-btn');
    if (!b) return;
    const sombre = document.documentElement.dataset.theme === 'dark';
    b.innerHTML = sombre ? ICONS.sun : ICONS.moon;
    b.setAttribute('aria-label', sombre ? 'Passer en thème clair' : 'Passer en thème sombre');
  }

  /* ---------------- En-tête ---------------- */
  function construireEntete() {
    const h = document.getElementById('site-header');
    if (!h) return;
    h.className = 'site-header';
    const liens = [['demarrage', 'Démarrer'], ['directs', 'Services'], ['webhooks', 'Webhooks'], ['reference', 'Référence']];
    const servicesIds = ['directs', 'conferences', 'appels', 'messages'];
    h.innerHTML = `
      ${document.getElementById('sidebar') ? `<button class="icon-btn menu-btn" id="menu-btn" aria-label="Ouvrir le menu">${ICONS.menu}</button>` : ''}
      <a class="brand" href="index.html"><span class="brand-logo">${ICONS.logo}</span><span>Streaming Platform <small>Docs</small></span></a>
      <nav class="top-nav" aria-label="Navigation principale">
        ${liens.map(([id, t]) => `<a href="${id}.html" class="${id === page || (id === 'directs' && servicesIds.includes(page)) ? 'active' : ''}">${t}</a>`).join('')}
      </nav>
      <div class="header-actions">
        <div class="search-box" role="search">
          ${ICONS.search}
          <input id="search" type="search" placeholder="Rechercher…" autocomplete="off" aria-label="Rechercher dans la documentation" />
          <kbd>/</kbd>
          <div class="search-results" id="search-results" role="listbox"></div>
        </div>
        <button class="icon-btn" id="theme-btn"></button>
        <a class="icon-btn" href="${REPO}" target="_blank" rel="noopener" aria-label="Dépôt GitHub">${ICONS.github}</a>
      </div>`;
    document.getElementById('theme-btn').addEventListener('click', basculerTheme);
    majBoutonTheme();
    const menu = document.getElementById('menu-btn');
    if (menu) menu.addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
  }

  /* ---------------- Menu latéral ---------------- */
  function construireMenu() {
    const s = document.getElementById('sidebar');
    if (!s) return;
    s.setAttribute('aria-label', 'Sommaire de la documentation');
    s.innerHTML = NAV.map((g) => `<h5>${g.group}</h5>` + g.items.map((i) =>
      `<a href="${i.href}" class="${i.id === page ? 'active' : ''}" ${i.id === page ? 'aria-current="page"' : ''}>
         <span class="nav-dot ${i.color}">${ICONS[i.icon]}</span>${i.title}</a>`).join('')).join('');
  }

  /* ---------------- Précédent / suivant ---------------- */
  function construirePrecedentSuivant() {
    const main = document.querySelector('main.content');
    if (!main) return;
    const i = PAGES.findIndex((p) => p.id === page);
    if (i < 0) return;
    const prec = PAGES[i - 1], suiv = PAGES[i + 1];
    const nav = document.createElement('nav');
    nav.className = 'page-nav';
    nav.setAttribute('aria-label', 'Page précédente et suivante');
    nav.innerHTML = (prec ? `<a href="${prec.href}"><span>← Précédent</span><b>${prec.title}</b></a>` : '<span></span>')
      + (suiv ? `<a class="next" href="${suiv.href}"><span>Suivant →</span><b>${suiv.title}</b></a>` : '');
    main.appendChild(nav);
  }

  /* ---------------- Titres : ancres et sommaire ---------------- */
  const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  function construireSommaire() {
    const main = document.querySelector('main.content');
    if (!main) return;
    const titres = [...main.querySelectorAll('h2, h3')];
    const vus = new Set();
    titres.forEach((h) => {
      if (!h.id) {
        let id = slug(h.textContent), n = 2;
        while (vus.has(id) || document.getElementById(id)) id = `${slug(h.textContent)}-${n++}`;
        h.id = id;
      }
      vus.add(h.id);
      h.dataset.titre = h.textContent.trim();
      const a = document.createElement('a');
      a.className = 'anchor'; a.href = `#${h.id}`; a.textContent = '#'; a.setAttribute('aria-label', 'Lien vers cette section');
      h.appendChild(a);
    });
    const toc = document.getElementById('toc');
    if (!toc || !titres.length) return;
    toc.innerHTML = '<h5>Sur cette page</h5>' + titres.map((h) =>
      `<a href="#${h.id}" class="${h.tagName === 'H3' ? 'sub' : ''}">${esc(h.dataset.titre)}</a>`).join('');
    const liens = new Map([...toc.querySelectorAll('a')].map((a) => [a.getAttribute('href').slice(1), a]));
    const obs = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => {
        if (!e.isIntersecting) return;
        toc.querySelectorAll('a.active').forEach((a) => a.classList.remove('active'));
        liens.get(e.target.id)?.classList.add('active');
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    titres.forEach((h) => obs.observe(h));
  }

  /* ---------------- Coloration syntaxique (légère) ---------------- */
  const KW = {
    java: 'abstract|boolean|break|case|catch|class|default|do|double|else|enum|extends|final|finally|for|if|implements|import|instanceof|int|interface|long|new|null|package|private|protected|public|record|return|static|super|switch|this|throw|throws|true|false|try|var|void|while|yield',
    ts: 'as|async|await|break|case|catch|class|const|constructor|continue|default|delete|else|export|extends|false|finally|for|from|function|if|implements|import|in|instanceof|interface|let|new|null|of|private|protected|public|readonly|return|static|switch|this|throw|true|try|type|typeof|undefined|void|while|keyof|override',
  };
  KW.js = KW.ts;
  function colorer(code, lang) {
    if (lang === 'json') return regles(code, [['s', /"(?:\\.|[^"\\])*"(?=\s*:)/y, 'a'], ['s', /"(?:\\.|[^"\\])*"/y], ['n', /-?\b\d+(?:\.\d+)?\b/y], ['k', /\b(?:true|false|null)\b/y]]);
    if (lang === 'yaml' || lang === 'properties') return regles(code, [['c', /#.*/y], ['a', /^[ \t-]*[\w.\-]+(?=\s*[:=])/my], ['s', /"(?:\\.|[^"\\])*"|'[^']*'/y], ['p', /\$\{[^}]*\}/y], ['n', /\b\d+(?:\.\d+)?\b/y]]);
    if (lang === 'bash' || lang === 'http') return regles(code, [['c', /#.*/y], ['s', /"(?:\\.|[^"\\])*"|'[^']*'/y], ['k', /\b(?:GET|POST|PUT|DELETE|PATCH|curl|export|npm|ng|mvn|\.\/mvnw)\b/y], ['p', /\$\{?\w+\}?/y], ['a', /(?:^|\s)--?[\w-]+/y]]);
    if (lang === 'html') return regles(code, [['c', /<!--[\s\S]*?-->/y], ['p', /\{\{[\s\S]*?\}\}/y], ['k', /@(?:if|else|for|switch|case|empty|let|defer)\b/y], ['t', /<\/?[\w-]+|\/?>/y], ['s', /"[^"\n]*"|'[^'\n]*'/y], ['a', /[\w\-\[\]().@*#]+(?==)/y]]);
    if (lang === 'css') return regles(code, [['c', /\/\*[\s\S]*?\*\//y], ['s', /"[^"\n]*"|'[^'\n]*'/y], ['a', /[\w-]+(?=\s*:[^:])/y], ['t', /[.#][\w-]+/y], ['n', /-?\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|%|fr|s|ms)?\b/y], ['p', /#[0-9a-fA-F]{3,8}\b/y]]);
    const kw = KW[lang] || KW.ts;
    return regles(code, [
      ['c', /\/\/.*|\/\*[\s\S]*?\*\//y],
      ['s', /"""[\s\S]*?"""|`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/y],
      ['a', /@[A-Za-z_]\w*/y],
      ['n', /\b\d[\d_]*(?:\.\d+)?[LlfFdD]?\b/y],
      ['k', new RegExp(`\\b(?:${kw})\\b`, 'y')],
      ['t', /\b[A-Z][A-Za-z0-9_]*\b/y],
      ['f', /\b[a-z_$][\w$]*(?=\s*\()/y],
    ]);
  }
  function regles(code, liste) {
    let out = '', i = 0, brut = '';
    while (i < code.length) {
      let trouve = null;
      for (const [cls, re, clsAlt] of liste) {
        re.lastIndex = i;
        const m = re.exec(code);
        if (m && m[0].length) { trouve = [clsAlt || cls, m[0]]; break; }
      }
      if (trouve) {
        if (brut) { out += esc(brut); brut = ''; }
        out += `<span class="tok-${trouve[0]}">${esc(trouve[1])}</span>`;
        i += trouve[1].length;
      } else {
        // Avance jusqu'à la fin du mot pour ne pas colorer le milieu d'un identifiant
        const m = /[A-Za-z0-9_$]+|[\s\S]/y; m.lastIndex = i;
        const t = m.exec(code)[0];
        brut += t; i += t.length;
      }
    }
    return out + esc(brut);
  }
  const LANGS = { java: 'Java', ts: 'TypeScript', js: 'JavaScript', json: 'JSON', yaml: 'YAML', properties: 'Properties', bash: 'Terminal', http: 'HTTP', html: 'HTML', css: 'CSS' };

  function construireBlocsDeCode() {
    document.querySelectorAll('script[type="text/plain"].code').forEach((s) => {
      const lang = s.dataset.lang || 'ts';
      // Retire l'indentation commune et les lignes vides de début / fin
      const lignes = s.textContent.replace(/^\s*\n/, '').replace(/\s+$/, '').split('\n');
      const marge = Math.min(...lignes.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
      const code = lignes.map((l) => l.slice(marge)).join('\n');
      const bloc = document.createElement('div');
      bloc.className = 'code-block';
      bloc.innerHTML = `<div class="code-head"><span class="lang">${LANGS[lang] || lang}</span>${s.dataset.file ? `<span class="file">${esc(s.dataset.file)}</span>` : ''}
        <button class="copy-btn" type="button">${ICONS.copy}<span>Copier</span></button></div>
        <pre><code>${colorer(code, lang)}</code></pre>`;
      bloc.querySelector('.copy-btn').addEventListener('click', async (e) => {
        const b = e.currentTarget;
        try {
          await navigator.clipboard.writeText(code);
          b.innerHTML = `${ICONS.check}<span>Copié</span>`;
        } catch {
          b.innerHTML = '<span>Sélectionnez le code</span>';
        }
        setTimeout(() => { b.innerHTML = `${ICONS.copy}<span>Copier</span>`; }, 1800);
      });
      s.replaceWith(bloc);
    });
  }

  /* ---------------- Onglets ---------------- */
  const COULEURS_ONGLETS = { 'Spring Boot': '#6db33f', Angular: '#dd0031', Navigateur: '#4f6bf5', 'cURL': '#7a82a3' };
  function construireOnglets() {
    document.querySelectorAll('.tabs').forEach((tabs, n) => {
      const panneaux = [...tabs.querySelectorAll(':scope > section[data-tab]')];
      if (!panneaux.length) return;
      const groupe = tabs.dataset.group;
      const liste = document.createElement('div');
      liste.className = 'tab-list';
      liste.setAttribute('role', 'tablist');
      panneaux.forEach((p, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('role', 'tab');
        b.id = `tab-${n}-${i}`;
        p.id = `panel-${n}-${i}`;
        p.className = 'tab-panel';
        p.setAttribute('role', 'tabpanel');
        p.setAttribute('aria-labelledby', b.id);
        b.setAttribute('aria-controls', p.id);
        const c = COULEURS_ONGLETS[p.dataset.tab];
        b.innerHTML = `${c ? `<span class="tdot" style="background:${c}"></span>` : ''}${esc(p.dataset.tab)}`;
        b.addEventListener('click', () => {
          if (groupe) {
            try { localStorage.setItem(`tab-${groupe}`, p.dataset.tab); } catch { /* ignoré */ }
            document.querySelectorAll(`.tabs[data-group="${groupe}"]`).forEach((t) => choisir(t, p.dataset.tab));
          } else {
            choisir(tabs, p.dataset.tab);
          }
        });
        liste.appendChild(b);
      });
      tabs.prepend(liste);
      let prefere = null;
      try { prefere = groupe && localStorage.getItem(`tab-${groupe}`); } catch { /* ignoré */ }
      choisir(tabs, panneaux.some((p) => p.dataset.tab === prefere) ? prefere : panneaux[0].dataset.tab);
    });
  }
  function choisir(tabs, nom) {
    const panneaux = [...tabs.querySelectorAll(':scope > section[data-tab]')];
    if (!panneaux.some((p) => p.dataset.tab === nom)) return;
    panneaux.forEach((p) => p.classList.toggle('active', p.dataset.tab === nom));
    tabs.querySelectorAll(':scope > .tab-list button').forEach((b) => b.setAttribute('aria-selected', String(b.textContent === nom)));
  }

  /* ---------------- Encadrés : icône automatique ---------------- */
  function construireEncadres() {
    document.querySelectorAll('.callout').forEach((c) => {
      const type = ['info', 'warn', 'danger', 'tip'].find((t) => c.classList.contains(t)) || 'info';
      const corps = document.createElement('div');
      while (c.firstChild) corps.appendChild(c.firstChild);
      c.innerHTML = ICONS[type];
      c.appendChild(corps);
    });
    document.querySelectorAll('[data-icon]').forEach((e) => { e.innerHTML = ICONS[e.dataset.icon] || ''; });
    document.querySelectorAll('table').forEach((t) => {
      if (t.parentElement.classList.contains('table-wrap')) return;
      const w = document.createElement('div');
      w.className = 'table-wrap';
      t.replaceWith(w);
      w.appendChild(t);
    });
  }

  /* ---------------- Recherche (titres de toutes les pages) ---------------- */
  let index = null;
  async function chargerIndex() {
    if (index) return index;
    const entrees = [];
    await Promise.all(PAGES.map(async (p) => {
      entrees.push({ titre: p.title, page: p.title, href: p.href, ordre: 0 });
      try {
        const html = await (await fetch(p.href)).text();
        const doc = new DOMParser().parseFromString(html, 'text/html');
        doc.querySelectorAll('main h2, main h3').forEach((h) => {
          const id = h.id || slug(h.textContent);
          entrees.push({ titre: h.textContent.trim(), page: p.title, href: `${p.href}#${id}`, ordre: 1 });
        });
      } catch { /* hors ligne ou ouvert en file:// : seules les pages sont proposées */ }
    }));
    index = entrees;
    return index;
  }
  function brancherRecherche() {
    const input = document.getElementById('search');
    const res = document.getElementById('search-results');
    if (!input) return;
    let focus = -1;
    const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const afficher = async () => {
      const q = norm(input.value.trim());
      if (!q) { res.classList.remove('open'); return; }
      const idx = await chargerIndex();
      const mots = q.split(/\s+/);
      const trouves = idx.filter((e) => mots.every((m) => norm(`${e.titre} ${e.page}`).includes(m)))
        .sort((a, b) => a.ordre - b.ordre).slice(0, 12);
      focus = -1;
      res.innerHTML = trouves.length
        ? trouves.map((e) => `<a href="${e.href}" role="option">${esc(e.titre)}<span>${esc(e.page)}</span></a>`).join('')
        : '<p>Aucun résultat.</p>';
      res.classList.add('open');
    };
    input.addEventListener('input', afficher);
    input.addEventListener('focus', () => { chargerIndex(); if (input.value) afficher(); });
    input.addEventListener('keydown', (e) => {
      const liens = [...res.querySelectorAll('a')];
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        focus = (focus + (e.key === 'ArrowDown' ? 1 : -1) + liens.length) % liens.length;
        liens.forEach((l, i) => l.classList.toggle('focus', i === focus));
      } else if (e.key === 'Enter' && liens.length) {
        location.href = liens[Math.max(focus, 0)].href;
      } else if (e.key === 'Escape') {
        input.blur(); res.classList.remove('open');
      }
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.search-box')) res.classList.remove('open'); });
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
    });
  }

  /* ---------------- Pied de page ---------------- */
  function construirePied() {
    const f = document.getElementById('site-footer');
    if (!f) return;
    f.className = 'site-footer';
    f.innerHTML = `Streaming Platform — documentation d'intégration · Angular + Spring Boot · <a href="${REPO}" target="_blank" rel="noopener">Source sur GitHub</a>`;
  }

  construireEntete();
  construireMenu();
  construireBlocsDeCode();
  construireOnglets();
  construireEncadres();
  construireSommaire();
  construirePrecedentSuivant();
  construirePied();
  brancherRecherche();

  // Ferme le menu mobile après un clic sur un lien
  document.getElementById('sidebar')?.addEventListener('click', (e) => {
    if (e.target.closest('a')) document.getElementById('sidebar').classList.remove('open');
  });
})();
