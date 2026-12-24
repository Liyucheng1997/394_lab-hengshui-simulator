/* 衡水模拟器 · 界面：HUD、提示、各类弹窗 */
window.HS = window.HS || {};
HS.UI = (function () {
  'use strict';
  const D = HS.D, G = HS.G;
  const $ = s => document.querySelector(s);
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const hhmm = m => { m = ((Math.floor(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  const sfx = n => HS.Audio && HS.Audio.sfx(n);
  const LOC = { gate: '校门', dorm: '宿舍', field: '操场', classroom: '教室', canteen: '食堂', corridor: '走廊', office: '办公室', exam: '考场', home: '家', shop: '超市', clinic: '医务室', black: '' };
  const WEATHER = { clear: '晴', cloudy: '多云', rain: '雨', snow: '雪', smog: '雾霾' };
  const CLASSNAME = { elite: '清北班', exp: '实验班', std: '普通班' };

  const ui = { busy: false, sceneLoc: null };

  // ───────────────────────── 提示框 ─────────────────────────
  const tip = $('#tooltip');
  let tipFn = null;
  function bindTip(node, fn) { node.addEventListener('mouseenter', () => { tipFn = fn; showTip(); }); node.addEventListener('mouseleave', () => { tipFn = null; tip.classList.add('hidden'); }); }
  function showTip() { if (!tipFn) return; tip.innerHTML = tipFn(); tip.classList.remove('hidden'); }
  document.addEventListener('mousemove', e => {
    if (tip.classList.contains('hidden')) return;
    const root = $('#game-root').getBoundingClientRect();
    const k = root.width / 1600;
    let x = (e.clientX - root.left) / k + 16, y = (e.clientY - root.top) / k + 16;
    if (x + 330 > 1600) x -= 350;
    if (y + tip.offsetHeight > 890) y -= tip.offsetHeight + 30;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  });

  // ───────────────────────── 像素头像 ─────────────────────────
  function mkr(seed) { let a = seed | 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function portrait(seed, o) {
    o = o || {};
    const c = document.createElement('canvas'); c.width = 16; c.height = 16;
    const x = c.getContext('2d');
    const r = mkr(seed * 9973 + 7);
    const px = (X, Y, w, h, col) => { x.fillStyle = col; x.fillRect(X, Y, w, h); };
    px(0, 0, 16, 16, o.bg || ['#2a3a5e', '#3a2e4e', '#2e4a48', '#4a3a2e'][Math.floor(r() * 4)]);
    const skin = ['#f1cba8', '#e9bb92', '#dba77d'][Math.floor(r() * 3)];
    const hair = o.hair || ['#16151a', '#1f1a17', '#2a211c'][Math.floor(r() * 3)];
    const shade = 'rgba(0,0,0,.18)';
    // 身体（校服）
    if (o.adult) { px(2, 13, 12, 3, o.coat || '#3b3f4a'); px(7, 13, 2, 3, '#ddd'); }
    else { px(2, 13, 12, 3, '#2f5fa8'); px(5, 13, 6, 1, '#f2f2f2'); px(7, 13, 2, 3, '#f2f2f2'); }
    px(6, 12, 4, 1, skin);
    // 脸
    px(4, 4, 8, 8, skin); px(4, 11, 8, 1, shade);
    // 头发
    const f = o.g === 'f';
    px(4, 2, 8, 3, hair); px(3, 3, 1, 4, hair); px(12, 3, 1, 4, hair);
    if (f) { px(3, 4, 1, 8, hair); px(12, 4, 1, 8, hair); if (r() < 0.5) { px(4, 4, 3, 1, hair); } else { px(12, 6, 2, 5, hair); } }
    else { const fr = Math.floor(r() * 3); px(4, 4, 2 + fr, 1, hair); if (o.adult && o.bald) { px(5, 2, 6, 2, skin); } }
    // 眼睛、嘴
    px(6, 7, 1, 1, '#1a1a22'); px(9, 7, 1, 1, '#1a1a22');
    if (o.glasses || r() < 0.25) { x.fillStyle = '#111'; x.fillRect(5, 6, 3, 1); x.fillRect(8, 6, 3, 1); x.fillRect(5, 8, 3, 1); x.fillRect(8, 8, 3, 1); x.fillRect(5, 6, 1, 3); x.fillRect(10, 6, 1, 3); }
    px(7, 9, 2, 1, o.smile ? '#a0524a' : '#b8786a');
    px(5, 8, 1, 1, 'rgba(220,120,110,.35)'); px(10, 8, 1, 1, 'rgba(220,120,110,.35)');
    return c;
  }

  // ───────────────────────── HUD ─────────────────────────
  const STATS = [
    { k: 'energy', n: '精力', col: v => v < 25 ? '#e2574a' : v < 50 ? '#e8c48a' : '#79c46f', tip: '每做一件事都在消耗。睡眠、午休、吃饭、课间趴一会儿能恢复。<br>精力越低，专注越差。' },
    { k: 'mood', n: '心情', col: v => v < 25 ? '#e2574a' : v < 45 ? '#e8c48a' : '#5b8fd9', tip: '心情好时学得进去。朋友、自由时间、好成绩能让心情变好。' },
    { k: 'stress', n: '压力', col: v => v > 80 ? '#e2574a' : v > 60 ? '#e8c48a' : '#9b7bd4', inv: true, tip: '适度的压力（40–55）让人更专注；超过就开始失眠、走神、胃疼。<br>压力长期过高且心情跌到谷底，会撑不住。' },
    { k: 'health', n: '健康', col: v => v < 40 ? '#e2574a' : v < 60 ? '#e8c48a' : '#4fb3bf', tip: '欠觉、冬天、吃不饱都会损害健康。健康低于 50 容易生病。' },
  ];
  let statNodes = null, subjNodes = {}, miniNodes = null;
  function buildSide() {
    const sb = $('#stat-bars'); sb.innerHTML = '';
    statNodes = {};
    STATS.forEach(S => {
      const n = el('div', 'sb', `<div class="sb-top"><span>${S.n}</span><b>0</b></div><div class="sb-bar"><div class="sb-fill"></div></div>`);
      bindTip(n, () => `<b>${S.n}</b>　${Math.round(G.st.stats[S.k])}/100<br>${S.tip}`);
      sb.appendChild(n); statNodes[S.k] = n;
    });
    const fr = $('#focus-row');
    fr.innerHTML = `<span>专注</span><span class="fv">0%</span><span class="fdebt">睡眠债 <b>0</b>h</span>`;
    bindTip(fr, focusTip);
    const sl = $('#subj-list'); sl.innerHTML = ''; subjNodes = {};
    D.SUBJ_KEYS.forEach(k => {
      const n = el('div', 'sj', `<span class="sj-name">${D.SUBJ[k].name}</span><div class="sj-bars"><div class="sj-bar m"><i></i></div><div class="sj-bar p"><i></i></div></div><span class="sj-v">0</span>`);
      bindTip(n, () => subjTip(k));
      sl.appendChild(n); subjNodes[k] = n;
    });
    const mr = $('#mini-row'); mr.innerHTML = '';
    miniNodes = {};
    [['money', '饭卡', () => `<b>饭卡余额</b><br>早饭约 ¥3，午饭 ¥7，晚饭 ¥6。<br>每次大休回家，爸妈给 ¥${G.st.allowance}。没钱了就打亲情电话。`],
      ['disc', '量化扣分', () => discTip()],
      ['mq', '错题本', () => `<b>错题本质量 ${Math.round(G.st.mistakeQ)}/100</b><br>考试时提供额外加成（最多 +2.5 有效分）。<br>整理错题能大幅提高各科记忆稳定度、减缓遗忘。`]].forEach(([k, n, t]) => {
      const m = el('div', 'mini', `<small>${n}</small><b>0</b>`); bindTip(m, t); mr.appendChild(m); miniNodes[k] = m;
    });
  }
  function focusTip() {
    const p = G.focusParts();
    let h = `<b>专注 ${Math.round(p.total * 100)}%</b><br>听课、刷题、背书的效率都乘以专注。<br><br>`;
    p.parts.forEach(([n, v]) => { h += `<div class="tt-row"><span>${n}</span><span class="${v >= 0 ? 'pos' : 'neg'}">${v >= 0 ? '+' : ''}${Math.round(v * 100)}%</span></div>`; });
    return h;
  }
  function subjTip(k) {
    const s = G.st.subj[k]; const T = D.TEACHERS[k];
    const en = G.enrolled().includes(k);
    let per = 0; if (G.st.timetable) G.st.timetable.forEach(d => (d || []).forEach(x => { if (x === k) per++; }));
    return `<b>${D.SUBJ[k].name}</b>　任课：${T.name}<br>${T.note}<br><br>
      <div class="tt-row"><span>掌握（知识点）</span><span>${s.m.toFixed(1)}</span></div>
      <div class="tt-row"><span>熟练（做题）</span><span>${s.p.toFixed(1)}</span></div>
      <div class="tt-row"><span>记忆稳定度</span><span>${s.stab.toFixed(0)}</span></div>
      <div class="tt-row"><span>每周课时</span><span>${per}</span></div>
      ${en ? '' : '<br><span class="neg">未选考：不再上课，也不再遗忘。</span>'}
      <br>综合 = 掌握×0.6 + 熟练×0.4。年级平均约 ${Math.round(G.cohortMu(G.st.day))}。`;
  }
  function discTip() {
    const d = G.st.disc;
    const last = d.log.slice(-5).reverse().map(x => `<div class="tt-row"><span>${esc(x.reason)}</span><span class="neg">−${x.pts}</span></div>`).join('');
    return `<b>量化考核</b><br>本周 −${d.week}　本学期 −${d.term}　累计 −${d.total}<br>本周扣满 3 分要写检讨；一学期扣满 9 分请家长。<br><br>${last || '暂无记录'}`;
  }

  let lastHud = 0;
  function renderHUD(force) {
    const now = performance.now();
    if (!force && now - lastHud < 200) return;
    lastHud = now;
    const st = G.st; if (!st) return;
    const dd = D.dateOf(st.day);
    const t = G.term();
    $('#hud-term').textContent = t ? `${t.name} · 第${G.weekOfTerm()}周 · ${G.phase().name}` : '假期';
    $('#hud-day').textContent = `${dd.y}年${dd.m}月${dd.d}日 ${D.WEEKDAY[dd.wd]}`;
    $('#hud-weather').textContent = WEATHER[st.weather] || '';
    $('#hud-count').textContent = G.daysToGaokao();
    $('#pc-name').textContent = st.player.name;
    const gnm = ['', '高一', '高二', '高三'][G.grade()];
    const track = st.track.first ? ` · ${D.SUBJ[st.track.first].short}${D.SUBJ[st.track.second[0]].short}${D.SUBJ[st.track.second[1]].short}` : '';
    $('#pc-class').textContent = `${gnm}(${st.classNo})班 · ${CLASSNAME[st.classType]}${track}`;
    const e = st.exams[st.exams.length - 1];
    if (e) {
      const d = e.prev ? e.prev - e.rank : 0;
      $('#pc-rank').innerHTML = `${e.rank}${d ? `<span class="arr ${d > 0 ? 'up' : 'dn'}">${d > 0 ? '▲' : '▼'}</span>` : ''}`;
    } else $('#pc-rank').textContent = '—';
    STATS.forEach(S => {
      const v = st.stats[S.k], n = statNodes[S.k];
      n.querySelector('b').textContent = Math.round(v);
      const f = n.querySelector('.sb-fill'); f.style.width = v + '%'; f.style.background = S.col(v);
      n.classList.toggle('warn', S.inv ? v > 85 : v < 15);
    });
    const fr = $('#focus-row');
    fr.querySelector('.fv').textContent = Math.round(G.focus() * 100) + '%';
    fr.querySelector('.fdebt b').textContent = st.stats.debt.toFixed(1);
    $('#phase-label').textContent = G.phase().name;
    const en = G.enrolled(); const wk = G.weakest();
    D.SUBJ_KEYS.forEach(k => {
      const n = subjNodes[k], s = st.subj[k];
      n.classList.toggle('off', !en.includes(k));
      n.classList.toggle('weak', k === wk);
      n.querySelector('.m i').style.width = s.m + '%';
      n.querySelector('.p i').style.width = s.p + '%';
      n.querySelector('.sj-v').textContent = Math.round(G.eff(k));
    });
    miniNodes.money.querySelector('b').textContent = '¥' + Math.round(st.money);
    miniNodes.money.classList.toggle('bad', st.money < 60);
    miniNodes.disc.querySelector('b').textContent = `−${st.disc.week}/${st.disc.term}`;
    miniNodes.disc.classList.toggle('bad', st.disc.week >= 2);
    miniNodes.mq.querySelector('b').textContent = Math.round(st.mistakeQ);
  }
  function setAvatar() {
    const a = $('#pc-avatar'); a.innerHTML = '';
    a.appendChild(portrait(G.st.seed, { g: G.st.player.gender, glasses: G.st.flags.glasses }));
  }

  // 时间轴
  let tlBuilt = null;
  function renderTimeline() {
    const st = G.st; const tl = $('#timeline');
    const slots = (st.slots || []).filter(s => s.kind !== 'sleep');
    const key = st.day + ':' + slots.length + ':' + (slots[0] && slots[0].start);
    if (tlBuilt !== key) {
      tlBuilt = key; tl.innerHTML = '';
      if (!slots.length) return;
      const a = slots[0].start, b = slots[slots.length - 1].end;
      slots.forEach((s, i) => {
        const w = (s.end - s.start) / (b - a) * 100;
        let lbl = s.kind === 'class' ? (s.subj && D.SUBJ[s.subj] ? D.SUBJ[s.subj].short : s.subj === 'pe' ? '体' : '自') : s.kind === 'break' ? '' : s.label.replace(/[一二三]$/, '').slice(0, 4);
        const k = s.kind === 'class' && s.subj === 'pe' ? 'pe' : s.kind;
        const n = el('div', 'tl-seg k-' + k, w > 2.2 ? esc(lbl) : '');
        n.style.width = w + '%';
        n.dataset.i = st.slots.indexOf(s);
        bindTip(n, () => `<b>${hhmm(s.start)}–${hhmm(s.end)}</b>　${esc(s.label)}`);
        tl.appendChild(n);
      });
      tl.appendChild(el('div', 'tl-cursor'));
    }
    if (!slots.length) return;
    const a = slots[0].start, b = slots[slots.length - 1].end;
    const cur = tl.querySelector('.tl-cursor');
    if (cur) cur.style.left = clamp((st.minute - a) / (b - a) * 100, 0, 100) + '%';
    tl.querySelectorAll('.tl-seg').forEach(n => { const i = +n.dataset.i; n.classList.toggle('past', i < st.slotIdx); n.classList.toggle('now', i === st.slotIdx); });
  }

  function setCaption(s) {
    const c = $('#scene-caption');
    if (!s) { c.innerHTML = ''; return; }
    c.innerHTML = `<span class="cap-time">${hhmm(s.start)}</span><span class="cap-label">${esc(s.label)}</span>${esc(s.caption || '')}`;
    c.classList.remove('cap-in'); void c.offsetWidth; c.classList.add('cap-in');
  }

  function addLog(e) {
    const lg = $('#log');
    const n = el('div', 'le ' + (e.cls || ''), `<span class="t">${hhmm(e.t)}</span>${esc(e.text)}`);
    lg.appendChild(n);
    while (lg.children.length > 8) lg.removeChild(lg.firstChild);
  }
  function rebuildLog() {
    const lg = $('#log'); lg.innerHTML = '';
    (G.st.log || []).slice(-8).forEach(addLog);
  }

  function dayCard() {
    const st = G.st, dd = D.dateOf(st.day);
    const n = $('#day-card');
    n.innerHTML = `<div class="dc-date">${dd.m}月${dd.d}日 · ${D.WEEKDAY[dd.wd]}</div><div class="dc-sub">${WEATHER[st.weather]} · 距高考 ${G.daysToGaokao()} 天</div><div class="dc-line"></div>`;
    n.classList.add('on');
    clearTimeout(dayCard._t);
    dayCard._t = setTimeout(() => n.classList.remove('on'), 1600);
  }
  function stamp(text) {
    const s = $('#stamp'); s.textContent = text || '扣 分';
    s.classList.remove('on'); void s.offsetWidth; s.classList.add('on');
  }

  // 成就吐司
  function toast(a) {
    sfx('achievement');
    const t = el('div', 'toast', `<div class="ti">${a.icon}</div><div><small>成就解锁</small><b>${esc(a.name)}</b><p>${esc(a.desc)}</p></div>`);
    $('#toasts').appendChild(t);
    setTimeout(() => t.remove(), 5200);
  }

  // ───────────────────────── 弹窗管理 ─────────────────────────
  let modalClose = null;
  function openModal(node, opt) {
    opt = opt || {};
    const layer = $('#modal-layer');
    layer.innerHTML = '';
    layer.appendChild(node);
    layer.classList.remove('hidden');
    ui.busy = true;
    modalClose = () => { layer.classList.add('hidden'); layer.innerHTML = ''; ui.busy = false; modalClose = null; ui.sceneLoc = null; ui.escClose = null; if (opt.onClose) opt.onClose(); };
    ui.escClose = opt.closable ? modalClose : null;
    if (opt.closable) layer.onclick = e => { if (e.target === layer) modalClose(); };
    else layer.onclick = null;
    return modalClose;
  }
  function closeModal() { if (modalClose) modalClose(); }
  function head(title, sub, closable) {
    const h = el('div', 'mhead', `<h3>${title}</h3><span class="sub">${sub || ''}</span>${closable ? '<button class="x">✕</button>' : ''}`);
    if (closable) h.querySelector('.x').onclick = () => { sfx('click'); closeModal(); };
    return h;
  }

  // ───────────────────────── 效果差异 ─────────────────────────
  function snap() {
    const s = G.st;
    const o = { e: s.stats.energy, mo: s.stats.mood, st: s.stats.stress, h: s.stats.health, d: s.stats.debt, mn: s.money, dc: s.disc.total, mq: s.mistakeQ, ph: s.items.phone };
    Object.keys(s.rel).forEach(k => o['r_' + k] = s.rel[k]);
    D.SUBJ_KEYS.forEach(k => o['s_' + k] = G.eff(k));
    return o;
  }
  function relName(k) { if (k === 'teacher') return '班主任'; if (k === 'parents') return '父母'; return G.st.cast[k] ? G.st.cast[k].name : k; }
  function diff(a, b) {
    const out = [];
    const L = { e: ['精力', 1], mo: ['心情', 1], st: ['压力', -1], h: ['健康', 1], d: ['睡眠债', -1, 'h'], mn: ['饭卡', 1, '¥'], mq: ['错题本', 1] };
    Object.keys(L).forEach(k => {
      const dv = b[k] - a[k]; if (Math.abs(dv) < 0.5) return;
      const [n, sign, unit] = L[k];
      const good = dv * sign > 0;
      out.push({ t: `${n} ${dv > 0 ? '+' : '−'}${unit === '¥' ? '¥' : ''}${Math.abs(dv) >= 10 || unit === '¥' ? Math.round(Math.abs(dv)) : Math.abs(dv).toFixed(unit === 'h' ? 1 : 0)}${unit === 'h' ? 'h' : ''}`, c: good ? 'pos' : 'neg' });
    });
    if (b.dc > a.dc) out.push({ t: `量化扣分 −${b.dc - a.dc}`, c: 'neg' });
    if (b.ph !== a.ph) out.push({ t: b.ph ? '获得：手机' : '失去：手机', c: b.ph ? 'neu' : 'neg' });
    Object.keys(a).filter(k => k.startsWith('r_')).forEach(k => {
      const dv = b[k] - a[k]; if (Math.abs(dv) < 1) return;
      out.push({ t: `${relName(k.slice(2))} ${dv > 0 ? '♥+' : '♥−'}${Math.round(Math.abs(dv))}`, c: dv > 0 ? 'pos' : 'neg' });
    });
    D.SUBJ_KEYS.forEach(k => {
      const dv = b['s_' + k] - a['s_' + k]; if (Math.abs(dv) < 0.25) return;
      out.push({ t: `${D.SUBJ[k].name} ${dv > 0 ? '+' : '−'}${Math.abs(dv).toFixed(1)}`, c: dv > 0 ? 'pos' : 'neg' });
    });
    return out;
  }
  function chipsNode(list) {
    const c = el('div', 'chips');
    list.forEach((x, i) => { const n = el('span', 'chip ' + x.c, esc(x.t)); n.style.animationDelay = (i * 0.05) + 's'; c.appendChild(n); });
    return c;
  }
  function fillName(t) { return String(t).replace(/\{name\}/g, G.st.player.name); }

  // ───────────────────────── 事件卡 ─────────────────────────
  function showEvent(ev, done) {
    const g = G.api;
    const title = typeof ev.title === 'function' ? ev.title(g) : ev.title;
    const text = fillName(typeof ev.text === 'function' ? ev.text(g) : ev.text);
    ui.sceneLoc = ev.loc || null;
    sfx('page');
    const p = el('div', 'modal paper');
    const dd = D.dateOf(G.st.day);
    p.appendChild(el('div', 'ev-meta', `<span class="pix">${dd.m}/${dd.d} ${hhmm(G.st.minute)}</span><span>${LOC[ev.loc] || ''}</span>`));
    p.appendChild(el('h2', '', esc(title)));
    const tx = el('div', 'ev-text', esc(text));
    p.appendChild(tx);
    const ch = el('div', 'choices');
    const avail = ev.choices.filter(c => !c.if || c.if(g));
    avail.forEach((c, i) => {
      const b = el('button', 'choice', `<span class="num">${i + 1}</span>${esc(fillName(c.t).replace(/同桌|他\/她/g, m => m === '同桌' ? G.st.cast.deskmate.name : G.api.ta('roommate')))}`);
      b.onclick = () => choose(c);
      ch.appendChild(b);
    });
    p.appendChild(ch);
    let chosen = false;
    function choose(c) {
      if (chosen) return; chosen = true;
      sfx('pen');
      const a = snap();
      let res = '';
      try { res = c.run(g) || ''; } catch (err) { console.error(err); }
      const b = snap();
      if (ev.special === 'xuanke') { closeModal(); showXuanke(done); return; }
      ch.remove();
      tx.textContent = fillName(res) || '……';
      tx.scrollTop = 0;
      const chips = diff(a, b);
      if (chips.length) p.appendChild(chipsNode(chips));
      const cont = el('div', 'cont', '<button>继续 ▸</button>');
      cont.querySelector('button').onclick = () => { sfx('click'); closeModal(); done && done(); };
      p.appendChild(cont);
      ui.keyHandler = k => { if (k === ' ' || k === 'Enter') cont.querySelector('button').click(); };
    }
    ui.keyHandler = k => { const i = parseInt(k, 10); if (i >= 1 && i <= avail.length) choose(avail[i - 1]); };
    openModal(p);
  }

  // ───────────────────────── 作息安排 ─────────────────────────
  function showRoutine() {
    sfx('page');
    const st = G.st;
    const R = Object.assign({}, st.routine);
    const m = el('div', 'modal dark-modal routine');
    m.appendChild(head('作息安排', '每天自动执行，随时可以调整', true));
    const grid = el('div', 'rt-grid');
    function render() {
      grid.innerHTML = '';
      Object.entries(D.ROUTINE).forEach(([key, cat]) => {
        const box = el('div', 'rt-cat', `<h4>${cat.label}<small>${cat.when}</small></h4>`);
        cat.opts.forEach(o => {
          const dis = o.needs && !st.items[o.needs];
          const b = el('button', 'rt-opt' + (R[key] === o.id ? ' on' : '') + (dis ? ' dis' : ''), `<b>${o.name}</b><p>${o.desc}</p>`);
          b.onclick = () => { sfx('click'); R[key] = o.id; render(); };
          box.appendChild(b);
          if (key === 'study' && o.id === 'target' && R.study === 'target') {
            const tg = el('div', 'rt-target');
            G.enrolled().forEach(k => { const t = el('button', R.target === k ? 'on' : '', D.SUBJ[k].name); t.onclick = () => { R.target = k; render(); }; tg.appendChild(t); });
            box.appendChild(tg);
          }
        });
        grid.appendChild(box);
      });
      const sleepH = { sleep: 7.5, flash30: 7, flash60: 6.5, talk: 7, phone: 6.4 }[R.night];
      sum.innerHTML = `<span>预计夜间睡眠<b>${sleepH}h</b></span><span>每日自主学习约<b>${Math.round(105 + (R.meal === 'sprint' ? 30 : 0) + (R.nap === 'study' ? 50 : 0) + (R.night === 'flash30' ? 30 : R.night === 'flash60' ? 60 : 0) + (R.brk === 'drill' ? 60 : 0))}min</b></span><span>违纪风险<b>${riskLvl(R)}</b></span>`;
    }
    const sum = el('div', 'rt-summary');
    m.appendChild(grid);
    const f = el('div', 'mfoot');
    f.appendChild(sum);
    sum.style.marginRight = 'auto';
    const ok = el('button', 'btn primary', '确定');
    ok.onclick = () => { sfx('stamp'); Object.assign(st.routine, R); G.save(); closeModal(); };
    f.appendChild(ok);
    m.appendChild(f);
    render();
    openModal(m, { closable: true });
  }
  function riskLvl(R) {
    let r = 0;
    if (R.run === 'slack') r += 1; if (R.read === 'doze') r += 1; if (R.cls === 'doze') r += 2; if (R.cls === 'own') r += 1;
    if (R.meal === 'friends') r += 0.5; if (R.nap === 'study') r += 1.5; if (R.news === 'work') r += 0.5; if (R.study === 'skiphw') r += 2;
    if (R.night === 'flash30' || R.night === 'talk') r += 1; if (R.night === 'flash60') r += 1.5; if (R.night === 'phone') r += 3;
    return r < 1 ? '低' : r < 3 ? '中' : r < 5 ? '高' : '极高';
  }

  // ───────────────────────── 成绩单 ─────────────────────────
  function showResult(rec, done) {
    sfx('page');
    const s = el('div', 'modal slip');
    const dd = D.dateOf(rec.day);
    const keys = Object.keys(rec.scores);
    s.innerHTML = `<div class="slip-head"><h3>${esc(rec.name)}</h3><div class="sub">衡水中学 · ${dd.y}.${dd.m}.${dd.d} · ${esc(G.st.player.name)} · ${['', '高一', '高二', '高三'][rec.grade]}(${G.st.classNo})班</div></div>`;
    const tb = el('table');
    tb.innerHTML = `<tr><th>科目</th><th>得分</th><th>满分</th><th>年级单科名次</th></tr>` +
      keys.map(k => `<tr><td class="nm">${D.SUBJ[k].name}</td><td data-v="${rec.scores[k]}">0</td><td>${D.SUBJ[k].full}</td><td>${rec.subjRank[k]}</td></tr>`).join('') +
      `<tr class="tot"><td class="nm">总分</td><td data-v="${rec.total}">0</td><td>${rec.full}</td><td></td></tr>`;
    s.appendChild(tb);
    const d = rec.prev ? rec.prev - rec.rank : 0;
    const rb = el('div', 'rankbox', `<div class="rk"><small>年级排名 / ${G.COHORT_N}</small><b data-v="${rec.rank}" class="rkv">—</b>${rec.prev ? `<span class="delta ${d >= 0 ? 'up' : 'dn'}">${d >= 0 ? '▲' : '▼'}${Math.abs(d)}</span>` : ''}</div><div class="rk"><small>班级排名</small><b>${rec.classRank}</b></div><div class="rk"><small>得分率</small><b>${Math.round(rec.total / rec.full * 100)}%</b></div>`);
    rb.style.opacity = 0;
    s.appendChild(rb);
    const nm = rec.named;
    const others = el('div', 'others', ['rival', 'deskmate', 'crush', 'roommate'].filter(w => !(w === 'roommate' && G.st.flags.zhLeft && rec.day > D.idxOf('2028-02-01'))).map(w => `<span>${G.st.cast[w].name} <b>#${nm[w].rank}</b></span>`).join(''));
    others.style.opacity = 0;
    s.appendChild(others);
    const com = el('div', 'comment', '');
    s.appendChild(com);
    const cont = el('div', 'cont', '<button>收起成绩条</button>');
    cont.style.visibility = 'hidden';
    s.appendChild(cont);
    openModal(s);
    // 数字滚动
    const cells = [...tb.querySelectorAll('td[data-v]')];
    let i = 0;
    function next() {
      if (i >= cells.length) { reveal(); return; }
      const c = cells[i++]; const v = +c.dataset.v; let cur = 0; const step = Math.max(1, Math.ceil(v / 14));
      const iv = setInterval(() => { cur = Math.min(v, cur + step); c.textContent = cur; sfx('tick'); if (cur >= v) { clearInterval(iv); setTimeout(next, 120); } }, 28);
    }
    function reveal() {
      sfx('reveal');
      rb.style.transition = 'opacity .6s'; rb.style.opacity = 1;
      const rv = rb.querySelector('.rkv'); rv.textContent = rec.rank;
      setTimeout(() => { others.style.transition = 'opacity .6s'; others.style.opacity = 1; }, 500);
      const r = reaction(rec);
      setTimeout(() => { com.textContent = r.comment; sfx(r.good ? 'good' : 'bad'); cont.style.visibility = 'visible'; }, 1100);
    }
    setTimeout(next, 400);
    cont.querySelector('button').onclick = () => { sfx('click'); closeModal(); done && done(); };
    ui.keyHandler = k => { if ((k === ' ' || k === 'Enter') && cont.style.visibility === 'visible') cont.querySelector('button').click(); };
  }
  function reaction(rec) {
    const g = G.api, st = G.st;
    const d = rec.prev ? rec.prev - rec.rank : 0;
    const rel = rec.rank / st.expect;
    let mood = 0, stress = 0, comment;
    if (rec.rank <= 10) { comment = '年级前十。别骄傲，下次还得在这儿。'; mood += 10; }
    else if (rec.prev && d > 120) { comment = `进步 ${d} 名！保持住这股劲。`; mood += 9; stress -= 4; }
    else if (rec.prev && d > 30) { comment = '有进步。错题再过一遍。'; mood += 5; stress -= 2; }
    else if (rec.prev && d < -150) { comment = '这次怎么回事？晚自习来办公室。'; mood -= 10; stress += 9; g.rel('teacher', -1); }
    else if (rec.prev && d < -40) { comment = '退步了。找找原因，别找借口。'; mood -= 5; stress += 5; }
    else if (!rec.prev) { comment = rel <= 1 ? '开了个好头。' : '第一次，知道自己在哪儿就行。'; }
    else { comment = '稳住。差距都在细节里。'; }
    if (rel <= 1) { mood += 3; } else if (rel > 2) { stress += 4; mood -= 3; }
    g.add('mood', mood); g.add('stress', stress);
    G.save();
    return { comment, good: mood >= 0 };
  }

  // ───────────────────────── 自由时间 / 回家 ─────────────────────────
  function showPicker(kind, n, titleTxt, subTxt, onDone, holiday) {
    sfx('page');
    const m = el('div', 'modal dark-modal picker');
    m.appendChild(head(titleTxt, subTxt));
    const grid = el('div', 'pk-grid');
    const sel = [];
    const acts = HS.ACTS[kind].filter(a => !a.cond || a.cond(G.api));
    function render() {
      grid.innerHTML = '';
      acts.forEach(a => {
        const desc = typeof a.desc === 'function' ? a.desc(G.api) : a.desc;
        const on = sel.includes(a.id);
        const b = el('button', 'pk' + (on ? ' on' : '') + (!on && sel.length >= n ? ' dis' : ''), `<span class="ic">${a.icon}</span><div><b>${a.name}</b><p>${esc(desc)}</p></div>`);
        b.onclick = () => { sfx('click'); if (on) sel.splice(sel.indexOf(a.id), 1); else if (sel.length < n) sel.push(a.id); render(); };
        grid.appendChild(b);
      });
      ok.disabled = sel.length !== n;
      note.textContent = `已选 ${sel.length} / ${n}`;
    }
    const f = el('div', 'mfoot');
    const note = el('span', 'note', '');
    const ok = el('button', 'btn primary', '就这么安排');
    f.appendChild(note); f.appendChild(ok);
    m.appendChild(grid); m.appendChild(f);
    ok.onclick = () => {
      sfx('pen');
      const a = snap();
      const res = onDone(sel.slice());
      const b = snap();
      grid.remove(); f.remove();
      const rs = el('div', 'results');
      (res || []).forEach(t => rs.appendChild(el('div', 'rs', esc(t))));
      m.appendChild(rs);
      const ch = diff(a, b); if (ch.length) m.appendChild(chipsNode(ch));
      const f2 = el('div', 'mfoot'); const c2 = el('button', 'btn primary', '继续');
      c2.onclick = () => { sfx('click'); closeModal(); };
      f2.appendChild(c2); m.appendChild(f2);
      ui.keyHandler = k => { if (k === ' ' || k === 'Enter') c2.click(); };
    };
    render();
    openModal(m);
  }
  function showFree(done) {
    ui.sceneLoc = 'corridor';
    showPicker('free', 2, '周日下午', '一周只有这半天。选两件事。', ids => { const r = G.resolveFree(ids); setTimeout(() => done && done(), 0); return r; });
  }
  function showHome(holiday, done) {
    ui.sceneLoc = 'home';
    HS.Audio && HS.Audio.ambient('home');
    const h = holiday ? D.HOLIDAYS.find(x => G.st.day >= x.s && x.e >= G.st.day) : null;
    showPicker('home', holiday ? 4 : 3, holiday ? (h ? h.name : '假期') : '大休', holiday ? '难得的几天假。选四件事。' : '一个月一次，一天半。选三件事。爸妈会给你下个月的生活费。', ids => { const r = G.resolveHome(ids, holiday); setTimeout(() => done && done(), 0); return r; });
  }
  function showVacation(done) {
    sfx('page');
    ui.sceneLoc = 'home';
    const v = D.VACATIONS.find(x => x.after === G.st.termId) || { name: '假期', weeks: 2, note: '' };
    const m = el('div', 'modal dark-modal picker');
    m.appendChild(head(v.name, `共 ${v.weeks} 周 · ${v.note}`));
    const grid = el('div', 'pk-grid');
    const plan = {}; HS.ACTS.vac.forEach(a => plan[a.id] = 0);
    const used = () => Object.values(plan).reduce((a, b) => a + b, 0);
    function render() {
      grid.innerHTML = '';
      HS.ACTS.vac.forEach(a => {
        const b = el('div', 'pk' + (plan[a.id] ? ' on' : ''), `<span class="ic">${a.icon}</span><div><b>${a.name}</b><p>${esc(a.desc)}</p></div><div class="wk"><button data-d="-1">−</button><span>${plan[a.id]}</span><button data-d="1">+</button></div>`);
        b.querySelectorAll('button').forEach(x => x.onclick = () => {
          const dlt = +x.dataset.d; const nv = plan[a.id] + dlt;
          if (nv < 0 || (dlt > 0 && used() >= v.weeks) || (a.max && nv > a.max)) return;
          sfx('click'); plan[a.id] = nv; render();
        });
        grid.appendChild(b);
      });
      note.textContent = `已安排 ${used()} / ${v.weeks} 周`;
      ok.disabled = used() !== v.weeks;
    }
    const f = el('div', 'mfoot'); const note = el('span', 'note'); const ok = el('button', 'btn primary', '假期结束，返校');
    f.appendChild(note); f.appendChild(ok);
    m.appendChild(grid); m.appendChild(f);
    ok.onclick = () => {
      sfx('pen');
      const a = snap();
      const res = G.resolveVacation(plan);
      const b = snap();
      grid.remove(); f.remove();
      const rs = el('div', 'results'); res.forEach(t => rs.appendChild(el('div', 'rs', esc(t)))); m.appendChild(rs);
      const ch = diff(a, b); if (ch.length) m.appendChild(chipsNode(ch));
      const f2 = el('div', 'mfoot'); const c2 = el('button', 'btn primary', '返校');
      c2.onclick = () => { sfx('click'); closeModal(); done && done(); };
      f2.appendChild(c2); m.appendChild(f2);
    };
    render();
    openModal(m);
  }

  // ───────────────────────── 选科 ─────────────────────────
  function showXuanke(done) {
    sfx('page');
    const m = el('div', 'modal dark-modal xk');
    m.appendChild(head('选科', '河北新高考 · 3+1+2'));
    let first = G.eff('phy') >= G.eff('his') ? 'phy' : 'his';
    let second = [];
    const desc = {
      phy: '可报专业最广（理工医几乎全要求物理）。竞争者多，学霸扎堆。', his: '文科方向。法学、新闻、语言、经管文科专业。',
      chem: '与物理绑定的理工医专业大多要求化学。', bio: '医学、生命科学。背的不少，算的也不少。', pol: '时政、哲学、经济。背诵量大，适合记性好的人。', geo: '理科里的文科、文科里的理科。选的人多，赋分竞争激烈。',
    };
    const body = el('div', '');
    function render() {
      body.innerHTML = '';
      const r1 = el('div', 'xk-row', '<label>首选（二选一）</label>');
      const o1 = el('div', 'xk-opts two');
      ['phy', 'his'].forEach(k => { const b = el('button', 'xo' + (first === k ? ' on' : ''), `<b>${D.SUBJ[k].name}</b><span class="ev">${Math.round(G.eff(k))}</span><p>${desc[k]}</p>`); b.onclick = () => { sfx('click'); first = k; render(); }; o1.appendChild(b); });
      r1.appendChild(o1); body.appendChild(r1);
      const r2 = el('div', 'xk-row', '<label>再选（四选二）</label>');
      const o2 = el('div', 'xk-opts');
      D.SECOND.forEach(k => { const on = second.includes(k); const b = el('button', 'xo' + (on ? ' on' : ''), `<b>${D.SUBJ[k].name}</b><span class="ev">${Math.round(G.eff(k))}</span><p>${desc[k]}</p>`); b.onclick = () => { sfx('click'); if (on) second.splice(second.indexOf(k), 1); else { if (second.length >= 2) second.shift(); second.push(k); } render(); }; o2.appendChild(b); });
      r2.appendChild(o2); body.appendChild(r2);
      ok.disabled = second.length !== 2;
      note.textContent = '右上角数字是你目前该科的综合水平。再选科目高考按等级赋分。';
    }
    const f = el('div', 'mfoot'); const note = el('span', 'note'); const ok = el('button', 'btn primary', '交表');
    f.appendChild(note); f.appendChild(ok);
    m.appendChild(body); m.appendChild(f);
    ok.onclick = () => { sfx('stamp'); G.setTrack(first, second); closeModal(); done && done(); };
    render();
    openModal(m);
  }

  // ───────────────────────── 检讨书 ─────────────────────────
  function showCritique(done) {
    sfx('page');
    ui.sceneLoc = 'office';
    const C = HS.EVX.CRITIQUE;
    const wrap = el('div', 'modal crit');
    const paper = el('div', 'crit-paper', `<h4>检讨书</h4><div>${C.opening[0]}</div>`);
    const opts = el('div', 'crit-opts dark-modal');
    wrap.appendChild(paper); wrap.appendChild(opts);
    let step = 0, score = 0;
    const reasons = G.st.disc.log.filter(x => x.d >= G.st.day - 7).map(x => x.reason);
    paper.appendChild(el('div', 'wl', `　　本周我因${esc([...new Set(reasons)].slice(0, 3).join('、') || '违纪')}被扣分。`));
    function render() {
      opts.innerHTML = '';
      opts.appendChild(head('写检讨', `本周扣分 −${G.st.disc.week}，老韩让你明早交检讨书`));
      if (step >= C.lines.length) {
        paper.appendChild(el('div', 'sig wl', `检讨人：${esc(G.st.player.name)}`));
        const res = G.applyCritique(score);
        opts.appendChild(el('div', 'results', `<div class="rs">${esc(res)}</div>`));
        const f = el('div', 'mfoot'); const b = el('button', 'btn primary', '交上去');
        b.onclick = () => { sfx('click'); closeModal(); done && done(); };
        f.appendChild(b); opts.appendChild(f);
        return;
      }
      opts.appendChild(el('h5', '', `第 ${step + 1} 段 · 选一句写下去`));
      C.lines[step].forEach(l => {
        const b = el('button', 'choice', esc(l.t));
        b.onclick = () => { sfx('pen'); score += l.sincere; paper.appendChild(el('div', 'wl', '　　' + esc(l.t))); step++; render(); };
        opts.appendChild(b);
      });
    }
    render();
    openModal(wrap);
  }

  // ───────────────────────── 学期开始 ─────────────────────────
  function showTerm(t, done) {
    const notes = {
      g1a: '一切都是新的。五点半的起床铃，两千人的跑操方阵，堆到下巴的书山。\n\n先熬过这一周的军训。\n\n——\n右下角「作息安排」（R）决定你每天怎么过；时间会自动流逝，空格暂停，1/2/3 调速。\n鼠标停在精力、专注、学科上，可以看到它们是怎么算出来的。',
      g1b: '寒假过得像一眨眼。\n\n这学期末要选科。物理还是历史？你还有一个学期来想清楚。',
      g2a: '高二。新的班级，新的科目组合。\n\n课程一下子少了三门，但每一门都更深了。',
      g2b: '高二下学期。新课将在这个学期全部结束。\n\n高三的影子，已经能看见了。',
      g3a: '高三。一轮复习从第一章开始，一页一页地过。\n\n跑操的口号换了。黑板右上角多了一个数字。',
      g3b: '最后一个学期。\n\n一模、二模、三模，然后是那三天。',
    };
    const m = el('div', 'modal paper');
    m.appendChild(el('div', 'ev-meta', `<span class="pix">${t.start}</span><span>新学期</span>`));
    m.appendChild(el('h2', '', t.name));
    m.appendChild(el('div', 'ev-text', esc(notes[t.id] || '')));
    const cont = el('div', 'cont', '<button>开始 ▸</button>');
    cont.querySelector('button').onclick = () => { sfx('click'); closeModal(); done && done(); };
    m.appendChild(cont);
    ui.keyHandler = k => { if (k === ' ' || k === 'Enter') cont.querySelector('button').click(); };
    sfx('page');
    openModal(m);
  }

  // ───────────────────────── 成绩 ─────────────────────────
  function showGrades() {
    sfx('page');
    const st = G.st;
    const m = el('div', 'modal dark-modal wide');
    m.appendChild(head('成绩', `已参加 ${st.exams.length} 次大考 · 最好名次 ${st.peakRank < 9999 ? st.peakRank : '—'}`, true));
    const box = el('div', 'chart-box');
    m.appendChild(box);
    const ex = st.exams;
    if (ex.length < 1) box.innerHTML = '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--dim)">还没有大考成绩。</div>';
    else box.innerHTML = rankChart(ex);
    const scr = el('div', 'scroll'); scr.style.maxHeight = '300px';
    const keys = D.SUBJ_KEYS;
    let h = `<table class="ex-table"><tr><th>考试</th>${keys.map(k => `<th>${D.SUBJ[k].short}</th>`).join('')}<th>总分</th><th>年级</th><th>班级</th></tr>`;
    ex.slice().reverse().forEach(e => {
      h += `<tr><td class="nm">${esc(e.name)}</td>${keys.map(k => `<td>${e.scores[k] != null ? e.scores[k] : '<span style="color:var(--dim)">·</span>'}</td>`).join('')}<td>${e.total}/${e.full}</td><td style="color:var(--gold)">${e.rank}</td><td>${e.classRank}</td></tr>`;
    });
    h += '</table>';
    if (st.quizzes.length) {
      h += `<div style="margin-top:14px;font-size:13px;color:var(--dim);letter-spacing:.15em">最近的周测</div><table class="ex-table">`;
      st.quizzes.slice(-6).reverse().forEach(q => { const dd = D.dateOf(q.d); h += `<tr><td class="nm">${dd.m}/${dd.d}</td>${q.out.map(o => `<td class="nm">${D.SUBJ[o.k].name}</td><td>${o.score}/${D.SUBJ[o.k].full}</td><td style="color:var(--dim)">均 ${o.avg}</td>`).join('')}</tr>`; });
      h += '</table>';
    }
    scr.innerHTML = h;
    m.appendChild(scr);
    openModal(m, { closable: true });
  }
  function rankChart(ex) {
    const W = 1176, H = 328, L = 60, R = 20, T = 20, B = 40;
    const N = G.COHORT_N;
    const y = r => T + (Math.log(r) / Math.log(N)) * (H - T - B);
    const x = i => L + (ex.length === 1 ? (W - L - R) / 2 : i * (W - L - R) / (ex.length - 1));
    let s = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">`;
    [1, 10, 50, 100, 300, 600, 1000, 1600].forEach(r => { s += `<line x1="${L}" x2="${W - R}" y1="${y(r)}" y2="${y(r)}" stroke="rgba(255,255,255,.07)"/><text x="${L - 8}" y="${y(r) + 4}" fill="#858b9c" font-size="12" text-anchor="end" font-family="VT323">${r}</text>`; });
    const bands = [[1, 120, 'rgba(242,196,109,.06)', '清北班线'], [120, 600, 'rgba(91,143,217,.05)', '实验班线']];
    bands.forEach(([a, b, c, n]) => { s += `<rect x="${L}" y="${y(a)}" width="${W - L - R}" height="${y(b) - y(a)}" fill="${c}"/><text x="${W - R - 6}" y="${y(b) - 6}" fill="#858b9c" font-size="11" text-anchor="end">${n}</text>`; });
    const pts = ex.map((e, i) => `${x(i)},${y(e.rank)}`).join(' ');
    s += `<polyline points="${pts}" fill="none" stroke="#f2c46d" stroke-width="2.5" stroke-linejoin="round"/>`;
    ex.forEach((e, i) => {
      s += `<circle cx="${x(i)}" cy="${y(e.rank)}" r="4.5" fill="#0b101c" stroke="#f2c46d" stroke-width="2"/>`;
      if (ex.length <= 14 || i % 2 === 0 || i === ex.length - 1) s += `<text x="${x(i)}" y="${y(e.rank) - 10}" fill="#e9e3d3" font-size="14" text-anchor="middle" font-family="VT323">${e.rank}</text>`;
      s += `<text x="${x(i)}" y="${H - 14}" fill="#858b9c" font-size="11" text-anchor="middle">${esc(e.name.replace(/考试|高[一二三]/g, ''))}</text>`;
    });
    // 林知远
    const rv = ex.map((e, i) => `${x(i)},${y(e.named.rival.rank)}`).join(' ');
    s += `<polyline points="${rv}" fill="none" stroke="rgba(226,87,74,.5)" stroke-width="1.5" stroke-dasharray="4 4"/><text x="${W - R}" y="${y(ex[ex.length - 1].named.rival.rank) + 16}" fill="rgba(226,87,74,.8)" font-size="12" text-anchor="end">${G.st.cast.rival.name}</text>`;
    s += '</svg>';
    return s;
  }

  // ───────────────────────── 人物 ─────────────────────────
  function showPeople() {
    sfx('page');
    const st = G.st;
    const m = el('div', 'modal dark-modal wide');
    m.appendChild(head('人物', '关系会影响剧情和结局', true));
    const grid = el('div', 'people scroll');
    const who = ['deskmate', 'roommate', 'roommate2', 'crush', 'rival'];
    const P = [['teacher', { name: D.TEACHERS.math.name, role: '班主任 · 数学', note: D.TEACHERS.math.note, g: 'm' }, { adult: true, coat: '#3b3f4a', glasses: false }],
      ['parents', { name: '爸妈', role: D.ORIGINS.find(o => o.id === st.player.origin).home, note: D.ORIGINS.find(o => o.id === st.player.origin).parents, g: 'f' }, { adult: true, coat: '#6a4a3a' }]]
      .concat(who.map(w => [w, st.cast[w], {}]));
    P.forEach(([k, c, po], i) => {
      if (k === 'roommate' && st.flags.zhLeft) c = Object.assign({}, c, { role: c.role + ' · 已转学' });
      if (k === 'crush' && !st.flags.crushSeen) return;
      const v = st.rel[k] || 0;
      const lbl = v > 70 ? '无话不谈' : v > 45 ? '要好' : v > 20 ? '熟悉' : v > 0 ? '认识' : v > -20 ? '有点隔阂' : '关系很差';
      const n = el('div', 'person', `<div class="pv"></div><div style="flex:1"><h4>${esc(c.name)}<small>${esc(c.role)}</small></h4><p>${esc(c.note)}</p><div class="relbar"><i style="left:${v < 0 ? 50 + v / 2 : 50}%;width:${Math.abs(v) / 2}%;background:${v >= 0 ? 'var(--teal)' : 'var(--red2)'}"></i></div><div class="rel-lbl">${lbl}（${Math.round(v)}）</div></div>`);
      n.querySelector('.pv').appendChild(portrait(i * 131 + 17 + st.seed % 97, Object.assign({ g: c.g }, po)));
      grid.appendChild(n);
    });
    m.appendChild(grid);
    const tl = el('div', '', `<div style="margin-top:14px;font-size:13px;color:var(--dim);letter-spacing:.15em">任课老师</div><div style="display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:6px;font-size:14px;color:var(--ink2)">${G.enrolled().map(k => `<span>${D.SUBJ[k].name} · ${D.TEACHERS[k].name}</span>`).join('')}</div>`);
    m.appendChild(tl);
    openModal(m, { closable: true });
  }

  // ───────────────────────── 背包 ─────────────────────────
  function showBag() {
    sfx('page');
    const st = G.st;
    const m = el('div', 'modal dark-modal wide');
    m.appendChild(head('背包', `饭卡余额 ¥${Math.round(st.money)}`, true));
    const grid = el('div', 'bag');
    const IT = [
      ['notebook', '📓', '单词小本', '跑操集合时背。衡中人人一本。'],
      ['mistakebook', '📒', '错题本', `质量 ${Math.round(st.mistakeQ)}/100。整理错题提高记忆稳定度，考试有加成。`],
      ['flashlight', '🔦', '手电筒', '熄灯后学习用。宿管阿姨的手电比它亮。'],
      ['coffee', '☕', '速溶咖啡', '精力 +12，健康 −1。别多喝。', g => { g.add('energy', 12); g.add('health', -1); return '一股甜腻的苦味。心跳快了一点，眼睛睁开了。'; }],
      ['oil', '🟢', '风油精', '精力 +6。抹在太阳穴上，前后桌都闻得到。', g => { g.add('energy', 6); return '凉气冲上脑门。'; }],
      ['snack', '🍪', '零食', '精力 +4，心情 +3。', g => { g.add('energy', 4); g.add('mood', 3); return '饼干的碎屑掉在卷子上。'; }],
      ['phone', '📱', '手机', '违禁品。可以在作息"熄灯后"里选择偷玩。被抓到：停课、请家长。'],
    ];
    function render() {
      grid.innerHTML = '';
      IT.forEach(([k, ic, n, d, use]) => {
        const c = st.items[k] || 0;
        if (k === 'phone' && !c) return;
        const it = el('div', 'item' + (k === 'phone' ? ' danger' : ''), `<div class="ih"><span class="ii">${ic}</span><b>${n}</b><span class="cnt">${k === 'mistakebook' ? '' : '×' + c}</span></div><p>${d}</p>`);
        if (use && c > 0) {
          const b = el('button', '', '使用');
          b.onclick = () => { sfx('click'); st.items[k]--; const r = use(G.api); G.api.log(r, ''); render(); renderHUD(true); };
          it.appendChild(b);
        }
        grid.appendChild(it);
      });
    }
    render();
    m.appendChild(grid);
    openModal(m, { closable: true });
  }

  // ───────────────────────── 日记 / 回忆 ─────────────────────────
  function showDiary(tab) {
    sfx('page');
    const st = G.st;
    const m = el('div', 'modal dark-modal wide');
    m.appendChild(head('日记', `${st.diary.length} 篇日记 · ${st.memories.length} 段回忆`, true));
    const tabs = el('div', 'tabs');
    const body = el('div', '');
    const T = [['diary', '日记'], ['mem', '回忆'], ['disc', '扣分记录']];
    tab = tab || 'diary';
    function render() {
      tabs.innerHTML = '';
      T.forEach(([k, n]) => { const b = el('button', tab === k ? 'on' : '', n); b.onclick = () => { sfx('click'); tab = k; render(); }; tabs.appendChild(b); });
      body.innerHTML = '';
      if (tab === 'diary') {
        const book = el('div', 'diary-book');
        const list = st.diary.slice(-80).reverse();
        const half = Math.ceil(list.length / 2);
        [list.slice(0, half), list.slice(half)].forEach(part => {
          const pg = el('div', 'diary-page');
          part.forEach(x => { const dd = D.dateOf(x.d); pg.appendChild(el('div', '', `<span class="dd">${dd.m}.${dd.d}</span><span class="dl">${esc(x.text)}</span>`)); });
          if (!part.length) pg.appendChild(el('div', 'dl', '（空白）'));
          book.appendChild(pg);
        });
        body.appendChild(book);
      } else if (tab === 'mem') {
        const g = el('div', 'mem-grid scroll');
        if (!st.memories.length) g.appendChild(el('div', '', '<span style="color:var(--dim)">还没有值得记住的事。会有的。</span>'));
        st.memories.slice().reverse().forEach((x, i) => { const dd = D.dateOf(x.d); const p = el('div', 'polaroid', `<span class="pd">${dd.y}.${dd.m}.${dd.d}</span><h5>${esc(x.title)}</h5><p>${esc(x.text)}</p>`); p.style.setProperty('--r', ((i * 37) % 5 - 2) * 0.6 + 'deg'); g.appendChild(p); });
        body.appendChild(g);
      } else {
        const sc = el('div', 'scroll');
        if (!st.disc.log.length) sc.innerHTML = '<span style="color:var(--dim)">干干净净。</span>';
        else sc.innerHTML = `<table class="ex-table"><tr><th>日期</th><th>原因</th><th>扣分</th></tr>${st.disc.log.slice().reverse().map(x => { const dd = D.dateOf(x.d); return `<tr><td>${dd.y}.${dd.m}.${dd.d}</td><td class="nm">${esc(x.reason)}</td><td style="color:var(--red2)">−${x.pts}</td></tr>`; }).join('')}</table>`;
        body.appendChild(sc);
      }
    }
    m.appendChild(tabs); m.appendChild(body);
    render();
    openModal(m, { closable: true });
  }

  // ───────────────────────── 设置 / 成就 / 菜单 ─────────────────────────
  function loadSettings() { try { return Object.assign({ master: 0.8, music: 0.55, sfx: 0.8, ambient: 0.6, speed: 2 }, JSON.parse(localStorage.getItem('hs_settings') || '{}')); } catch (e) { return { master: 0.8, music: 0.55, sfx: 0.8, ambient: 0.6, speed: 2 }; } }
  function saveSettings(s) { try { localStorage.setItem('hs_settings', JSON.stringify(s)); } catch (e) { } }
  function showSettings(onClose) {
    sfx('page');
    const s = loadSettings();
    const m = el('div', 'modal dark-modal settings');
    m.appendChild(head('设置', '', true));
    [['master', '总音量'], ['music', '音乐'], ['sfx', '音效'], ['ambient', '环境声']].forEach(([k, n]) => {
      const r = el('div', 'set-row', `<label>${n}</label><input type="range" min="0" max="100" value="${Math.round(s[k] * 100)}"><span class="v">${Math.round(s[k] * 100)}</span>`);
      const inp = r.querySelector('input');
      inp.oninput = () => { s[k] = inp.value / 100; r.querySelector('.v').textContent = inp.value; HS.Audio && HS.Audio.setVolume({ [k]: s[k] }); saveSettings(s); };
      m.appendChild(r);
    });
    const fs = el('div', 'set-row', '<label>全屏</label>');
    const fb = el('button', 'btn', document.fullscreenElement ? '退出全屏' : '进入全屏');
    fb.onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); closeModal(); };
    fs.appendChild(fb); m.appendChild(fs);
    m.appendChild(el('div', 'mfoot', '<span class="note">快捷键：空格 暂停 · 1/2/3 速度 · S 跳过时段 · R 作息 · G 成绩 · P 人物 · B 背包 · J 日记</span>'));
    openModal(m, { closable: true, onClose });
  }
  function showAchievements(onClose) {
    sfx('page');
    let got = {}; try { got = JSON.parse(localStorage.getItem('hs_ach') || '{}'); } catch (e) { }
    const m = el('div', 'modal dark-modal wide');
    const n = D.ACH.filter(a => got[a.id]).length;
    m.appendChild(head('成就', `${n} / ${D.ACH.length}`, true));
    const g = el('div', 'ach-grid scroll');
    D.ACH.forEach(a => { g.appendChild(el('div', 'ach' + (got[a.id] ? '' : ' lock'), `<div class="ai">${got[a.id] ? a.icon : '🔒'}</div><div><b>${esc(a.name)}</b><p>${esc(a.desc)}</p></div>`)); });
    m.appendChild(g);
    openModal(m, { closable: true, onClose });
  }
  function showCredits(onClose) {
    const m = el('div', 'modal dark-modal credits');
    m.appendChild(head('关于', '', true));
    m.appendChild(el('div', '', `<p>《衡水模拟器》是一部关于高中三年的模拟游戏。作息、跑操、量化考核、调研考试、新高考选科与赋分等设定参考了公开报道中的衡水中学模式，数值与人物均为虚构。</p>
      <h4>玩法</h4><p>设定你的作息策略，时间会自动流逝。精力、心情、压力、健康共同决定专注度，专注度决定学习效率；知识会被遗忘，错题整理能让它忘得慢一点。<br>熬夜和刷题能换来分数，也可能换来失眠、生病，甚至撑不住。</p>
      <h4>致每一个经历过高三的人</h4><p>你们辛苦了。</p>`));
    openModal(m, { closable: true, onClose });
  }

  return {
    ui, el, esc, hhmm, $, portrait, bindTip,
    buildSide, renderHUD, renderTimeline, setCaption, addLog, rebuildLog, dayCard, stamp, toast, setAvatar,
    openModal, closeModal, showEvent, showRoutine, showResult, showFree, showHome, showVacation, showXuanke, showCritique, showTerm,
    showGrades, showPeople, showBag, showDiary, showSettings, showAchievements, showCredits, loadSettings, saveSettings, snap, diff, chipsNode,
  };
})();
