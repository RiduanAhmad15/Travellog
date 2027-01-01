import { SHELF, YEARS } from './books/index.js';
import { storyTile, storyArt, STORY_DEFS } from './art.js';

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];
const fmt = (d, o) => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', o);
const span = ds => ds.length > 1 ? `${fmt(ds[0], { day: 'numeric', month: 'short' })} – ${fmt(ds.at(-1), { day: 'numeric', month: 'short' })}` : fmt(ds[0], { weekday: 'short', day: 'numeric', month: 'short' });
document.body.insertAdjacentHTML('afterbegin', STORY_DEFS);

// ---------- shelf ----------
function renderShelf(active) {
  const cur = SHELF.find(b => b.id === active), yr = cur ? cur.year : YEARS[0].year;
  const Y = YEARS.find(y => y.year === yr);
  $('#shelf').innerHTML = `<div class="years" role="tablist">${YEARS.map(y => `<a class="yr${y.year === yr ? ' on' : ''}" role="tab" href="#/${(y.books.find(b => !b.comingSoon) || y.books[0]).id}"><span class="fold">📁</span>${y.year}<small>${y.books.length} adventure${y.books.length > 1 ? 's' : ''}</small></a>`).join('')}</div>
    <div class="spines">${Y.books.map(b => `
    <a class="spine${b.id === active ? ' on' : ''}${b.comingSoon ? ' soon' : ''}" href="#/${b.id}">
      <span class="sp-art">${storyTile(b.cover, b.title)}</span>
      <span class="sp-txt"><b>${esc(b.title)}</b><small>${esc(b.month)}${b.comingSoon ? ' · coming soon' : ''}</small></span>
    </a>`).join('')}</div>`;
  $('#shelf .spine.on')?.scrollIntoView({ block: 'nearest', inline: 'center' });
}

// ---------- pages of a book ----------
function pagesOf(b) {
  const P = [];
  P.push({ kind: 'cover', html: `<div class="cover">
      <div class="cv-kick">${esc(b.month)}</div>
      <h1>${esc(b.title)}</h1>
      <div class="cv-sub">${esc(b.subtitle)}</div>
      <div class="cv-art">${storyArt(b.cover, b.title)}</div>
      <div class="cv-places">${esc(b.places)}</div>
      <div class="cv-hint">${b.comingSoon ? 'This book is still being written' : 'Swipe or tap › to turn the page'}</div></div>` });
  if (b.comingSoon) {
    P.push({ kind: 'soon', html: `<div class="soon-page"><div class="pg-kick">A book on the shelf</div><h2>${esc(b.title)}</h2>
      <p class="lead">${esc(b.intro)}</p><div class="soon-stamp">Coming soon</div>
      <p class="small">Chapters will appear here once they are written.</p></div>` });
    return P;
  }
  if (b.dedication) P.push({ kind: 'dedication', html: `<div class="dedi">
      <div class="dedi-orn">✦ ❦ ✦</div>
      <div class="dedi-kick">Dedicated</div>
      <p class="dedi-text">${esc(b.dedication)}</p>
      <div class="dedi-art">${storyTile(b.cover, b.title)}</div>
      <div class="dedi-sign">Family Luggage’s Stories</div></div>` });
  const first = P.length + 2;
  P.push({ kind: 'contents', html: `<div class="pg-kick">Before we begin</div><h2>Contents</h2>
    <p class="lead">${esc(b.intro)}</p>
    <ol class="toc">${b.chapters.map((c, i) => `<li><a href="#/${b.id}/${i + first}"><span class="toc-n">${ROMAN[i]}</span><span class="toc-t">${esc(c.title)}</span><span class="toc-d">${span(c.dates)}</span></a></li>`).join('')}</ol>
` });
  b.chapters.forEach((c, i) => {
    const side = i % 2 ? 'right' : 'left';
    P.push({ kind: 'chapter', title: c.title, html: `
      <div class="pg-kick">Chapter ${ROMAN[i]} · ${span(c.dates)}</div>
      <h2>${esc(c.title)}</h2>
      <div class="story">
        <figure class="tile ${side}">${storyTile(c.scene, c.title)}</figure>
        ${c.text.map((t, j) => `<p${j === 0 ? ' class="drop"' : ''}>${esc(t)}</p>`).join('')}
      </div>
      ${c.notes?.length ? `<aside class="notes"><div class="notes-h">✨ Did you know?</div><ul>${c.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul></aside>` : ''}
      ${c.glance ? `<div class="glance">${esc(c.glance)}</div>` : ''}` });
  });
  const towns = new Set(b.chapters.flatMap(c => c.towns || []));
  const days = new Set(b.chapters.flatMap(c => c.dates));
  const next = SHELF.filter(x => x.id !== b.id && !x.comingSoon)[0] || SHELF.find(x => x.id !== b.id);
  P.push({ kind: 'end', html: `<div class="end-page"><div class="end-mark">~ The End ~</div>
    <div class="end-stats"><span><b>${days.size}</b>days</span><span><b>${b.chapters.length}</b>chapters</span><span><b>${towns.size}</b>towns</span></div>
    <p class="lead">${esc(b.title)} · ${esc(b.month)}</p>
    ${next ? `<a class="next-book" href="#/${next.id}">Next on the shelf: <b>${esc(next.title)}</b> · ${esc(next.month)} ›</a>` : ''}
    <a class="again" href="#/${b.id}/1">↺ Back to the cover</a></div>` });
  return P;
}

// ---------- the flipping book ----------
let book, pages, cur = 0;
function openBook(id, page = 1) {
  book = SHELF.find(b => b.id === id) || SHELF[0];
  pages = pagesOf(book);
  cur = Math.max(0, Math.min(pages.length - 1, page - 1));
  renderShelf(book.id);
  $('#reader').className = book.theme ? 'theme-' + book.theme : '';
  $('#reader').innerHTML = `
    <div class="book" id="book">${pages.map((p, i) => `<section class="page ${p.kind}" data-i="${i}" aria-label="Page ${i + 1}"><div class="paper">${p.html}</div><div class="pno">${i ? i + 1 : ''}</div></section>`).join('')}</div>
    <div class="controls">
      <button class="nav-btn" id="prev" aria-label="Previous page">‹</button>
      <div class="where"><span id="count"></span><input id="seek" type="range" min="1" max="${pages.length}" value="${cur + 1}" aria-label="Go to page"></div>
      <button class="nav-btn" id="next" aria-label="Next page">›</button>
    </div>
    <div class="tools"><button class="tool" id="copylink">🔗 Copy link to this page</button></div>`;
  $('#prev').onclick = () => go(cur - 1);
  $('#next').onclick = () => go(cur + 1);
  $('#seek').oninput = e => go(+e.target.value - 1);
  $('#copylink').onclick = copyLink;
  bindSwipe($('#book'));
  layout(true);
}
function layout(instant) {
  document.querySelectorAll('.page').forEach((el, i) => {
    el.classList.toggle('instant', !!instant);
    el.classList.toggle('flipped', i < cur);
    el.style.zIndex = i < cur ? i : pages.length - i;
    el.setAttribute('aria-hidden', i !== cur);
    if (i === cur) el.querySelector('.paper').scrollTop = 0;
  });
  $('#count').textContent = `${cur + 1} / ${pages.length}`;
  $('#seek').value = cur + 1;
  $('#prev').disabled = cur === 0; $('#next').disabled = cur === pages.length - 1;
  const want = `#/${book.id}/${cur + 1}`;
  if (location.hash !== want) history.replaceState(null, '', want);
  document.title = `${pages[cur].title ? pages[cur].title + ' · ' : ''}${book.title} · Family Luggage’s Stories`;
}
function go(i) { if (i < 0 || i >= pages.length || i === cur) return; cur = i; layout(false); }
function bindSwipe(el) {
  let x0 = null, y0 = null;
  el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', e => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) go(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });
}
async function copyLink() {
  const url = location.origin + location.pathname + `#/${book.id}/${cur + 1}`;
  try { await navigator.clipboard.writeText(url); toast('Link copied'); } catch { prompt('Copy this link', url); }
}
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 1800); }
addEventListener('keydown', e => { if (!book) return; if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); });

// ---------- routing: #/bookId/page ----------
function route() {
  const [, id, pg] = (location.hash.match(/^#\/([\w-]+)?(?:\/(\d+))?/) || []);
  if (book && id === book.id && pg) { go(+pg - 1); return; }
  openBook(id || SHELF[0].id, +pg || 1);
}
addEventListener('hashchange', route);
route();
