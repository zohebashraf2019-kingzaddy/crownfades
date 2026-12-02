/* ============ Crown Culture Fade Studio ============ */
const BOOK_BASE = 'https://crownculturefadestudio.setmore.com/';

const BARBERS = [
  {
    id: 'cb', name: 'CB Bernal', first: 'CB', handle: 'cb.th3.architect',
    book: 'https://crownculturereno.setmore.com',
    photo: 'assets/barbers/cb.webp',
    tagline: 'The Architect',
    portfolio: [
      { type: 'img', src: 'assets/barbers/cb.webp', alt: 'CB Bernal working on a client beard' },
      { type: 'img', src: 'assets/img/beard-trim.webp', alt: 'Beard trim with gold trimmer' },
      { type: 'img', src: 'assets/img/razor-lineup.webp', alt: 'Straight razor hairline lineup' }
    ]
  },
  {
    id: 'rigo', name: 'Rigo Cardenas', first: 'Rigo', handle: 'rigblendz',
    book: 'https://crownculturefadestudio.setmore.com/rigblendz',
    photo: 'assets/barbers/rigo.webp',
    tagline: 'Blends on blends',
    portfolio: [{ type: 'img', src: 'assets/barbers/rigo.webp', alt: 'Rigo Cardenas detailing a beard' }]
  },
  {
    id: 'saul', name: 'Saul Bernal', first: 'Saul', handle: 'baul_blendz',
    book: 'https://crownculturefadestudio.setmore.com/baulblendz',
    photo: 'assets/barbers/saul.webp',
    tagline: 'Baul Blendz',
    portfolio: [
      { type: 'img', src: 'assets/barbers/saul.webp', alt: 'Saul Bernal cutting a curly taper' },
      { type: 'video', src: 'assets/video/saul-reel.mp4', poster: 'assets/video/saul-reel.jpg', alt: 'Saul Bernal reel' },
      { type: 'img', src: 'assets/img/saul-taper.webp', alt: 'Fade with textured top' }
    ]
  },
  {
    id: 'bladimir', name: 'Bladimir Lemus', first: 'Bladimir', handle: 'bladis_cutz',
    book: 'https://crownculturefadestudio.setmore.com/bladiscutz',
    photo: 'assets/barbers/bladimir.webp',
    tagline: "Bladi's Cutz",
    portfolio: [{ type: 'img', src: 'assets/barbers/bladimir.webp', alt: 'Bladimir Lemus shaping a haircut' }]
  },
  {
    id: 'ubaldo', name: 'Ubaldo Ramos', first: 'Uba', handle: 'ubablendz',
    book: 'https://crownculturefadestudio.setmore.com/ubablendz',
    photo: 'assets/barbers/ubaldo.webp',
    tagline: 'Uba Blendz',
    portfolio: [{ type: 'img', src: 'assets/barbers/ubaldo.webp', alt: 'Ubaldo Ramos cutting curly hair' }]
  },
  {
    id: 'jose', name: 'Jose Duarte', first: 'Chema', handle: 'ch3ma_cutz',
    book: 'https://crownculturefadestudio.setmore.com/ch3macutz',
    photo: 'assets/barbers/jose.webp',
    tagline: 'Chema Cutz',
    portfolio: [{ type: 'img', src: 'assets/barbers/jose.webp', alt: 'Jose "Chema" Duarte finishing a fade' }]
  },
  {
    id: 'gerbert', name: 'Gerbert Padilla', first: 'Gerbert', handle: 'double_g_barber',
    book: 'https://crownculturefadestudio.setmore.com/doublegbarber',
    photo: 'assets/barbers/gerbert.webp',
    tagline: 'Double G Barber',
    portfolio: [{ type: 'img', src: 'assets/barbers/gerbert.webp', alt: 'Gerbert Padilla working on a skin fade' }]
  }
];

const REELS = [
  { src: 'assets/video/reel-reno.mp4', poster: 'assets/video/reel-reno.jpg', label: 'Let us get you right' },
  { src: 'assets/video/saul-reel.mp4', poster: 'assets/video/saul-reel.jpg', label: '@baul_blendz' },
  { src: 'assets/video/reel-hot-towel.mp4', poster: 'assets/video/reel-hot-towel.jpg', label: 'Hot towel treatment' },
  { src: 'assets/video/reel-crazy.mp4', poster: 'assets/video/reel-crazy.jpg', label: 'Chair talk' },
  { src: 'assets/video/reel-color.mp4', poster: 'assets/video/reel-color.jpg', label: 'Color work' },
  { src: 'assets/video/reel-merch.mp4', poster: 'assets/video/reel-merch.jpg', label: 'Crown Culture merch' }
];

const IG = h => `https://www.instagram.com/${h}/`;
const igIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.7a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/></svg>';

/* ---------- Barber grid ---------- */
const grid = document.getElementById('barberGrid');
grid.innerHTML = BARBERS.map(b => `
  <article class="barber reveal" data-id="${b.id}">
    <button class="barber__photo" data-open="${b.id}" aria-label="View ${b.name}'s profile">
      <img src="${b.photo}" alt="${b.name}, barber at Crown Culture" loading="lazy" />
      <span class="barber__view">View profile &amp; portfolio</span>
    </button>
    <div class="barber__body">
      <p class="barber__tag">${b.tagline}</p>
      <h3>${b.name}</h3>
      <a class="barber__ig" href="${IG(b.handle)}" target="_blank" rel="noopener">${igIcon}@${b.handle}</a>
      <div class="barber__actions">
        <a href="${b.book}" target="_blank" rel="noopener" class="btn btn--gold btn--sm">Book with ${b.first}</a>
        <button class="btn btn--ghost btn--sm" data-open="${b.id}">Portfolio</button>
      </div>
    </div>
  </article>`).join('');

document.getElementById('footerBarbers').innerHTML =
  BARBERS.map(b => `<li><a href="#/barber/${b.id}">${b.name}</a></li>`).join('');

/* ---------- Profile overlay (hash routed: #/barber/cb) ---------- */
const profile = document.getElementById('profile');
const panel = document.getElementById('profilePanel');
let lastScroll = 0;

function renderProfile(b) {
  const i = BARBERS.indexOf(b);
  const prev = BARBERS[(i - 1 + BARBERS.length) % BARBERS.length];
  const next = BARBERS[(i + 1) % BARBERS.length];
  const tiles = b.portfolio.map((p, k) => p.type === 'video'
    ? `<button class="pf pf--video" data-lb="${k}"><video src="${p.src}" poster="${p.poster}" muted loop playsinline preload="none"></video><span class="pf__play">▶</span></button>`
    : `<button class="pf" data-lb="${k}"><img src="${p.src}" alt="${p.alt}" loading="lazy" /></button>`).join('');
  panel.innerHTML = `
    <button class="profile__close" data-close aria-label="Close profile">×</button>
    <div class="profile__hero">
      <img src="${b.photo}" alt="${b.name}" />
      <div class="profile__info">
        <p class="eyebrow">${b.tagline}</p>
        <h2>${b.name}</h2>
        <a class="barber__ig" href="${IG(b.handle)}" target="_blank" rel="noopener">${igIcon}@${b.handle}</a>
        <p class="profile__bio">${b.first} is part of the Crown Culture team on West 4th Street. Book a fade, taper, beard lineup or the full Crown Package straight into his chair, and follow @${b.handle} for his latest work.</p>
        <div class="profile__actions">
          <a href="${b.book}" target="_blank" rel="noopener" class="btn btn--gold">Book with ${b.first}</a>
          <a href="${IG(b.handle)}" target="_blank" rel="noopener" class="btn btn--ghost">${igIcon}Instagram</a>
        </div>
        <p class="profile__meta">Crown Culture Fade Studio · 807 W 4th St, Reno</p>
      </div>
    </div>
    <div class="profile__portfolio">
      <h3>Portfolio</h3>
      <div class="pf-grid">
        ${tiles}
        <a class="pf pf--more" href="${IG(b.handle)}" target="_blank" rel="noopener">${igIcon}<span>See more of ${b.first}'s work<br/>@${b.handle}</span></a>
      </div>
    </div>
    <div class="profile__nav">
      <a href="#/barber/${prev.id}">← ${prev.name}</a>
      <a href="#/barber/${next.id}">${next.name} →</a>
    </div>`;
  panel.querySelectorAll('[data-lb]').forEach(el =>
    el.addEventListener('click', () => openLightbox(b.portfolio, +el.dataset.lb)));
  panel.scrollTop = 0;
}

function route() {
  const m = location.hash.match(/^#\/barber\/([\w-]+)/);
  const b = m && BARBERS.find(x => x.id === m[1]);
  if (b) {
    if (!profile.classList.contains('open')) lastScroll = window.scrollY;
    renderProfile(b);
    profile.classList.add('open');
    profile.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    document.title = `${b.name} | Crown Culture Fade Studio`;
  } else if (profile.classList.contains('open')) {
    profile.classList.remove('open');
    profile.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
    document.title = 'Crown Culture Fade Studio | Barbershop in Reno, NV';
  }
}
function closeProfile() {
  history.pushState('', document.title, location.pathname + location.search + '#barbers');
  route();
  window.scrollTo({ top: lastScroll });
}
window.addEventListener('hashchange', route);
document.addEventListener('click', e => {
  const open = e.target.closest('[data-open]');
  if (open) { location.hash = `#/barber/${open.dataset.open}`; return; }
  if (e.target.closest('[data-close]')) closeProfile();
});

/* ---------- Lightbox (gallery with prev / next) ---------- */
const lb = document.getElementById('lightbox');
const lbStage = document.getElementById('lbStage');
const lbCount = document.getElementById('lbCount');
let lbList = [], lbIndex = 0;

function showLightboxItem() {
  const item = lbList[lbIndex];
  lbStage.innerHTML = item.type === 'video'
    ? `<video src="${item.src}" poster="${item.poster || ''}" controls autoplay playsinline></video>`
    : `<img src="${item.src}" alt="${item.alt || ''}" />`;
  if (item.caption) lbStage.insertAdjacentHTML('beforeend', `<p class="lightbox__caption">${item.caption}</p>`);
  const multi = lbList.length > 1;
  lb.classList.toggle('single', !multi);
  lbCount.textContent = multi ? `${lbIndex + 1} / ${lbList.length}` : '';
}
function openLightbox(list, index = 0) {
  lbList = Array.isArray(list) ? list : [list];
  lbIndex = index;
  showLightboxItem();
  lb.classList.add('open');
  lb.setAttribute('aria-hidden', 'false');
}
function stepLightbox(dir) {
  if (lbList.length < 2) return;
  lbIndex = (lbIndex + dir + lbList.length) % lbList.length;
  showLightboxItem();
}
function closeLightbox() {
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden', 'true');
  lbStage.innerHTML = '';
}
lb.addEventListener('click', e => {
  if (e.target.closest('[data-lb-prev]')) return stepLightbox(-1);
  if (e.target.closest('[data-lb-next]')) return stepLightbox(1);
  if (e.target === lb || e.target.closest('[data-lb-close]')) closeLightbox();
});
/* swipe on phones */
let touchX = null;
lb.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1);
  touchX = null;
});
document.addEventListener('keydown', e => {
  if (lb.classList.contains('open')) {
    if (e.key === 'ArrowRight') return stepLightbox(1);
    if (e.key === 'ArrowLeft') return stepLightbox(-1);
    if (e.key === 'Escape') return closeLightbox();
  } else if (e.key === 'Escape' && profile.classList.contains('open')) closeProfile();
});

/* ---------- Reels ---------- */
const reelRow = document.getElementById('reelRow');
reelRow.innerHTML = REELS.map((r, i) => `
  <button class="reel reveal" data-reel="${i}">
    <video src="${r.src}" poster="${r.poster}" muted loop playsinline preload="none"></video>
    <span class="reel__play">▶</span>
    <span class="reel__label">${r.label}</span>
  </button>`).join('');
reelRow.querySelectorAll('[data-reel]').forEach(el =>
  el.addEventListener('click', () =>
    openLightbox(REELS.map(r => ({ type: 'video', ...r, caption: r.label })), +el.dataset.reel)));

/* ---------- Gallery ----------
   To add photos: drop them in assets/gallery/ (or anywhere in assets/)
   and add a line below. cat = 'cuts' | 'studio' | 'barbers'          */
const GALLERY = [
  { src: 'assets/img/shop-panorama.webp', alt: 'Crown Culture studio under the purple hex lights', cat: 'studio', wide: true },
  { src: 'assets/img/beard-fade.webp', alt: 'Skin fade with sculpted beard', cat: 'cuts' },
  { src: 'assets/barbers/cb.webp', alt: 'CB Bernal detailing a beard', cat: 'barbers' },
  { src: 'assets/img/razor-lineup.webp', alt: 'Straight razor hairline lineup', cat: 'cuts' },
  { src: 'assets/barbers/saul.webp', alt: 'Saul Bernal cutting a curly taper', cat: 'barbers' },
  { src: 'assets/img/shop-floor.webp', alt: 'Barbers at work on the Crown Culture floor', cat: 'studio' },
  { src: 'assets/img/beard-trim.webp', alt: 'Beard trim with a gold trimmer', cat: 'cuts' },
  { src: 'assets/barbers/rigo.webp', alt: 'Rigo Cardenas shaping a beard', cat: 'barbers' },
  { src: 'assets/img/saul-taper.webp', alt: 'Fade with a textured top', cat: 'cuts' },
  { src: 'assets/barbers/ubaldo.webp', alt: 'Ubaldo Ramos cutting curly hair', cat: 'barbers' },
  { src: 'assets/barbers/jose.webp', alt: 'Jose "Chema" Duarte finishing a fade', cat: 'barbers' },
  { src: 'assets/barbers/bladimir.webp', alt: 'Bladimir Lemus shaping a cut', cat: 'barbers' },
  { src: 'assets/barbers/gerbert.webp', alt: 'Gerbert Padilla working a skin fade', cat: 'barbers' }
];
const GALLERY_CATS = [['all', 'All'], ['cuts', 'Fresh Cuts'], ['barbers', 'Barbers at Work'], ['studio', 'The Studio']];
const galleryGrid = document.getElementById('galleryGrid');
const galleryFilters = document.getElementById('galleryFilters');
let galleryCat = 'all';
function renderGallery() {
  const items = GALLERY.filter(g => galleryCat === 'all' || g.cat === galleryCat);
  galleryGrid.innerHTML = items.map((g, i) => `
    <button class="gallery__item${g.wide && galleryCat === 'all' ? ' gallery__item--wide' : ''}" data-g="${i}" aria-label="View photo: ${g.alt}">
      <img src="${g.src}" alt="${g.alt}" loading="lazy" />
    </button>`).join('');
  galleryGrid.querySelectorAll('[data-g]').forEach(el =>
    el.addEventListener('click', () => openLightbox(items.map(g => ({ type: 'img', ...g, caption: g.alt })), +el.dataset.g)));
}
galleryFilters.innerHTML = GALLERY_CATS.map(([k, label]) =>
  `<button class="chip${k === 'all' ? ' active' : ''}" data-cat="${k}">${label}</button>`).join('');
galleryFilters.addEventListener('click', e => {
  const c = e.target.closest('[data-cat]'); if (!c) return;
  galleryCat = c.dataset.cat;
  galleryFilters.querySelectorAll('.chip').forEach(x => x.classList.toggle('active', x === c));
  renderGallery();
});
renderGallery();

/* Culture gallery */
const cultureFigs = [...document.querySelectorAll('.culture__grid figure')];
const cultureItems = cultureFigs.map(f => {
  const v = f.querySelector('video'), img = f.querySelector('img');
  const caption = f.querySelector('figcaption').innerHTML;
  return v ? { type: 'video', src: v.getAttribute('src'), poster: v.getAttribute('poster'), caption }
           : { type: 'img', src: img.getAttribute('src'), alt: img.alt, caption };
});
cultureFigs.forEach((f, i) => {
  const media = f.querySelector('img, video');
  media.style.cursor = 'zoom-in';
  media.addEventListener('click', () => openLightbox(cultureItems, i));
});

/* Autoplay muted previews when in view (reels, culture video) */
const vidObs = new IntersectionObserver(entries => {
  entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) target.play().catch(() => {});
    else target.pause();
  });
}, { threshold: 0.5 });
document.querySelectorAll('.reel video, .culture__video video').forEach(v => vidObs.observe(v));

/* ---------- Reveal on scroll ---------- */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); revObs.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

/* ---------- Nav ---------- */
const nav = document.getElementById('nav');
const toggle = document.getElementById('navToggle');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40), { passive: true });
toggle.addEventListener('click', () => nav.classList.toggle('menu-open'));
document.querySelectorAll('#navLinks a').forEach(a => a.addEventListener('click', () => nav.classList.remove('menu-open')));

/* ---------- Hours / open status (Reno time) ---------- */
(function hours() {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' }));
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const row = document.querySelector(`#hours tr[data-day="${day}"]`);
  if (row) row.classList.add('today');
  const openDay = day >= 2 && day <= 6;
  const isOpen = openDay && mins >= 600 && mins < 1080;
  const status = document.getElementById('openStatus');
  const dot = document.getElementById('openDot');
  if (isOpen) { status.textContent = 'Open now · until 6 pm · Walk-ins welcome'; dot.classList.add('on'); }
  else if (openDay && mins < 600) status.textContent = 'Opens today at 10 am · Book ahead';
  else status.textContent = 'Closed now · Open Tue–Sat 10 am – 6 pm · Book ahead';
})();

document.getElementById('year').textContent = new Date().getFullYear();
route();
