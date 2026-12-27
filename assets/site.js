
const IMG = {"32": "assets/img/32.jpg", "18": "assets/img/18.jpg", "07": "assets/img/07.jpg", "12": "assets/img/12.jpg", "13": "assets/img/13.jpg", "04": "assets/img/04.jpg", "34": "assets/img/34.jpg", "31": "assets/img/31.jpg", "24": "assets/img/24.jpg", "20": "assets/img/20.jpg", "16": "assets/img/16.jpg", "05": "assets/img/05.jpg", "21": "assets/img/21.jpg", "29": "assets/img/29.jpg", "25": "assets/img/25.jpg", "26": "assets/img/26.jpg", "23": "assets/img/23.jpg", "36": "assets/img/36.jpg", "38": "assets/img/38.jpg", "39": "assets/img/39.jpg", "06": "assets/img/06.jpg", "35": "assets/img/35.jpg", "icon-delivery": "assets/img/icon-delivery.webp", "icon-gift": "assets/img/icon-gift.webp", "icon-handmade": "assets/img/icon-handmade.webp", "logo": "assets/img/logo.webp", "look-1538": "assets/img/look-1538.jpg", "look-1553": "assets/img/look-1553.jpg", "look-1570": "assets/img/look-1570.jpg", "look-1599": "assets/img/look-1599.jpg", "27": "assets/img/27.jpg", "33": "assets/img/33.jpg", "42": "assets/img/42.jpg", "15": "assets/img/15.jpg", "17": "assets/img/17.jpg", "10": "assets/img/10.jpg", "11": "assets/img/11.jpg", "14": "assets/img/14.jpg", "02": "assets/img/02.jpg", "41": "assets/img/41.jpg", "40": "assets/img/40.jpg", "19": "assets/img/19.jpg", "22": "assets/img/22.jpg", "look-1506": "assets/img/look-1506.jpg", "look-1533": "assets/img/look-1533.jpg", "look-1563": "assets/img/look-1563.jpg", "look-1600": "assets/img/look-1600.jpg", "look-1580": "assets/img/look-1580.jpg", "look-1473": "assets/img/look-1473.jpg", "look-1545": "assets/img/look-1545.jpg"};
const PRODUCTS = {"red-crystal-and-pearl-layered-necklace": {"name": "Red Crystal & Pearl Layered Necklace", "price": 6800, "col": "necklaces", "img": "32", "imgs": ["32", "27", "33", "42"], "desc": "Five strands of faceted red crystal beads layered under a strand of pearls, finished with a rose-quartz drop framed in gold-plated brass."}, "turquoise-and-brass-coin-necklace": {"name": "Turquoise & Brass Coin Necklace", "price": 5200, "col": "necklaces", "img": "18", "imgs": ["18", "15", "17"], "desc": "Raw turquoise nuggets strung with hand-stamped coins in gold-plated brass, worn as a generous double strand."}, "ginkgo-leaf-long-chains": {"name": "Ginkgo Leaf Long Chains", "price": 4800, "col": "necklaces", "img": "07", "imgs": ["07", "10", "11"], "desc": "Two long chains of hammered ginkgo leaves in gold-plated brass, one bright and one darkened, falling from a slim collar."}, "pearl-and-brass-torsade": {"name": "Pearl & Brass Torsade", "price": 4200, "col": "necklaces", "img": "12", "imgs": ["12", "06"], "desc": "Many fine strands of seed pearls twisted together with sculpted gold-plated brass beads into one rich rope."}, "turquoise-strands-with-brass-fish": {"name": "Turquoise Strands with Brass Fish", "price": 5600, "col": "necklaces", "img": "13", "imgs": ["13", "14"], "desc": "Three strands of turquoise with little hand-cut fish in gold-plated brass swimming along the front — a nod to the Nile."}, "brass-leaf-collar": {"name": "Brass Leaf Collar", "price": 6200, "col": "necklaces", "img": "04", "imgs": ["04", "02", "41"], "desc": "Overlapping leaves of gold-plated brass, some darkened and some polished, gathered into a bold collar."}, "jeweled-pearl-long-necklace": {"name": "Jeweled Pearl Long Necklace", "price": 5800, "col": "necklaces", "img": "34", "imgs": ["34", "40"], "desc": "Baroque pearls, citrine-toned stones and jeweled gold-plated brass beads on a long strand to wear doubled or loose."}, "red-bead-torsade": {"name": "Red Bead Torsade", "price": 3900, "col": "necklaces", "img": "31", "imgs": ["31"], "desc": "Dozens of strands of tiny red seed beads twisted together and caught by a sparkling marcasite knot."}, "hammered-brass-cuffs": {"name": "Hammered Brass Cuff", "price": 2600, "col": "bracelets", "img": "24", "imgs": ["24", "19", "22"], "desc": "A wide cuff of hand-hammered, gold-plated brass."}, "pearl-strand-with-brass-pendant": {"name": "Pearl Strand with Brass Pendant", "price": 4500, "col": "necklaces", "img": "20", "imgs": ["20"], "desc": "A double strand of pearls holding a sculpted, hammered pendant in gold-plated brass."}, "turquoise-and-pearl-earrings": {"name": "Turquoise & Pearl Earrings", "price": 1900, "col": "earrings", "img": "16", "imgs": ["16"], "desc": "A turquoise disc set in gold-plated brass above a round pearl drop."}, "brass-stacking-bangles": {"name": "Brass Stacking Bangles", "price": 2900, "col": "bracelets", "img": "05", "imgs": ["05"], "desc": "Slim bangles in gold-plated brass, some set with crystals — made to be stacked."}, "pearl-and-marcasite-flower-necklace": {"name": "Pearl & Marcasite Flower Necklace", "price": 5900, "col": "necklaces", "img": "21", "imgs": ["21"], "desc": "A long strand of pearls broken up with marcasite-set flowers in gold-plated brass."}, "red-stone-and-brass-bracelet": {"name": "Red Stone & Brass Bracelet", "price": 2400, "col": "bracelets", "img": "29", "imgs": ["29"], "desc": "Red stones and grey crystals linked with twisted gold-plated brass."}, "baroque-pearl-and-brass-leaf-earrings": {"name": "Baroque Pearl & Brass Leaf Earrings", "price": 2200, "col": "earrings", "img": "25", "imgs": ["25"], "desc": "Long drops of baroque pearls under a gold-plated brass leaf stud."}, "brass-leaf-layered-chains": {"name": "Brass Leaf Layered Chains", "price": 4400, "col": "necklaces", "img": "26", "imgs": ["26"], "desc": "Several fine chains hung with small gold-plated brass leaves, layered to catch the light."}, "brass-petal-and-pearl-earrings": {"name": "Brass Petal & Pearl Earrings", "price": 1700, "col": "earrings", "img": "23", "imgs": ["23"], "desc": "Petals of gold-plated brass opening around a single pearl."}, "gold-petal-and-green-stone-collar": {"name": "Gold Petal & Green Stone Collar", "price": 6400, "col": "necklaces", "img": "36", "imgs": ["36", "35"], "desc": "Petals of gold-plated brass layered with polished green stones into a full, sculptural collar."}, "layered-chains-with-turquoise-drops": {"name": "Layered Chains with Turquoise Drops", "price": 4600, "col": "necklaces", "img": "38", "imgs": ["38"], "desc": "Fine chains in gold-plated brass at three lengths, dotted with turquoise and finished with a hammered leaf pendant."}, "hammered-gold-link-necklace": {"name": "Hammered Gold Link Necklace", "price": 6900, "col": "necklaces", "img": "39", "imgs": ["39"], "desc": "Organic, open links of hammered gold-plated brass, linked into a bold statement necklace."}};

;

/* Shared prototype code: product cards, quick view, "Shop the whole look", bag. IMG and PRODUCTS are injected above. */
const COLS = {
  earrings: { name: 'Earrings', ar: 'حلق' },
  bracelets: { name: 'Cuffs & Bracelets', ar: 'أساور' },
  necklaces: { name: 'Necklaces', ar: 'كردان' }
};
// Looks: pieces photographed together as one set (photos = the full-collection shots). Rings can join a look once they're in the shop.
const LOOKS = [{"id": "look-turquoise", "name": "Turquoise Tales", "ar": "حكاية فيروز", "color": "teal", "line": "Turquoise stones with gold-plated brass fish and coins.", "photos": ["look-1538"], "pieces": ["turquoise-and-brass-coin-necklace", "turquoise-strands-with-brass-fish", "turquoise-and-pearl-earrings"]}, {"id": "look-red-and-pearl", "name": "Scarlet Muse", "ar": "لمسة حمرا", "color": "red", "line": "Red crystal, red stone and pearls, in the reds of Khayameya tents.", "photos": ["look-1599"], "pieces": ["red-crystal-and-pearl-layered-necklace", "red-stone-and-brass-bracelet"]}, {"id": "look-golden-leaves", "name": "Golden Leaves", "ar": "ورق دهب", "color": "gold", "line": "Pearls with hammered gold-plated brass, shaped by hand.", "photos": ["look-1553"], "pieces": ["pearl-strand-with-brass-pendant", "hammered-brass-cuffs"]}, {"id": "look-ginkgo-garden", "name": "Ginkgo Garden", "ar": "جنينة دهب", "color": "gold", "line": "Long ginkgo-leaf chains with stacked brass bangles.", "photos": ["look-1506"], "pieces": ["ginkgo-leaf-long-chains", "brass-stacking-bangles"]}, {"id": "look-pearl-garden", "name": "Pearl Garden", "ar": "جنينة لولي", "color": "gold", "line": "Pearls and gold-plated brass leaves, for the big day.", "photos": ["look-1533"], "pieces": ["jeweled-pearl-long-necklace", "pearl-and-brass-torsade", "baroque-pearl-and-brass-leaf-earrings"]}, {"id": "look-long-pearls", "name": "Long Pearls", "ar": "لولي طويل", "color": "teal", "line": "Long pearl strands, worn with hammered brass cuffs.", "photos": ["look-1563"], "pieces": ["jeweled-pearl-long-necklace", "pearl-strand-with-brass-pendant", "hammered-brass-cuffs"]}, {"id": "look-ruby-evening", "name": "Ruby Evening", "ar": "سهرة حمرا", "color": "red", "line": "Every red in the shop, layered for a night out.", "photos": ["look-1600"], "pieces": ["red-bead-torsade", "red-crystal-and-pearl-layered-necklace", "red-stone-and-brass-bracelet"]}, {"id": "look-golden-hour", "name": "Golden Hour", "ar": "ساعة دهب", "color": "gold", "line": "Brass leaves from collar to earrings.", "photos": ["look-1580"], "pieces": ["brass-leaf-layered-chains", "brass-leaf-collar", "baroque-pearl-and-brass-leaf-earrings"]}, {"id": "look-mirror-mirror", "name": "Mirror, Mirror", "ar": "قدام المراية", "color": "teal", "line": "A pearl torsade over fine brass leaf chains.", "photos": ["look-1473"], "pieces": ["pearl-and-brass-torsade", "brass-leaf-layered-chains"]}, {"id": "look-nile-blue", "name": "Nile Blue", "ar": "أزرق النيل", "color": "teal", "line": "Turquoise strands and earrings, the blues of Nubian walls.", "photos": ["look-1545"], "pieces": ["turquoise-strands-with-brass-fish", "turquoise-and-pearl-earrings"]}];
const LOOK_COLORS = {
  teal: { bg: '#1f7a74', fg: '#f3ebdd', text: '#1f7a74', stitch: 'rgba(206,163,80,0.8)', btn: 'btn btn--gold' },
  red: { bg: '#b90516', fg: '#f3ebdd', text: '#b90516', stitch: 'rgba(243,235,221,0.6)', btn: 'btn btn--gold' },
  gold: { bg: '#cea350', fg: '#2e2114', text: '#8d6627', stitch: 'rgba(46,33,20,0.45)', btn: 'btn' }
};
const P = PRODUCTS;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const money = (n) => 'EGP ' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const img = (key, alt = '') => `<img src="${IMG[key]}" alt="${esc(alt)}">`;
const lookOf = (h) => LOOKS.find((l) => l.pieces.includes(h));
const lookById = (id) => LOOKS.find((l) => l.id === id);
const sum = (hs) => hs.reduce((s, h) => s + P[h].price, 0);
// Every photo of a look, in order: the full-collection photos, then each piece's own photos
const lookSlides = (l) => [
  ...l.photos.map((k, i) => ({ k, alt: `The ${l.name} look, all pieces together` + (l.photos.length > 1 ? ` (photo ${i + 1})` : '') })),
  ...l.pieces.flatMap((h) => P[h].imgs.map((k, i) => ({ k, alt: P[h].name + (P[h].imgs.length > 1 ? ` — photo ${i + 1}` : ''), product: h })))
];
// Photo tiles for a look section: full-collection photos first, then one photo per piece, cut to n.
// Each tile opens the look window at its own photo.
const tilesOf = (l, n = 3) => {
  const slides = lookSlides(l);
  const firsts = slides.map((s, i) => ({ ...s, index: i })).filter((s, i) => !s.product || slides.findIndex((x) => x.product === s.product) === i);
  return firsts.slice(0, n).map((s) => ({ img: s.k, alt: s.alt, label: s.product ? P[s.product].name : '', product: s.product, look: l.id, index: s.index }));
};
const tileAttrs = (t) => `data-look-photo="${t.look}:${t.index}" aria-label="View photos of the ${esc(lookById(t.look).name)} look: ${esc(t.alt)}"`;
const ARROW_L = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const ARROW_R = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const X = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

let bag = [];
let lookState = null;
let openEl = null;
let lastFocus = null;

/* ---------- Cards ---------- */
function cardHTML(h, o = {}) {
  const p = P[h], l = lookOf(h);
  return `<article class="card${o.big ? ' card--big' : ''}">
    <button class="card-media" data-product="${h}" aria-label="Quick view: ${esc(p.name)}">${img(p.img, p.name)}<span class="tag">1 of 1</span></button>
    <div class="card-meta"><h3 class="card-name"><button data-product="${h}">${esc(p.name)}</button></h3><span class="price">${money(p.price)}</span></div>
    ${o.add ? `<button class="btn btn--ghost btn--small" data-add="${h}">Add to bag</button>` : ''}
    ${l ? `<button class="card-look${o.add ? ' card-look--under' : ''}" data-look="${l.id}"><span aria-hidden="true">✦</span> Complete the look</button>` : ''}
  </article>`;
}
function renderCards(root = document) {
  $$('[data-cards]', root).forEach((el) => {
    const hs = el.dataset.cards.split(/\s+/).filter(Boolean);
    el.innerHTML = hs.map((h, i) => cardHTML(h, { add: 'cardAdd' in el.dataset, big: 'cardFirstBig' in el.dataset && i === 0 })).join('');
  });
}

/* ---------- Panels ---------- */
document.body.insertAdjacentHTML('beforeend', `
<div class="overlay" data-close></div>
<aside class="drawer" id="bag-drawer" role="dialog" aria-modal="true" aria-label="Your bag">
  <div class="drawer-head"><h2 class="drawer-title"><span class="ar" lang="ar" dir="rtl">الشنطة</span> Your bag</h2><button class="icon-btn" data-close aria-label="Close bag">${X}</button></div>
  <div class="drawer-body" id="bag-body"></div><div class="drawer-foot" id="bag-foot"></div>
</aside>
<aside class="drawer" id="look-drawer" role="dialog" aria-modal="true" aria-label="Shop the whole look">
  <div class="drawer-head"><h2 class="drawer-title"><span class="ar" lang="ar" dir="rtl">اللوك كامل</span> Shop the look</h2><button class="icon-btn" data-close aria-label="Close">${X}</button></div>
  <div class="drawer-body" id="look-body"></div><div class="drawer-foot" id="look-foot"></div>
</aside>
<div class="modal" id="quick" role="dialog" aria-modal="true" aria-label="Product details">
  <button class="icon-btn modal-close" data-close aria-label="Close">${X}</button><div id="quick-body"></div>
</div>
<div class="toast" id="toast" role="status" aria-live="polite"><span id="toast-msg"></span><button data-open-bag>View bag</button></div>`);

function openPanel(el) {
  if (!openEl) lastFocus = document.activeElement;
  $$('.drawer.is-open, .modal.is-open').forEach((d) => d.classList.remove('is-open'));
  el.classList.add('is-open');
  $('.overlay').classList.add('is-open');
  openEl = el;
  hideToast();
  setTimeout(() => el.querySelector('[data-close]').focus(), 60);
}
function closeAll() {
  $$('.drawer.is-open, .modal.is-open').forEach((d) => d.classList.remove('is-open'));
  $('.overlay').classList.remove('is-open');
  openEl = null;
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

/* ---------- Quick view with "Complete the look" ---------- */
function openProduct(h) {
  const p = P[h], l = lookOf(h), c = COLS[p.col];
  const others = l ? l.pieces.filter((x) => x !== h) : [];
  const gallery = document.body.dataset.qv === 'gallery';
  // Gallery: the piece's own photos, then the full-collection photos of its look
  const slides = gallery ? [
    ...p.imgs.map((k, i) => ({ k, alt: p.name + (p.imgs.length > 1 ? ` — photo ${i + 1}` : '') })),
    ...(l ? l.photos.map((k) => ({ k, alt: `The ${l.name} look, all pieces together` })) : [])
  ] : [];
  const media = !gallery ? `<div class="qv-media">${img(p.img, p.name)}</div>` : galleryHTML(slides, `Photos of ${p.name}`);
  $('#quick').classList.toggle('modal--gal', gallery);
  $('#quick-body').innerHTML = `<div class="qv${gallery ? ' qv--gal' : ''}">
    ${media}
    <div class="qv-info">
      <span class="eyebrow qv-col">${c.name} · <span class="ar" lang="ar" dir="rtl">${c.ar}</span></span>
      <h2 class="qv-title">${esc(p.name)}</h2>
      <span class="qv-price">${money(p.price)}</span>
      <p>${esc(p.desc)}</p>
      <button class="btn btn--block" data-add="${h}">Add to bag</button>
      <p class="qv-note">One of a kind — handmade, and only one was made.</p>
      ${l ? `<div class="ctl">
        <div class="ctl-head"><span class="ar" lang="ar" dir="rtl">كمّل اللوك</span><h3>Complete the look · <em>${esc(l.name)}</em></h3><p>${esc(l.line)}</p></div>
        ${others.map((x) => `<div class="look-row">${img(P[x].img)}<div><button class="name" data-product="${x}">${esc(P[x].name)}</button><span class="sub">${money(P[x].price)}</span></div><button class="btn btn--ghost btn--small" data-add="${x}">Add</button></div>`).join('')}
        <div class="total-row"><span>All ${l.pieces.length} pieces</span><strong>${money(sum(l.pieces))}</strong></div>
        <button class="btn btn--gold btn--block" data-add-look="${l.id}">Buy the whole look</button>
      </div>` : ''}
    </div></div>`;
  $('#quick').scrollTop = 0;
  openPanel($('#quick'));
  updateButtons();
  if (gallery) bindGallery(slides.length, 0);
}

/* ---------- Photo gallery (used by the look window, and by the product window in ideas 3 and 4) ---------- */
function galleryHTML(slides, label) {
  const many = slides.length > 1;
  return `<div class="gal-col">
      <div class="gal">
        <div class="gal-track" id="gal-track" tabindex="0" role="region" aria-label="${esc(label)}">${slides.map((s) => `<figure class="gal-slide">${img(s.k, s.alt)}</figure>`).join('')}</div>
        ${many ? `<button class="gal-arrow gal-prev" data-gal-step="-1" aria-label="Previous photo">${ARROW_L}</button><button class="gal-arrow gal-next" data-gal-step="1" aria-label="Next photo">${ARROW_R}</button><span class="gal-count" id="gal-count" aria-hidden="true">1 / ${slides.length}</span>` : ''}
      </div>
      ${many ? `<div class="gal-thumbs">${slides.map((s, i) => `<button data-gal="${i}" aria-label="Show photo ${i + 1} of ${slides.length}"${i ? '' : ' aria-current="true"'}>${img(s.k)}</button>`).join('')}</div>` : ''}
    </div>`;
}
function bindGallery(n, start) {
  const track = $('#gal-track');
  if (!track || n < 2) return;
  const sync = () => {
    const i = Math.round(track.scrollLeft / track.clientWidth);
    $('#gal-count').textContent = `${i + 1} / ${n}`;
    $$('[data-gal]').forEach((b) => b.toggleAttribute('aria-current', +b.dataset.gal === i));
    const cur = $(`[data-gal="${i}"]`);
    if (cur) cur.parentElement.scrollTo({ left: cur.offsetLeft - cur.parentElement.clientWidth / 2 + cur.offsetWidth / 2, behavior: 'smooth' });
  };
  track.addEventListener('scroll', sync, { passive: true });
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * track.clientWidth }); }
  });
  if (start) requestAnimationFrame(() => { track.style.scrollBehavior = 'auto'; track.scrollLeft = start * track.clientWidth; track.style.scrollBehavior = ''; sync(); });
}
function galGo(i) { const t = $('#gal-track'); if (t) t.scrollTo({ left: i * t.clientWidth }); }
function galStep(d) { const t = $('#gal-track'); if (t) t.scrollBy({ left: d * t.clientWidth }); }

/* ---------- Look window: every photo of the look, plus its pieces ---------- */
function openLookCard(id, start = 0) {
  const l = lookById(id), c = LOOK_COLORS[l.color], slides = lookSlides(l);
  $('#quick').classList.add('modal--gal');
  $('#quick-body').innerHTML = `<div class="qv qv--gal">
    ${galleryHTML(slides, `Photos of the ${l.name} look`)}
    <div class="qv-info">
      <span class="eyebrow qv-col">The whole look · <span class="ar" lang="ar" dir="rtl" style="color:${c.text}">${l.ar}</span></span>
      <h2 class="qv-title">${esc(l.name)}</h2>
      <p>${esc(l.line)}</p>
      <div class="lc-pieces">
        ${l.pieces.map((h) => `<div class="look-row">${img(P[h].img)}<div><button class="name" data-gal-piece="${slides.findIndex((s) => s.product === h)}" aria-label="Show photos of ${esc(P[h].name)}">${esc(P[h].name)}</button><span class="sub">${COLS[P[h].col].name} · ${money(P[h].price)}</span></div><button class="btn btn--ghost btn--small" data-add="${h}">Add</button></div>`).join('')}
      </div>
      <div class="total-row"><span>Whole look · ${l.pieces.length} pieces</span><strong>${money(sum(l.pieces))}</strong></div>
      <button class="btn btn--block" data-add-look="${l.id}">Buy the whole look</button>
      <button class="link" data-look="${l.id}" style="align-self:center">Choose your pieces</button>
    </div></div>`;
  $('#quick').scrollTop = 0;
  openPanel($('#quick'));
  updateButtons();
  bindGallery(slides.length, start);
}

/* ---------- Look drawer: pick pieces or buy them all ---------- */
function openLook(id) {
  const l = lookById(id), c = LOOK_COLORS[l.color];
  lookState = { id, sel: new Set(l.pieces) };
  $('#look-body').innerHTML = `
    <div class="lk-head" style="background:${c.bg};color:${c.fg}"><span class="ar" lang="ar" dir="rtl">${l.ar}</span><h3>${esc(l.name)}</h3><p>${esc(l.line)}</p></div>
    <div class="lk-strip" role="region" aria-label="Photos of the ${esc(l.name)} look" tabindex="0">${lookSlides(l).map((s, i) => `<button data-look-photo="${l.id}:${i}" aria-label="Open photo: ${esc(s.alt)}">${img(s.k, s.alt)}</button>`).join('')}</div>
    <fieldset class="lk-list"><legend class="eyebrow">Pick your pieces</legend>
    ${l.pieces.map((h) => `<label class="look-row look-row--check"><input type="checkbox" class="check" data-pick="${h}" checked>${img(P[h].img)}<span><span class="name">${esc(P[h].name)}</span><span class="sub">${COLS[P[h].col].name}${bag.includes(h) ? ' · <span class="in-bag">in your bag</span>' : ''}</span></span><span class="price">${money(P[h].price)}</span></label>`).join('')}
    </fieldset>`;
  renderLookFoot();
  openPanel($('#look-drawer'));
}
function renderLookFoot() {
  const l = lookById(lookState.id);
  const sel = l.pieces.filter((h) => lookState.sel.has(h));
  const all = sel.length === l.pieces.length;
  const label = !sel.length ? 'Pick at least one piece' : all ? 'Buy the whole look' : `Add ${sel.length} piece${sel.length > 1 ? 's' : ''} to bag`;
  $('#look-foot').innerHTML = `<div class="total-row"><span>${sel.length} of ${l.pieces.length} pieces</span><strong>${money(sum(sel))}</strong></div>
    <button class="btn btn--block" data-add-selected${sel.length ? '' : ' disabled'}>${label}</button>`;
}

/* ---------- Bag ---------- */
function addToBag(hs) {
  const added = hs.filter((h) => !bag.includes(h));
  bag.push(...added);
  renderBag();
  updateButtons();
  const whole = hs.length > 1 && LOOKS.find((l) => l.pieces.every((h) => hs.includes(h)));
  toast(!added.length ? 'Already in your bag' : whole ? `The whole ${whole.name} look is in your bag` : added.length === 1 ? `${P[added[0]].name} is in your bag` : `${added.length} pieces added to your bag`);
}
function renderBag() {
  $$('[data-bag-count]').forEach((el) => { el.textContent = bag.length; el.hidden = !bag.length; });
  const body = $('#bag-body'), foot = $('#bag-foot');
  if (!bag.length) {
    body.innerHTML = '<div class="bag-empty"><span class="ar" lang="ar" dir="rtl">الشنطة فاضية</span><p>Your bag is empty.</p></div>';
    foot.innerHTML = '';
    return;
  }
  const lines = bag.map((h) => {
    const p = P[h], l = lookOf(h);
    return `<div class="bag-line">${img(p.img)}<div><h4>${esc(p.name)}</h4><span class="price">${money(p.price)}</span>${l ? `<span class="bag-look">✦ ${esc(l.name)} look</span>` : ''}<button class="bag-remove" data-remove="${h}">Remove</button></div></div>`;
  }).join('');
  const partial = LOOKS.filter((l) => l.pieces.some((h) => bag.includes(h)) && !l.pieces.every((h) => bag.includes(h)));
  const suggest = partial.slice(0, 1).map((l) => {
    const miss = l.pieces.filter((h) => !bag.includes(h));
    return `<div class="bag-suggest"><span class="ar" lang="ar" dir="rtl">كمّل اللوك</span>
      <p><strong>Complete the ${esc(l.name)} look</strong> — ${miss.length} more piece${miss.length > 1 ? 's' : ''}, ${money(sum(miss))}</p>
      <div class="bag-suggest-imgs">${miss.map((h) => `<button data-product="${h}" aria-label="View ${esc(P[h].name)}">${img(P[h].img)}</button>`).join('')}</div>
      <button class="btn btn--gold btn--small btn--block" data-add-look="${l.id}">Add the rest of the look</button></div>`;
  }).join('');
  body.innerHTML = lines + suggest;
  foot.innerHTML = `<div class="total-row"><span>Subtotal</span><strong>${money(sum(bag))}</strong></div>
    <p class="bag-note">Delivery is added when we confirm on WhatsApp.</p><button class="btn btn--block" data-checkout>Order on WhatsApp</button>`;
}
function updateButtons() {
  $$('[data-add]').forEach((b) => {
    if (!b.dataset.label) b.dataset.label = b.textContent;
    const on = bag.includes(b.dataset.add);
    b.classList.toggle('is-done', on);
    b.textContent = on ? 'In your bag ✓' : b.dataset.label;
  });
  $$('[data-add-look]').forEach((b) => {
    if (!b.dataset.label) b.dataset.label = b.textContent;
    const on = lookById(b.dataset.addLook).pieces.every((h) => bag.includes(h));
    b.classList.toggle('is-done', on);
    b.textContent = on ? 'Whole look in your bag ✓' : b.dataset.label;
  });
}

let toastTimer;
function toast(msg) {
  $('#toast-msg').textContent = msg;
  $('#toast').classList.add('is-open');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 3600);
}
function hideToast() { $('#toast').classList.remove('is-open'); }

/* ---------- Events ---------- */
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-gal],[data-gal-step],[data-gal-piece],[data-look-photo],[data-add],[data-add-look],[data-add-selected],[data-remove],[data-open-bag],[data-look],[data-product],[data-close],[data-checkout]');
  if (!t || t.disabled) return;
  const d = t.dataset;
  e.preventDefault();
  if ('gal' in d) galGo(+d.gal);
  else if ('galPiece' in d) galGo(+d.galPiece);
  else if ('lookPhoto' in d) { const [id, i] = d.lookPhoto.split(':'); openLookCard(id, +i); }
  else if ('galStep' in d) galStep(+d.galStep);
  else if ('add' in d) addToBag([d.add]);
  else if ('addLook' in d) addToBag(lookById(d.addLook).pieces);
  else if ('addSelected' in d) addToBag(lookById(lookState.id).pieces.filter((h) => lookState.sel.has(h)));
  else if ('remove' in d) { bag = bag.filter((h) => h !== d.remove); renderBag(); updateButtons(); }
  else if ('openBag' in d) openPanel($('#bag-drawer'));
  else if ('look' in d) openLook(d.look);
  else if ('product' in d) location.href = d.product + '.html';
  else if ('close' in d) closeAll();
  
});
document.addEventListener('change', (e) => {
  const c = e.target.closest('[data-pick]');
  if (!c) return;
  if (c.checked) lookState.sel.add(c.dataset.pick); else lookState.sel.delete(c.dataset.pick);
  renderLookFoot();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && openEl) closeAll(); });

function refresh() {
  $$('img[data-img]').forEach((i) => { if (!i.getAttribute('src')) i.src = IMG[i.dataset.img]; });
  renderCards();
  $$('[data-look-total]').forEach((el) => { el.textContent = money(sum(lookById(el.dataset.lookTotal).pieces)); });
  updateButtons();
}
renderBag();

;

const phrases = ['Handmade in Egypt', 'حلق وكردان', 'Brass, pearls & stones', 'شغل إيد', 'One of a kind', 'قطعة واحدة بس'];
const row = (hidden) => `<div class="marquee-row"${hidden ? ' aria-hidden="true"' : ''}>${phrases.map((p) => `<span class="marquee-item${/[؀-ۿ]/.test(p) ? ' ar" lang="ar' : ''}">${esc(p)}<span class="marquee-star" aria-hidden="true">✦</span></span>`).join('')}</div>`;
if ($('#marquee')) $('#marquee').innerHTML = row(false) + row(true);

refresh();

;
/* "Shop the whole look" — shared by the main design and the layout ideas.

   HKLooks.init(adapter) with:
     mode         'route'  : the main design — cards are links (#/looks, #/looks/<handle>), the page renders our HTML
                  'overlay': the layout ideas — cards open one window that holds "All looks" and each look
     looks        [{handle, title, ar, color, tags, occasion, photo, line, featured, dots:[{x,y,product}], products}]
     photo(key)   -> image src for a look photo
     product(h)   -> {name, price, img, type, sold?} or null
     money(n), inBag(h), add(handles), openBag()
     openProduct(h)            (overlay mode)
     mount: [selector, ...]    (overlay mode) the home strip goes right after the first match
*/
(function () {
  const COLOURS = [['all', 'All'], ['turquoise', 'Turquoise'], ['pearl', 'Pearl'], ['red', 'Red'], ['gold', 'Gold']];
  const OCCASIONS = [['all', 'Any'], ['everyday', 'Everyday'], ['evening', 'Evening'], ['bridal', 'Bridal']];
  const SORTS = [['new', 'Newest'], ['low', 'Price: low to high'], ['high', 'Price: high to low']];
  const PAGE = 6;
  const svg = (d, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="${d}"/></svg>`;
  const LEFT = svg('M15 5l-7 7 7 7'), RIGHT = svg('M9 5l7 7-7 7'), X = svg('M6 6l12 12M18 6L6 18', 20);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const label = (list, v) => (list.find((x) => x[0] === v) || [v, v])[1];

  let A = null;
  const state = { tag: 'all', occasion: 'all', sort: 'new', shown: PAGE };
  const looks = () => A.looks;
  const byHandle = (h) => looks().find((l) => l.handle === h);
  const pieces = (l) => l.products.filter((h) => A.product(h));
  const total = (l) => pieces(l).reduce((s, h) => s + A.product(h).price, 0);
  const route = () => A.mode === 'route';
  // Page addresses: the website has a real file per page (adapter url), the main design uses #/ addresses
  const url = (kind, h) => (A.url ? A.url(kind, h) : `#/${kind}${h ? '/' + h : ''}`);

  // A link in the main design, a button in the ideas
  const go = (attrs, href, cls, inner) => route()
    ? `<a class="${cls}" href="${href}">${inner}</a>`
    : `<button type="button" class="${cls}" ${attrs}>${inner}</button>`;

  /* ---------- Cards and carousel ---------- */
  function card(l) {
    const inner = `<span class="hkl-card-media"><img src="${A.photo(l.photo)}" alt="The ${esc(l.title)} look" loading="lazy"><span class="hkl-count">${pieces(l).length} pieces</span></span>
      <span class="hkl-card-text"><span class="hkl-ar" lang="ar" dir="rtl">${l.ar}</span><strong>${esc(l.title)}</strong><span class="hkl-price">${A.money(total(l))}</span></span>`;
    return route()
      ? `<a class="hkl-card" data-c="${l.color}" href="${url('looks' + (A.url ? '-one' : ''), l.handle)}">${inner}</a>`
      : `<button type="button" class="hkl-card" data-c="${l.color}" data-hkl-open="${l.handle}">${inner}</button>`;
  }
  function rail(list, name = 'Looks') {
    return `<div class="hkl-rail-wrap">
      <button type="button" class="hkl-arrow hkl-arrow--prev" data-hkl-rail="-1" aria-label="Previous looks" disabled>${LEFT}</button>
      <div class="hkl-rail" role="region" aria-label="${esc(name)}" tabindex="0">${list.map(card).join('')}</div>
      <button type="button" class="hkl-arrow hkl-arrow--next" data-hkl-rail="1" aria-label="More looks">${RIGHT}</button>
    </div>`;
  }
  /** The home page strip: featured looks, then "See all looks". */
  function home() {
    const featured = looks().filter((l) => l.featured);
    return `<div class="hkl">${rail(featured.length ? featured : looks(), 'Featured looks')}
      <div class="hkl-foot">${go('data-hkl-all', url('looks'), 'hkl-btn hkl-btn--line', `See all ${looks().length} looks`)}</div></div>`;
  }

  /* ---------- All looks: filters, sort, load more ---------- */
  function filtered() {
    const list = looks().filter((l) => (state.tag === 'all' || l.tags.includes(state.tag)) && (state.occasion === 'all' || l.occasion === state.occasion));
    if (state.sort === 'low') list.sort((a, b) => total(a) - total(b));
    if (state.sort === 'high') list.sort((a, b) => total(b) - total(a));
    return list; // 'new' keeps the catalog order: newest look first
  }
  const chip = (key, v, t) => `<button type="button" class="hkl-chip" data-hkl-filter="${key}:${v}" aria-pressed="${state[key] === v}">${t}</button>`;
  function results() {
    const list = filtered(), shown = list.slice(0, state.shown), left = list.length - shown.length;
    return `<p class="hkl-n" aria-live="polite">${list.length} look${list.length === 1 ? '' : 's'}</p>
      ${list.length ? `<div class="hkl-grid">${shown.map(card).join('')}</div>`
        : '<p class="hkl-empty">No looks match these filters yet — <button type="button" data-hkl-clear>show all looks</button></p>'}
      ${left > 0 ? `<div class="hkl-foot"><button type="button" class="hkl-btn hkl-btn--line" data-hkl-more>Load more looks (${left})</button></div>` : ''}`;
  }
  function all() {
    return `<div class="hkl">
      <div class="hkl-filters">
        <div class="hkl-chips" role="group" aria-label="Colour and stone"><span class="hkl-chips-label">Colour</span>${COLOURS.map(([v, t]) => chip('tag', v, t)).join('')}</div>
        <div class="hkl-chips" role="group" aria-label="Occasion"><span class="hkl-chips-label">Occasion</span>${OCCASIONS.map(([v, t]) => chip('occasion', v, t)).join('')}</div>
        <label class="hkl-sort">Sort by <select data-hkl-sort>${SORTS.map(([v, t]) => `<option value="${v}"${state.sort === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
      </div>
      <div data-hkl-results>${results()}</div>
    </div>`;
  }
  function refreshResults(root) {
    const box = (root || document).querySelector('[data-hkl-results]');
    if (box) box.innerHTML = results();
    document.querySelectorAll('[data-hkl-filter]').forEach((b) => {
      const [k, v] = b.dataset.hklFilter.split(':');
      b.setAttribute('aria-pressed', String(state[k] === v));
    });
  }

  /* ---------- One look ---------- */
  function addButton(l) {
    const ps = pieces(l), left = ps.filter((h) => !A.inBag(h) && !A.product(h).sold);
    if (!left.length && !ps.some((h) => A.inBag(h))) return '<button type="button" class="hkl-btn hkl-btn--block" disabled>Not available right now</button>';
    if (!left.length) return '<button type="button" class="hkl-btn hkl-btn--block hkl-btn--done" data-hkl-bag>The whole look is in your bag — view bag</button>';
    return `<button type="button" class="hkl-btn hkl-btn--block" data-hkl-add="${l.handle}">${left.length === ps.length ? 'Add the whole look to bag' : `Add the other ${left.length} piece${left.length > 1 ? 's' : ''} to bag`}</button>`;
  }
  function detail(l, headingTag = 'h2') {
    const ps = pieces(l);
    const dots = l.dots.filter((d) => A.product(d.product));
    return `<div class="hkl"><div class="hkl-detail" data-c="${l.color}" data-hkl-look="${l.handle}">
      <div class="hkl-photo">
        <img src="${A.photo(l.photo)}" alt="The ${esc(l.title)} look: ${esc(ps.map((h) => A.product(h).name).join(', '))}">
        ${dots.map((d) => { const n = ps.indexOf(d.product) + 1, p = A.product(d.product);
          return `<button type="button" class="hkl-dot" style="left:${d.x}%;top:${d.y}%" data-hkl-dot="${d.product}" data-x="${d.x}" data-y="${d.y}" aria-label="${n}. ${esc(p.name)}, ${A.money(p.price)}">${n}</button>`; }).join('')}
        <div class="hkl-pop" hidden></div>
        <p class="hkl-hint">Tap a number</p>
      </div>
      <div class="hkl-info">
        <span class="hkl-ar" lang="ar" dir="rtl">${l.ar}</span>
        <${headingTag} class="hkl-title">${esc(l.title)}</${headingTag}>
        <p class="hkl-line">${esc(l.line)}</p>
        <ul class="hkl-tags">${l.tags.map((t) => `<li>${esc(label(COLOURS, t))}</li>`).join('')}<li>${esc(label(OCCASIONS, l.occasion))}</li></ul>
        <ol class="hkl-pieces">${ps.map((h, i) => { const p = A.product(h);
          return `<li data-hkl-row="${h}"><span class="hkl-num" aria-hidden="true">${i + 1}</span>
            ${go(`data-hkl-piece="${h}"`, url('products', h), 'hkl-piece', `<img src="${p.img}" alt="" loading="lazy"><span><strong>${esc(p.name)}</strong><small>${esc(p.type)}${p.sold ? ` · ${typeof p.sold === 'string' ? p.sold.toLowerCase() : 'sold'}` : A.inBag(h) ? ' · in your bag' : ''}</small></span>`)}
            <span class="hkl-pp">${A.money(p.price)}</span></li>`; }).join('')}</ol>
        <div class="hkl-total"><span>The whole look · ${ps.length} pieces</span><strong>${A.money(total(l))}</strong></div>
        ${addButton(l)}
        <p class="hkl-note">Or open any piece on its own.</p>
      </div>
    </div>
    ${more(l)}</div>`;
  }
  // Other looks that share a piece come first
  function more(l) {
    const others = looks().filter((x) => x !== l);
    others.sort((a, b) => b.products.filter((h) => l.products.includes(h)).length - a.products.filter((h) => l.products.includes(h)).length);
    return `<section class="hkl-more"><div class="hkl-more-head"><span class="hkl-ar" lang="ar" dir="rtl">لوكات تانية</span><h3>More looks</h3></div>${rail(others.slice(0, 8), 'More looks')}</section>`;
  }

  /* ---------- Dots: tap a number to see that piece ---------- */
  function showDot(dot) {
    const box = dot.closest('.hkl-detail'), photo = dot.closest('.hkl-photo'), pop = photo.querySelector('.hkl-pop');
    const h = dot.dataset.hklDot, p = A.product(h), x = +dot.dataset.x, y = +dot.dataset.y;
    const wasOpen = dot.classList.contains('is-active');
    box.querySelectorAll('.hkl-dot').forEach((d) => d.classList.remove('is-active'));
    box.querySelectorAll('[data-hkl-row]').forEach((r) => r.classList.toggle('is-active', !wasOpen && r.dataset.hklRow === h));
    if (wasOpen) { pop.hidden = true; return; }
    dot.classList.add('is-active');
    pop.innerHTML = `<img src="${p.img}" alt=""><span><strong>${esc(p.name)}</strong><small>${A.money(p.price)}</small>${go(`data-hkl-piece="${h}"`, url('products', h), 'hkl-view', 'View piece')}</span>`;
    pop.style.left = x <= 55 ? `calc(${x}% + 24px)` : 'auto';
    pop.style.right = x > 55 ? `calc(${100 - x}% + 24px)` : 'auto';
    pop.style.top = `${Math.min(Math.max(y, 12), 88)}%`;
    pop.style.transform = 'translateY(-50%)';
    pop.hidden = false;
  }
  function closeDots(scope) {
    (scope || document).querySelectorAll('.hkl-dot.is-active').forEach((d) => d.classList.remove('is-active'));
    (scope || document).querySelectorAll('.hkl-pop').forEach((p) => { p.hidden = true; });
    (scope || document).querySelectorAll('[data-hkl-row].is-active').forEach((r) => r.classList.remove('is-active'));
  }

  /* ---------- Carousel arrows ---------- */
  function syncRail(r) {
    const wrap = r.closest('.hkl-rail-wrap');
    if (!wrap) return;
    wrap.querySelector('.hkl-arrow--prev').disabled = r.scrollLeft < 8;
    wrap.querySelector('.hkl-arrow--next').disabled = r.scrollLeft + r.clientWidth >= r.scrollWidth - 8;
  }
  const syncRails = (root) => (root || document).querySelectorAll('.hkl-rail').forEach(syncRail);

  /* ---------- The window (layout ideas) ---------- */
  let layer = null, history = [], lastFocus = null;
  function ensureLayer() {
    if (layer) return layer;
    layer = document.createElement('div');
    layer.className = 'hkl-layer';
    layer.hidden = true;
    layer.innerHTML = `<div class="hkl-scrim" data-hkl-close></div>
      <div class="hkl-sheet" role="dialog" aria-modal="true" aria-label="Shop the whole look">
        <div class="hkl-bar"><button type="button" class="hkl-back" data-hkl-back hidden>${LEFT}<span>All looks</span></button><span class="hkl-bar-title">Shop the whole look</span><button type="button" class="hkl-x" data-hkl-close aria-label="Close">${X}</button></div>
        <div class="hkl-body"></div>
      </div>`;
    document.body.appendChild(layer);
    return layer;
  }
  function show(view, push = true) {
    ensureLayer();
    if (layer.hidden) { lastFocus = document.activeElement; history = []; }
    if (push) history.push(view);
    const body = layer.querySelector('.hkl-body');
    body.innerHTML = view.type === 'all'
      ? `<div class="hkl-head"><span class="hkl-ar" lang="ar" dir="rtl">كل اللوكات</span><h2>All looks</h2></div>${all()}`
      : detail(byHandle(view.handle));
    layer.querySelector('[data-hkl-back]').hidden = history.length < 2;
    layer.querySelector('.hkl-back span').textContent = history.length > 1 && history[history.length - 2].type === 'all' ? 'All looks' : 'Back';
    layer.querySelector('.hkl-bar-title').textContent = view.type === 'all' ? 'All looks' : 'The whole look';
    layer.hidden = false;
    document.documentElement.classList.add('hkl-lock');
    body.scrollTop = 0;
    syncRails(layer);
    setTimeout(() => layer.querySelector('.hkl-x').focus(), 30);
  }
  function close(restoreFocus = true) {
    if (!layer || layer.hidden) return;
    layer.hidden = true;
    document.documentElement.classList.remove('hkl-lock');
    if (restoreFocus && lastFocus && lastFocus.focus) lastFocus.focus();
  }
  const rerenderOpen = () => { if (layer && !layer.hidden) { const y = layer.querySelector('.hkl-body').scrollTop; show(history[history.length - 1], false); layer.querySelector('.hkl-body').scrollTop = y; } };

  /* ---------- Events ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-hkl-rail],[data-hkl-open],[data-hkl-all],[data-hkl-filter],[data-hkl-more],[data-hkl-clear],[data-hkl-dot],[data-hkl-add],[data-hkl-bag],[data-hkl-piece],[data-hkl-close],[data-hkl-back]');
    if (!t) {
      if (e.target.closest('.hkl-photo') && !e.target.closest('.hkl-pop')) closeDots(e.target.closest('.hkl-detail'));
      return;
    }
    const d = t.dataset;
    if ('hklRail' in d) { const r = t.closest('.hkl-rail-wrap').querySelector('.hkl-rail'); r.scrollBy({ left: +d.hklRail * r.clientWidth * 0.9 }); return; }
    if ('hklOpen' in d) { show({ type: 'look', handle: d.hklOpen }); return; }
    if ('hklAll' in d) { show({ type: 'all' }); return; }
    if ('hklFilter' in d) { const [k, v] = d.hklFilter.split(':'); state[k] = v; state.shown = PAGE; refreshResults(); return; }
    if ('hklMore' in d) { state.shown += PAGE; refreshResults(); return; }
    if ('hklClear' in d) { state.tag = 'all'; state.occasion = 'all'; state.shown = PAGE; refreshResults(); return; }
    if ('hklDot' in d) { showDot(t); return; }
    if ('hklAdd' in d) {
      const l = byHandle(d.hklAdd);
      const hs = pieces(l).filter((h) => !A.inBag(h) && !A.product(h).sold);
      close(false); A.add(hs); if (route()) A.refresh && A.refresh();
      return;
    }
    if ('hklBag' in d) { close(false); A.openBag(); return; }
    if ('hklPiece' in d && !route()) { close(false); A.openProduct(d.hklPiece); return; }
    if ('hklClose' in d) { close(); return; }
    if ('hklBack' in d) { history.pop(); show(history[history.length - 1], false); }
  });
  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-hkl-sort]')) { state.sort = e.target.value; state.shown = PAGE; refreshResults(); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && layer && !layer.hidden) { e.stopPropagation(); close(); }
  }, true);
  document.addEventListener('scroll', (e) => { if (e.target.classList && e.target.classList.contains('hkl-rail')) syncRail(e.target); }, true);
  window.addEventListener('resize', () => syncRails());
  // Hovering a piece in the list lights up its number on the photo
  document.addEventListener('mouseover', (e) => {
    const row = e.target.closest('[data-hkl-row]');
    const box = e.target.closest('.hkl-detail');
    if (!box) return;
    box.querySelectorAll('.hkl-dot').forEach((dot) => dot.classList.toggle('is-hover', !!row && dot.dataset.hklDot === row.dataset.hklRow));
  });

  window.HKLooks = {
    init(adapter) {
      A = adapter;
      if (A.mode === 'overlay' || A.mount) {
        for (const sel of A.mount || []) {
          const el = document.querySelector(sel);
          if (el) { el.insertAdjacentHTML('afterend', `<div class="hkl-home">${home()}</div>`); break; }
        }
        syncRails();
      }
    },
    home, all, detail, card, rail, syncRails,
    byHandle,
    open: (h) => show({ type: 'look', handle: h }),
    openAll: () => show({ type: 'all' }),
    refreshOpen: rerenderOpen,
  };
})();

;
/* What the pages of the website need on top of the shared shop code: looks, search, photo galleries, sorting. */
const SITE_LOOKS = [{"handle": "look-turquoise", "title": "Turquoise Tales", "ar": "حكاية فيروز", "color": "teal", "tags": ["turquoise"], "occasion": "everyday", "photo": "look-1538", "line": "Turquoise stones with gold-plated brass fish and coins.", "featured": true, "dots": [{"x": 38, "y": 50, "product": "turquoise-and-brass-coin-necklace"}, {"x": 77, "y": 58, "product": "turquoise-strands-with-brass-fish"}, {"x": 55, "y": 72, "product": "turquoise-and-pearl-earrings"}], "products": ["turquoise-and-brass-coin-necklace", "turquoise-strands-with-brass-fish", "turquoise-and-pearl-earrings"]}, {"handle": "look-red-and-pearl", "title": "Scarlet Muse", "ar": "لمسة حمرا", "color": "red", "tags": ["red", "pearl"], "occasion": "evening", "photo": "look-1599", "line": "Red crystal, red stone and pearls, in the reds of Khayameya tents.", "featured": true, "dots": [{"x": 75, "y": 55, "product": "red-crystal-and-pearl-layered-necklace"}, {"x": 27, "y": 90, "product": "red-stone-and-brass-bracelet"}], "products": ["red-crystal-and-pearl-layered-necklace", "red-stone-and-brass-bracelet"]}, {"handle": "look-golden-leaves", "title": "Golden Leaves", "ar": "ورق دهب", "color": "gold", "tags": ["gold", "pearl"], "occasion": "everyday", "photo": "look-1553", "line": "Pearls with hammered gold-plated brass, shaped by hand.", "featured": true, "dots": [{"x": 65, "y": 50, "product": "pearl-strand-with-brass-pendant"}, {"x": 12, "y": 84, "product": "hammered-brass-cuffs"}], "products": ["pearl-strand-with-brass-pendant", "hammered-brass-cuffs"]}, {"handle": "look-ginkgo-garden", "title": "Ginkgo Garden", "ar": "جنينة دهب", "color": "gold", "tags": ["gold"], "occasion": "evening", "photo": "look-1506", "line": "Long ginkgo-leaf chains with stacked brass bangles.", "featured": true, "dots": [{"x": 52, "y": 55, "product": "ginkgo-leaf-long-chains"}, {"x": 38, "y": 90, "product": "brass-stacking-bangles"}], "products": ["ginkgo-leaf-long-chains", "brass-stacking-bangles"]}, {"handle": "look-pearl-garden", "title": "Pearl Garden", "ar": "جنينة لولي", "color": "gold", "tags": ["pearl"], "occasion": "bridal", "photo": "look-1533", "line": "Pearls and gold-plated brass leaves, for the big day.", "featured": true, "dots": [{"x": 12, "y": 62, "product": "jeweled-pearl-long-necklace"}, {"x": 90, "y": 62, "product": "pearl-and-brass-torsade"}, {"x": 26, "y": 84, "product": "baroque-pearl-and-brass-leaf-earrings"}], "products": ["jeweled-pearl-long-necklace", "pearl-and-brass-torsade", "baroque-pearl-and-brass-leaf-earrings"]}, {"handle": "look-long-pearls", "title": "Long Pearls", "ar": "لولي طويل", "color": "teal", "tags": ["pearl"], "occasion": "evening", "photo": "look-1563", "line": "Long pearl strands, worn with hammered brass cuffs.", "featured": true, "dots": [{"x": 27, "y": 50, "product": "jeweled-pearl-long-necklace"}, {"x": 78, "y": 60, "product": "pearl-strand-with-brass-pendant"}, {"x": 43, "y": 84, "product": "hammered-brass-cuffs"}], "products": ["jeweled-pearl-long-necklace", "pearl-strand-with-brass-pendant", "hammered-brass-cuffs"]}, {"handle": "look-ruby-evening", "title": "Ruby Evening", "ar": "سهرة حمرا", "color": "red", "tags": ["red"], "occasion": "bridal", "photo": "look-1600", "line": "Every red in the shop, layered for a night out.", "featured": true, "dots": [{"x": 17, "y": 57, "product": "red-bead-torsade"}, {"x": 80, "y": 62, "product": "red-crystal-and-pearl-layered-necklace"}, {"x": 52, "y": 88, "product": "red-stone-and-brass-bracelet"}], "products": ["red-bead-torsade", "red-crystal-and-pearl-layered-necklace", "red-stone-and-brass-bracelet"]}, {"handle": "look-golden-hour", "title": "Golden Hour", "ar": "ساعة دهب", "color": "gold", "tags": ["gold"], "occasion": "evening", "photo": "look-1580", "line": "Brass leaves from collar to earrings.", "featured": false, "dots": [{"x": 20, "y": 45, "product": "brass-leaf-layered-chains"}, {"x": 83, "y": 60, "product": "brass-leaf-collar"}, {"x": 52, "y": 75, "product": "baroque-pearl-and-brass-leaf-earrings"}], "products": ["brass-leaf-layered-chains", "brass-leaf-collar", "baroque-pearl-and-brass-leaf-earrings"]}, {"handle": "look-mirror-mirror", "title": "Mirror, Mirror", "ar": "قدام المراية", "color": "teal", "tags": ["pearl", "gold"], "occasion": "everyday", "photo": "look-1473", "line": "A pearl torsade over fine brass leaf chains.", "featured": false, "dots": [{"x": 57, "y": 50, "product": "pearl-and-brass-torsade"}, {"x": 44, "y": 73, "product": "brass-leaf-layered-chains"}], "products": ["pearl-and-brass-torsade", "brass-leaf-layered-chains"]}, {"handle": "look-nile-blue", "title": "Nile Blue", "ar": "أزرق النيل", "color": "teal", "tags": ["turquoise"], "occasion": "evening", "photo": "look-1545", "line": "Turquoise strands and earrings, the blues of Nubian walls.", "featured": false, "dots": [{"x": 62, "y": 38, "product": "turquoise-strands-with-brass-fish"}, {"x": 93, "y": 73, "product": "turquoise-and-pearl-earrings"}], "products": ["turquoise-strands-with-brass-fish", "turquoise-and-pearl-earrings"]}];
HKLooks.init({
  mode: 'route',
  url: (kind, h) => (kind === 'looks' ? 'looks.html' : h + '.html'),
  looks: SITE_LOOKS,
  photo: (k) => IMG[k],
  product: (h) => P[h] ? { name: P[h].name, price: P[h].price, img: IMG[P[h].img], type: COLS[P[h].col].name, sold: window.HKOrders ? HKOrders.off(h) : '' } : null,
  money,
  inBag: (h) => bag.includes(h),
  add: (hs) => { addToBag(hs); openPanel($('#bag-drawer')); },
  openBag: () => openPanel($('#bag-drawer')),
  mount: ['#look-row'],
});
const lookPage = $('#look-page'), looksAll = $('#looks-all');
let lookKey = '';
function drawLook() {
  if (!lookPage) return;
  const l = HKLooks.byHandle(lookPage.dataset.lookPage);
  const key = l.products.map((h) => `${bag.includes(h)}${window.HKOrders ? HKOrders.off(h) : ''}`).join();
  if (key === lookKey) return; // nothing changed: keep the open number and the scroll position
  lookKey = key;
  lookPage.innerHTML = HKLooks.detail(l, 'h1');
  HKLooks.syncRails(lookPage);
}
drawLook();
if (looksAll) looksAll.innerHTML = HKLooks.all();
{
  const before = updateButtons;
  updateButtons = function () { before(); drawLook(); };
}

/* ---------- Search ---------- */
document.body.insertAdjacentHTML('beforeend', `<aside class="drawer" id="search-drawer" role="dialog" aria-modal="true" aria-label="Search">
  <div class="drawer-head"><h2 class="drawer-title"><span class="ar" lang="ar" dir="rtl">دوّر</span> Search</h2><button class="icon-btn" data-close aria-label="Close search">${X}</button></div>
  <div class="drawer-body"><label class="sr-only" for="search-input">Search the shop</label><input class="search-input" id="search-input" type="search" placeholder="Earrings, pearls, turquoise…" autocomplete="off" enterkeyhint="search"><div id="search-results" aria-live="polite"></div></div></aside>`);
const foldText = (t) => String(t).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
const AR_WORDS = { earrings: 'حلق حلقان', bracelets: 'أساور غويشة غوايش bracelet bangle', necklaces: 'كردان عقد سلسلة' };
const AR_STONES = [['pearl', 'لولي لؤلؤ'], ['turquoise', 'فيروز'], ['red', 'أحمر حمرا'], ['green', 'أخضر'], ['leaf', 'ورق'], ['gold', 'دهب'], ['brass', 'نحاس']];
const searchIndex = [
  ...Object.keys(P).map((h) => { const p = P[h], t = `${p.name} ${p.desc} ${COLS[p.col].name} ${AR_WORDS[p.col]}`; return { href: h, name: p.name, sub: money(p.price), img: p.img, piece: h, text: foldText(t + AR_STONES.filter(([w]) => t.toLowerCase().includes(w)).map((x) => ' ' + x[1]).join('')) }; }),
  ...SITE_LOOKS.map((l) => ({ href: l.handle, name: l.title, sub: 'Whole look', img: l.photo, text: foldText(`${l.title} ${l.ar} ${l.line} look`) })),
];
function renderSearch() {
  const raw = $('#search-input').value.trim(), words = foldText(raw).split(/\s+/).filter(Boolean);
  if (!words.length) {
    $('#search-results').innerHTML = `<p class="muted">Try one of these</p><div class="pills pills--left">${['Earrings', 'Pearl', 'Turquoise', 'Red', 'Cuff', 'كردان', 'فيروز'].map((w) => `<button data-search="${w}">${w}</button>`).join('')}</div>`;
    return;
  }
  const hits = searchIndex.filter((x) => words.every((w) => x.text.includes(w)));
  $('#search-results').innerHTML = hits.length
    ? `<p class="muted">${hits.length} result${hits.length > 1 ? 's' : ''}</p>` + hits.map((x) => `<a class="look-row search-row" href="${x.href}.html">${img(x.img)}<span><span class="name">${esc(x.name)}</span><span class="sub">${x.sub}${x.piece ? `<span data-stock-note="${x.piece}"></span>` : ''}</span></span></a>`).join('')
    : `<p class="muted">Nothing matches “${esc(raw)}”. Try another word.</p>`;
  updateButtons(); // marks the reserved pieces
}
$('#search-input').addEventListener('input', renderSearch);

/* ---------- Clicks ---------- */
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-open-search],[data-search],[data-pp],[data-pp-step],[data-wa-test]');
  if (!t) return;
  const d = t.dataset, track = $('.pp-track');
  if ('openSearch' in d) { renderSearch(); openPanel($('#search-drawer')); setTimeout(() => $('#search-input').focus(), 90); }
  else if ('search' in d) { $('#search-input').value = d.search; renderSearch(); $('#search-input').focus(); }
  else if ('pp' in d) track.scrollTo({ left: +d.pp * track.clientWidth });
  else if ('ppStep' in d) track.scrollBy({ left: +d.ppStep * track.clientWidth });
  else toast('WhatsApp opens here when the shop is live.');
});

/* ---------- Product photos ---------- */
{
  const track = $('.pp-track');
  if (track && track.children.length > 1) {
    const sync = () => {
      const i = Math.round(track.scrollLeft / track.clientWidth), n = track.children.length;
      $$('[data-pp]').forEach((b) => { if (+b.dataset.pp === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      const [prev, next] = [$('[data-pp-step="-1"]'), $('[data-pp-step="1"]')];
      if (prev) { prev.disabled = i <= 0; next.disabled = i >= n - 1; }
    };
    track.addEventListener('scroll', sync, { passive: true });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * track.clientWidth }); }
    });
  }
}

/* ---------- Sorting a collection ---------- */
{
  const sort = $('[data-sort]'), grid = $('.pg-list .o-grid');
  if (sort && grid) {
    const cards = [...grid.children];
    const run = () => {
      const k = sort.value === 'low' ? 1 : sort.value === 'high' ? -1 : 0;
      grid.append(...(k ? [...cards].sort((a, b) => k * (a.dataset.price - b.dataset.price)) : cards));
    };
    sort.addEventListener('change', run);
    window.addEventListener('pageshow', run); // the browser remembers the choice when you come back
  }
}

;
/* The hold rules. The same code runs in the Google script (real orders) and in the page's test mode.
   A row is { id, name, price, status, order, until, token, reminded }; until is a time in ms, or 0. */
function hkState(r, now) {
  if (r.status === 'Available') return 'available';
  if (r.status === 'Sold') return 'sold';
  if (r.status === 'On hold' && r.until && r.until <= now) return 'available';
  return 'hold'; // on hold, or a word we don't know: never sell it by mistake
}
function hkFree(r) { r.status = 'Available'; r.order = ''; r.until = 0; r.token = ''; r.reminded = ''; }

/* Holds every piece or none. prevToken is the same customer's earlier order: its pieces don't block them. */
function hkHold(rows, ids, prevToken, now, o) {
  if (!Array.isArray(ids) || !ids.length || ids.length > o.maxPieces || new Set(ids).size !== ids.length) return { ok: false, error: 'bad' };
  const want = ids.map((id) => rows.find((r) => r.id === id));
  if (want.some((r) => !r)) return { ok: false, error: 'bad' };
  const mine = (r) => !!prevToken && r.token === prevToken && r.status === 'On hold';
  const taken = want.filter((r) => hkState(r, now) !== 'available' && !mine(r)).map((r) => r.id);
  if (taken.length) return { ok: false, error: 'taken', taken };
  rows.filter(mine).forEach(hkFree);
  const until = now + o.holdHours * 3600000;
  want.forEach((r) => { r.status = 'On hold'; r.order = o.order; r.until = until; r.token = o.token; r.reminded = ''; });
  return { ok: true, order: o.order, token: o.token, until, items: want.map((r) => ({ id: r.id, name: r.name, price: r.price })), total: want.reduce((s, r) => s + r.price, 0) };
}
function hkRelease(rows, token) {
  const mine = rows.filter((r) => token && r.token === token && r.status === 'On hold');
  mine.forEach(hkFree);
  return { ok: true, freed: mine.length };
}
function hkStock(rows, now) {
  const items = {};
  rows.forEach((r) => { items[r.id] = hkState(r, now); });
  return { ok: true, items };
}

;
/* Orders by WhatsApp. Pressing "Reserve" puts the pieces on hold in the Google Sheet, then the customer sends the
   order from their own WhatsApp. Without a number and sheet in config.json the page runs in test mode: holds are
   kept in this browser only and nothing can be sent. */
(() => {
  const LIVE = !!(ORDERS.whatsapp && ORDERS.sheetUrl);
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window */ } };
  const GOVS = ['Cairo|القاهرة', 'Giza|الجيزة', 'Alexandria|الإسكندرية', 'Qalyubia|القليوبية', 'Sharqia|الشرقية', 'Dakahlia|الدقهلية', 'Gharbia|الغربية', 'Monufia|المنوفية', 'Beheira|البحيرة', 'Kafr El Sheikh|كفر الشيخ', 'Damietta|دمياط', 'Port Said|بورسعيد', 'Ismailia|الإسماعيلية', 'Suez|السويس', 'North Sinai|شمال سيناء', 'South Sinai|جنوب سيناء', 'Red Sea|البحر الأحمر', 'Faiyum|الفيوم', 'Beni Suef|بني سويف', 'Minya|المنيا', 'Asyut|أسيوط', 'Sohag|سوهاج', 'Qena|قنا', 'Luxor|الأقصر', 'Aswan|أسوان', 'New Valley|الوادي الجديد', 'Matrouh|مطروح'].map((g) => g.split('|'));

  /* ---------- Talking to the sheet ---------- */
  const demo = {
    rows() {
      const kept = load('hk-demo', {});
      return Object.keys(P).map((id) => ({ id, name: P[id].name, price: P[id].price, status: 'Available', order: '', until: 0, token: '', reminded: '', ...kept[id] }));
    },
    keep(rows) { save('hk-demo', Object.fromEntries(rows.filter((r) => r.status !== 'Available').map((r) => [r.id, { status: r.status, order: r.order, until: r.until, token: r.token }]))); },
    async call(req) {
      const rows = demo.rows();
      if (!req) return hkStock(rows, Date.now());
      const n = load('hk-demo-n', 100) + 1;
      const out = req.action === 'release' ? hkRelease(rows, req.token)
        : hkHold(rows, req.items, req.token, Date.now(), { holdHours: ORDERS.holdHours, maxPieces: ORDERS.maxPieces, order: 'TEST-' + n, token: 'demo-' + n + '-' + Math.random() });
      if (out.ok) { demo.keep(rows); if (out.order) save('hk-demo-n', n); }
      return out;
    }
  };
  async function api(req) {
    if (!LIVE) return demo.call(req);
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 25000);
    try {
      // text/plain keeps this a simple request, which is all Google's web apps accept
      const r = await fetch(ORDERS.sheetUrl, req ? { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(req), signal: stop.signal } : { signal: stop.signal });
      return await r.json();
    } finally { clearTimeout(timer); }
  }

  /* ---------- What is available ---------- */
  // Every page starts from what the sheet last said, so a held piece never looks available while Google answers
  let stock = load('hk-stock', {}), order = load('hk-order', null), busy = false, changes = 0, checked = 0;
  const setStock = (s) => { stock = s; changes += 1; save('hk-stock', s); };
  const current = () => { if (order && order.until && order.until <= Date.now()) { order = null; save('hk-order', null); } return order; };
  const mine = (h) => !!current() && !!order.token && order.items.some((i) => i.id === h) && stock[h] === 'hold';
  const off = (h) => (stock[h] === 'sold' ? 'Sold' : stock[h] === 'hold' && !mine(h) ? 'Reserved' : '');
  async function refreshStock() {
    const before = changes;
    checked = Date.now();
    try {
      const r = await api();
      if (r.ok && before === changes) { setStock(r.items); apply(); } // an answer from before a new hold is out of date
    } catch { /* keep what we knew; the hold itself checks again */ }
  }
  function apply() {
    const gone = bag.filter(off);
    if (gone.length) {
      bag = bag.filter((h) => !off(h));
      toast(gone.length === 1 ? `${P[gone[0]].name} was just taken by someone else` : `${gone.length} pieces in your bag were just taken by someone else`);
    }
    renderBag();
    updateButtons();
    HKLooks.refreshOpen();
  }
  window.HKOrders = { off, refreshStock };

  const paint = () => {
    $$('.card-media[data-piece], .card-media[data-product]').forEach((b) => {
      const h = b.dataset.piece || b.dataset.product, t = b.querySelector('.tag'), why = off(h), own = mine(h);
      b.closest('.card').classList.toggle('is-off', !!why);
      if (!t) return;
      t.textContent = why || (own ? 'Reserved for you' : '1 of 1');
      t.classList.toggle('tag--off', !!why);
      t.classList.toggle('tag--mine', !why && own);
    });
    $$('[data-add]').forEach((b) => {
      const why = off(b.dataset.add);
      b.disabled = !!why;
      b.classList.toggle('is-off', !!why);
      if (why) b.textContent = why;
      else if (mine(b.dataset.add) && !bag.includes(b.dataset.add)) b.textContent = 'Reserved for you';
    });
    $$('[data-stock-note]').forEach((b) => { const h = b.dataset.stockNote, why = off(h) || (mine(h) ? 'Reserved for you' : ''); b.textContent = why && ` · ${why}`; });
    $$('[data-add-look]').forEach((b) => {
      const l = lookById(b.dataset.addLook).pieces, left = l.filter((h) => !off(h));
      b.disabled = !left.length;
      b.classList.toggle('is-off', !left.length);
      if (!left.length) b.textContent = 'Not available now';
      else if (left.length < l.length && !left.every((h) => bag.includes(h))) b.textContent = `Add the ${left.length} available piece${left.length > 1 ? 's' : ''}`;
    });
  };
  const wrap = { updateButtons, addToBag, renderBag, renderCards };
  updateButtons = function () { wrap.updateButtons(); paint(); };
  renderCards = function (root) { wrap.renderCards(root); paint(); };
  addToBag = function (hs) {
    const ok = hs.filter((h) => !off(h));
    if (!ok.length) { toast('Sorry, someone else has reserved this'); return; }
    wrap.addToBag(ok);
  };
  renderBag = function () {
    wrap.renderBag();
    save('hk-bag', bag);
    if (!current()) return;
    $('#bag-body').insertAdjacentHTML('afterbegin', `<div class="bag-order"><p><strong>Order ${esc(order.order || 'ready to send')}</strong><br>${order.until ? `On hold for you until ${when(order.until)}.` : 'Not on hold yet.'} Did you send it on WhatsApp?</p><button class="btn btn--small btn--wa" data-order-show>See my order</button></div>`);
  };

  /* ---------- Checkout ---------- */
  document.body.insertAdjacentHTML('beforeend', `<aside class="drawer" id="order-drawer" role="dialog" aria-modal="true" aria-label="Order on WhatsApp">
    <div class="drawer-head"><h2 class="drawer-title"><span class="ar" lang="ar" dir="rtl">الطلب</span> Your order</h2><button class="icon-btn" data-close aria-label="Close">${X}</button></div>
    <div class="drawer-body" id="order-body"></div></aside>`);
  const when = (ms, lang = 'en-GB') => new Date(ms).toLocaleString(lang, { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Africa/Cairo' });
  const testNote = LIVE ? '' : '<p class="co-test"><strong>Test mode.</strong> You can try everything, but no order is sent and holds only show on this device.</p>';
  const field = (id, label, input, hint = '') => `<label class="co-field" for="co-${id}"><span>${label}</span>${hint ? `<small>${hint}</small>` : ''}${input}</label>`;

  function form() {
    const f = load('hk-form', {});
    $('#order-body').innerHTML = `<form class="co" id="co-form" novalidate>${testNote}
      <ul class="co-list">${bag.map((h) => `<li><span>${esc(P[h].name)}</span><span>${money(P[h].price)}</span></li>`).join('')}</ul>
      <div class="total-row"><span>Total</span><strong>${money(sum(bag))}</strong></div>
      <p class="co-note">Delivery is added when we confirm your order on WhatsApp.</p>
      ${field('name', 'Your name', `<input id="co-name" name="name" autocomplete="name" maxlength="80" value="${esc(f.name || '')}">`)}
      ${field('gov', 'Governorate', `<select id="co-gov" name="gov"><option value="">Choose…</option>${GOVS.map(([en, ar]) => `<option value="${en}"${f.gov === en ? ' selected' : ''}>${en} · ${ar}</option>`).join('')}</select>`)}
      ${field('address', 'Address', `<textarea id="co-address" name="address" rows="3" maxlength="300" autocomplete="street-address">${esc(f.address || '')}</textarea>`, 'Area, street, building, floor and flat')}
      <fieldset class="co-pay"><legend>How would you like to pay?</legend>
        <label><input type="radio" name="pay" value="cash"${f.pay === 'instapay' ? '' : ' checked'}><span><strong>Cash on delivery</strong><small>Pay when your order arrives.</small></span></label>
        <label><input type="radio" name="pay" value="instapay"${f.pay === 'instapay' ? ' checked' : ''}><span><strong>InstaPay</strong><small>We send you the details on WhatsApp once we confirm your order.</small></span></label></fieldset>
      ${field('note', 'Anything else? (optional)', '<textarea id="co-note" name="note" rows="2" maxlength="300"></textarea>')}
      <p class="co-err" id="co-err" role="alert"></p>
      <button class="btn btn--block btn--wa" id="co-go">Reserve and continue to WhatsApp</button>
      <p class="co-note">Your pieces are kept for you for ${ORDERS.holdHours} hours. Your name and address only go into your WhatsApp message to the shop; this website doesn't store them on a server.</p></form>`;
  }

  // The order in Arabic, then in English. What the customer typed appears once, so the link stays short enough for WhatsApp.
  function message(o, f) {
    const gov = GOVS.find((g) => g[0] === f.gov), insta = f.pay === 'instapay', n = (x) => x.toLocaleString('en-US');
    return [
      '*طلب جديد من موقع حلق وكردان*', o.order ? `رقم الطلب: ${o.order}` : '⚠️ القطع دي لسه مش محجوزة، برجاء التأكد إنها متاحة',
      ...o.items.map((i, k) => `${k + 1}. ${COLS[P[i.id].col].ar}: ${i.name} (${n(i.price)} جنيه)`),
      `*الإجمالي: ${n(o.total)} جنيه* (من غير التوصيل)`, `الدفع: ${insta ? 'إنستاباي' : 'كاش عند الاستلام'}`,
      ...(o.until ? [`محجوز لحد: ${when(o.until, 'ar-EG-u-nu-latn')}`] : []), '',
      '*New order from the Halak w Kerdaan website*', o.order ? `Order number: ${o.order}` : '⚠️ These pieces are not on hold yet. Please check they are available',
      ...o.items.map((i, k) => `${k + 1}. ${i.name} (EGP ${n(i.price)})`),
      `*Total: EGP ${n(o.total)}* (before delivery)`, `Payment: ${insta ? 'InstaPay' : 'Cash on delivery'}`,
      ...(o.until ? [`On hold until: ${when(o.until)}`] : []), '',
      '*بيانات العميل / Customer details*',
      'الاسم / Name:', f.name, 'المحافظة / Governorate:', `${gov[1]} / ${gov[0]}`, 'العنوان / Address:', f.address, ...(f.note ? ['ملاحظات / Notes:', f.note] : [])
    ].join('\n');
  }

  function done() {
    const held = !!order.until;
    $('#order-body').innerHTML = `<div class="co co-done">${testNote}
      <div><span class="ar" lang="ar" dir="rtl">${held ? 'اتحجزت' : 'فاضل خطوة'}</span><h3 tabindex="-1">${held ? 'Reserved. Now send your order' : 'Send your order'}</h3></div>
      <p class="co-until">${held ? `Order <strong>${esc(order.order)}</strong> is kept for you until <strong>${when(order.until)}</strong>.` : "We couldn't put your pieces on hold just now. Send the order anyway and we'll check that they're still available."}</p>
      ${LIVE ? `<a class="btn btn--block btn--wa" target="_blank" rel="noopener" href="https://wa.me/${ORDERS.whatsapp}?text=${encodeURIComponent(order.text)}">Open WhatsApp and send</a>` : '<button class="btn btn--block" disabled>WhatsApp opens here when the shop is live</button>'}
      <p class="co-note">Your order isn't placed until you press send in WhatsApp. We'll reply to confirm it and the delivery cost. Please don't transfer any money before we reply.</p>
      <p class="co-note">This is the message:</p><pre class="co-msg" lang="ar" dir="rtl">${esc(order.text)}</pre>
      <button class="link" data-order-cancel>I changed my mind</button></div>`;
  }

  async function submit(el) {
    if (busy) return;
    const f = Object.fromEntries([...new FormData(el)].map(([k, v]) => [k, k === 'address' || k === 'note' ? v.trim().replace(/\s*\n\s*/g, '، ') : v.trim()]));
    const missing = [['name', 'your name'], ['gov', 'your governorate'], ['address', 'your address']].filter(([k]) => !f[k]);
    ['name', 'gov', 'address'].forEach((k) => $(`#co-${k}`).setAttribute('aria-invalid', String(!f[k])));
    if (missing.length) { $('#co-err').textContent = `Please add ${missing.map((m) => m[1]).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`; $(`#co-${missing[0][0]}`).focus(); return; }
    if (bag.length > ORDERS.maxPieces) { $('#co-err').textContent = `One order can have up to ${ORDERS.maxPieces} pieces. Please remove ${bag.length - ORDERS.maxPieces}.`; return; }
    save('hk-form', { name: f.name, gov: f.gov, address: f.address, pay: f.pay });
    const items = [...bag], go = $('#co-go');
    busy = true;
    go.disabled = true;
    go.textContent = 'Reserving your pieces…';
    $('#co-err').textContent = '';
    let r;
    try { r = await api({ action: 'hold', items, token: (current() && order.token) || '' }); } catch { r = { ok: false, error: 'offline' }; }
    busy = false;
    if (r.error === 'taken') {
      setStock({ ...stock, ...Object.fromEntries(r.taken.map((h) => [h, 'hold'])) });
      if (order) order.items = order.items.filter((i) => !r.taken.includes(i.id));
      const names = r.taken.map((h) => P[h].name).join(' and ');
      apply();
      hideToast();
      if (bag.length) { form(); $('#co-err').textContent = `Sorry, someone else just reserved ${names}. We took it out of your order.`; $('#co-err').scrollIntoView({ block: 'center' }); }
      else { $('#order-body').innerHTML = `<div class="co"><p class="co-err" role="alert">Sorry, someone else just reserved ${esc(names)}.</p><button class="btn btn--block" data-close>Keep looking</button></div>`; }
      return;
    }
    // No answer from the sheet must not lose the sale: the customer can still send it, clearly marked as not on hold
    order = r.ok ? { order: r.order, token: r.token, until: r.until, items: r.items, total: r.total }
      : { order: '', token: (order && order.token) || '', until: 0, items: items.map((h) => ({ id: h, name: P[h].name, price: P[h].price })), total: sum(items) };
    order.text = message(order, f);
    save('hk-order', order);
    if (r.ok) setStock({ ...stock, ...Object.fromEntries(r.items.map((i) => [i.id, 'hold'])) });
    bag = [];
    apply();
    hideToast();
    done();
    $('#order-body').scrollTop = 0;
    $('#order-body h3').focus();
  }

  async function cancel(btn) {
    btn.disabled = true;
    try {
      if (order.token) await api({ action: 'release', token: order.token });
    } catch { btn.disabled = false; toast("That didn't work. Please try again."); return; }
    bag = order.items.map((i) => i.id);
    if (order.token) setStock({ ...stock, ...Object.fromEntries(bag.map((h) => [h, 'available'])) });
    order = null;
    save('hk-order', null);
    await refreshStock();
    renderBag();
    updateButtons();
    openPanel($('#bag-drawer'));
    toast('Your order is cancelled');
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-checkout],[data-order-show],[data-order-cancel],[data-open-bag]');
    if (!t) return;
    const d = t.dataset;
    if ('openBag' in d) refreshStock();
    else if ('checkout' in d) { form(); openPanel($('#order-drawer')); }
    else if ('orderShow' in d && current()) { done(); openPanel($('#order-drawer')); }
    else if ('orderCancel' in d) cancel(t);
  });
  document.addEventListener('submit', (e) => { if (e.target.id === 'co-form') { e.preventDefault(); submit(e.target); } });

  // The bag and the order live in this browser: read them again when another tab changes them or Back reopens a page
  function fromBrowser() {
    bag = load('hk-bag', []).filter((h) => P[h]);
    order = load('hk-order', null);
    stock = load('hk-stock', stock);
    renderBag();
    updateButtons();
  }
  fromBrowser();
  window.addEventListener('storage', (e) => { if (['hk-bag', 'hk-order', 'hk-stock'].includes(e.key)) fromBrowser(); });
  window.addEventListener('pageshow', (e) => { if (e.persisted) { fromBrowser(); refreshStock(); } });
  refreshStock();
  setInterval(() => { if (!document.hidden) refreshStock(); }, 60000);
  const comeBack = () => { if (!document.hidden && Date.now() - checked > 3000) refreshStock(); };
  document.addEventListener('visibilitychange', comeBack);
  window.addEventListener('focus', comeBack); // the sheet and the shop side by side
})();
