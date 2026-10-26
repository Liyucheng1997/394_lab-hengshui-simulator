/* 衡水模拟器 · 启动、主循环、标题/创建/开场/结局 */
(function () {
  'use strict';
  const D = HS.D, G = HS.G, UI = HS.UI;
  const $ = UI.$, el = UI.el, esc = UI.esc;
  const A = () => HS.Audio || { sfx() {}, ambient() {}, music() {}, init() {}, setVolume() {}, setStress() {} };
  const sfx = n => A().sfx(n);

  let screen = 'title', speed = 2, last = performance.now(), endingShown = false;
  const RATE = { 1: 45, 2: 110, 3: 360 };
  let pendingDayCard = false, holdT = 0;

  // ───────────────────────── 缩放与颗粒 ─────────────────────────
  function fit() {
    const k = Math.min(innerWidth / 1600, innerHeight / 900);
    $('#game-root').style.transform = `scale(${k})`;
  }
  addEventListener('resize', fit); addEventListener('load', fit); fit(); setInterval(fit, 1000);
  (function grain() {
    const c = document.createElement('canvas'); c.width = c.height = 160;
    const x = c.getContext('2d'); const im = x.createImageData(160, 160);
    for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
    x.putImageData(im, 0, 0);
    document.querySelector('.grain').style.backgroundImage = `url(${c.toDataURL()})`;
  })();

  // ───────────────────────── 音频 ─────────────────────────
  let audioOn = false;
  function audioInit() {
    if (audioOn) return; audioOn = true;
    try { A().init(); const s = UI.loadSettings(); A().setVolume({ master: s.master, music: s.music, sfx: s.sfx, ambient: s.ambient }); } catch (e) { console.warn(e); }
    if (screen === 'title') { A().music('title'); A().ambient('wind'); }
  }
  document.addEventListener('pointerdown', audioInit, { once: false });
  document.addEventListener('keydown', audioInit, { once: false });

  // ───────────────────────── 场景 ─────────────────────────
  let sceneCanvas = null;
  function sceneUse(cv) {
    if (!HS.Scene || sceneCanvas === cv) return;
    try { HS.Scene.init(cv); sceneCanvas = cv; } catch (e) { console.warn('scene init', e); }
  }
  function sceneSet(p) { if (HS.Scene) try { HS.Scene.set(p); } catch (e) { } }

  function show(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    $('#' + id).classList.remove('hidden');
    screen = id.replace('scr-', '');
  }
  function fade(fn, ms) {
    const f = $('#fader'); f.classList.add('on');
    setTimeout(() => { fn(); setTimeout(() => f.classList.remove('on'), 80); }, ms || 600);
  }

  // ───────────────────────── 标题 ─────────────────────────
  let titleMin = 300;
  function toTitle() {
    show('scr-title');
    endingShown = false;
    UI.closeModal();
    sceneUse($('#cv-title'));
    $('#btn-continue').disabled = !G.loadSaved();
    if (audioOn) { A().music('title'); A().ambient('wind'); }
  }
  $('#scr-title').addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    audioInit(); sfx('click');
    const act = b.dataset.act;
    if (act === 'new') fade(toCreate);
    else if (act === 'continue') { const s = G.loadSaved(); if (s) fade(() => startGame(s)); }
    else if (act === 'achievements') UI.showAchievements();
    else if (act === 'settings') UI.showSettings();
    else if (act === 'credits') UI.showCredits();
  });
  $('#scr-title').addEventListener('mouseover', e => { if (e.target.closest('.tm-btn')) sfx('hover'); });

  // ───────────────────────── 创建角色 ─────────────────────────
  const NAMES = { m: ['王浩然', '李子轩', '张宇航', '刘一鸣', '赵嘉树'], f: ['王梓涵', '李欣怡', '张雨萱', '刘思琪', '赵一诺'] };
  const cr = { gender: 'm', origin: 'rural', traits: [] };
  function toCreate() {
    show('scr-create');
    const nm = $('#in-name');
    if (!nm.value) nm.placeholder = NAMES[cr.gender][Math.floor(Math.random() * 5)];
    renderCreate();
  }
  function renderCreate() {
    document.querySelectorAll('#seg-gender button').forEach(b => b.classList.toggle('on', b.dataset.v === cr.gender));
    const ol = $('#origin-list'); ol.innerHTML = '';
    D.ORIGINS.forEach(o => {
      const c = el('button', 'ocard' + (cr.origin === o.id ? ' on' : ''), `<span class="tag">${o.tag}</span><h4>${o.name}</h4><p>${o.desc}</p><p class="det">${o.detail}</p>`);
      c.onclick = () => { sfx('click'); cr.origin = o.id; renderCreate(); };
      ol.appendChild(c);
    });
    const tl = $('#trait-list'); tl.innerHTML = '';
    D.TRAITS.forEach(t => {
      const on = cr.traits.includes(t.id);
      const c = el('button', 'tcard' + (on ? ' on' : ''), `<b>${t.name}</b><p>${t.desc}</p>`);
      c.onclick = () => { sfx('click'); if (on) cr.traits.splice(cr.traits.indexOf(t.id), 1); else { if (cr.traits.length >= 2) cr.traits.shift(); cr.traits.push(t.id); } renderCreate(); };
      tl.appendChild(c);
    });
    const o = D.ORIGINS.find(x => x.id === cr.origin);
    $('#create-note').innerHTML = `${o.parents}<br>入学成绩：年级约第 ${o.z > 0.5 ? '400' : o.z > 0 ? '750' : '1150'} 名（共 1600 人）。<br>${cr.traits.length < 2 ? `<span style="color:var(--gold)">还需选择 ${2 - cr.traits.length} 项天赋。</span>` : '准备好了。'}`;
    $('#btn-create-go').disabled = cr.traits.length !== 2;
  }
  document.querySelectorAll('#seg-gender button').forEach(b => b.onclick = () => {
    sfx('click'); cr.gender = b.dataset.v;
    const nm = $('#in-name'); if (!nm.value) nm.placeholder = NAMES[cr.gender][Math.floor(Math.random() * 5)];
    renderCreate();
  });
  $('#btn-create-back').onclick = () => { sfx('click'); fade(toTitle); };
  $('#btn-create-go').onclick = () => {
    sfx('stamp');
    const nm = $('#in-name');
    const name = (nm.value || nm.placeholder || '你').trim().slice(0, 6);
    fade(() => toIntro(Object.assign({ name }, cr)));
  };

  // ───────────────────────── 开场 ─────────────────────────
  function toIntro(opt) {
    show('scr-intro');
    A().music('none'); A().ambient('none');
    const o = D.ORIGINS.find(x => x.id === opt.origin);
    const lines = [
      '2026 年 8 月 24 日。',
      `你叫${opt.name}。${o.id === 'rural' ? '昨天夜里，妈妈把你的被褥缝进了编织袋。' : o.id === 'county' ? '县里的教育局长亲自给你家打过电话。' : '爸爸开车送你来，一路上没怎么说话。'}`,
      '现在，你站在衡水中学的校门口。',
      '这所学校每年把一百多人送进清华北大。也有人说，它是一座工厂。',
      '五点半起床，十点熄灯。跑操要整齐，吃饭要快，午休不许睁眼。',
      '一千多天，每一分钟都有安排。',
      '你深吸了一口气，走了进去。',
    ];
    const box = $('#intro-text'); box.innerHTML = '';
    let i = 0, timer = null, finished = false;
    function nextLine() {
      if (i >= lines.length) { finished = true; return; }
      const ln = el('span', 'ln', esc(lines[i++]));
      box.appendChild(ln);
      timer = setTimeout(nextLine, 1700);
    }
    nextLine();
    $('#scr-intro').onclick = () => {
      if (!finished) { clearTimeout(timer); while (i < lines.length) { const ln = el('span', 'ln', esc(lines[i++])); ln.style.animationDuration = '.3s'; box.appendChild(ln); } finished = true; return; }
      $('#scr-intro').onclick = null;
      sfx('click');
      fade(() => { G.newGame(opt); startGame(null); }, 900);
    };
  }

  // ───────────────────────── 游戏 ─────────────────────────
  function startGame(saved) {
    if (saved) G.load(saved);
    endingShown = false;
    show('scr-game');
    sceneUse($('#cv-scene'));
    UI.buildSide();
    UI.setAvatar();
    UI.rebuildLog();
    UI.renderHUD(true);
    const s = UI.loadSettings();
    setSpeed(s.speed || 2);
    const slot = G.curSlot();
    if (slot) onSlot(slot);
    pendingDayCard = true;
    if (audioOn) A().music('calm');
  }
  function setSpeed(v) {
    speed = v;
    document.querySelectorAll('#speed button').forEach(b => b.classList.toggle('on', b.dataset.s === String(v)));
    $('#speed-hint').textContent = v === 0 ? '已暂停' : ({ 1: '1×', 2: '2×', 3: '4×' })[v];
  }
  $('#speed').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; sfx('click');
    if (b.dataset.s === 'skip') { if (!UI.ui.busy) G.skipSlot(); return; }
    const v = +b.dataset.s; setSpeed(v);
    if (v) { const s = UI.loadSettings(); s.speed = v; UI.saveSettings(s); }
  });
  document.querySelector('.menu-grid').addEventListener('click', e => {
    const b = e.target.closest('[data-m]'); if (!b || UI.ui.busy) return; sfx('click');
    openMenu(b.dataset.m);
  });
  function openMenu(m) {
    if (m === 'routine') UI.showRoutine();
    else if (m === 'grades') UI.showGrades();
    else if (m === 'people') UI.showPeople();
    else if (m === 'bag') UI.showBag();
    else if (m === 'diary') UI.showDiary();
    else if (m === 'menu') showPause();
  }
  function showPause() {
    const m = el('div', 'modal dark-modal');
    m.appendChild(el('div', 'mhead', '<h3>暂停</h3>'));
    const list = el('div', 'menu-list');
    [['继续', () => UI.closeModal()], ['作息安排', () => { UI.closeModal(); UI.showRoutine(); }], ['设置', () => { UI.closeModal(); UI.showSettings(); }], ['成就', () => { UI.closeModal(); UI.showAchievements(); }],
      ['保存并返回标题', () => { G.save(); UI.closeModal(); fade(toTitle); }]].forEach(([n, f]) => { const b = el('button', 'btn', n); b.onclick = () => { sfx('click'); f(); }; list.appendChild(b); });
    m.appendChild(list);
    UI.openModal(m, { closable: true });
  }

  // 引擎钩子
  G.hooks.log = e => { if (screen === 'game') UI.addLog(e); };
  G.hooks.sfx = n => sfx(n);
  G.hooks.toast = a => UI.toast(a);
  G.hooks.flash = c => { UI.stamp(); if (HS.Scene && HS.Scene.flash) try { HS.Scene.flash(c); } catch (e) { } };
  G.hooks.change = (kind, slot) => {
    if (kind === 'slot') onSlot(slot);
    if (kind === 'day') { pendingDayCard = true; G.save(); }
  };

  function onSlot(s) {
    if (screen !== 'game') return;
    UI.setCaption(s);
    UI.renderTimeline();
    if (s.caption && !['break', 'wash', 'sleep'].includes(s.kind)) UI.addLog({ t: s.start, text: `${s.label}　${s.caption}`, cls: 'cap' });
    if (s.kind === 'wake') { sfx('bell_wake'); if (pendingDayCard) { pendingDayCard = false; if (speed && speed <= 2) { UI.dayCard(); holdT = 1.1; } } }
    else if ((s.kind === 'class' && s.subj !== 'pe') || s.kind === 'exam' || s.kind === 'quiz') sfx('bell_class');
    else if (s.kind === 'run' && !s.cancel) sfx('whistle');
    else if (s.kind === 'drill' && s.id === 'run1') sfx('whistle');
    if (!audioOn) return;
    const st = G.st, out = ['field', 'gate'].includes(s.loc);
    let amb = 'none';
    if (out && st.weather === 'rain') amb = 'rain';
    else if (s.loc === 'field') amb = s.kind === 'run' || s.kind === 'drill' ? 'field' : G.season() === 'winter' ? 'wind' : 'none';
    else if (s.loc === 'classroom' || s.loc === 'exam') amb = 'class';
    else if (s.loc === 'canteen') amb = 'canteen';
    else if (s.loc === 'corridor') amb = 'class';
    else if (s.loc === 'dorm') amb = s.kind === 'sleep' || s.kind === 'nap' ? (G.season() === 'winter' ? 'wind' : 'night') : 'none';
    else if (s.loc === 'gate') amb = 'wind';
    A().ambient(amb);
    let mus = 'calm';
    if (s.kind === 'exam' || s.kind === 'quiz' || st.dayType === 'gaokao') mus = 'tense';
    else if (s.kind === 'sleep' || s.start >= 1180) mus = 'night';
    A().music(mus);
  }

  function processQueue() {
    const it = G.queue.shift();
    const done = () => { G.save(); UI.renderHUD(true); UI.renderTimeline(); };
    switch (it.type) {
      case 'event': UI.showEvent(it.ev, () => { done(); if (G.st.over === 'rest') toEnding(); }); break;
      case 'result': UI.showResult(it.exam, done); break;
      case 'free': UI.showFree(() => { G.skipSlot(); done(); }); break;
      case 'home': UI.showHome(!!it.holiday, () => { done(); const s = G.curSlot(); if (s) onSlot(s); pendingDayCard = true; }); break;
      case 'vacation': UI.showVacation(() => { done(); pendingDayCard = true; }); break;
      case 'critique': UI.showCritique(done); break;
      case 'term': UI.showTerm(it.term, done); break;
      case 'gaokao_end': toEnding(); break;
      default: done();
    }
  }

  function gameFrame(dt) {
    const st = G.st; if (!st) return;
    const ui = UI.ui;
    if (!ui.busy) {
      if (G.queue.length) processQueue();
      else if (st.over) toEnding();
      else if (holdT > 0) holdT -= dt;
      else if (speed > 0) {
        const s = G.curSlot();
        let r = RATE[speed];
        if (s && s.kind === 'sleep') r *= 5;
        if (s && s.kind === 'free') r *= 3;
        G.advance(r * dt);
      }
    }
    const s = G.curSlot();
    let act = s ? s.act : 'sleep';
    if (s && s.kind === 'sleep' && /^flash/.test(st.routine.night)) act = 'night_study';
    if (s && s.kind === 'class' && s.subj === 'pe' && !s.taken) act = 'free';
    sceneSet({ loc: ui.sceneLoc || (s ? s.loc : 'dorm'), minute: st.minute % 1440, season: G.season(), weather: st.weather, countdown: G.daysToGaokao(), grade: G.grade(), activity: act, stress: st.stats.stress, crowd: 1 });
    $('#hud-clock').textContent = UI.hhmm(st.minute);
    $('#hud-slot').textContent = s ? s.label : '';
    UI.renderHUD();
    UI.renderTimeline();
    if (audioOn) A().setStress(st.stats.stress);
  }

  function frame(ts) {
    const dt = Math.min(0.1, (ts - last) / 1000); last = ts;
    if (screen === 'game') gameFrame(dt);
    else if (screen === 'title') {
      titleMin += dt * 0.6; if (titleMin > 345) titleMin = 300;
      sceneSet({ loc: 'gate', minute: titleMin, season: 'autumn', weather: 'clear', countdown: 1017, grade: 1, activity: 'free', stress: 20, crowd: 0 });
    }
    if (HS.Scene) try { HS.Scene.frame(dt); } catch (e) { }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  // 调试：在动画帧被节流时手动推进
  HS.debugStep = (n, dt) => { for (let i = 0; i < (n || 1); i++) { if (screen === 'game') gameFrame(dt || 0.05); if (HS.Scene) HS.Scene.frame(dt || 0.05); } return G.st && { day: G.st.day, min: Math.round(G.st.minute), q: G.queue.length, busy: UI.ui.busy }; };

  // 键盘
  document.addEventListener('keydown', e => {
    const k = e.key;
    const ui = UI.ui;
    if (ui.busy) {
      if (k === 'Escape' && ui.escClose) { ui.escClose(); return; }
      if (ui.keyHandler) ui.keyHandler(k);
      return;
    }
    if (screen !== 'game') return;
    if (k === ' ') { e.preventDefault(); setSpeed(speed ? 0 : (UI.loadSettings().speed || 2)); }
    else if (k === '1' || k === '2' || k === '3') setSpeed(+k);
    else if (k === 's' || k === 'S') G.skipSlot();
    else if (k === 'r' || k === 'R') openMenu('routine');
    else if (k === 'g' || k === 'G') openMenu('grades');
    else if (k === 'p' || k === 'P') openMenu('people');
    else if (k === 'b' || k === 'B') openMenu('bag');
    else if (k === 'j' || k === 'J') openMenu('diary');
    else if (k === 'Escape') showPause();
  });
  // 弹窗关闭时清理按键处理
  new MutationObserver(() => { if ($('#modal-layer').classList.contains('hidden')) UI.ui.keyHandler = null; }).observe($('#modal-layer'), { attributes: true, attributeFilter: ['class'] });

  // ───────────────────────── 结局 ─────────────────────────
  function toEnding() {
    if (endingShown) return; endingShown = true;
    try { localStorage.removeItem('hs_save_v1'); } catch (e) { }
    fade(() => {
      show('scr-ending');
      A().music('ending'); A().ambient('none');
      const root = $('#scr-ending'); root.innerHTML = ''; root.scrollTop = 0;
      const wrap = el('div', 'end-wrap'); root.appendChild(wrap);
      if (G.st.over === 'rest') restEnding(wrap); else gaokaoEnding(wrap);
    }, 1200);
  }
  function sec(wrap, title, small) {
    const s = el('div', 'end-sec', `<h2><small>${small || ''}</small>${title}</h2>`);
    wrap.appendChild(s);
    setTimeout(() => { const root = $('#scr-ending'); root.scrollTo({ top: s.offsetTop - 40, behavior: 'smooth' }); $('#game-root').scrollTop = 0; $('#game-root').scrollLeft = 0; }, 60);
    return s;
  }
  function nextBtn(s, txt, fn) {
    const a = el('div', 'end-actions'); const b = el('button', 'btn primary', txt);
    b.onclick = () => { sfx('click'); a.remove(); fn(); };
    a.style.marginTop = '30px'; a.appendChild(b); s.appendChild(a);
  }

  function gaokaoEnding(wrap) {
    const st = G.st;
    const res = G.gaokaoResult();
    if (!res) { restEnding(wrap); return; }
    const s1 = sec(wrap, '出分', '2029 年 6 月 25 日');
    s1.appendChild(el('p', 'epi', '晚上十点，查分系统开放。你盯着屏幕，刷新了七次。'));
    const grid = el('div', 'gk-scores');
    res.parts.forEach(p => grid.appendChild(el('div', 'gks', `<small>${D.SUBJ[p.k].name}</small><b>${p.final}</b><div class="raw">${p.assigned ? `原始 ${p.raw} → 赋分` : `满分 ${D.SUBJ[p.k].full}`}</div>`)));
    s1.appendChild(grid);
    const tot = el('div', 'gk-total', `<div class="big">0</div><div class="meta">总分 / 750<br>河北省${res.track === 'phy' ? '物理' : '历史'}类　位次 <b>${res.provRank.toLocaleString()}</b></div>`);
    s1.appendChild(tot);
    let c = 0; const big = tot.querySelector('.big');
    const iv = setInterval(() => { c = Math.min(res.total, c + 13); big.textContent = c; sfx('tick'); if (c >= res.total) { clearInterval(iv); sfx('reveal'); nextBtn(s1, '填报志愿', () => apply(wrap, res)); } }, 30);
  }

  function apply(wrap, res) {
    const st = G.st;
    const s2 = sec(wrap, '志愿', '冲 · 稳 · 保');
    const shift = res.track === 'his' ? 15 : 0;
    const tiers = D.UNIS.map(u => Object.assign({}, u, { min: u.min ? u.min - shift : 0 }));
    const tot = res.total;
    let i = tiers.findIndex(t => tot >= t.min); if (i < 0) i = tiers.length - 1;
    const pickUni = (t, salt) => t.list[(st.seed + salt) % t.list.length];
    const opts = [];
    const comp = st.flags.compAward === 1;
    if (i > 0) {
      const r = tiers[i - 1];
      opts.push({ kind: '冲', tier: r, uni: pickUni(r, 1), p: Math.min(0.6, Math.max(0.05, 0.45 + (tot - r.min) / 40 + (comp ? 0.25 : 0))) });
    }
    opts.push({ kind: '稳', tier: tiers[i], uni: pickUni(tiers[i], 2), p: Math.min(0.97, 0.78 + (tot - tiers[i].min) / 120) });
    if (i < tiers.length - 1) opts.push({ kind: '保', tier: tiers[i + 1], uni: pickUni(tiers[i + 1], 3), p: 0.995 });
    s2.appendChild(el('p', 'epi', comp ? '你有竞赛省一，强基计划破格入围——冲一冲的把握大了不少。' : '一本厚厚的《招生计划》，你和爸妈翻了三个晚上。'));
    const list = el('div', 'uni-list');
    opts.forEach(o => {
      const b = el('button', 'uni', `<small>${o.kind}</small><b>${o.uni}</b><p>${o.tier.label} · 往年线约 ${o.tier.min}</p><p>录取把握 <span class="pr">${Math.round(o.p * 100)}%</span></p>`);
      b.onclick = () => {
        sfx('stamp');
        list.querySelectorAll('button').forEach(x => x.disabled = true);
        let got = Math.random() < o.p ? o : opts[opts.length - 1];
        if (got !== o) s2.appendChild(el('p', 'epi', `${o.uni}没有录取你。差了几分。你被调剂到了保底志愿。`));
        letter(wrap, got);
      };
      list.appendChild(b);
    });
    s2.appendChild(list);
    if (tot < 560) {
      const rp = el('div', 'end-actions'); rp.style.marginTop = '20px';
      const b = el('button', 'btn ghost', '不甘心……复读一年');
      b.onclick = () => { sfx('click'); G.api.ach('repeat'); list.remove(); rp.remove(); s2.appendChild(el('p', 'epi', '你把录取查询页面关掉了。\n\n八月，你又一次拖着行李箱，站在了那扇校门前。起床铃会再响三百多次。\n\n——这一次，你知道它们意味着什么。')); epilogue(wrap, null); };
      rp.appendChild(b); s2.appendChild(rp);
    }
  }

  function letter(wrap, o) {
    const st = G.st;
    const tierAch = o.tier.tier;
    if (['qingbei', 'c985', 'c211', 'benke'].includes(tierAch)) G.api.ach(tierAch);
    if (tierAch !== 'zhuanke') G.api.ach('benke');
    const s3 = sec(wrap, '', '七月');
    s3.appendChild(el('p', 'epi', '七月中旬，快递员把一个红色的信封送到了你家门口。'));
    const L = el('div', 'letter', `<div class="lt-top">录 取 通 知 书</div><div class="lt-uni">${o.uni}</div><div class="lt-body"><span class="lt-name">${esc(st.player.name)}</span> 同学：<br>你已被我校录取，请于九月凭本通知书报到。</div>`);
    s3.appendChild(L);
    sfx('good');
    st.ending = { uni: o.uni, tier: o.tier.tier };
    nextBtn(s3, '后来', () => epilogue(wrap, o));
  }

  function epilogue(wrap, o) {
    const st = G.st, c = st.cast, f = st.flags, ta = w => G.api.ta(w);
    const s4 = sec(wrap, '后来', '毕业以后');
    const E = el('div', 'epi');
    const P = [];
    // 暗恋
    if (st.flags.crushSeen && st.rel.crush >= 35 && !f._confessed) {
      const q = el('div', ''); q.appendChild(el('p', '', `毕业典礼结束后，你在走廊上碰到了${c.crush.name}。${ta('crush')}抱着一摞要带走的书，冲你笑了笑。\n\n你有一句话，在心里放了三年。`));
      const a = el('div', 'end-actions'); a.style.justifyContent = 'flex-start';
      const b1 = el('button', 'btn primary', '说出来'), b2 = el('button', 'btn', '算了，就这样吧');
      b1.onclick = () => { sfx('good'); G.api.ach('confess'); a.remove(); q.appendChild(el('p', '', f.cr_rooftop === 'bj' && o && /北京|清华|北航|北京交通|首都/.test(o.uni) ? `"我……"\n\n${ta('crush')}先开口了："北京见，记得吗？"\n\n你点点头。那个夏天的风，和高二那个周日下午的一模一样。` : `"其实我……"\n\n${ta('crush')}安静地听你说完，然后低下头，又抬起来。\n\n"我知道，"${ta('crush')}说，"我也是。"\n\n后来你们去了不同的城市。但那天走廊上的阳光，你一直记得。`)); rest(); };
      b2.onclick = () => { sfx('click'); a.remove(); q.appendChild(el('p', '', `你冲${ta('crush')}挥了挥手："大学加油。"\n\n"你也是。"\n\n很多年后的同学聚会上，有人提起这件事。${c.crush.name}笑着说："其实那天我等你开口来着。"`)); rest(); };
      a.appendChild(b1); a.appendChild(b2); q.appendChild(a); E.appendChild(q);
      s4.appendChild(E);
      return;
    }
    rest();
    function rest() {
      const rvLast = st.exams.length ? st.exams[st.exams.length - 1].named.rival.rank : 3;
      P.push(`${c.rival.name}考上了${rvLast <= 20 ? '清华，学计算机' : '北大，学数学'}。${f.rv_talk ? `毕业那天，${ta('rival')}在你的同学录上写："谢谢那个下午。原来掉下来也没那么可怕。"` : '光荣榜上那张照片，被下一届的学弟学妹换掉了。'}`);
      const cmOk = (f.cmDrop || 0) < 0.15;
      P.push(cmOk ? `${c.deskmate.name}考上了浙江大学，学医。${f.cm_mother ? `${ta('deskmate')}说，想治好妈妈的病。` : ''}${f.cm_winter ? `那件马甲，${ta('deskmate')}洗得干干净净还给了你。里面夹着一张纸条："谢谢你，同桌。"` : ''}` : `${c.deskmate.name}最后几个月没撑住，发挥失常，去了河北医科大学。${ta('deskmate')}还是学了医。${f.cm_panic === 'help' ? `${ta('deskmate')}说，那天医务室里，是你让${ta('deskmate')}撑到了最后。` : ''}`);
      if (f.zhLeft) P.push(`${c.roommate.name}在高二那年回了石家庄。很多年以后，你在朋友圈看到${ta('roommate')}开了一家火锅店，店名叫"五点半"。`);
      else { P.push(`${c.roommate.name}考上了${f.zhBoost >= 0.4 ? '河北工业大学' : '一所本科'}。查分那天，${ta('roommate')}给你打电话，在那头哭得像个孩子。${f.zh_low === 'help' ? '"兄弟，那些晚自习，我欠你的。"' : ''}`); if (f.zh_quit === 'stay' || f.zh_low === 'help') G.api.ach('no_one_left'); }
      P.push(`${c.roommate2.name}考上了军校。军训的时候，${ta('roommate2')}是全连站得最直的那个。`);
      P.push(`老韩又带了一届高一。开学第一课，他在黑板上写下：「时间 = 分数」。\n写完，他看了一眼窗外，又在下面加了一行小字：「也要好好吃饭，好好睡觉。」`);
      P.push(st.rel.parents > 60 ? '送你去大学报到那天，爸爸帮你铺好床，转身就走了。这一次，他回头了。' : '去大学报到那天，你和爸妈在火车站告别。妈妈往你包里塞了一罐辣椒酱。');
      P.forEach(t => E.appendChild(el('p', '', esc(t))));
      if (!E.parentNode) s4.appendChild(E);
      nextBtn(s4, '这三年', () => statsSec(wrap));
    }
  }

  function statsSec(wrap) {
    const st = G.st, C = st.counters;
    const s5 = sec(wrap, '这三年', '数字');
    const g = el('div', 'stats-grid');
    const avgSleep = C.nights ? (C.sleepSum / C.nights).toFixed(1) : '—';
    [[C.nights, '次被起床铃叫醒'], [C.runs, '次跑操'], [Math.round(C.runs * 1.2), '公里，在跑道上'], [Math.round(C.penMin / 600), '根用完的笔芯'],
      [Math.round(C.papers), '份作业和卷子'], [avgSleep, '小时，平均每晚睡眠'], [st.disc.total, '分量化扣分'], [C.crit, '份检讨书'],
      [C.flash, '个打着手电的夜晚'], [C.sick, '次生病'], [C.calls, '个亲情电话'], [st.peakRank < 9999 ? st.peakRank : '—', '最好的年级名次']].forEach(([v, n]) => g.appendChild(el('div', 'stt', `<b>${v}</b><small>${n}</small>`)));
    s5.appendChild(g);
    nextBtn(s5, '回忆', () => memSec(wrap));
  }
  function memSec(wrap) {
    const st = G.st;
    const s6 = sec(wrap, '回忆', `${st.memories.length} 张`);
    const g = el('div', 'mem-grid');
    st.memories.forEach((x, i) => { const dd = D.dateOf(x.d); const p = el('div', 'polaroid', `<span class="pd">${dd.y}.${dd.m}.${dd.d}</span><h5>${esc(x.title)}</h5><p>${esc(x.text)}</p>`); p.style.setProperty('--r', ((i * 37) % 5 - 2) * 0.7 + 'deg'); g.appendChild(p); });
    s6.appendChild(g);
    finalSec(wrap);
  }
  function finalSec(wrap) {
    const s7 = sec(wrap, '', '');
    s7.appendChild(el('p', 'epi', '　　五点半的起床铃，再也不会响了。\n　　可很多年以后，你还是会在某个清晨五点二十九分醒来，\n　　躺在黑暗里，等一个不会响的铃声。'));
    const a = el('div', 'end-actions'); a.style.marginTop = '40px';
    const b1 = el('button', 'btn primary', '再来三年'), b2 = el('button', 'btn', '返回标题'), b3 = el('button', 'btn ghost', '成就');
    b1.onclick = () => { sfx('click'); fade(toCreate); };
    b2.onclick = () => { sfx('click'); fade(toTitle); };
    b3.onclick = () => { sfx('click'); UI.showAchievements(); };
    a.appendChild(b1); a.appendChild(b2); a.appendChild(b3); s7.appendChild(a);
  }
  function restEnding(wrap) {
    const st = G.st, dd = D.dateOf(st.day);
    const s = sec(wrap, '休学', `${dd.y} 年 ${dd.m} 月`);
    s.appendChild(el('p', 'epi', `医生说，你需要好好休息一段时间。\n\n爸妈办了休学手续。收拾东西的那天，${st.cast.deskmate.name}帮你把书一本一本装进箱子，一句话也没说，最后往你手里塞了一张纸条：\n\n"等你回来。"\n\n在家的那几个月，你每天睡到自然醒，陪妈妈去菜市场，在楼下的公园里看老人下棋。慢慢地，你重新尝到了饭菜的味道，重新觉得天是蓝的。\n\n第二年秋天，你转进了家附近的一所普通高中，从高二读起。那里晚上九点放学，周末休两天。\n\n你后来考上了一所很普通的大学。但你学会了一件比分数更重要的事：\n\n好好照顾自己。`));
    s.appendChild(el('div', 'hotline', '如果你在现实中也长期感到失眠、低落、喘不过气，请告诉身边信任的人，或拨打心理援助热线：12356（全国心理援助热线）。你值得被好好照顾。'));
    statsSec(wrap);
  }

  // 启动
  toTitle();
})();
