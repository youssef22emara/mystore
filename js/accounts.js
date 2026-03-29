/* ═══════════════════════════════════════════════
   accounts.js — Accounts Marketplace Page
   • Account data
   • Render PUBG / Free Fire grids
   • Filter logic
   • Request modal (fixed: always contacts ADMIN)
   ═══════════════════════════════════════════════ */

/* ─── ADMIN CONTACT (FIXED) ─── */
const ADMIN_WA  = '201505990443';          // always send WA here
const ADMIN_TG  = 'youssefemara_store';    // always open TG here

/* ─── ACCOUNT DATA ─── */
const accounts = [
  { id:1,  game:'pubg', level:75,  skins:92,  price:1200, priceLabel:'1,200 جنيه', video:'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id:2,  game:'pubg', level:120, skins:101, price:2500, priceLabel:'2,500 جنيه', video:'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id:3,  game:'pubg', level:60,  skins:45,  price:800,  priceLabel:'800 جنيه',   video:'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id:4,  game:'pubg', level:200, skins:101, price:4000, priceLabel:'4,000 جنيه', video:'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id:5,  game:'pubg', level:95,  skins:78,  price:1800, priceLabel:'1,800 جنيه', video:'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id:6,  game:'ff',   level:50,  skins:60,  price:900,  priceLabel:'900 جنيه',   video:'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id:7,  game:'ff',   level:100, skins:95,  price:2000, priceLabel:'2,000 جنيه', video:'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id:8,  game:'ff',   level:35,  skins:30,  price:600,  priceLabel:'600 جنيه',   video:'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id:9,  game:'ff',   level:180, skins:101, price:3500, priceLabel:'3,500 جنيه', video:'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id:10, game:'ff',   level:250, skins:101, price:4800, priceLabel:'4,800 جنيه', video:'https://www.youtube.com/embed/dQw4w9WgXcQ' },
];

/* ─── RENDER GRID ─── */
function renderGrid(list, gridId, emptyId, countId, isFF) {
  const grid  = document.getElementById(gridId);
  const empty = document.getElementById(emptyId);
  const count = document.getElementById(countId);
  const sub   = list.filter(a => a.game === (isFF ? 'ff' : 'pubg'));

  count.textContent = `${sub.length} ${t('card.level').split(' ')[0] === 'Account' ? 'Accounts' : 'حساب'}`;

  if (!sub.length) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    empty.querySelector('p').textContent = t(isFF ? 'card.empty.ff' : 'card.empty.pubg');
    return;
  }
  empty.style.display = 'none';

  grid.innerHTML = sub.map(acc => `
    <div class="acc-card ${isFF ? 'ff' : ''}">
      <div class="acc-video-wrap">
        <iframe src="${acc.video}" allowfullscreen loading="lazy" title="Account ${acc.id}"></iframe>
      </div>
      <div class="acc-body">
        <div class="acc-stats">
          <div class="acc-stat ${isFF ? 'green' : 'blue'}">
            <div class="stat-lbl" data-i18n="card.level">${t('card.level')}</div>
            <div class="stat-val">${acc.level}</div>
          </div>
          <div class="acc-stat ${isFF ? 'green' : 'blue'}">
            <div class="stat-lbl" data-i18n="card.skins">${t('card.skins')}</div>
            <div class="stat-val">${acc.skins}<span style="font-size:.65rem;font-family:'Tajawal',sans-serif;opacity:.6"> /101</span></div>
          </div>
        </div>
        <div class="acc-price">${acc.priceLabel}</div>
        <button class="btn-request ${isFF ? '' : 'blue-btn'}" onclick="openRequestModal(${acc.id})">
          ${t('card.btn')}
        </button>
      </div>
    </div>
  `).join('');
}

function renderAll(list) {
  renderGrid(list, 'pubg-grid', 'pubg-empty', 'pubg-count', false);
  renderGrid(list, 'ff-grid',   'ff-empty',   'ff-count',   true);
}

/* ─── FILTER ─── */
function applyFilter() {
  const budget = parseInt(document.getElementById('filter-budget').value) || Infinity;
  const game   = document.getElementById('filter-game').value;
  const level  = parseInt(document.getElementById('filter-level').value)  || Infinity;
  const skins  = parseInt(document.getElementById('filter-skins').value)  || 0;

  const result = accounts.filter(a =>
    a.price  <= budget &&
    (game === 'all' || a.game === game) &&
    a.level  <= level &&
    a.skins  >= skins
  );
  renderAll(result);
  document.getElementById('pubg-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetFilter() {
  ['filter-budget','filter-level','filter-skins'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('filter-game').value = 'all';
  renderAll(accounts);
}

/* ─── MODAL STATE ─── */
let activeAcc = null;

function openRequestModal(id) {
  activeAcc = accounts.find(a => a.id === id);
  if (!activeAcc) return;

  // Reset form & views
  document.getElementById('modal-form-view').style.display   = 'block';
  document.getElementById('modal-success-view').classList.remove('show');
  document.getElementById('request-form').reset();
  document.getElementById('form-error').style.display = 'none';
  document.getElementById('copy-popup').classList.remove('show');

  // Populate modal
  document.getElementById('modal-acc-info').textContent =
    `${activeAcc.game === 'pubg' ? 'ببجي موبايل' : 'فري فاير'} — ${t('card.level')} ${activeAcc.level} — ${activeAcc.priceLabel}`;
  document.getElementById('modal-video-frame').src = activeAcc.video;

  document.getElementById('request-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('request-modal').classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => { document.getElementById('modal-video-frame').src = ''; }, 400);
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('request-modal')) closeModal();
}

/* ─── SUBMIT REQUEST ─── */
/* Always contacts ADMIN — never sends to user */
function submitRequest(e) {
  e.preventDefault();

  const wa   = document.getElementById('field-wa').value.trim();
  const tg   = document.getElementById('field-tg').value.trim().replace(/^@/, '');
  const name = document.getElementById('field-name').value.trim();
  const errorEl = document.getElementById('form-error');

  if (!wa && !tg) {
    errorEl.textContent = t('req.error');
    errorEl.style.display = 'block';
    return;
  }
  errorEl.style.display = 'none';

  const game      = activeAcc.game === 'pubg' ? 'ببجي موبايل' : 'فري فاير';
  const videoLink = activeAcc.video;

  if (wa) {
    /* ── CASE 1: User provided WhatsApp → message goes to ADMIN WA ── */
    const msg = encodeURIComponent(
      `طلب شراء حساب 🎮\nاللعبة: ${game}\nالاسم: ${name}\nرقم العميل: ${wa}\nرابط الحساب: ${videoLink}`
    );
    window.open(`https://wa.me/${ADMIN_WA}?text=${msg}`, '_blank');
  } else {
    /* ── CASE 2: User provided Telegram → open ADMIN TG + copy message ── */
    const msg =
      `طلب شراء حساب 🎮\nاللعبة: ${game}\nالاسم: ${name}\nيوزر التليجرام: @${tg}\nرابط الحساب: ${videoLink}`;

    // Show copy popup
    document.getElementById('copy-message-text').textContent = msg;
    document.getElementById('copy-popup').classList.add('show');
    document.getElementById('copy-popup').scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Open admin Telegram
    window.open(`https://t.me/${ADMIN_TG}`, '_blank');
  }

  // Show success state
  document.getElementById('modal-form-view').style.display = 'none';
  document.getElementById('modal-success-view').classList.add('show');
  document.getElementById('success-contact-label').textContent =
    wa ? t('open.wa') : t('open.tg');
}

function copyMessage() {
  const text = document.getElementById('copy-message-text').textContent;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById('copy-btn');
    btn.textContent = t('copy.done');
    btn.classList.add('copied');
    setTimeout(() => { btn.textContent = t('copy.btn'); btn.classList.remove('copied'); }, 2000);
  });
}

/* ─── RE-RENDER ON LANGUAGE CHANGE ─── */
function onLangChange() {
  renderAll(accounts);
}

/* ─── INIT ─── */
window.addEventListener('DOMContentLoaded', () => {
  renderAll(accounts);
});
