/**
 * KRTN — Kotagede Heritage Archive
 * Modular frontend controller: loads data from window.KRTN_DATA (data/articles.js),
 * manages category filters, walking-route view, and focused article reading mode.
 */

const state = {
  data: null,
  activeCategory: 'Semua',
  activeView: 'home',
  activeArticleId: null,
  heroIndex: 0,
  heroTimer: null,
};

const els = {
  views: {
    home: document.getElementById('view-home'),
    route: document.getElementById('view-route'),
    about: document.getElementById('view-about'),
    article: document.getElementById('view-article'),
  },
  navLinks: document.querySelectorAll('.nav-link'),
  heroSlides: document.getElementById('hero-slides'),
  heroDots: document.getElementById('hero-dots'),
  heroTitle: document.getElementById('hero-title'),
  heroSubtitle: document.getElementById('hero-subtitle'),
  filterBar: document.getElementById('category-filters'),
  editorialGrid: document.getElementById('editorial-grid'),
  articleCount: document.getElementById('article-count'),
  routeTimeline: document.getElementById('route-timeline'),
  articleDetail: document.getElementById('article-detail-content'),
  relatedGrid: document.getElementById('related-grid'),
  relatedSection: document.getElementById('related-section'),
  btnBackHome: document.getElementById('btn-back-home'),
};

/**
 * Bootstrap application: load global data from data/articles.js and bind events.
 */
function init() {
  if (!window.KRTN_DATA && !window.ARTICLES) {
    console.error('Data KRTN tidak ditemukan.');
    els.editorialGrid.innerHTML = `
      <div class="did-you-know-box" style="grid-column: 1 / -1;">
        <div class="dyk-label">Gagal Memuat Cerita</div>
        <p>Berkas <code>data/articles.js</code> belum termuat dengan benar.</p>
      </div>
    `;
    return;
  }

  state.data = window.KRTN_DATA || {
    site: {
      name: 'KRTN',
      tagline: 'Kotagede Heritage Archive',
      hero: {
        title: els.heroTitle.textContent.trim(),
        subtitle: els.heroSubtitle.textContent.trim(),
        image: 'assets/images/jero-makam.jpg',
        imageAlt: 'Suasana bagian dalam kawasan Makam Raja-Raja Mataram Kotagede',
      },
    },
    categories: ['Semua', ...new Set(window.ARTICLES.map((a) => a.category))],
    routePoints: [],
    articles: window.ARTICLES,
  };

  renderHero();
  renderFilters();
  renderArticles();
  renderRouteTimeline();
  bindEvents();
  handleHashRoute();
}

function bindEvents() {
  // Header navigation
  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-nav');
      if (target === 'home') navigateTo('home');
      if (target === 'route') navigateTo('route');
      if (target === 'about') navigateTo('about');
    });
  });

  // Back button in reading view
  els.btnBackHome.addEventListener('click', () => {
    navigateTo('home');
  });

  // Browser back/forward support
  window.addEventListener('hashchange', handleHashRoute);
}

/**
 * Sync UI with URL hash (#beranda, #jelajah, #tentang, #artikel/<id>).
 */
function handleHashRoute() {
  const hash = window.location.hash.replace(/^#/, '');

  if (hash.startsWith('artikel/')) {
    const articleId = hash.slice('artikel/'.length);
    const exists = state.data?.articles.some((a) => a.id === articleId);
    if (exists) {
      openArticle(articleId, false);
      return;
    }
  }

  if (hash === 'jelajah') {
    showView('route');
    return;
  }

  if (hash === 'tentang') {
    showView('about');
    return;
  }

  showView('home');
}

function navigateTo(viewName, articleId = null) {
  if (viewName === 'article' && articleId) {
    window.location.hash = `artikel/${articleId}`;
    openArticle(articleId, false);
    return;
  }

  const hashMap = {
    home: 'beranda',
    route: 'jelajah',
    about: 'tentang',
  };
  window.location.hash = hashMap[viewName] || 'beranda';
  showView(viewName);
}

function showView(viewName) {
  state.activeView = viewName;

  Object.entries(els.views).forEach(([name, section]) => {
    const isMatch = name === viewName;
    section.hidden = !isMatch;
    section.classList.toggle('is-active', isMatch);
  });

  // Highlight active nav item
  els.navLinks.forEach((link) => {
    const navTarget = link.getAttribute('data-nav');
    const isNavActive =
      navTarget === viewName || (viewName === 'article' && navTarget === 'home');
    link.classList.toggle('is-active', isNavActive);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderHero() {
  const { hero } = state.data.site;
  els.heroTitle.textContent = hero.title;
  els.heroSubtitle.textContent = hero.subtitle;

  const slides =
    Array.isArray(hero.heroImages) && hero.heroImages.length > 0
      ? hero.heroImages
      : [{ src: hero.image, alt: hero.imageAlt }];

  els.heroSlides.innerHTML = slides
    .map(
      (item, idx) => `
      <img
        src="${item.src}"
        alt="${escapeHtml(item.alt || hero.title)}"
        class="hero-slide${idx === 0 ? ' is-active' : ''}"
        loading="${idx === 0 ? 'eager' : 'lazy'}"
      />
    `
    )
    .join('');

  els.heroDots.innerHTML = '';
  if (slides.length > 1) {
    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `hero-dot${idx === 0 ? ' is-active' : ''}`;
      dot.setAttribute('aria-label', `Tampilkan gambar ${idx + 1}`);
      dot.addEventListener('click', () => {
        setHeroSlide(idx);
        startHeroAutoplay(slides.length);
      });
      els.heroDots.appendChild(dot);
    });
    startHeroAutoplay(slides.length);
  }
}

function setHeroSlide(index) {
  state.heroIndex = index;
  const slideEls = els.heroSlides.querySelectorAll('.hero-slide');
  const dotEls = els.heroDots.querySelectorAll('.hero-dot');

  slideEls.forEach((el, idx) => {
    el.classList.toggle('is-active', idx === index);
  });
  dotEls.forEach((el, idx) => {
    el.classList.toggle('is-active', idx === index);
  });
}

function startHeroAutoplay(totalSlides) {
  if (state.heroTimer) {
    clearInterval(state.heroTimer);
  }
  state.heroTimer = setInterval(() => {
    const nextIndex = (state.heroIndex + 1) % totalSlides;
    setHeroSlide(nextIndex);
  }, 5000);
}

function renderFilters() {
  const { categories } = state.data;
  els.filterBar.innerHTML = '';

  categories.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-chip${cat === state.activeCategory ? ' is-active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(cat === state.activeCategory));
    btn.textContent = cat;

    btn.addEventListener('click', () => {
      state.activeCategory = cat;
      renderFilters();
      renderArticles();
    });

    els.filterBar.appendChild(btn);
  });
}

function createArticleCard(article) {
  const card = document.createElement('article');
  card.className = 'article-card';
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `Baca artikel: ${article.title}`);

  card.innerHTML = `
    <div class="card-thumb">
      <img src="${article.image}" alt="${escapeHtml(article.imageAlt)}" loading="lazy" />
    </div>
    <div class="card-body">
      <span class="card-tag">${escapeHtml(article.category)}</span>
      <h3 class="card-title">${escapeHtml(article.title)}</h3>
      <p class="card-summary">${escapeHtml(article.summary)}</p>
      <div class="card-meta">
        <span>${escapeHtml(article.readTime)}</span>
        <span class="card-read-more">Baca →</span>
      </div>
    </div>
  `;

  const handleOpen = () => navigateTo('article', article.id);
  card.addEventListener('click', handleOpen);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  });

  return card;
}

function renderArticles() {
  const filtered =
    state.activeCategory === 'Semua'
      ? state.data.articles
      : state.data.articles.filter((a) => a.category === state.activeCategory);

  els.articleCount.textContent = `${filtered.length} cerita`;
  els.editorialGrid.innerHTML = '';

  filtered.forEach((article) => {
    els.editorialGrid.appendChild(createArticleCard(article));
  });
}

function renderRouteTimeline() {
  const { routePoints, articles } = state.data;
  els.routeTimeline.innerHTML = '';

  routePoints.forEach((point) => {
    const linkedArticle = articles.find((a) => a.id === point.articleId);
    const li = document.createElement('li');
    li.className = 'route-item';

    li.innerHTML = `
      <span class="route-number">${point.order}</span>
      <button type="button" class="route-card">
        <div class="route-card-top">
          <h2 class="route-card-title">${escapeHtml(point.title)}</h2>
          <span class="route-card-arrow" aria-hidden="true">→</span>
        </div>
        <p class="route-card-desc">${escapeHtml(point.shortDesc)}</p>
        ${
          linkedArticle
            ? `<span class="route-card-meta">Baca: ${escapeHtml(linkedArticle.title)} · ${escapeHtml(linkedArticle.readTime)}</span>`
            : ''
        }
      </button>
    `;

    li.querySelector('.route-card').addEventListener('click', () => {
      if (point.articleId) {
        navigateTo('article', point.articleId);
      }
    });

    els.routeTimeline.appendChild(li);
  });
}

function openArticle(articleId, updateHash = true) {
  const article = state.data.articles.find((a) => a.id === articleId);
  if (!article) return;

  state.activeArticleId = articleId;
  if (updateHash) {
    window.location.hash = `artikel/${articleId}`;
  }

  const sectionsHtml = article.sections
    .map(
      (sec) => `
      <section class="article-section">
        <h2>${escapeHtml(sec.heading)}</h2>
        ${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      </section>
    `
    )
    .join('');

  els.articleDetail.innerHTML = `
    <header class="article-header">
      <div class="article-meta-top">
        <span class="article-category-badge">${escapeHtml(article.category)}</span>
        <span class="article-meta-dot" aria-hidden="true">·</span>
        <span class="article-read-time">${escapeHtml(article.readTime)}</span>
      </div>
      <h1 class="article-title">${escapeHtml(article.title)}</h1>
      <p class="article-lead">${escapeHtml(article.summary)}</p>
    </header>

    <figure class="article-hero-figure">
      <img src="${article.image}" alt="${escapeHtml(article.imageAlt)}" />
      <figcaption class="article-hero-caption">${escapeHtml(article.imageAlt)}</figcaption>
    </figure>

    <div class="article-body">
      ${sectionsHtml}

      <aside class="did-you-know-box">
        <div class="dyk-label">Tahukah Kamu?</div>
        <p>${escapeHtml(article.didYouKnow)}</p>
      </aside>
    </div>
  `;

  // Render related stories
  const relatedArticles = (article.relatedIds || [])
    .map((id) => state.data.articles.find((a) => a.id === id))
    .filter(Boolean);

  if (relatedArticles.length > 0) {
    els.relatedSection.hidden = false;
    els.relatedGrid.innerHTML = '';
    relatedArticles.forEach((rel) => {
      els.relatedGrid.appendChild(createArticleCard(rel));
    });
  } else {
    els.relatedSection.hidden = true;
  }

  showView('article');
}

function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', init);
