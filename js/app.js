/* CampusAssist v2 Pro — Ultra-Fast Zero-Dependency Vanilla JS Engine
   100% offline-persistent (localStorage), adaptive Desktop + Mobile UI,
   Direct WhatsApp/Call/Email, Auto-Created Chat on Apply, Bookmarks, Sorting,
   Post Templates, Editable Skills & Payment Accounts, JSON Backup & Share Links */
(function () {
  'use strict';

  const STORE_KEY = 'campusassist_state_v2';
  const THEME_KEY = 'campusassist_theme';

  const CATS = ['All', 'Design', 'Lab/Field', 'Data/Analysis', 'Writing', 'Field Work', 'Info/Guidance', 'Other'];
  const DAYS = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const TIMES = ['8AM', '10AM', '12PM', '2PM', '4PM', '6PM', '8PM'];

  const POST_PRESETS = [
    { label: '📊 R / SPSS Analysis', type: 'request', category: 'Data/Analysis', payType: 'paid', pay: 500, duration: '2 days', title: 'Need R / SPSS ANOVA & Graph Analysis', tags: 'R, SPSS, ANOVA', desc: 'Need statistical analysis (RCBD/CRD ANOVA, mean separation, correlation) and clean publication-ready charts.' },
    { label: '🎞️ Seminar PPT', type: 'request', category: 'Design', payType: 'paid', pay: 500, duration: '2 days', title: 'Need Clean Seminar PowerPoint Slides', tags: 'PowerPoint, Design, Seminar', desc: '18–20 clean slides with data tables and figures. Raw notes and outline will be provided.' },
    { label: '🌱 Field Data Collection', type: 'request', category: 'Field Work', payType: 'paid', pay: 800, duration: '4 days', title: 'Morning Field Phenotyping & Plot Data', tags: 'Field Work, Phenotyping', desc: 'Assist with measuring plant height, leaf/pod counts in morning shift at SAU research farm.' },
    { label: '🧪 Offer Lab / Thesis Help', type: 'offer', category: 'Info/Guidance', payType: 'free', pay: 0, duration: '1hr session', title: 'Offering Free Thesis Structure & Citation Help', tags: 'Thesis, Guidance, Free', desc: 'Happy to help juniors organize thesis chapters, APA/Harvard references, and formatting free of charge.' }
  ];

  const SEED_POSTS = [
    { id: 1, author: 'Dr. Rahman', dept: 'Genetics', avatar: 'DR', type: 'request', category: 'Design', title: 'Need PPT for Seminar', desc: '20-slide presentation on plant genetics for upcoming faculty seminar. Figures and layout provided. Clean and professional design needed.', pay: 500, payType: 'paid', duration: '2 days', tags: ['PowerPoint', 'Design'], posted: '10m ago', ts: Date.now() - 600000, applicants: 3, contact: 'rahman@sau.edu.bd', phone: '01711-000001', urgent: true, rating: 4.9, reviews: 12 },
    { id: 2, author: 'Rahim (Student)', dept: 'Agronomy', avatar: 'RA', type: 'offer', category: 'Data/Analysis', title: 'Available: SPSS & R Analysis', desc: 'I can assist with statistical analysis, ANOVA, correlation, path coefficient analysis. Free for peers, negotiable for faculty.', pay: 0, payType: 'free', duration: 'Flexible', tags: ['SPSS', 'R', 'Statistics'], posted: '30m ago', ts: Date.now() - 1800000, applicants: 0, contact: 'rahim@student.sau.edu', phone: '01800-000010', urgent: false, rating: 4.7, reviews: 8 },
    { id: 3, author: 'Prof. Hasan', dept: 'Agronomy', avatar: 'PH', type: 'request', category: 'Field Work', title: 'Field Data Collection – Blackgram Trial', desc: 'Collect morphological data from trial plots, morning shifts only. Training provided. 5 days needed in the field.', pay: 800, payType: 'paid', duration: '5 days', tags: ['Field Work', 'Blackgram'], posted: '1h ago', ts: Date.now() - 3600000, applicants: 7, contact: 'hasan@sau.edu.bd', phone: '01711-000002', urgent: false, rating: 4.8, reviews: 20 },
    { id: 4, author: 'Nadia (Student)', dept: 'Biochemistry', avatar: 'NA', type: 'offer', category: 'Lab/Field', title: 'Gel Electrophoresis & Lab Help', desc: 'Experienced in gel electrophoresis, PCR, and protein extraction. Happy to assist free or negotiable based on work.', pay: 300, payType: 'negotiable', duration: 'Per session', tags: ['Lab', 'Biochemistry', 'PCR'], posted: '2h ago', ts: Date.now() - 7200000, applicants: 2, contact: 'nadia@student.sau.edu', phone: '01800-000011', urgent: false, rating: 4.6, reviews: 5 },
    { id: 5, author: 'Dr. Sultana', dept: 'Plant Pathology', avatar: 'DS', type: 'request', category: 'Writing', title: 'Literature Review on Fungal Diseases', desc: '2000-word review on fungal diseases in rice. APA format required. Background in plant pathology preferred.', pay: 700, payType: 'paid', duration: '4 days', tags: ['Writing', 'Research', 'APA'], posted: '3h ago', ts: Date.now() - 10800000, applicants: 1, contact: 'sultana@sau.edu.bd', phone: '01711-000003', urgent: false, rating: 5.0, reviews: 7 },
    { id: 6, author: 'Karim (Student)', dept: 'Soil Science', avatar: 'KA', type: 'offer', category: 'Info/Guidance', title: 'Free Guidance: Thesis Writing & Structure', desc: 'MS student happy to guide juniors on thesis structure, citation, and literature review organization. Completely free of charge.', pay: 0, payType: 'free', duration: '1hr session', tags: ['Thesis', 'Guidance', 'Free'], posted: '5h ago', ts: Date.now() - 18000000, applicants: 4, contact: 'karim@student.sau.edu', phone: '01800-000012', urgent: false, rating: 4.5, reviews: 3 },
    { id: 7, author: 'Prof. Begum', dept: 'Genetics', avatar: 'PB', type: 'offer', category: 'Info/Guidance', title: 'Open Office Hours – Ask Me Anything', desc: 'Available Sat–Mon 2–4 PM for academic questions, research guidance, or career advice. Students and teachers all welcome.', pay: 0, payType: 'free', duration: '2h/day', tags: ['Guidance', 'Open Hours', 'Free'], posted: '1d ago', ts: Date.now() - 86400000, applicants: 0, contact: 'begum@sau.edu.bd', phone: '01711-000004', urgent: false, rating: 4.9, reviews: 31 }
  ];

  const SEED_REVIEWS = [
    { id: 1, postId: 1, from: 'Himel', avatar: 'HI', rating: 5, text: 'Excellent work, paid on time via bKash. Highly recommended!', date: '2 days ago', payMethod: 'bKash' },
    { id: 2, postId: 3, from: 'Rina', avatar: 'RI', rating: 4, text: 'Good session, cash payment as agreed. Very punctual.', date: '1 week ago', payMethod: 'Cash' }
  ];

  const SEED_THREADS = [
    { id: 1, from: 'Dr. Rahman', avatar: 'DR', phone: '01711-000001', preview: 'Can you start tomorrow morning?', time: '9:12 AM', unread: 2, history: [{ from: 'them', text: 'Hello! I reviewed your application.', time: '9:00 AM' }, { from: 'them', text: 'Can you start tomorrow morning?', time: '9:12 AM' }] },
    { id: 2, from: 'Rahim (Student)', avatar: 'RA', phone: '01800-000010', preview: 'Your analysis results are ready.', time: 'Yesterday', unread: 0, history: [{ from: 'them', text: 'Your analysis results are ready.', time: 'Yesterday' }, { from: 'me', text: 'Thank you! Will review now.', time: 'Yesterday' }] }
  ];

  function defaultData() {
    return {
      user: null,
      posts: SEED_POSTS.slice(),
      reviews: SEED_REVIEWS.slice(),
      threads: SEED_THREADS.slice(),
      myApps: [],
      bookmarks: [],
      avail: { 'Sat-8AM': true, 'Sat-10AM': true, 'Mon-10AM': true, 'Mon-12PM': true, 'Wed-2PM': true },
      skills: ['Genetics', 'Statistics', 'R', 'SPSS', 'Lab Work', 'PowerPoint', 'Field Survey', 'Thesis Writing'],
      payments: { bkash: '', nagad: '', bank: '', cash: 'Available on campus' }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultData();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultData(), parsed);
    } catch (_) {
      return defaultData();
    }
  }

  let S = loadState();
  const UI = {
    screen: 'home',
    selectedPostId: null,
    activeThreadId: null,
    search: '',
    cat: 'All',
    payF: 'All',
    typeF: 'All',
    sort: 'newest',
    savedOnly: false,
    editProfile: false,
    editPayments: false,
    loginRole: 'student',
    postForm: { type: 'request', title: '', category: 'Data/Analysis', payType: 'paid', pay: '', duration: '', desc: '', tags: '', urgent: false }
  };

  function persist() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (_) {}
  }

  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const initials = (name) => String(name || 'SA').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || 'SA';
  const cleanPhone = (p) => String(p || '').replace(/[^\d+]/g, '');
  const waLink = (p, text) => {
    let digits = cleanPhone(p).replace(/^\+/, '');
    if (/^01\d{9}$/.test(digits)) digits = '88' + digits;
    return `https://wa.me/${digits}?text=${encodeURIComponent(text || 'Hello from CampusAssist SAU!')}`;
  };
  const greeting = () => {
    const h = new Date().getHours();
    return h < 12 ? 'GOOD MORNING' : (h < 17 ? 'GOOD AFTERNOON' : 'GOOD EVENING');
  };

  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById('ca-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ca-toast';
      el.className = 'ca-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }
  window.showToast = showToast;

  function copyText(txt, okMsg) {
    if (!txt) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => showToast(okMsg)).catch(() => showToast('Copy failed'));
    } else {
      const ta = document.createElement('textarea');
      ta.value = txt; ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showToast(okMsg); } catch (_) {}
      ta.remove();
    }
  }

  /* ── THEME ── */
  function getTheme() { return document.documentElement.dataset.theme || 'dark'; }
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem(THEME_KEY, t); } catch (_) {}
    render();
  }
  window.toggleCampusTheme = () => setTheme(getTheme() === 'light' ? 'dark' : 'light');

  /* ── RENDER HELPERS ── */
  function payBadgeHtml(p) {
    if (p.payType === 'free') return '<span class="tag tag-teal">FREE</span>';
    if (p.payType === 'negotiable') return `<span class="tag tag-gold">Negotiable${p.pay ? ' · ৳' + esc(p.pay) : ''}</span>`;
    return `<span class="tag tag-green">৳${esc(p.pay)}</span>`;
  }
  function starsHtml(r) {
    const n = Math.round(r || 0);
    return `<span style="color:var(--gold);letter-spacing:1px">${'★'.repeat(n)}<span style="color:var(--border-strong)">${'★'.repeat(5 - n)}</span></span>`;
  }
  function unreadTotal() {
    return (S.threads || []).reduce((sum, t) => sum + (t.unread || 0), 0);
  }

  function postCardHtml(p, showAction) {
    const isOffer = p.type === 'offer';
    const applied = S.myApps.some((a) => a.id === p.id);
    const saved = S.bookmarks.includes(p.id);
    return `<article class="post-card${isOffer ? ' is-offer' : ''}" data-open-post="${p.id}">
      <div class="post-top">
        <div class="av${isOffer ? ' is-offer' : ''}" style="width:40px;height:40px;font-size:13px">${esc(p.avatar)}</div>
        <div style="min-width:0;flex:1">
          <div class="post-title">${esc(p.title)}</div>
          <div class="post-author">${esc(p.author)} · ${esc(p.dept)}</div>
        </div>
        <div class="post-right">
          ${payBadgeHtml(p)}
          <span style="font-size:11px;color:var(--muted)">${esc(p.duration)}</span>
        </div>
      </div>
      <div class="post-tags">
        <span class="tag ${isOffer ? 'tag-purple' : 'tag-teal'}">${isOffer ? '🙋 Offering' : '📢 Requesting'}</span>
        ${p.urgent ? '<span class="tag tag-red">⚡ Urgent</span>' : ''}
        <span class="tag tag-sub">${esc(p.category)}</span>
        ${(p.tags || []).slice(0, 2).map((t) => `<span class="tag tag-sub">${esc(t)}</span>`).join('')}
      </div>
      <div class="post-foot">
        <span>${p.applicants} interested · ${esc(p.posted)}</span>
        <span>${p.rating ? `${starsHtml(p.rating)} <strong style="color:var(--gold)">${p.rating}</strong>` : 'New'}</span>
      </div>
      ${showAction ? `<div class="post-actions-row">
        <button type="button" class="btn ${applied ? 'btn-ghost' : 'btn-primary'} btn-sm" style="flex:1" ${applied ? 'disabled' : `data-apply-post="${p.id}"`}>${applied ? '✓ Interest Sent' : (isOffer ? 'Request Help →' : 'Express Interest →')}</button>
        <button type="button" class="icon-save-btn${saved ? ' saved' : ''}" data-bookmark="${p.id}" title="${saved ? 'Remove bookmark' : 'Save post'}" aria-label="Bookmark">${saved ? '★' : '☆'}</button>
      </div>` : ''}
    </article>`;
  }

  /* ── SCREENS ── */
  function renderLogin() {
    return `<div class="login-wrap">
      <div class="login-card">
        <div class="login-logo">🎓</div>
        <div class="login-title">CampusAssist</div>
        <div class="login-sub">Help &amp; be helped · Sher-e-Bangla Agricultural University</div>
        <div class="role-seg" id="login-roles">
          ${[['student', '👨‍🎓 Student'], ['teacher', '👨‍🏫 Teacher'], ['staff', '🏛 Staff']].map(([v, l]) =>
            `<button type="button" class="${UI.loginRole === v ? 'active' : ''}" data-login-role="${v}">${l}</button>`
          ).join('')}
        </div>
        <form id="login-form" class="form-stack">
          <input class="inp" id="lg-name" placeholder="Full Name (e.g. Md. Habib Hasan Himel)" autocomplete="name" required>
          <input class="inp" id="lg-dept" placeholder="Department (e.g. Genetics & Plant Breeding)" required>
          <div class="grid-2">
            <input class="inp" id="lg-id" placeholder="Student / Employee ID">
            <input class="inp" id="lg-phone" type="tel" placeholder="Phone (017XX-XXXXXX)" autocomplete="tel">
          </div>
          <input class="inp" id="lg-email" type="email" placeholder="University Email" autocomplete="email">
          <button type="submit" class="btn btn-primary btn-block" style="padding:13px">Enter Campus →</button>
          <button type="button" class="btn btn-subtle btn-block btn-sm" id="lg-demo">Quick Demo Preview (Himel · SAU)</button>
        </form>
        <div style="text-align:center;margin-top:14px;font-size:11.5px;color:var(--muted)">Saved privately on this device · Works 100% offline</div>
      </div>
    </div>`;
  }

  function renderHome() {
    const u = S.user;
    const completed = S.myApps.filter((a) => a.status === 'completed').length + 2;
    const earned = S.myApps.filter((a) => a.payType === 'paid').reduce((s, a) => s + (a.pay || 0), 0);
    const openSlots = Object.values(S.avail).filter(Boolean).length;
    return `<div class="page-wrap">
      <div class="hero-banner">
        <div class="hero-top">
          <div>
            <div class="hero-greet">${greeting()}</div>
            <div class="hero-name">${esc(u.name)} 👋</div>
            <div class="hero-meta">${esc(u.dept)} · ${esc(u.role.charAt(0).toUpperCase() + u.role.slice(1))}${u.id ? ' · ID ' + esc(u.id) : ''}</div>
          </div>
          <button type="button" class="av" data-nav="me" style="width:52px;height:52px;font-size:16px;cursor:pointer" title="Open profile">${esc(initials(u.name))}</button>
        </div>
        <div class="grid-4">
          <div class="stat-box"><div class="stat-val" style="color:var(--teal)">${S.myApps.length}</div><div class="stat-lbl">Applied</div></div>
          <div class="stat-box"><div class="stat-val" style="color:var(--green)">${completed}</div><div class="stat-lbl">Completed</div></div>
          <div class="stat-box"><div class="stat-val" style="color:var(--gold)">৳${earned}</div><div class="stat-lbl">Agreed ৳</div></div>
          <div class="stat-box"><div class="stat-val" style="color:var(--purple)">${openSlots}</div><div class="stat-lbl">Open Slots</div></div>
        </div>
      </div>

      <div class="sec-kicker"><span>Quick Actions</span></div>
      <div class="quick-grid">
        <button type="button" class="quick-btn" data-nav="feed"><span class="qico">🔍</span><span>Discover Help</span></button>
        <button type="button" class="quick-btn" data-nav="post"><span class="qico">🙋</span><span>Post Request / Offer</span></button>
        <button type="button" class="quick-btn" data-nav="schedule"><span class="qico">📅</span><span>My Availability</span></button>
        <button type="button" class="quick-btn" data-nav="messages"><span class="qico">✉️</span><span>Messages${unreadTotal() ? ' (' + unreadTotal() + ')' : ''}</span></button>
      </div>

      <div class="sec-kicker">
        <span>Recent on Campus</span>
        <button type="button" class="btn btn-ghost btn-xs" data-nav="feed">View all ${S.posts.length} →</button>
      </div>
      <div class="posts-grid">
        ${S.posts.slice(0, 4).map((p) => postCardHtml(p, true)).join('')}
      </div>
    </div>`;
  }

  function renderPostDetail(p) {
    const isOffer = p.type === 'offer';
    const applied = S.myApps.some((a) => a.id === p.id);
    const saved = S.bookmarks.includes(p.id);
    const isOwner = S.user && p.author === S.user.name;
    const revs = S.reviews.filter((r) => r.postId === p.id);
    return `<div class="page-wrap narrow">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px">
        <button type="button" class="btn btn-subtle btn-sm" id="btn-back-feed">← Back to Discover</button>
        <div style="display:flex;gap:8px">
          <button type="button" class="btn btn-subtle btn-sm" data-share-post="${p.id}">🔗 Share</button>
          <button type="button" class="icon-save-btn${saved ? ' saved' : ''}" data-bookmark="${p.id}">${saved ? '★' : '☆'}</button>
        </div>
      </div>

      <div class="card" style="border-left:4px solid ${isOffer ? 'var(--purple)' : 'var(--teal)'};margin-bottom:16px">
        <div style="display:flex;gap:14px;align-items:flex-start;margin-bottom:12px">
          <div class="av${isOffer ? ' is-offer' : ''}" style="width:52px;height:52px;font-size:17px">${esc(p.avatar)}</div>
          <div style="min-width:0;flex:1">
            <h1 style="font-family:var(--font-display);font-size:21px;line-height:1.25">${esc(p.title)}</h1>
            <div style="font-size:12.5px;color:var(--sub);margin-top:4px">${esc(p.author)} · ${esc(p.dept)} · ${esc(p.posted)}</div>
            <div class="post-tags" style="margin-top:8px">
              <span class="tag ${isOffer ? 'tag-purple' : 'tag-teal'}">${isOffer ? '🙋 Offering Help' : '📢 Requesting Help'}</span>
              ${p.urgent ? '<span class="tag tag-red">⚡ Urgent</span>' : ''}
              <span class="tag tag-sub">${esc(p.category)}</span>
            </div>
          </div>
        </div>

        <div class="detail-metrics">
          <div class="metric-pill"><span>💰</span><b style="color:var(--green)">${p.payType === 'free' ? 'FREE' : (p.payType === 'negotiable' ? 'Negotiable' : '৳' + esc(p.pay))}</b></div>
          <div class="metric-pill"><span>⏱</span><b style="color:var(--blue)">${esc(p.duration)}</b></div>
          <div class="metric-pill"><span>👥</span><b style="color:var(--gold)">${p.applicants} applied</b></div>
        </div>

        <p style="font-size:14px;color:var(--sub);line-height:1.7;margin-bottom:14px">${esc(p.desc)}</p>
        <div class="post-tags" style="margin-bottom:16px">${(p.tags || []).map((t) => `<span class="tag tag-purple">${esc(t)}</span>`).join('')}</div>

        <div style="background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:13px;margin-bottom:16px">
          <div class="field-lbl" style="margin-bottom:6px">Direct Contact</div>
          <div style="font-size:13px;margin-bottom:3px">📧 ${esc(p.contact || 'Not listed')}</div>
          <div style="font-size:13px">📞 ${esc(p.phone || 'Not listed')}</div>
          <div class="contact-strip">
            ${p.phone && p.phone !== '—' ? `<a class="btn btn-ghost btn-xs" href="${waLink(p.phone, 'Hi ' + p.author + ', regarding your CampusAssist post: ' + p.title)}" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>` : ''}
            ${p.phone && p.phone !== '—' ? `<a class="btn btn-subtle btn-xs" href="tel:${cleanPhone(p.phone)}">📞 Call</a>` : ''}
            ${p.contact && p.contact !== '—' ? `<a class="btn btn-subtle btn-xs" href="mailto:${esc(p.contact)}?subject=${encodeURIComponent('CampusAssist: ' + p.title)}">✉ Email</a>` : ''}
            <button type="button" class="btn btn-subtle btn-xs" data-start-chat="${p.id}">💬 Message in App</button>
          </div>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap">
          ${applied
            ? '<div style="flex:1;text-align:center;padding:12px;background:var(--teal-dim);border:1px solid var(--teal-border);border-radius:12px;color:var(--teal);font-weight:700">✓ You have expressed interest — check Messages</div>'
            : `<button type="button" class="btn btn-primary" style="flex:1;padding:13px" data-apply-post="${p.id}">${isOffer ? 'Request This Help →' : 'Express Interest →'}</button>`}
          ${isOwner ? `<button type="button" class="btn btn-danger" data-delete-post="${p.id}">Delete Post</button>` : ''}
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <div class="field-lbl" style="margin:0">Reviews &amp; Ratings (${revs.length})</div>
          <button type="button" class="btn btn-ghost btn-xs" data-open-review="${p.id}">+ Add Review</button>
        </div>
        ${revs.length === 0 ? '<p style="font-size:13px;color:var(--muted);text-align:center;padding:12px 0">No reviews yet — be the first to share feedback.</p>' : revs.map((r) => `
          <div style="border-top:1px solid var(--border);padding-top:12px;margin-top:12px">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
              <div class="av is-offer" style="width:32px;height:32px;font-size:11px">${esc(r.avatar)}</div>
              <div><strong style="font-size:13px;display:block">${esc(r.from)}</strong>${starsHtml(r.rating)}</div>
              <div style="margin-left:auto;text-align:right"><span class="tag tag-gold">💳 ${esc(r.payMethod)}</span><div style="font-size:11px;color:var(--muted);margin-top:2px">${esc(r.date)}</div></div>
            </div>
            <p style="font-size:13px;color:var(--sub)">${esc(r.text)}</p>
          </div>`).join('')}
      </div>
    </div>`;
  }

  function renderFeed() {
    if (UI.selectedPostId) {
      const found = S.posts.find((x) => x.id === UI.selectedPostId);
      if (found) return renderPostDetail(found);
      UI.selectedPostId = null;
    }

    const q = UI.search.toLowerCase();
    let list = S.posts.filter((p) => {
      if (UI.savedOnly && !S.bookmarks.includes(p.id)) return false;
      const ms = !q || [p.title, p.desc, ...(p.tags || []), p.author, p.dept, p.category].some((x) => String(x || '').toLowerCase().includes(q));
      const mc = UI.cat === 'All' || p.category === UI.cat;
      const mp = UI.payF === 'All' || p.payType === UI.payF.toLowerCase();
      const mt = UI.typeF === 'All' || (UI.typeF === 'Requests' ? p.type === 'request' : p.type === 'offer');
      return ms && mc && mp && mt;
    });

    if (UI.sort === 'pay') list = list.slice().sort((a, b) => (b.pay || 0) - (a.pay || 0));
    else if (UI.sort === 'urgent') list = list.slice().sort((a, b) => Number(!!b.urgent) - Number(!!a.urgent));
    else if (UI.sort === 'rating') list = list.slice().sort((a, b) => (b.rating || 0) - (a.rating || 0));
    else list = list.slice().sort((a, b) => (b.ts || b.id) - (a.ts || a.id));

    return `<div class="page-wrap">
      <div class="feed-head">
        <div class="feed-title-row">
          <h1 class="page-h1">Discover</h1>
          <div style="display:flex;gap:8px;align-items:center">
            <select id="feed-sort" class="inp" style="width:auto;padding:7px 10px;font-size:12.5px" aria-label="Sort posts">
              <option value="newest" ${UI.sort === 'newest' ? 'selected' : ''}>Newest first</option>
              <option value="urgent" ${UI.sort === 'urgent' ? 'selected' : ''}>Urgent first</option>
              <option value="pay" ${UI.sort === 'pay' ? 'selected' : ''}>Highest pay (৳)</option>
              <option value="rating" ${UI.sort === 'rating' ? 'selected' : ''}>Top rated</option>
            </select>
            <button type="button" class="btn ${UI.savedOnly ? 'btn-gold' : 'btn-subtle'} btn-sm" id="btn-saved-toggle">★ Saved (${S.bookmarks.length})</button>
          </div>
        </div>
        <div class="search-row">
          <div class="search-box">
            <span>🔍</span>
            <input class="inp" id="feed-search" value="${esc(UI.search)}" placeholder="Search SPSS, R, PowerPoint, field trial, name, dept…">
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-nav="post">+ Post</button>
        </div>
        <div class="chip-row" style="margin-bottom:6px">
          ${['All', 'Requests', 'Offers'].map((t) => `<button type="button" class="chip ${UI.typeF === t ? 'active-teal' : ''}" data-f-type="${t}">${t}</button>`).join('')}
          ${['All', 'Paid', 'Free', 'Negotiable'].map((t) => `<button type="button" class="chip ${UI.payF === t ? 'active-gold' : ''}" data-f-pay="${t}">${t}</button>`).join('')}
        </div>
        <div class="chip-row">
          ${CATS.map((c) => `<button type="button" class="chip ${UI.cat === c ? 'active-purple' : ''}" data-f-cat="${esc(c)}">${esc(c)}</button>`).join('')}
        </div>
      </div>

      <div style="font-size:12px;color:var(--muted);font-weight:700;margin-bottom:12px">${list.length} campus post${list.length === 1 ? '' : 's'}</div>
      ${list.length === 0
        ? '<div class="card" style="text-align:center;padding:42px 20px;color:var(--muted)">No matching posts found. Try clearing a filter or create a new post.</div>'
        : `<div class="posts-grid">${list.map((p) => postCardHtml(p, true)).join('')}</div>`}
    </div>`;
  }

  function renderPostCreate() {
    const f = UI.postForm;
    return `<div class="page-wrap narrow">
      <div style="margin-bottom:16px">
        <h1 class="page-h1">Create a Post</h1>
        <p style="font-size:13px;color:var(--sub);margin-top:3px">Ask for help or offer your skills — pick a quick preset or write from scratch.</p>
      </div>

      <div style="margin-bottom:14px">
        <div class="field-lbl">Quick 1-Tap Presets</div>
        <div class="chip-row">
          ${POST_PRESETS.map((pr, idx) => `<button type="button" class="chip" data-post-preset="${idx}">${esc(pr.label)}</button>`).join('')}
        </div>
      </div>

      <form id="create-post-form" class="card form-stack">
        <div>
          <div class="field-lbl">I am…</div>
          <div class="grid-2">
            <button type="button" class="btn ${f.type === 'request' ? 'btn-ghost' : 'btn-subtle'}" data-pf-type="request">📢 Requesting Help</button>
            <button type="button" class="btn ${f.type === 'offer' ? 'btn-ghost' : 'btn-subtle'}" data-pf-type="offer">🙋 Offering Help</button>
          </div>
        </div>
        <div>
          <label class="field-lbl" for="pf-title">Title</label>
          <input class="inp" id="pf-title" value="${esc(f.title)}" placeholder="e.g. Need help with R ANOVA & graphs" required>
        </div>
        <div class="grid-2">
          <div>
            <label class="field-lbl" for="pf-cat">Category</label>
            <select class="inp" id="pf-cat">${CATS.slice(1).map((c) => `<option value="${esc(c)}" ${f.category === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>
          </div>
          <div>
            <label class="field-lbl" for="pf-dur">Duration</label>
            <input class="inp" id="pf-dur" value="${esc(f.duration)}" placeholder="e.g. 2 days / 1hr session">
          </div>
        </div>
        <div>
          <div class="field-lbl">Payment Type</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:8px">
            ${[['paid', 'Paid'], ['free', 'Free / Peer'], ['negotiable', 'Negotiable']].map(([v, l]) =>
              `<button type="button" class="btn btn-sm ${f.payType === v ? 'btn-gold' : 'btn-subtle'}" data-pf-paytype="${v}">${l}</button>`
            ).join('')}
          </div>
          ${f.payType !== 'free' ? `<input class="inp" id="pf-pay" type="number" min="0" value="${esc(f.pay)}" placeholder="Amount in ৳ (e.g. 500)">` : ''}
        </div>
        <div>
          <label class="field-lbl" for="pf-tags">Tags (comma separated)</label>
          <input class="inp" id="pf-tags" value="${esc(f.tags)}" placeholder="e.g. R, SPSS, PowerPoint, Field Work">
        </div>
        <div>
          <label class="field-lbl" for="pf-desc">Details</label>
          <textarea class="inp" id="pf-desc" placeholder="Describe the task, timing, expectations, or what you can help with…">${esc(f.desc)}</textarea>
        </div>
        <label style="display:flex;align-items:center;gap:9px;cursor:pointer;font-size:13px;color:var(--sub)">
          <input type="checkbox" id="pf-urgent" ${f.urgent ? 'checked' : ''} style="width:17px;height:17px;accent-color:var(--red)">
          <span>⚡ Mark as Urgent</span>
        </label>
        <button type="submit" class="btn btn-primary btn-block" style="padding:13px">Publish Post to Campus →</button>
      </form>
    </div>`;
  }

  function renderMessages() {
    const active = S.threads.find((t) => t.id === UI.activeThreadId) || (window.innerWidth > 900 ? S.threads[0] : null);
    if (active && window.innerWidth > 900 && !UI.activeThreadId) UI.activeThreadId = active.id;
    return `<div class="page-wrap">
      <div style="margin-bottom:14px"><h1 class="page-h1">Messages</h1></div>
      <div class="msg-layout${UI.activeThreadId ? ' has-active' : ''}">
        <div class="msg-list-pane">
          <div style="padding:12px 14px;border-bottom:1px solid var(--border);font-size:11.5px;font-weight:700;color:var(--muted);text-transform:uppercase">Conversations (${S.threads.length})</div>
          ${S.threads.length === 0 ? '<div style="padding:24px;text-align:center;color:var(--muted);font-size:13px">No messages yet. Express interest on any post to start chatting!</div>' : S.threads.map((t) => `
            <div class="msg-thread${active && active.id === t.id ? ' active' : ''}" data-open-thread="${t.id}">
              <div class="av" style="width:42px;height:42px;font-size:14px">${esc(t.avatar)}</div>
              <div style="min-width:0;flex:1">
                <div style="display:flex;justify-content:space-between;gap:6px">
                  <strong style="font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(t.from)}</strong>
                  <span style="font-size:11px;color:var(--muted);flex-shrink:0">${esc(t.time)}</span>
                </div>
                <div style="font-size:12.5px;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px">${esc(t.preview)}</div>
              </div>
              ${t.unread > 0 ? `<span class="side-badge">${t.unread}</span>` : ''}
            </div>`).join('')}
        </div>

        <div class="msg-chat-pane">
          ${active ? `
            <div style="padding:12px 14px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:10px;background:var(--surface)">
              <button type="button" class="btn btn-subtle btn-xs" id="btn-close-thread">←</button>
              <div class="av" style="width:36px;height:36px;font-size:12.5px">${esc(active.avatar)}</div>
              <div><strong style="font-size:14px;display:block">${esc(active.from)}</strong><span style="font-size:11px;color:var(--green)">● Campus member</span></div>
              <div style="margin-left:auto;display:flex;gap:6px">
                ${active.phone ? `<a class="btn btn-ghost btn-xs" href="${waLink(active.phone, 'Hi ' + active.from + ', following up from CampusAssist!')}" target="_blank" rel="noopener noreferrer">WhatsApp</a>` : ''}
                ${active.phone ? `<a class="btn btn-subtle btn-xs" href="tel:${cleanPhone(active.phone)}">📞</a>` : ''}
              </div>
            </div>
            <div class="msg-history" id="msg-history">
              ${(active.history || []).map((m) => `
                <div class="bubble-row ${m.from === 'me' ? 'me' : 'them'}">
                  <div class="bubble">${esc(m.text)}<time>${esc(m.time)}</time></div>
                </div>`).join('')}
            </div>
            <form class="msg-composer" id="msg-form">
              <input class="inp" id="msg-input" placeholder="Write a message…" autocomplete="off">
              <button type="submit" class="btn btn-primary">Send →</button>
            </form>` : '<div style="margin:auto;padding:36px;text-align:center;color:var(--muted)">Select a conversation to view messages.</div>'}
        </div>
      </div>
    </div>`;
  }

  function renderSchedule() {
    const count = Object.values(S.avail).filter(Boolean).length;
    return `<div class="page-wrap narrow">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;margin-bottom:16px">
        <div>
          <h1 class="page-h1">My Availability</h1>
          <p style="font-size:13px;color:var(--sub);margin-top:3px">Tap slots to toggle · <strong>${count}</strong> open slot${count === 1 ? '' : 's'} saved</p>
        </div>
        <div style="display:flex;gap:8px">
          <button type="button" class="btn btn-ghost btn-xs" id="btn-copy-sched">📋 Copy Summary</button>
          <button type="button" class="btn btn-subtle btn-xs" id="btn-clear-sched">Clear All</button>
        </div>
      </div>
      <div class="card" style="overflow-x:auto">
        <table class="sched-table">
          <thead><tr><th>TIME</th>${DAYS.map((d) => `<th>${d}</th>`).join('')}</tr></thead>
          <tbody>
            ${TIMES.map((t) => `<tr>
              <td class="time-col">${t}</td>
              ${DAYS.map((d) => {
                const k = `${d}-${t}`;
                const on = !!S.avail[k];
                return `<td class="sched-slot${on ? ' on' : ''}" data-slot="${k}" role="button" tabindex="0" aria-pressed="${on}">${on ? '✓' : ''}</td>`;
              }).join('')}
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>`;
  }

  function renderMe() {
    const u = S.user;
    const myPosts = S.posts.filter((p) => p.author === u.name);
    const earned = S.myApps.filter((a) => a.payType === 'paid').reduce((s, a) => s + (a.pay || 0), 0);
    return `<div class="page-wrap narrow">
      <div class="card" style="text-align:center;margin-bottom:16px;background:linear-gradient(155deg,var(--teal-dim),var(--card) 55%)">
        <div class="av" style="width:74px;height:74px;font-size:24px;margin:0 auto">${esc(initials(u.name))}</div>
        <h1 style="font-family:var(--font-display);font-size:23px;margin-top:10px">${esc(u.name)}</h1>
        <div style="font-size:13px;color:var(--sub);margin-top:2px">${esc(u.dept)} · ${esc(u.role.charAt(0).toUpperCase() + u.role.slice(1))}</div>
        <div class="post-tags" style="justify-content:center;margin-top:12px">
          <span class="tag tag-gold">⭐ 4.9 Rating</span>
          <span class="tag tag-teal">${S.myApps.length} Applied</span>
          <span class="tag tag-green">৳${earned} Agreed</span>
          <span class="tag tag-purple">${myPosts.length} Posts</span>
        </div>
      </div>

      <!-- Contact Details -->
      <div class="card" style="margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <div class="field-lbl" style="margin:0">Contact Details</div>
          <button type="button" class="btn btn-ghost btn-xs" id="btn-toggle-edit-profile">${UI.editProfile ? 'Cancel' : 'Edit'}</button>
        </div>
        ${UI.editProfile ? `<form id="edit-profile-form" class="form-stack">
          <input class="inp" id="ep-name" value="${esc(u.name)}" placeholder="Full Name" required>
          <input class="inp" id="ep-dept" value="${esc(u.dept)}" placeholder="Department" required>
          <div class="grid-2">
            <input class="inp" id="ep-id" value="${esc(u.id || '')}" placeholder="Student / Staff ID">
            <input class="inp" id="ep-phone" value="${esc(u.phone || '')}" placeholder="Phone">
          </div>
          <input class="inp" id="ep-email" type="email" value="${esc(u.email || '')}" placeholder="Email">
          <button type="submit" class="btn btn-primary">Save Changes</button>
        </form>` : `<div class="form-stack" style="gap:7px;font-size:13.5px">
          <div>📧 ${esc(u.email || 'Not set')}</div>
          <div>📞 ${esc(u.phone || 'Not set')}</div>
          <div>🏛 ${esc(u.dept)}</div>
          <div>🪪 ID: ${esc(u.id || 'Not set')}</div>
        </div>`}
      </div>

      <!-- Editable Skills -->
      <div class="card" style="margin-bottom:14px">
        <div class="field-lbl">Skills &amp; Expertise (tap × to remove)</div>
        <div class="post-tags" style="margin-bottom:10px">
          ${S.skills.map((sk, i) => `<span class="tag tag-purple">${esc(sk)} <button type="button" data-rm-skill="${i}" style="background:none;border:0;color:inherit;cursor:pointer;font-weight:800;margin-left:2px">×</button></span>`).join('')}
        </div>
        <form id="add-skill-form" style="display:flex;gap:8px">
          <input class="inp" id="new-skill-inp" placeholder="Add a skill (e.g. QGIS, PCR, Python)…" style="padding:8px 12px">
          <button type="submit" class="btn btn-ghost btn-sm">+ Add</button>
        </form>
      </div>

      <!-- My Applications with Status Tracking -->
      ${S.myApps.length ? `<div class="card" style="margin-bottom:14px">
        <div class="field-lbl">My Applications (${S.myApps.length})</div>
        ${S.myApps.map((a, idx) => `<div style="border-top:${idx ? '1px solid var(--border)' : 'none'};padding-top:${idx ? '12px' : '0'};margin-top:${idx ? '12px' : '0'};display:flex;justify-content:space-between;gap:10px;align-items:flex-start;flex-wrap:wrap">
          <div>
            <strong style="font-size:13.5px;display:block;cursor:pointer" data-open-post="${a.id}">${esc(a.title)}</strong>
            <span style="font-size:12px;color:var(--sub)">${esc(a.author)} · ${esc(a.appliedAt)}</span>
          </div>
          <div style="display:flex;gap:6px;align-items:center">
            <select class="inp" data-app-status="${idx}" style="width:auto;padding:5px 8px;font-size:11.5px">
              ${['pending', 'in-progress', 'completed'].map((st) => `<option value="${st}" ${(a.status || 'pending') === st ? 'selected' : ''}>${st === 'in-progress' ? 'In Progress' : st[0].toUpperCase() + st.slice(1)}</option>`).join('')}
            </select>
            <button type="button" class="btn btn-ghost btn-xs" data-open-review="${a.id}">Rate</button>
          </div>
        </div>`).join('')}
      </div>` : ''}

      <!-- My Posts -->
      ${myPosts.length ? `<div class="card" style="margin-bottom:14px">
        <div class="field-lbl">My Posts (${myPosts.length})</div>
        ${myPosts.map((p, idx) => `<div style="border-top:${idx ? '1px solid var(--border)' : 'none'};padding-top:${idx ? '10px' : '0'};margin-top:${idx ? '10px' : '0'};display:flex;justify-content:space-between;align-items:center;gap:10px">
          <div><strong style="font-size:13.5px;cursor:pointer" data-open-post="${p.id}">${esc(p.title)}</strong><div style="font-size:11.5px;color:var(--sub)">${esc(p.category)} · ${p.applicants} interested</div></div>
          <button type="button" class="btn btn-danger btn-xs" data-delete-post="${p.id}">Delete</button>
        </div>`).join('')}
      </div>` : ''}

      <!-- Editable Payment Accounts -->
      <div class="card" style="margin-bottom:14px;border-color:var(--gold-border);background:var(--gold-dim)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <div class="field-lbl" style="margin:0;color:var(--gold)">Payment Accounts</div>
          <button type="button" class="btn btn-gold btn-xs" id="btn-toggle-edit-pay">${UI.editPayments ? 'Cancel' : 'Edit'}</button>
        </div>
        ${UI.editPayments ? `<form id="edit-pay-form" class="form-stack">
          <input class="inp" id="pm-bkash" value="${esc(S.payments.bkash || '')}" placeholder="bKash number (optional)">
          <input class="inp" id="pm-nagad" value="${esc(S.payments.nagad || '')}" placeholder="Nagad number (optional)">
          <input class="inp" id="pm-bank" value="${esc(S.payments.bank || '')}" placeholder="Bank / Account (optional)">
          <button type="submit" class="btn btn-primary btn-sm">Save Payment Info</button>
        </form>` : `<div class="form-stack" style="gap:7px;font-size:13px">
          <div style="display:flex;justify-content:space-between;align-items:center"><span>📱 <strong>bKash</strong></span><span>${esc(S.payments.bkash || 'Not set')}${S.payments.bkash ? ` <button type="button" class="btn btn-xs btn-subtle" data-copy-val="${esc(S.payments.bkash)}">Copy</button>` : ''}</span></div>
          <div style="display:flex;justify-content:space-between;align-items:center"><span>📱 <strong>Nagad</strong></span><span>${esc(S.payments.nagad || 'Not set')}${S.payments.nagad ? ` <button type="button" class="btn btn-xs btn-subtle" data-copy-val="${esc(S.payments.nagad)}">Copy</button>` : ''}</span></div>
          <div style="display:flex;justify-content:space-between;align-items:center"><span>🏦 <strong>Bank</strong></span><span>${esc(S.payments.bank || 'Not set')}</span></div>
          <div style="display:flex;justify-content:space-between;align-items:center"><span>💵 <strong>Cash</strong></span><span>Available on campus</span></div>
        </div>`}
        <div style="font-size:11.5px;color:var(--sub);margin-top:10px;padding-top:8px;border-top:1px solid var(--gold-border)">⚠️ Always agree on scope and payment upfront before starting work.</div>
      </div>

      <!-- Data Backup & Sign Out -->
      <div class="card" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center">
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-subtle btn-sm" id="btn-export-backup">⬇ Backup (.json)</button>
          <label class="btn btn-subtle btn-sm" style="cursor:pointer">⬆ Restore<input type="file" id="inp-import-backup" accept="application/json,.json" style="display:none"></label>
        </div>
        <button type="button" class="btn btn-danger btn-sm" id="btn-signout">Sign Out</button>
      </div>
    </div>`;
  }

  /* ── SHELL & MAIN RENDER ── */
  function renderShell() {
    const unread = unreadTotal();
    const themeLbl = getTheme() === 'light' ? '🌙 Dark' : '☀ Light';
    const screens = {
      home: renderHome,
      feed: renderFeed,
      post: renderPostCreate,
      messages: renderMessages,
      schedule: renderSchedule,
      me: renderMe
    };
    const navItems = [
      ['home', '⊞', 'Home'],
      ['feed', '◉', 'Discover'],
      ['post', '＋', 'Post'],
      ['messages', '✉', 'Messages'],
      ['schedule', '📅', 'Schedule'],
      ['me', '◎', 'Profile']
    ];
    return `<div class="app-shell">
      <aside class="side-nav">
        <div class="side-brand">
          <img src="icons/icon-192.png" alt="">
          <div><strong>CampusAssist</strong><span>SAU Peer Help &amp; Gigs</span></div>
        </div>
        <nav class="side-links" aria-label="Primary">
          ${navItems.map(([id, ico, lbl]) => `
            <button type="button" class="side-btn${UI.screen === id ? ' active' : ''}" data-nav="${id}">
              <span class="ico">${ico}</span><span>${lbl}</span>
              ${id === 'messages' && unread ? `<span class="side-badge">${unread}</span>` : ''}
            </button>`).join('')}
        </nav>
        <div class="side-footer">
          <div class="side-util-row">
            <button type="button" class="btn btn-subtle btn-xs" onclick="toggleCampusTheme()">${themeLbl}</button>
            <button type="button" class="btn btn-subtle btn-xs" data-nav="me">Profile</button>
          </div>
          <button type="button" class="btn btn-primary btn-xs pwa-install-trigger" onclick="openInstallConfirmation()" hidden>⬇ Install App</button>
        </div>
      </aside>

      <div class="main-area">
        <header class="mobile-bar">
          <div class="mobile-brand"><img src="icons/icon-192.png" alt=""><span>CampusAssist</span></div>
          <div class="mobile-acts">
            <button type="button" class="btn btn-subtle btn-xs" onclick="toggleCampusTheme()">${getTheme() === 'light' ? '🌙' : '☀'}</button>
            <button type="button" class="btn btn-primary btn-xs pwa-install-trigger" onclick="openInstallConfirmation()" hidden>Install</button>
          </div>
        </header>
        <main>${(screens[UI.screen] || renderHome)()}</main>
      </div>

      <nav class="bottom-nav" aria-label="Mobile navigation">
        ${[['home', '⊞', 'Home'], ['feed', '◉', 'Discover'], ['post', '＋', 'Post'], ['messages', '✉', 'Chat'], ['me', '◎', 'Me']].map(([id, ico, lbl]) =>
          id === 'post'
            ? `<button type="button" class="bnav-btn" data-nav="post" aria-label="Create post"><span class="bnav-post">＋</span></button>`
            : `<button type="button" class="bnav-btn${UI.screen === id ? ' active' : ''}" data-nav="${id}">
                <span class="bico">${ico}</span><span>${lbl}</span>
                ${id === 'messages' && unread ? `<span class="bnav-dot">${unread}</span>` : ''}
              </button>`
        ).join('')}
      </nav>
    </div>`;
  }

  function render() {
    const rootEl = document.getElementById('root');
    if (!rootEl) return;
    rootEl.innerHTML = S.user ? renderShell() : renderLogin();
    bindViewEvents();
    if (typeof window.syncCampusInstallBtns === 'function') window.syncCampusInstallBtns();
  }

  /* ── MODALS (Apply & Review) ── */
  function openApplyModal(postId) {
    const p = S.posts.find((x) => x.id === postId);
    if (!p) return;
    const dlg = document.getElementById('apply-dialog');
    const body = document.getElementById('apply-dialog-body');
    if (!dlg || !body) return;
    let choice = p.payType === 'free' ? 'free' : 'paid';
    const opts = p.payType === 'negotiable'
      ? [['paid', `Pay ৳${p.pay}`], ['free', 'Request Free']]
      : (p.payType === 'free' ? [['free', 'Accept Free']] : [['paid', `Pay ৳${p.pay}`]]);

    body.innerHTML = `
      <div style="font-weight:700;font-size:15px;margin-bottom:2px">${esc(p.title)}</div>
      <div style="font-size:12px;color:var(--sub);margin-bottom:14px">${esc(p.author)} · ${esc(p.dept)}</div>
      <div class="field-lbl">Payment Arrangement</div>
      <div style="display:flex;gap:8px;margin-bottom:12px" id="apply-pay-opts">
        ${opts.map(([v, l]) => `<button type="button" class="btn btn-sm ${choice === v ? 'btn-ghost' : 'btn-subtle'}" style="flex:1" data-ap-opt="${v}">${l}</button>`).join('')}
      </div>
      <div style="background:var(--gold-dim);border:1px solid var(--gold-border);border-radius:10px;padding:10px 12px;font-size:12px;color:var(--gold);margin-bottom:12px">
        ⚠️ <strong>Anti-fraud:</strong> Agree on deliverables upfront. Full payment only after work is completed.
      </div>
      <textarea class="inp" id="apply-msg" placeholder="Introduce yourself, relevant skills, and availability…" style="margin-bottom:12px"></textarea>
      <button type="button" class="btn btn-primary btn-block" id="apply-confirm-btn">Confirm Interest &amp; Start Chat →</button>`;

    body.querySelectorAll('[data-ap-opt]').forEach((b) => {
      b.addEventListener('click', () => {
        choice = b.dataset.apOpt;
        body.querySelectorAll('[data-ap-opt]').forEach((x) => {
          x.className = 'btn btn-sm ' + (x.dataset.apOpt === choice ? 'btn-ghost' : 'btn-subtle');
        });
      });
    });
    document.getElementById('apply-confirm-btn')?.addEventListener('click', () => {
      const msg = (document.getElementById('apply-msg')?.value || '').trim() || `Hi ${p.author}, I'm interested in "${p.title}".`;
      S.myApps.unshift({ ...p, appPayType: choice, appMessage: msg, appliedAt: 'just now', status: 'pending' });
      S.posts = S.posts.map((x) => (x.id === p.id ? { ...x, applicants: x.applicants + 1 } : x));
      // Auto-create or append real message thread!
      let th = S.threads.find((t) => t.from === p.author);
      const intro = `[${p.title}] ${msg}`;
      if (!th) {
        th = { id: Date.now(), from: p.author, avatar: p.avatar, phone: p.phone, preview: intro, time: 'now', unread: 0, history: [{ from: 'me', text: intro, time: 'now' }] };
        S.threads.unshift(th);
      } else {
        th.history.push({ from: 'me', text: intro, time: 'now' });
        th.preview = intro;
        th.time = 'now';
      }
      persist();
      dlg.close();
      showToast('Interest sent & chat started with ' + p.author + '!');
      render();
    });
    dlg.showModal();
  }

  function openReviewModal(postId) {
    const dlg = document.getElementById('review-dialog');
    const body = document.getElementById('review-dialog-body');
    if (!dlg || !body) return;
    let rating = 5, method = 'bKash';
    const methods = ['bKash', 'Nagad', 'Bank', 'Cash', 'Free/Peer'];
    body.innerHTML = `
      <div class="field-lbl">Your Rating</div>
      <div id="rev-stars" style="display:flex;gap:6px;margin-bottom:14px">
        ${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-rstar="${n}" style="background:none;border:0;font-size:28px;cursor:pointer;color:var(--gold)">★</button>`).join('')}
      </div>
      <div class="field-lbl">Payment Method Used</div>
      <div class="chip-row" style="margin-bottom:12px" id="rev-methods">
        ${methods.map((m) => `<button type="button" class="chip ${m === method ? 'active-gold' : ''}" data-rmeth="${m}">${m}</button>`).join('')}
      </div>
      <textarea class="inp" id="rev-text" placeholder="Share honest feedback to help SAU peers…" style="margin-bottom:12px"></textarea>
      <button type="button" class="btn btn-primary btn-block" id="rev-submit">Submit Review</button>`;

    const paintStars = () => body.querySelectorAll('[data-rstar]').forEach((b) => {
      b.style.color = Number(b.dataset.rstar) <= rating ? 'var(--gold)' : 'var(--border-strong)';
    });
    body.querySelectorAll('[data-rstar]').forEach((b) => b.addEventListener('click', () => { rating = Number(b.dataset.rstar); paintStars(); }));
    body.querySelectorAll('[data-rmeth]').forEach((b) => b.addEventListener('click', () => {
      method = b.dataset.rmeth;
      body.querySelectorAll('[data-rmeth]').forEach((x) => x.classList.toggle('active-gold', x.dataset.rmeth === method));
    }));
    document.getElementById('rev-submit')?.addEventListener('click', () => {
      const text = (document.getElementById('rev-text')?.value || '').trim();
      if (!text) { showToast('Write a brief review first'); return; }
      S.reviews.unshift({
        id: Date.now(), postId,
        from: S.user ? S.user.name : 'You',
        avatar: initials(S.user ? S.user.name : 'YO'),
        rating, text, payMethod: method, date: 'just now'
      });
      persist();
      dlg.close();
      showToast('Review published!');
      render();
    });
    dlg.showModal();
  }

  /* ── EVENT BINDING ── */
  function bindViewEvents() {
    // Login events
    document.querySelectorAll('[data-login-role]').forEach((b) => {
      b.addEventListener('click', () => { UI.loginRole = b.dataset.loginRole; render(); });
    });
    document.getElementById('login-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      S.user = {
        name: (document.getElementById('lg-name').value || '').trim() || 'Himel',
        dept: (document.getElementById('lg-dept').value || '').trim() || 'Genetics & Plant Breeding',
        id: (document.getElementById('lg-id').value || '').trim(),
        phone: (document.getElementById('lg-phone').value || '').trim(),
        email: (document.getElementById('lg-email').value || '').trim(),
        role: UI.loginRole
      };
      persist();
      showToast('Welcome to CampusAssist, ' + S.user.name + '!');
      render();
    });
    document.getElementById('lg-demo')?.addEventListener('click', () => {
      S.user = { name: 'Md. Habib Hasan Himel', dept: 'Genetics & Plant Breeding', id: '19-09511', phone: '01700-000000', email: 'hh.himel.m@gmail.com', role: 'student' };
      persist();
      showToast('Entered demo campus profile!');
      render();
    });

    // Navigation
    document.querySelectorAll('[data-nav]').forEach((b) => {
      b.addEventListener('click', () => {
        UI.screen = b.dataset.nav;
        if (UI.screen !== 'feed') UI.selectedPostId = null;
        window.scrollTo(0, 0);
        render();
      });
    });

    // Feed search & filters
    const searchInp = document.getElementById('feed-search');
    if (searchInp) {
      searchInp.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        UI.search = e.target.value;
        render();
        const again = document.getElementById('feed-search');
        if (again) { again.focus(); again.setSelectionRange(pos, pos); }
      });
    }
    document.getElementById('feed-sort')?.addEventListener('change', (e) => { UI.sort = e.target.value; render(); });
    document.getElementById('btn-saved-toggle')?.addEventListener('click', () => { UI.savedOnly = !UI.savedOnly; render(); });
    document.querySelectorAll('[data-f-type]').forEach((b) => b.addEventListener('click', () => { UI.typeF = b.dataset.fType; render(); }));
    document.querySelectorAll('[data-f-pay]').forEach((b) => b.addEventListener('click', () => { UI.payF = b.dataset.fPay; render(); }));
    document.querySelectorAll('[data-f-cat]').forEach((b) => b.addEventListener('click', () => { UI.cat = b.dataset.fCat; render(); }));

    // Post Cards & Detail Actions
    document.querySelectorAll('[data-open-post]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('button, a, select')) return;
        UI.screen = 'feed';
        UI.selectedPostId = Number(el.dataset.openPost);
        window.scrollTo(0, 0);
        render();
      });
    });
    document.getElementById('btn-back-feed')?.addEventListener('click', () => { UI.selectedPostId = null; render(); });
    document.querySelectorAll('[data-apply-post]').forEach((b) => {
      b.addEventListener('click', (e) => { e.stopPropagation(); openApplyModal(Number(b.dataset.applyPost)); });
    });
    document.querySelectorAll('[data-bookmark]').forEach((b) => {
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = Number(b.dataset.bookmark);
        if (S.bookmarks.includes(id)) { S.bookmarks = S.bookmarks.filter((x) => x !== id); showToast('Removed from saved'); }
        else { S.bookmarks.push(id); showToast('Saved post ★'); }
        persist();
        render();
      });
    });
    document.querySelectorAll('[data-share-post]').forEach((b) => {
      b.addEventListener('click', () => {
        const p = S.posts.find((x) => x.id === Number(b.dataset.sharePost));
        if (!p) return;
        const shareUrl = window.location.origin + window.location.pathname + '#post=' + p.id;
        const shareText = `${p.title} (${p.payType === 'free' ? 'FREE' : '৳' + p.pay}) — ${p.author}, SAU CampusAssist`;
        if (navigator.share) navigator.share({ title: p.title, text: shareText, url: shareUrl }).catch(() => {});
        else copyText(`${shareText}\n${shareUrl}`, 'Post link copied — share in SAU group!');
      });
    });
    document.querySelectorAll('[data-start-chat]').forEach((b) => {
      b.addEventListener('click', () => {
        const p = S.posts.find((x) => x.id === Number(b.dataset.startChat));
        if (!p) return;
        let th = S.threads.find((t) => t.from === p.author);
        if (!th) {
          th = { id: Date.now(), from: p.author, avatar: p.avatar, phone: p.phone, preview: 'Started conversation about ' + p.title, time: 'now', unread: 0, history: [{ from: 'them', text: `Hi! Feel free to ask about "${p.title}".`, time: 'now' }] };
          S.threads.unshift(th);
          persist();
        }
        UI.screen = 'messages';
        UI.activeThreadId = th.id;
        render();
      });
    });
    document.querySelectorAll('[data-delete-post]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!confirm('Delete this post?')) return;
        const id = Number(b.dataset.deletePost);
        S.posts = S.posts.filter((x) => x.id !== id);
        if (UI.selectedPostId === id) UI.selectedPostId = null;
        persist();
        showToast('Post deleted');
        render();
      });
    });
    document.querySelectorAll('[data-open-review]').forEach((b) => {
      b.addEventListener('click', () => openReviewModal(Number(b.dataset.openReview)));
    });

    // Post Create
    document.querySelectorAll('[data-post-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        const pr = POST_PRESETS[Number(b.dataset.postPreset)];
        if (!pr) return;
        UI.postForm = { type: pr.type, title: pr.title, category: pr.category, payType: pr.payType, pay: String(pr.pay || ''), duration: pr.duration, desc: pr.desc, tags: pr.tags, urgent: false };
        showToast('Preset filled — edit and publish!');
        render();
      });
    });
    document.querySelectorAll('[data-pf-type]').forEach((b) => b.addEventListener('click', () => { syncPostDraft(); UI.postForm.type = b.dataset.pfType; render(); }));
    document.querySelectorAll('[data-pf-paytype]').forEach((b) => b.addEventListener('click', () => { syncPostDraft(); UI.postForm.payType = b.dataset.pfPaytype; render(); }));
    function syncPostDraft() {
      const gv = (id) => (document.getElementById(id) || {}).value;
      if (document.getElementById('pf-title')) {
        UI.postForm.title = gv('pf-title') || '';
        UI.postForm.category = gv('pf-cat') || 'Data/Analysis';
        UI.postForm.duration = gv('pf-dur') || '';
        if (document.getElementById('pf-pay')) UI.postForm.pay = gv('pf-pay') || '';
        UI.postForm.tags = gv('pf-tags') || '';
        UI.postForm.desc = gv('pf-desc') || '';
        UI.postForm.urgent = !!document.getElementById('pf-urgent')?.checked;
      }
    }
    document.getElementById('create-post-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      syncPostDraft();
      if (!UI.postForm.title.trim()) { showToast('Add a post title'); return; }
      const newPost = {
        id: Date.now(),
        author: S.user.name,
        dept: S.user.dept,
        avatar: initials(S.user.name),
        type: UI.postForm.type,
        category: UI.postForm.category,
        title: UI.postForm.title.trim(),
        desc: UI.postForm.desc.trim() || 'Reach out via CampusAssist for details.',
        pay: UI.postForm.payType === 'free' ? 0 : (parseInt(UI.postForm.pay, 10) || 0),
        payType: UI.postForm.payType,
        duration: UI.postForm.duration.trim() || 'Flexible',
        tags: UI.postForm.tags.split(',').map((t) => t.trim()).filter(Boolean),
        posted: 'just now',
        ts: Date.now(),
        applicants: 0,
        contact: S.user.email || '—',
        phone: S.user.phone || '—',
        urgent: UI.postForm.urgent,
        rating: 0,
        reviews: 0
      };
      S.posts.unshift(newPost);
      UI.postForm = { type: 'request', title: '', category: 'Data/Analysis', payType: 'paid', pay: '', duration: '', desc: '', tags: '', urgent: false };
      persist();
      UI.screen = 'feed';
      UI.selectedPostId = newPost.id;
      showToast('Post published live!');
      render();
    });

    // Messages
    document.querySelectorAll('[data-open-thread]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = Number(el.dataset.openThread);
        UI.activeThreadId = id;
        S.threads = S.threads.map((t) => (t.id === id ? { ...t, unread: 0 } : t));
        persist();
        render();
        const h = document.getElementById('msg-history');
        if (h) h.scrollTop = h.scrollHeight;
      });
    });
    document.getElementById('btn-close-thread')?.addEventListener('click', () => { UI.activeThreadId = null; render(); });
    document.getElementById('msg-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('msg-input');
      const txt = (inp?.value || '').trim();
      if (!txt || !UI.activeThreadId) return;
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      S.threads = S.threads.map((t) => (t.id === UI.activeThreadId
        ? { ...t, preview: txt, time: now, unread: 0, history: [...(t.history || []), { from: 'me', text: txt, time: now }] }
        : t));
      persist();
      render();
      const h = document.getElementById('msg-history');
      if (h) h.scrollTop = h.scrollHeight;
      document.getElementById('msg-input')?.focus();
    });

    // Schedule
    document.querySelectorAll('[data-slot]').forEach((cell) => {
      const toggle = () => {
        const k = cell.dataset.slot;
        S.avail[k] = !S.avail[k];
        persist();
        render();
      };
      cell.addEventListener('click', toggle);
      cell.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });
    document.getElementById('btn-clear-sched')?.addEventListener('click', () => { S.avail = {}; persist(); showToast('Schedule cleared'); render(); });
    document.getElementById('btn-copy-sched')?.addEventListener('click', () => {
      const open = Object.keys(S.avail).filter((k) => S.avail[k]);
      copyText(open.length ? `Available on CampusAssist (${S.user.name}): ${open.join(', ')}` : 'No open slots set.', 'Availability copied!');
    });

    // Profile / Me
    document.getElementById('btn-toggle-edit-profile')?.addEventListener('click', () => { UI.editProfile = !UI.editProfile; render(); });
    document.getElementById('edit-profile-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      S.user = {
        ...S.user,
        name: document.getElementById('ep-name').value.trim() || S.user.name,
        dept: document.getElementById('ep-dept').value.trim() || S.user.dept,
        id: document.getElementById('ep-id').value.trim(),
        phone: document.getElementById('ep-phone').value.trim(),
        email: document.getElementById('ep-email').value.trim()
      };
      UI.editProfile = false;
      persist();
      showToast('Profile saved!');
      render();
    });
    document.getElementById('add-skill-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (document.getElementById('new-skill-inp').value || '').trim();
      if (!val) return;
      if (!S.skills.includes(val)) S.skills.push(val);
      persist();
      render();
    });
    document.querySelectorAll('[data-rm-skill]').forEach((b) => {
      b.addEventListener('click', () => { S.skills.splice(Number(b.dataset.rmSkill), 1); persist(); render(); });
    });
    document.querySelectorAll('[data-app-status]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const idx = Number(sel.dataset.appStatus);
        if (S.myApps[idx]) { S.myApps[idx].status = sel.value; persist(); showToast('Status updated: ' + sel.value); render(); }
      });
    });
    document.getElementById('btn-toggle-edit-pay')?.addEventListener('click', () => { UI.editPayments = !UI.editPayments; render(); });
    document.getElementById('edit-pay-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      S.payments = {
        ...S.payments,
        bkash: document.getElementById('pm-bkash').value.trim(),
        nagad: document.getElementById('pm-nagad').value.trim(),
        bank: document.getElementById('pm-bank').value.trim()
      };
      UI.editPayments = false;
      persist();
      showToast('Payment info saved!');
      render();
    });
    document.querySelectorAll('[data-copy-val]').forEach((b) => {
      b.addEventListener('click', () => copyText(b.dataset.copyVal, 'Copied: ' + b.dataset.copyVal));
    });
    document.getElementById('btn-export-backup')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'campusassist_backup.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      showToast('Backup downloaded!');
    });
    document.getElementById('inp-import-backup')?.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          S = Object.assign(defaultData(), JSON.parse(r.result));
          persist();
          showToast('Backup restored!');
          render();
        } catch (_) { showToast('Invalid backup JSON'); }
      };
      r.readAsText(f);
      e.target.value = '';
    });
    document.getElementById('btn-signout')?.addEventListener('click', () => {
      if (!confirm('Sign out of this profile? (Your posts & data stay saved if you sign back in.)')) return;
      S.user = null;
      persist();
      render();
    });
  }

  /* Deep link support (#post=1 or ?tab=feed|post|messages|schedule) */
  function handleDeepLinks() {
    const hashM = (window.location.hash || '').match(/#post=(\d+)/);
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    if (hashM) {
      UI.screen = 'feed';
      UI.selectedPostId = Number(hashM[1]);
    } else if (tab && ['home', 'feed', 'post', 'messages', 'schedule', 'me'].includes(tab)) {
      UI.screen = tab;
    }
    if (tab || params.has('source')) {
      try { history.replaceState(null, '', window.location.pathname + window.location.hash); } catch (_) {}
    }
  }

  window.importCampusBackupObj = (obj) => {
    S = Object.assign(defaultData(), obj);
    persist();
    render();
  };

  /* Close buttons for static modals */
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('apply-close')?.addEventListener('click', () => document.getElementById('apply-dialog')?.close());
    document.getElementById('review-close')?.addEventListener('click', () => document.getElementById('review-dialog')?.close());
    ['apply-dialog', 'review-dialog'].forEach((id) => {
      const d = document.getElementById(id);
      d?.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    });
    handleDeepLinks();
    render();
  });
})();
