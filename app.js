(() => {
  const games = Array.isArray(window.GAMES) ? window.GAMES : [];
  const gridEl = document.getElementById('games-grid');
  const filterBarEl = document.getElementById('filter-bar');
  const countLabelEl = document.getElementById('game-count-label');
  const heroTitleEl = document.getElementById('hero-title');
  const yearEl = document.getElementById('year');
  const langButtons = Array.from(document.querySelectorAll('.lang-btn'));

  const STORAGE_KEY = 'capy_lang';

  const MESSAGES = {
    zh: {
      pageTitle: 'Capy Games — 独立 Web 小游戏合集',
      pageDesc: 'Capy Games 独立小游戏入口：大富翁电子银行、3D 俯视坦克大战等 Web 小游戏，打开浏览器即玩，无需下载与登录。',
      liveCount: (n) => `${n} 款在线`,
      heroTitlePrefix: '打开浏览器，',
      heroTitleAccent: '随时开玩',
      heroDesc: '这里收录了我做的各类 Web 小游戏与桌游联机工具。无需下载、无需注册，电脑和手机点开就能直接开局。',
      featInstant: '打开即玩',
      featCross: 'PC / 手机跨端',
      featOnline: '好友实时联机',
      catalogTitle: '游戏列表',
      playNow: '立即开玩',
      comingSoonTitle: '更多小游戏持续开发中',
      comingSoonDesc: '后续新作品上线后将第一时间收录在这里，敬请期待。',
      categories: {
        all: '全部',
        multiplayer: '多人联机',
        'board-tool': '桌游工具',
        'action-3d': '3D 对战',
      },
    },
    en: {
      pageTitle: 'Capy Games — Indie Web Mini-Games',
      pageDesc: 'Capy Games hub: play Monopoly Electronic Bank, 3D Top-Down Tank Battle, and more instant web games with no downloads or sign-ups.',
      liveCount: (n) => `${n} Live`,
      heroTitlePrefix: 'Open your browser, ',
      heroTitleAccent: 'play right away',
      heroDesc: 'A curated collection of indie web mini-games and tabletop companions. No downloads, no sign-ups—jump straight in on desktop or mobile.',
      featInstant: 'Instant Play',
      featCross: 'Desktop & Mobile',
      featOnline: 'Live Multiplayer',
      catalogTitle: 'Games',
      playNow: 'Play Now',
      comingSoonTitle: 'More Mini-Games in the Works',
      comingSoonDesc: 'New web games will land here as soon as they ship. Stay tuned!',
      categories: {
        all: 'All',
        multiplayer: 'Multiplayer',
        'board-tool': 'Board Companion',
        'action-3d': '3D Action',
      },
    },
  };

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('lang');
      if (q === 'en' || q === 'zh') return q;
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch {
      // ignore storage errors
    }
    const nav = (navigator.language || '').toLowerCase();
    return nav.startsWith('zh') ? 'zh' : 'en';
  }

  let currentLang = detectInitialLang();
  let activeFilter = 'all';

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pick(value) {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return value[currentLang] ?? value.zh ?? value.en ?? '';
    }
    return value ?? '';
  }

  function buildGameUrl(baseUrl) {
    try {
      const u = new URL(baseUrl);
      u.searchParams.set('lang', currentLang);
      return u.toString();
    } catch {
      return baseUrl;
    }
  }

  const ARTWORKS = {
    monopoly: () => `
      <svg viewBox="0 0 640 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(currentLang === 'en' ? 'Monopoly Electronic Bank cover' : '大富翁电子银行封面')}">
        <defs>
          <linearGradient id="m-bg" x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#062820"/>
            <stop offset="55%" stop-color="#0b3b2e"/>
            <stop offset="100%" stop-color="#081c24"/>
          </linearGradient>
          <radialGradient id="m-glow" cx="50%" cy="48%" r="55%">
            <stop offset="0%" stop-color="#10b981" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="m-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fde68a"/>
            <stop offset="50%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#b45309"/>
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#m-bg)"/>
        <rect width="640" height="360" fill="url(#m-glow)"/>

        <g opacity="0.22" stroke="#34d399" stroke-width="1">
          <path d="M40 310 L320 175 L600 310 L320 445 Z"/>
          <path d="M110 276 L390 411"/>
          <path d="M180 242 L460 377"/>
          <path d="M250 208 L530 343"/>
          <path d="M530 276 L250 411"/>
          <path d="M460 242 L180 377"/>
          <path d="M390 208 L110 343"/>
        </g>

        <g transform="translate(88 92) rotate(-10)">
          <rect width="128" height="162" rx="14" fill="#0f2922" stroke="#34d399" stroke-opacity="0.55" stroke-width="2"/>
          <rect x="10" y="10" width="108" height="34" rx="8" fill="#10b981"/>
          <text x="64" y="32" text-anchor="middle" fill="#052e16" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="13">GO +$200</text>
          <rect x="16" y="60" width="96" height="8" rx="4" fill="#6ee7b7" fill-opacity="0.4"/>
          <rect x="16" y="78" width="72" height="8" rx="4" fill="#6ee7b7" fill-opacity="0.25"/>
          <rect x="16" y="106" width="96" height="36" rx="8" fill="#064e3b"/>
          <text x="64" y="129" text-anchor="middle" fill="#a7f3d0" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="15">$1,500</text>
        </g>

        <g transform="translate(428 104) rotate(9)">
          <rect width="124" height="156" rx="14" fill="#1e1b2e" stroke="#f59e0b" stroke-opacity="0.55" stroke-width="2"/>
          <rect x="10" y="10" width="104" height="32" rx="8" fill="#f59e0b"/>
          <text x="62" y="31" text-anchor="middle" fill="#451a03" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="12">HOTEL</text>
          <rect x="16" y="58" width="92" height="8" rx="4" fill="#fde68a" fill-opacity="0.4"/>
          <rect x="16" y="76" width="64" height="8" rx="4" fill="#fde68a" fill-opacity="0.24"/>
          <circle cx="62" cy="120" r="18" fill="#f59e0b" fill-opacity="0.18" stroke="#fbbf24" stroke-width="1.8"/>
          <text x="62" y="126" text-anchor="middle" fill="#fde68a" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="17">$</text>
        </g>

        <g transform="translate(320 176)">
          <circle r="76" fill="#064e3b" fill-opacity="0.72" stroke="url(#m-gold)" stroke-width="3.5"/>
          <circle r="63" stroke="#fde68a" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="5 5"/>
          <path d="M-32 10 L0 -22 L32 10 V36 H-32 Z" fill="url(#m-gold)"/>
          <rect x="-10" y="12" width="20" height="24" rx="3" fill="#064e3b"/>
          <path d="M-40 12 L0 -28 L40 12" stroke="#fef3c7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        </g>

        <g transform="translate(198 252) rotate(-14)">
          <rect width="42" height="42" rx="9" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
          <circle cx="13" cy="13" r="3.2" fill="#0f172a"/>
          <circle cx="29" cy="13" r="3.2" fill="#0f172a"/>
          <circle cx="21" cy="21" r="3.2" fill="#0f172a"/>
          <circle cx="13" cy="29" r="3.2" fill="#0f172a"/>
          <circle cx="29" cy="29" r="3.2" fill="#0f172a"/>
        </g>
        <g transform="translate(402 256) rotate(16)">
          <rect width="38" height="38" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
          <circle cx="12" cy="12" r="3" fill="#dc2626"/>
          <circle cx="26" cy="26" r="3" fill="#dc2626"/>
        </g>
      </svg>
    `,
    'tank-battle': () => `
      <svg viewBox="0 0 640 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(currentLang === 'en' ? '3D Top-Down Tank Battle cover' : '3D 俯视坦克大战封面')}">
        <defs>
          <linearGradient id="t-sky" x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#172554"/>
            <stop offset="48%" stop-color="#312e81"/>
            <stop offset="100%" stop-color="#431407"/>
          </linearGradient>
          <radialGradient id="t-sun" cx="72%" cy="28%" r="48%">
            <stop offset="0%" stop-color="#fb923c" stop-opacity="0.52"/>
            <stop offset="55%" stop-color="#f97316" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#f97316" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="t-shell" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0"/>
            <stop offset="70%" stop-color="#fde047"/>
            <stop offset="100%" stop-color="#ffffff"/>
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#t-sky)"/>
        <rect width="640" height="360" fill="url(#t-sun)"/>

        <g opacity="0.24" stroke="#93c5fd" stroke-width="1">
          <path d="M0 245 H640 M0 278 H640 M0 318 H640"/>
          <path d="M80 220 L-20 360 M180 220 L110 360 M280 220 L250 360 M360 220 L390 360 M460 220 L530 360 M560 220 L660 360"/>
        </g>

        <circle cx="320" cy="186" r="126" stroke="#38bdf8" stroke-opacity="0.16" stroke-width="1.5" stroke-dasharray="6 8"/>
        <circle cx="320" cy="186" r="82" stroke="#fb923c" stroke-opacity="0.2" stroke-width="1.5"/>

        <g transform="translate(462 146)">
          <rect x="0" y="0" width="44" height="34" rx="5" fill="#9a3412" stroke="#fb923c" stroke-width="1.8"/>
          <path d="M0 17 H44 M22 0 V17 M11 17 V34 M33 17 V34" stroke="#431407" stroke-width="2"/>
          <rect x="48" y="20" width="44" height="34" rx="5" fill="#7c2d12" stroke="#fb923c" stroke-width="1.8"/>
          <path d="M48 37 H92 M70 20 V37" stroke="#431407" stroke-width="2"/>
          <rect x="12" y="42" width="44" height="34" rx="5" fill="#b45309" stroke="#fdba74" stroke-width="1.8"/>
          <circle cx="14" cy="18" r="10" fill="#fde047" fill-opacity="0.65"/>
          <circle cx="14" cy="18" r="4.5" fill="#ffffff"/>
        </g>

        <g transform="translate(82 192)">
          <rect width="54" height="42" rx="6" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="10" cy="10" r="2.2" fill="#cbd5e1"/>
          <circle cx="44" cy="10" r="2.2" fill="#cbd5e1"/>
          <circle cx="10" cy="32" r="2.2" fill="#cbd5e1"/>
          <circle cx="44" cy="32" r="2.2" fill="#cbd5e1"/>
        </g>

        <path d="M362 170 L468 164" stroke="url(#t-shell)" stroke-width="6" stroke-linecap="round"/>

        <g transform="translate(268 182) rotate(-8)">
          <ellipse cx="0" cy="48" rx="88" ry="22" fill="#020617" fill-opacity="0.5"/>
          <rect x="-78" y="16" width="156" height="34" rx="16" fill="#0f172a" stroke="#475569" stroke-width="2.5"/>
          <circle cx="-54" cy="33" r="9" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
          <circle cx="-27" cy="33" r="9" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
          <circle cx="0" cy="33" r="9" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
          <circle cx="27" cy="33" r="9" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
          <circle cx="54" cy="33" r="9" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
          <path d="M-74 18 L-58 -10 H62 L78 18 Z" fill="#0284c7" stroke="#38bdf8" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M-54 -10 H58 L46 6 H-42 Z" fill="#38bdf8" fill-opacity="0.35"/>
          <rect x="20" y="-34" width="84" height="12" rx="4" fill="#cbd5e1" stroke="#38bdf8" stroke-width="1.8"/>
          <rect x="96" y="-37" width="14" height="18" rx="3" fill="#f97316"/>
          <path d="M-36 -10 L-24 -42 H32 L44 -10 Z" fill="#0369a1" stroke="#7dd3fc" stroke-width="2.5" stroke-linejoin="round"/>
          <rect x="-12" y="-48" width="24" height="8" rx="4" fill="#38bdf8"/>
        </g>

        <g transform="translate(524 84)" stroke="#fde047" stroke-opacity="0.7" stroke-width="1.8">
          <circle r="18"/>
          <path d="M0 -24 V-12 M0 12 V24 M-24 0 H-12 M12 0 H24"/>
        </g>
      </svg>
    `,
    default: (game) => `
      <svg viewBox="0 0 640 360" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="640" height="360" fill="#0f172a"/>
        <circle cx="320" cy="180" r="90" fill="${game.accent || '#38bdf8'}" fill-opacity="0.16" stroke="${game.accent || '#38bdf8'}" stroke-width="2"/>
        <text x="320" y="188" text-anchor="middle" fill="#f8fafc" font-family="Space Grotesk, sans-serif" font-size="28" font-weight="700">${escapeHtml(game.subtitle || pick(game.title))}</text>
      </svg>
    `,
  };

  const allCategoryKeys = ['all'];
  games.forEach((g) => {
    (g.tags || []).forEach((tag) => {
      if (tag && !allCategoryKeys.includes(tag)) {
        allCategoryKeys.push(tag);
      }
    });
  });

  function applyStaticCopy() {
    const t = MESSAGES[currentLang];
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';
    document.title = t.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.pageDesc);

    if (countLabelEl) {
      countLabelEl.textContent = t.liveCount(games.length);
    }
    if (heroTitleEl) {
      heroTitleEl.innerHTML = `${escapeHtml(t.heroTitlePrefix)}<span class="hero-gradient">${escapeHtml(t.heroTitleAccent)}</span>`;
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && typeof t[key] === 'string') {
        el.textContent = t[key];
      }
    });

    langButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.lang === currentLang ? 'true' : 'false');
    });
  }

  function renderFilters() {
    if (!filterBarEl) return;
    const labels = MESSAGES[currentLang].categories;
    filterBarEl.innerHTML = allCategoryKeys
      .map((key) => {
        const selected = key === activeFilter;
        const label = labels[key] || key;
        return `
          <button
            type="button"
            class="filter-btn"
            role="tab"
            aria-selected="${selected ? 'true' : 'false'}"
            data-filter="${escapeHtml(key)}"
          >
            ${escapeHtml(label)}
          </button>
        `;
      })
      .join('');
  }

  function renderGames() {
    if (!gridEl) return;
    const t = MESSAGES[currentLang];
    const filtered =
      activeFilter === 'all'
        ? games
        : games.filter((g) => (g.tags || []).includes(activeFilter));

    const cardsHtml = filtered
      .map((game) => {
        const artworkFn = ARTWORKS[game.artwork] || ARTWORKS.default;
        const highlights = pick(game.highlights) || [];
        const platforms = pick(game.platforms) || [];
        const highlightsHtml = highlights
          .map((item) => `<span class="highlight-tag">${escapeHtml(item)}</span>`)
          .join('');

        return `
          <article class="game-card" style="--card-accent: ${escapeHtml(game.accent || '#38bdf8')}">
            <div class="card-artwork">
              ${artworkFn(game)}
              <div class="card-badges">
                <span class="badge-glass">
                  <span class="badge-dot" aria-hidden="true"></span>
                  ${escapeHtml(pick(game.players))}
                </span>
                <span class="badge-glass">${escapeHtml(platforms.join(' · '))}</span>
              </div>
            </div>

            <div class="card-body">
              <div class="card-title-row">
                <h3 class="card-title">${escapeHtml(pick(game.title))}</h3>
                <span class="card-subtitle">${escapeHtml(game.subtitle)}</span>
              </div>
              <p class="card-desc">${escapeHtml(pick(game.description))}</p>
              <div class="card-highlights">${highlightsHtml}</div>
              <div class="card-footer">
                <span class="card-domain">${escapeHtml(game.domain)}</span>
                <a
                  class="play-btn"
                  href="${escapeHtml(buildGameUrl(game.url))}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ${escapeHtml(t.playNow)}
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M4.5 10h11m0 0-4.2-4.2M15.5 10l-4.2 4.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    const comingSoonHtml = `
      <div class="coming-soon-card">
        <div class="coming-soon-left">
          <div class="coming-soon-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div>
            <p class="coming-soon-title">${escapeHtml(t.comingSoonTitle)}</p>
            <p class="coming-soon-desc">${escapeHtml(t.comingSoonDesc)}</p>
          </div>
        </div>
        <span class="coming-soon-badge">COMING SOON</span>
      </div>
    `;

    gridEl.innerHTML = cardsHtml + comingSoonHtml;
  }

  function setLang(lang) {
    if (lang !== 'zh' && lang !== 'en') return;
    currentLang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
    applyStaticCopy();
    renderFilters();
    renderGames();
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setLang(btn.dataset.lang);
    });
  });

  if (filterBarEl) {
    filterBarEl.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter-btn');
      if (!btn) return;
      activeFilter = btn.dataset.filter || 'all';
      renderFilters();
      renderGames();
    });
  }

  applyStaticCopy();
  renderFilters();
  renderGames();
})();
