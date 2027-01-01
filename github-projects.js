(() => {
  'use strict';

  const OWNER = 'kishan-sip-it';
  const PORTFOLIO_REPO = 'portfolio';

  // Live links come from each repo's GitHub "homepage" field.
  // These overrides only cover repos whose homepage is missing or out of date.
  const LIVE_URLS = {
    samaaroh_file: 'https://samaaroh.freehosting.dev/'
  };

  // Not projects: the GitHub profile README and this portfolio itself.
  // Also hidden: training exercises from the Groovy Web onboarding programme.
  const HIDDEN = new Set([OWNER.toLowerCase(), PORTFOLIO_REPO, 'taskflow', 'groovy-ai-first-engineer']);

  // Strongest work first; everything else follows by last push.
  const FEATURED = ['kindling', 'aivoa', 'uptrendify-os', 'aria_inter_ai', 'lpfinder', 'samaaroh_file'];

  // Screenshots taken from each live demo (assets/projects/<repo>.jpg).
  const SHOTS = new Set(['kindling', 'aivoa', 'uptrendify-os', 'aria_inter_ai', 'lpfinder',
    'samaaroh_file', 'wavelength', 'taskflow', 'product-catelog']);

  function isShown(repo) {
    return !repo.private && !repo.archived && !repo.fork && !HIDDEN.has(repo.name.toLowerCase());
  }

  function rank(repo) {
    const i = FEATURED.indexOf(repo.name.toLowerCase());
    return i === -1 ? FEATURED.length : i;
  }

  const TAG_CLASS = {
    python: 'tag-python', php: 'tag-php', javascript: 'tag-react',
    typescript: 'tag-typescript', react: 'tag-react', postgresql: 'tag-postgresql',
    mysql: 'tag-mysql', fastapi: 'tag-fastapi', langgraph: 'tag-langgraph',
    tailwind: 'tag-tailwind', jwt: 'tag-jwt', redux: 'tag-redux',
    nextjs: 'tag-nextjs', drizzle: 'tag-drizzle', rbac: 'tag-rbac',
    bcrypt: 'tag-bcrypt', testing: 'tag-testing', pypi: 'tag-pypi', dsa: 'tag-dsa',
    html: 'tag-react', css: 'tag-react', sql: 'tag-postgresql',
    'c#': 'tag-typescript', java: 'tag-typescript', visualbasic: 'tag-typescript'
  };

  function escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;').replaceAll("'", '&#039;');
  }

  // Repo names that read badly when prettified automatically.
  const DISPLAY_NAMES = {
    'uptrendify-os': 'UpTrendifyOS',
    aria_inter_ai: 'Aria',
    samaaroh_file: 'Samaaroh',
    'groovy-ai-first-engineer': 'Groovy AI-First',
    taskflow: 'TaskFlow',
    'taskflow-dotnet': 'TaskFlow .NET',
    'product-catelog': 'Product Catalog',
    lpfinder: 'ReuniteFind',
    aivoa: 'AIVOA'
  };

  function prettyName(name) {
    return DISPLAY_NAMES[name.toLowerCase()]
      || name.replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }

  function category(repo) {
    if (repo.name === OWNER) return 'GITHUB PROFILE';
    if (repo.name === PORTFOLIO_REPO) return 'PORTFOLIO';
    const topic = repo.topics?.[0];
    if (topic) return topic.replace(/[-_]+/g, ' ').toUpperCase();
    if (repo.language) return `${repo.language} PROJECT`.toUpperCase();
    return 'GITHUB PROJECT';
  }

  function splitDescription(repo) {
    const description = (repo.description || '').trim();
    const match = description.match(/^(.+?[.!?])\s+(.+)$/s);
    if (match && match[1].length <= 60) return { tagline: match[1].replace(/[.!?]$/, ''), body: match[2] };
    return { tagline: repo.language ? `${repo.language} project` : 'GitHub project', body: description };
  }

  function tagClass(tag) {
    const normalized = tag.replace(/[^a-z0-9#]/gi, '').toLowerCase();
    return TAG_CLASS[normalized] || '';
  }

  function renderCard(repo, index) {
    const key = repo.name.toLowerCase();
    const liveUrl = LIVE_URLS[key] || repo.homepage || '';
    const { tagline, body } = splitDescription(repo);
    const shot = SHOTS.has(key)
      ? `<a class="proj-shot" href="${escapeHtml(liveUrl || repo.html_url)}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="./assets/projects/${escapeHtml(key)}.jpg" alt="" width="1280" height="800" loading="lazy" decoding="async"></a>`
      : '';
    const repoLanguages = repo.githubLanguages || [];
    const repoTopics = (repo.topics || []).map(topic => String(topic).toLowerCase());
    const repoTags = [...new Set([...repoLanguages, ...repoTopics])].slice(0, 8);
    const lastPush = repo.pushed_at || repo.updated_at;
    const updated = lastPush
      ? new Date(lastPush).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })
      : '';
    const stats = `${repo.stargazers_count || 0}★ · ${repo.forks_count || 0} forks`;

    return `
      <div class="proj-card github-project reveal" style="--proj-color:${index % 2 ? '#ff2d78' : '#a855f7'};">
        ${shot}
        <div class="proj-head">
          <div class="proj-category">${escapeHtml(category(repo))}</div>
          <div class="proj-num">#${String(index + 1).padStart(3, '0')}</div>
        </div>
        <div class="proj-name">${escapeHtml(prettyName(repo.name))}</div>
        <div class="proj-tagline">${escapeHtml(tagline)}</div>
        <p class="proj-desc">${escapeHtml(body || 'Source code and notes are on GitHub.')}</p>
        <div class="proj-tags">
          ${repoTags.map(tag => `<div class="proj-tag ${tagClass(tag)}">${escapeHtml(tag)}</div>`).join('')}
        </div>
        <div class="proj-links">
          <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="proj-link"><span class="pl-icon">🐙</span>GITHUB</a>
          ${liveUrl ? `<a href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener noreferrer" class="proj-link live"><span class="pl-icon">🔗</span>LIVE DEMO</a>` : ''}
        </div>
        <div style="margin-top:.75rem;font-size:.58rem;color:var(--grey);">${escapeHtml(stats)}${updated ? ` · updated ${escapeHtml(updated)}` : ''}</div>
      </div>`;
  }

  function getProjectStatNumber() {
    const stat = [...document.querySelectorAll('.stat-box')]
      .find(box => box.querySelector('.stat-label')?.textContent.trim().toUpperCase() === 'PROJECTS');
    return stat?.querySelector('.stat-num') || null;
  }

  function syncProjectStatCount(count) {
    const number = getProjectStatNumber();
    if (!number) return;

    try {
      if (typeof statsObs !== 'undefined') statsObs.disconnect();
    } catch (_) {}

    const expected = `${count}+`;
    number.dataset.githubProjectCount = String(count);
    number.textContent = expected;

    // Protect the GitHub value from the legacy hard-coded 4+ counter and
    // any delayed observer callback that may already be queued.
    if (number._githubCountTimer) clearInterval(number._githubCountTimer);
    number._githubCountTimer = setInterval(() => {
      if (number.textContent !== expected) number.textContent = expected;
    }, 100);
  }

  function installCarousel(grid, cards) {
    const existing = grid.parentElement.querySelector('.github-project-nav');
    if (existing) existing.remove();

    if (cards.length <= 6) {
      grid.classList.remove('github-project-carousel');
      return;
    }

    grid.classList.add('github-project-carousel');
    const nav = document.createElement('div');
    nav.className = 'github-project-nav';
    nav.innerHTML = `
      <button type="button" class="github-project-arrow" data-dir="-1" aria-label="Previous projects">&lt;</button>
      <span class="github-project-page">1 / ${Math.ceil(cards.length / 6)}</span>
      <button type="button" class="github-project-arrow" data-dir="1" aria-label="Next projects">&gt;</button>`;
    grid.parentElement.insertBefore(nav, grid);

    let page = 0;
    const pageCount = Math.ceil(cards.length / 6);
    const renderPage = () => {
      cards.forEach((card, i) => {
        card.style.display = i >= page * 6 && i < (page + 1) * 6 ? '' : 'none';
      });
      nav.querySelector('.github-project-page').textContent = `${page + 1} / ${pageCount}`;
      nav.querySelector('[data-dir="-1"]').disabled = page === 0;
      nav.querySelector('[data-dir="1"]').disabled = page === pageCount - 1;
    };

    nav.addEventListener('click', event => {
      const button = event.target.closest('.github-project-arrow');
      if (!button) return;
      page = Math.max(0, Math.min(pageCount - 1, page + Number(button.dataset.dir)));
      renderPage();
      grid.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    renderPage();
  }

  function addCarouselStyles() {
    if (document.getElementById('github-project-styles')) return;
    const style = document.createElement('style');
    style.id = 'github-project-styles';
    style.textContent = `
      .proj-shot{display:block;margin:calc(-1 * var(--card-pad)) calc(-1 * var(--card-pad)) 1.2rem;aspect-ratio:16/10;overflow:hidden;border-bottom:1px solid var(--proj-color);background:#0d0d0d;}
      .proj-shot img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;transition:transform .4s ease;}
      .proj-card:hover .proj-shot img{transform:scale(1.03);}
      @media (prefers-reduced-motion:reduce){.proj-card:hover .proj-shot img{transform:none;}}
      .github-project-nav{display:flex;align-items:center;justify-content:center;gap:1rem;margin:-1rem 0 1.5rem;}
      .github-project-arrow{font-family:'Press Start 2P',monospace;font-size:.75rem;line-height:1;border:1px solid var(--green);color:var(--green);background:#0d0d0d;padding:.65rem .8rem;cursor:pointer;transition:all .2s;}
      .github-project-arrow:hover:not(:disabled){background:var(--green);color:var(--black);box-shadow:0 0 14px rgba(57,255,133,.25);}
      .github-project-arrow:disabled{opacity:.25;cursor:not-allowed;}
      .github-project-page{font-family:'Press Start 2P',monospace;font-size:.42rem;color:var(--grey);min-width:72px;text-align:center;}
      @media(min-width:921px){.github-project-carousel{grid-template-columns:repeat(3,minmax(0,1fr));}}
      @media(max-width:920px) and (min-width:641px){.github-project-carousel{grid-template-columns:repeat(2,minmax(0,1fr));}}
      @media(max-width:640px){.github-project-carousel{grid-template-columns:1fr;}}
    `;
    document.head.appendChild(style);
  }

  async function fetchLiveFallback() {
    const response = await fetch(`https://api.github.com/users/${OWNER}/repos?per_page=100&sort=pushed&type=owner`, {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store'
    });
    if (!response.ok) throw new Error(`GitHub API ${response.status}`);
    return response.json();
  }

  async function fetchLanguages(repo) {
    const url = repo.languages_url || `https://api.github.com/repos/${OWNER}/${encodeURIComponent(repo.name)}/languages`;
    try {
      const response = await fetch(url, {
        headers: { Accept: 'application/vnd.github+json' },
        cache: 'no-store'
      });
      if (!response.ok) return repo.language ? [repo.language] : [];
      const languageMap = await response.json();
      return Object.entries(languageMap)
        .sort(([, a], [, b]) => Number(b) - Number(a))
        .map(([language]) => language);
    } catch {
      return repo.language ? [repo.language] : [];
    }
  }

  async function loadProjects() {
    const grid = document.querySelector('.projects-grid');
    if (!grid) return;

    try {
      let repos = Array.isArray(window.__GITHUB_PROJECTS__) ? window.__GITHUB_PROJECTS__ : null;
      if (!repos) repos = await fetchLiveFallback();

      // Public, non-archived, non-fork repositories that are real projects.
      // Private repositories never enter the counter or the carousel.
      const projects = repos
        .filter(isShown)
        .sort((a, b) => rank(a) - rank(b)
          || new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at));
      syncProjectStatCount(projects.length);

      if (!projects.length) return;

      await Promise.all(projects.map(async repo => {
        const known = Array.isArray(repo.githubLanguages) ? repo.githubLanguages : await fetchLanguages(repo);
        repo.githubLanguages = known.slice(0, 5);
      }));

      grid.innerHTML = projects.map(renderCard).join('');
      const cards = [...grid.querySelectorAll('.github-project')];

      addCarouselStyles();
      installCarousel(grid, cards);

      const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      }, { threshold: .1, rootMargin: '0px 0px -60px 0px' });
      cards.forEach(card => revealObserver.observe(card));

    } catch (error) {
      console.warn('GitHub project sync unavailable; keeping portfolio fallback projects.', error);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadProjects, { once: true });
  } else {
    loadProjects();
  }
})();
