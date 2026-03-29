/* ═══════════════════════════════════════════════
   admin.js — Admin Dashboard (observer mode only)
   • Dummy data — no dependency on user requests
   • Requests table with smart contact buttons
   • Account management (add / edit / delete)
   • Notifications
   • Toast
   ═══════════════════════════════════════════════ */

/* ─── ADMIN CONTACT ─── */
const ADMIN_WA = '201505990443';
const ADMIN_TG = 'youssefemara_store';

/* ─── DATA ─── */
let requests = [
  { id:'r1', name:'أحمد محمد',    game:'ببجي موبايل',  price:'2,500 جنيه', date:'2026-03-25', status:'pending',   contact:'01011223344', type:'whatsapp', video:'https://www.youtube.com/embed/dQw4w9WgXcQ', level:120, skins:101 },
  { id:'r2', name:'علي حسن',      game:'ببجي موبايل',  price:'440 جنيه',   date:'2026-03-26', status:'pending',   contact:'ali_gamer',   type:'telegram', video:'https://www.youtube.com/embed/dQw4w9WgXcQ', level:60,  skins:45  },
  { id:'r3', name:'سارة خالد',    game:'فري فاير',     price:'1,800 جنيه', date:'2026-03-26', status:'pending',   contact:'01055667788', type:'whatsapp', video:'https://www.youtube.com/embed/dQw4w9WgXcQ', level:100, skins:95  },
  { id:'r4', name:'محمد عبدالله', game:'ببجي موبايل',  price:'85 جنيه',    date:'2026-03-24', status:'accepted',  contact:'moh_pubg',    type:'telegram', video:'https://www.youtube.com/embed/dQw4w9WgXcQ', level:85,  skins:78  },
  { id:'r5', name:'نور إبراهيم',  game:'فري فاير',     price:'3,500 جنيه', date:'2026-03-23', status:'rejected',  contact:'01099887766', type:'whatsapp', video:'https://www.youtube.com/embed/dQw4w9WgXcQ', level:180, skins:101 },
  { id:'r6', name:'كريم طارق',    game:'ببجي موبايل',  price:'165 جنيه',   date:'2026-03-22', status:'negotiate', contact:'karim_ff',    type:'telegram', video:'https://www.youtube.com/embed/dQw4w9WgXcQ', level:95,  skins:78  },
  { id:'r7', name:'ريم أحمد',     game:'فري فاير',     price:'4,000 جنيه', date:'2026-03-21', status:'accepted',  contact:'01033445566', type:'whatsapp', video:'https://www.youtube.com/embed/dQw4w9WgXcQ', level:250, skins:101 },
];

let adminAccounts = [
  { id:1, game:'pubg', level:85,  skins:92,  price:'1,200 جنيه', status:'published' },
  { id:2, game:'pubg', level:200, skins:101, price:'4,000 جنيه', status:'published' },
  { id:3, game:'ff',   level:100, skins:95,  price:'2,000 جنيه', status:'published' },
  { id:4, game:'ff',   level:250, skins:101, price:'4,800 جنيه', status:'reserved'  },
];

let notifications = [
  { id:1, icon:'📩', title:'طلب شراء جديد',   sub:'أحمد محمد أرسل طلب شراء حساب ببجي', time:'منذ 5 دقائق',  unread:true  },
  { id:2, icon:'💰', title:'طلب شحن جديد',    sub:'علي حسن طلب شحن 1800 UC ببجي',       time:'منذ 12 دقيقة', unread:true  },
  { id:3, icon:'🔄', title:'تحديث حالة',      sub:'تم قبول صفقة محمد عبدالله بنجاح',    time:'منذ ساعة',     unread:false },
  { id:4, icon:'📣', title:'رسالة من عميل',   sub:'نور إبراهيم طلبت مفاوضة على السعر',  time:'منذ 3 ساعات', unread:false },
];

/* ─── STATUS MAP ─── */
const statusMap = {
  pending:   { label: 'معلق',    cls: 'pending'   },
  accepted:  { label: 'مقبول',   cls: 'accepted'  },
  rejected:  { label: 'مرفوض',  cls: 'rejected'  },
  negotiate: { label: 'مفاوضة', cls: 'negotiate' },
};

/* ─── SECTIONS ─── */
const sectionTitles = {
  overview:        'نظرة عامة',
  requests:        'الطلبات الواردة',
  'manage-accounts':'إدارة الحسابات',
  'add-account':   'إضافة حساب',
  notifications:   'الإشعارات',
};

function showSection(name) {
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.sidebar-item').forEach(s => s.classList.remove('active'));
  const sec = document.getElementById('section-' + name);
  if (sec) sec.classList.add('active');
  document.getElementById('topbar-title').textContent = sectionTitles[name] || name;
  document.querySelectorAll('.sidebar-item').forEach(btn => {
    if ((btn.getAttribute('onclick') || '').includes(`'${name}'`)) btn.classList.add('active');
  });
  if (name === 'requests')         renderRequests(requests);
  if (name === 'manage-accounts')  renderAdminAccounts();
  if (name === 'notifications')    renderNotifications();
  document.getElementById('sidebar').classList.remove('open');
}

/* ─── RENDER REQUESTS ─── */
function renderRequests(list) {
  const tbody = document.getElementById('requests-table-body');
  tbody.innerHTML = list.map(r => {
    const s = statusMap[r.status] || { label: r.status, cls: 'pending' };
    const isWA = r.type === 'whatsapp';

    // Contact badge
    const badge = isWA
      ? `<span style="color:#25d366;font-size:.78rem">📱 واتساب</span>`
      : `<span style="color:#229ED9;font-size:.78rem">✈️ تيليجرام</span>`;

    // Smart contact button — opens message to ADMIN pre-filled with customer info
    const contactBtn = isWA
      ? `<button class="btn-sm wa" onclick="contactClient('${r.id}')">📱 تواصل</button>`
      : `<button class="btn-sm tg" onclick="contactClient('${r.id}')">✈️ تيليجرام</button>`;

    const shortVideo = r.video
      ? `<a href="${r.video}" target="_blank" style="color:var(--blue-neon);font-size:.75rem;text-decoration:none;border-bottom:1px solid rgba(0,207,255,.3)">🔗 عرض</a>`
      : '<span style="color:#37474f">—</span>';

    return `<tr>
      <td style="color:#607d8b;font-size:.8rem">${String(r.id).slice(0,4)}</td>
      <td><strong>${r.name}</strong></td>
      <td style="font-size:.82rem">${r.game}</td>
      <td style="color:var(--green-neon);font-family:'Orbitron',sans-serif;font-size:.85rem">${r.price}</td>
      <td>${badge}<br><span style="color:#607d8b;font-size:.75rem">${r.contact}</span></td>
      <td>${shortVideo}</td>
      <td style="color:#607d8b;font-size:.8rem;white-space:nowrap">${r.date}</td>
      <td><span class="status-badge ${s.cls}">${s.label}</span></td>
      <td>
        <div class="action-btns">
          ${contactBtn}
          ${r.status !== 'accepted'  ? `<button class="btn-sm accept"    onclick="updateStatus('${r.id}','accepted')">✓</button>` : ''}
          ${r.status !== 'rejected'  ? `<button class="btn-sm reject"    onclick="updateStatus('${r.id}','rejected')">✗</button>` : ''}
          ${r.status !== 'negotiate' ? `<button class="btn-sm negotiate" onclick="updateStatus('${r.id}','negotiate')">↕</button>` : ''}
          <button class="btn-sm delete" onclick="deleteRequest('${r.id}')">🗑</button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

/* ─── CONTACT CLIENT ─── */
/* Admin initiates contact with the customer */
function contactClient(id) {
  const r = requests.find(x => x.id === id);
  if (!r) return;
  if (r.type === 'whatsapp') {
    const msg = encodeURIComponent(
      `نحن فريق الدعم الفني من ستور يوسف عمارة ونتواصل معك بخصوص الحساب الذي طلبته: ${r.video}`
    );
    window.open(`https://wa.me/${r.contact.replace(/\D/g,'')}?text=${msg}`, '_blank');
  } else {
    window.open(`https://t.me/${r.contact.replace(/^@/,'')}`, '_blank');
  }
}

/* ─── FILTER TABLE ─── */
function filterRequests(q) {
  renderRequests(requests.filter(r =>
    r.name.includes(q) || r.game.includes(q) || r.contact.includes(q)
  ));
}

/* ─── STATUS UPDATE ─── */
function updateStatus(id, status) {
  const r = requests.find(x => x.id === id);
  if (!r) return;
  r.status = status;
  renderRequests(requests);
  updatePendingBadge();
  renderOverviewTable();
  showToast(`تم تحديث حالة ${r.name} → ${statusMap[status]?.label}`);
}

function deleteRequest(id) {
  requests = requests.filter(x => x.id !== id);
  renderRequests(requests);
  updatePendingBadge();
  renderOverviewTable();
  showToast('تم حذف الطلب');
}

function updatePendingBadge() {
  const n = requests.filter(r => r.status === 'pending').length;
  ['pending-badge','stat-pending'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = n;
  });
}

/* ─── OVERVIEW TABLE ─── */
function renderOverviewTable() {
  const tbody = document.getElementById('overview-table-body');
  if (!tbody) return;
  tbody.innerHTML = requests.slice(0, 5).map(r => {
    const s = statusMap[r.status] || { label: r.status, cls: 'pending' };
    return `<tr>
      <td><strong>${r.name}</strong></td>
      <td style="font-size:.82rem">${r.game}</td>
      <td style="color:var(--green-neon);font-family:'Orbitron',sans-serif;font-size:.85rem">${r.price}</td>
      <td><span class="status-badge ${s.cls}">${s.label}</span></td>
      <td>
        <div class="action-btns">
          ${r.status !== 'accepted' ? `<button class="btn-sm accept" onclick="updateStatus('${r.id}','accepted')">✓</button>` : ''}
          ${r.status !== 'rejected' ? `<button class="btn-sm reject" onclick="updateStatus('${r.id}','rejected')">✗</button>` : ''}
        </div>
      </td>
    </tr>`;
  }).join('');
}

/* ─── MANAGE ACCOUNTS ─── */
function renderAdminAccounts() {
  const tbody = document.getElementById('accounts-table-body');
  if (!tbody) return;
  const gl = g => g === 'pubg' ? '🎮 ببجي' : '🔥 فري فاير';
  const sl = s => s === 'published' ? 'accepted' : 'negotiate';
  const st = s => s === 'published' ? 'منشور'  : 'محجوز';
  tbody.innerHTML = adminAccounts.map(a => `
    <tr>
      <td style="color:#607d8b">${a.id}</td>
      <td>${gl(a.game)}</td>
      <td>${a.level}</td>
      <td>${a.skins}<span style="font-size:.7rem;color:#607d8b">/101</span></td>
      <td style="color:var(--green-neon);font-family:'Orbitron',sans-serif;font-size:.88rem">${a.price}</td>
      <td><span class="status-badge ${sl(a.status)}">${st(a.status)}</span></td>
      <td>
        <div class="action-btns">
          <button class="btn-sm edit"   onclick="editAccount(${a.id})">✏ تعديل</button>
          <button class="btn-sm delete" onclick="deleteAccount(${a.id})">🗑 حذف</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function deleteAccount(id) {
  adminAccounts = adminAccounts.filter(a => a.id !== id);
  renderAdminAccounts();
  showToast('تم حذف الحساب');
}

function editAccount(id) {
  const a = adminAccounts.find(x => x.id === id);
  if (!a) return;
  document.getElementById('acc-game').value  = a.game;
  document.getElementById('acc-level').value = a.level;
  document.getElementById('acc-skins').value = a.skins;
  document.getElementById('acc-price').value = parseInt(a.price.replace(/[^\d]/g, ''));
  showSection('add-account');
}

/* ─── SAVE ACCOUNT ─── */
function saveAccount(e) {
  e.preventDefault();
  const game  = document.getElementById('acc-game').value;
  const level = +document.getElementById('acc-level').value;
  const skins = +document.getElementById('acc-skins').value;
  const price = +document.getElementById('acc-price').value;
  const video = document.getElementById('acc-video').value;
  const desc  = document.getElementById('acc-desc').value;
  const rare  = document.getElementById('acc-rare').value;

  const newAcc = {
    id: Date.now(), game, level, skins,
    price: `${price.toLocaleString('ar-EG')} جنيه`,
    status: 'published',
  };
  adminAccounts.push(newAcc);

  // Preview
  const gl = game === 'pubg' ? '🎮 ببجي موبايل' : '🔥 فري فاير';
  document.getElementById('preview-content').innerHTML = `
    <div style="background:#080d14;border:1px solid rgba(0,207,255,.2);border-radius:16px;overflow:hidden;max-width:300px">
      <div style="position:relative;padding-top:56.25%">
        <iframe src="${video}" style="position:absolute;inset:0;width:100%;height:100%;border:none" allowfullscreen></iframe>
      </div>
      <div style="padding:16px">
        <span style="background:rgba(0,207,255,.1);border:1px solid rgba(0,207,255,.25);border-radius:6px;padding:3px 10px;font-size:.75rem;color:var(--blue-neon)">${gl}</span>
        <div style="font-family:'Orbitron',sans-serif;font-size:1.2rem;color:var(--green-neon);margin:10px 0">${price.toLocaleString('ar-EG')} جنيه</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <span style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:6px;padding:4px 10px;font-size:.78rem;color:#90a4ae">لفل ${level}</span>
          <span style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:6px;padding:4px 10px;font-size:.78rem;color:#90a4ae">سكنات ${skins}/101</span>
          ${rare === 'yes' ? '<span style="background:rgba(0,255,136,.1);border:1px solid rgba(0,255,136,.3);border-radius:6px;padding:4px 10px;font-size:.78rem;color:var(--green-neon)">💎 نادر</span>' : ''}
        </div>
        <p style="color:#607d8b;font-size:.8rem">${desc || '—'}</p>
      </div>
    </div>`;
  document.getElementById('preview-card').style.display = 'block';
  showToast('✅ تم حفظ الحساب بنجاح');
  e.target.reset();
}

/* ─── NOTIFICATIONS ─── */
function renderNotifications() {
  const list = document.getElementById('notif-list');
  if (!list) return;
  list.innerHTML = notifications.map(n => `
    <div class="notif-item ${n.unread ? 'unread' : ''}">
      <div class="notif-icon">${n.icon}</div>
      <div class="notif-text">
        <div class="notif-title">${n.title}</div>
        <div class="notif-sub">${n.sub}</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
        <div class="notif-time">${n.time}</div>
        ${n.unread ? '<div class="notif-dot"></div>' : ''}
      </div>
    </div>
  `).join('');
  const unread = notifications.filter(n => n.unread).length;
  const badge = document.getElementById('notif-badge');
  if (badge) badge.textContent = unread;
}

function markAllRead() {
  notifications.forEach(n => n.unread = false);
  renderNotifications();
  showToast('تم تعيين كل الإشعارات كمقروءة');
}

/* ─── TOAST ─── */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

/* ─── SIDEBAR TOGGLE ─── */
const sidebarToggle = document.getElementById('sidebar-toggle');
if (sidebarToggle) {
  sidebarToggle.addEventListener('click', () =>
    document.getElementById('sidebar').classList.toggle('open')
  );
}

/* ─── DATE ─── */
const dateEl = document.getElementById('topbar-date');
if (dateEl) {
  const days = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  const now  = new Date();
  dateEl.textContent = `${days[now.getDay()]}، ${now.toLocaleDateString('ar-EG', { year:'numeric', month:'long', day:'numeric' })}`;
}

/* ─── INIT ─── */
window.addEventListener('DOMContentLoaded', () => {
  renderOverviewTable();
  renderAdminAccounts();
  renderNotifications();
  updatePendingBadge();
});
