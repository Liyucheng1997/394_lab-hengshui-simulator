/* 衡水模拟器 · 模拟引擎（不依赖 DOM，可在 node 里跑数值测试） */
window.HS = window.HS || {};
HS.G = (function () {
  'use strict';
  const D = HS.D;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const COHORT_N = 1600;
  // 学习模型常数（用 node 脚本校准过）
  const K = {
    lec: 0.4, dil: 0.0, prP: 0.92, prM: 0.23, rec: 0.55,
    fm: 0.008, fp: 0.009, sm: 52, sp: 52, sd: 0.02,
    mStab: 0.75, ask: 0.2,
    mu: 58, dStart: 6, dShift: 10, dGk: -8, eClass: 0.13, eStudy: 0.13,
  };
  const TOTAL_DAYS = D.GAOKAO.e;

  let st = null;          // 当前存档状态
  let cohort = null;      // 由 seed 重建的年级同学
  let examCal = null;     // dayIdx -> {name, dayNo}
  const hooks = { log() {}, sfx() {}, toast() {}, flash() {}, change() {} };
  const queue = [];       // 等待 UI 处理的交互（事件、成绩单、选择…）

  // ───────────────────────── 随机数 ─────────────────────────
  function rand() {
    st.rng = (st.rng + 0x6D2B79F5) | 0;
    let t = st.rng;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function mkRng(seed) {
    let a = seed | 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function gauss(r) { r = r || rand; let u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  const chance = p => rand() < p;
  const pick = arr => arr[Math.floor(rand() * arr.length)];
  function wpick(items, wf) {
    let tot = 0; const ws = items.map(it => { const w = Math.max(0, wf(it)); tot += w; return w; });
    if (tot <= 0) return null;
    let r = rand() * tot;
    for (let i = 0; i < items.length; i++) { r -= ws[i]; if (r <= 0) return items[i]; }
    return items[items.length - 1];
  }

  // ───────────────────────── 新游戏 ─────────────────────────
  function newGame(opt) {
    const origin = D.ORIGINS.find(o => o.id === opt.origin) || D.ORIGINS[1];
    const seed = opt.seed != null ? opt.seed : (Math.random() * 2 ** 31) | 0;
    st = {
      v: 1, seed, rng: seed ^ 0x5bd1e995,
      player: { name: opt.name || '你', gender: opt.gender || 'm', origin: origin.id, traits: opt.traits || [] },
      day: 0, slotIdx: 0, minute: 330,
      stats: { energy: 92, mood: origin.mood, stress: origin.stress, health: 85, debt: 0 },
      subj: {},
      track: { first: null, second: [] },
      money: origin.money, allowance: origin.allowance, expect: origin.expect,
      items: { notebook: 1, mistakebook: 1, phone: 0, flashlight: 1, coffee: 0, oil: 0, snack: 2 },
      mistakeQ: 10,
      disc: { week: 0, term: 0, total: 0, crit: 0, parents: 0, weekCrit: false, termParents: false, watched: 0, log: [] },
      rel: { teacher: 45, deskmate: 20, roommate: 30, roommate2: 25, rival: 0, crush: 5, parents: 65 },
      classType: origin.classType, classNo: origin.classType === 'exp' ? 7 : 21,
      routine: Object.assign({}, D.DEFAULT_ROUTINE),
      hw: {}, hwMissed: 0,
      napH: 0.85, sick: 0, sickName: '', laundry: 0,
      weather: 'clear',
      exams: [], quizzes: [], curExam: null, pendingResult: null,
      flags: {}, cool: {}, done: {},
      counters: { runs: 0, papers: 0, penMin: 0, crit: 0, deduct: 0, nights: 0, sleepSum: 0, flash: 0, sprint: 0, sick: 0, calls: 0, snow: 0, events: 0, termDeduct: 0, termFlash: 0, termSick: 0, mistakePages: 0, studyMin: 0, breakdowns: 0, selfHelp: 0 },
      diary: [], memories: [], log: [],
      dayBudget: 1, dayEvents: 0, notes: [],
      timetable: null, termId: null,
      over: null, gaokao: null, ending: null,
      peakRank: 9999, lastRank: null,
    };
    D.SUBJ_KEYS.forEach(k => {
      const b = origin.base;
      const off = gauss() * 4;
      st.subj[k] = { m: clamp(b.m + off, 30, 90), p: clamp(b.p + off * 0.8 + gauss() * 3, 25, 90), stab: 35, last: 0 };
    });
    if (has('mathbrain')) { st.subj.math.m += 5; st.subj.phy.m += 4; }
    if (has('memory')) { ['chi', 'eng', 'pol', 'his', 'geo', 'bio'].forEach(k => st.subj[k].m += 2); }
    if (has('sensitive')) { st.subj.chi.m += 3; }
    st.cast = D.cast(st.player.gender);
    build();
    beginDay(true);
    return st;
  }

  function load(saved) {
    st = saved;
    st.cast = D.cast(st.player.gender);
    build();
    queue.length = 0;
    if (!st.slots || !st.slots.length) st.slots = planDay(st.day).slots;
    prepSlots(st.day);
    return st;
  }

  // 由 seed 重建年级同学与考试日历
  function build() {
    const r = mkRng(st.seed * 7 + 13);
    cohort = [];
    for (let i = 0; i < COHORT_N; i++) {
      const z = gauss(r);
      const o = {}; D.SUBJ_KEYS.forEach(k => o[k] = gauss(r) * 6);
      cohort.push({ z, g: gauss(r) * 0.18, o });
    }
    examCal = {};
    D.TERMS.forEach(t => {
      (D.EXAM_PLAN[t.id] || []).forEach(([wk, name]) => {
        let thu;
        if (wk === 'last') {
          const wd = D.dateOf(t.e).wd;
          const fri = t.e - ((wd - 5 + 7) % 7);
          thu = fri - 1;
        } else thu = t.s + (wk - 1) * 7 + 3;
        while (isHoliday(thu) || isHoliday(thu + 1)) thu += 7;
        examCal[thu] = { name, dayNo: 1, term: t.id };
        examCal[thu + 1] = { name, dayNo: 2, term: t.id };
      });
    });
  }

  // ───────────────────────── 工具 ─────────────────────────
  function has(trait) { return st.player.traits.includes(trait); }
  function perk() { const o = D.ORIGINS.find(o => o.id === st.player.origin); return o && o.perk; }
  function enrolled() {
    if (!st.track.first) return D.SUBJ_KEYS.slice();
    return D.CORE.concat([st.track.first], st.track.second);
  }
  function term() { return D.termOf(st.day); }
  function grade() { const t = term(); return t ? t.grade : (st.day > D.TERMS[3].e ? 3 : st.day > D.TERMS[1].e ? 2 : 1); }
  function daysToGaokao() { return Math.max(0, D.GAOKAO.s - st.day); }
  function isHoliday(idx) { return D.HOLIDAYS.some(h => idx >= h.s && idx <= h.e); }
  function weekOfTerm(idx) { const t = D.termOf(idx); return t ? Math.floor((idx - t.s) / 7) + 1 : 0; }
  function isBigRestSat(idx) {
    const t = D.termOf(idx); if (!t) return false;
    const dd = D.dateOf(idx); if (dd.wd !== 6) return false;
    const wk = weekOfTerm(idx);
    if (wk % t.bigRestEvery !== 0) return false;
    for (let i = -5; i <= 1; i++) if (isHoliday(idx + i)) return false;
    return true;
  }
  function season(idx) {
    const m = D.dateOf(idx == null ? st.day : idx).m;
    return m >= 3 && m <= 5 ? 'spring' : m >= 6 && m <= 8 ? 'summer' : m >= 9 && m <= 11 ? 'autumn' : 'winter';
  }
  function phase() {
    const g = grade(), t = term();
    if (g < 3) return { name: '新课', dil: 0.6 };
    if (t && t.id === 'g3a') return { name: '一轮复习', dil: 0.22 };
    const d = daysToGaokao();
    return d > 60 ? { name: '二轮复习', dil: 0.12 } : { name: '三轮冲刺', dil: 0.06 };
  }
  function cohortMu(idx) { return K.mu - 2 + 12 * (1 - Math.exp(-idx / 320)); }
  function eff(k) { const s = st.subj[k]; return 0.6 * s.m + 0.4 * s.p; }
  function weakest() {
    const en = enrolled();
    let best = en[0], bv = 1e9;
    en.forEach(k => {
      const full = D.SUBJ[k].full;
      const v = eff(k) - (full === 150 ? 2 : 0); // 主科权重更高
      if (v < bv) { bv = v; best = k; }
    });
    return best;
  }

  // ───────────────────────── 状态修改 API（事件也用） ─────────────────────────
  function stressMult() {
    let m = 1;
    if (has('chill')) m *= 0.7;
    if (has('sensitive')) m *= 1.25;
    if (perk() === 'grit') m *= 0.9;
    return m;
  }
  function add(k, v) {
    if (k === 'money') { st.money = Math.max(0, Math.round((st.money + v) * 10) / 10); return; }
    if (k === 'stress' && v > 0) v *= stressMult();
    if (k === 'debt') { st.stats.debt = clamp(st.stats.debt + v, 0, 40); return; }
    st.stats[k] = clamp(st.stats[k] + v, 0, 100);
  }
  function rel(who, v) {
    if (v > 0 && has('social')) v *= 1.5;
    st.rel[who] = clamp((st.rel[who] || 0) + v, -100, 100);
  }
  function learn(k, dm, dp) {
    if (k === 'weak') k = weakest();
    if (k === 'all') { enrolled().forEach(s => learn(s, dm / enrolled().length, (dp || 0) / enrolled().length)); return; }
    const s = st.subj[k]; if (!s) return;
    s.m = clamp(s.m + (dm || 0), 0, 100);
    s.p = clamp(s.p + (dp || 0), 0, 100);
    s.last = st.day;
  }
  function traitMult(k) {
    let m = ({ county: 1.08, rural: 1.0, city: 0.95 })[st.player.origin] || 1;
    if (has('mathbrain') && (k === 'math' || k === 'phy')) m *= 1.2;
    if (has('memory') && D.SUBJ[k].recall >= 0.5) m *= 1.15;
    if (has('sensitive') && (k === 'chi' || k === 'eng')) m *= 1.2;
    return m;
  }
  function flag(k, v) { if (v === undefined) return st.flags[k]; st.flags[k] = v; }
  function count(k, n) { st.counters[k] = (st.counters[k] || 0) + (n == null ? 1 : n); }
  function note(t) { st.notes.push(t); }
  function log(text, cls) { const e = { d: st.day, t: Math.round(st.minute), text, cls: cls || '' }; st.log.push(e); if (st.log.length > 400) st.log.splice(0, 100); hooks.log(e); }
  function memory(title, text) { if (st.memories.some(m => m.title === title)) return; st.memories.push({ d: st.day, title, text }); }
  function ach(id) {
    const a = D.ACH.find(x => x.id === id); if (!a) return;
    let got = {};
    try { got = JSON.parse(localStorage.getItem('hs_ach') || '{}'); } catch (e) { }
    st.done['ach_' + id] = 1;
    if (got[id]) return;
    got[id] = Date.now();
    try { localStorage.setItem('hs_ach', JSON.stringify(got)); } catch (e) { }
    hooks.toast(a);
  }
  function caughtP(base) {
    let p = base * (grade() === 3 ? 1.1 : 1) * clamp(1.1 - st.rel.teacher / 400, 0.8, 1.3);
    if (st.disc.watched > st.day) p *= 1.2;
    return clamp(p, 0, 0.95);
  }
  function deduct(reason, pts) {
    pts = pts || 1;
    st.disc.week += pts; st.disc.term += pts; st.disc.total += pts;
    st.disc.log.push({ d: st.day, reason, pts });
    st.disc.watched = st.day + 4;
    count('deduct', pts); count('termDeduct', pts);
    add('stress', 2.5 * pts); add('mood', -2.5 * pts); rel('teacher', -2 * pts);
    log(`【量化扣分】${reason} −${pts}`, 'bad');
    hooks.sfx('stamp'); hooks.flash('#c8382e');
    ach('deducted');
  }
  function enqueue(item) { queue.push(item); }

  // ───────────────────────── 专注度 ─────────────────────────
  function focus() {
    const s = st.stats;
    let F = 0.25 + 0.75 * Math.pow(s.energy / 100, 0.8);
    F *= 0.82 + 0.30 * s.mood / 100;
    const x = s.stress;
    F *= x <= 50 ? 0.92 + 0.16 * x / 50 : 1.08 - 0.55 * Math.pow((x - 50) / 50, 1.5);
    F -= 0.014 * s.debt;
    if (s.health < 60) F *= 0.65 + 0.35 * s.health / 60;
    if (st.sick > 0) F *= 0.75;
    if (has('nightowl')) { if (st.minute < 660) F *= 0.92; else if (st.minute >= 1250) F *= 1.2; }
    return clamp(F, 0.12, 1.25);
  }

  function focusParts() {
    const s = st.stats, parts = [];
    parts.push(['精力 ' + Math.round(s.energy), 0.25 + 0.75 * Math.pow(s.energy / 100, 0.8) - 1]);
    parts.push(['心情 ' + Math.round(s.mood), 0.82 + 0.30 * s.mood / 100 - 1]);
    const x = s.stress;
    parts.push(['压力 ' + Math.round(x) + (x > 50 ? '（过高）' : ''), (x <= 50 ? 0.92 + 0.16 * x / 50 : 1.08 - 0.55 * Math.pow((x - 50) / 50, 1.5)) - 1]);
    if (s.debt > 0.2) parts.push(['睡眠债 ' + s.debt.toFixed(1) + 'h', -0.014 * s.debt]);
    if (s.health < 60) parts.push(['健康 ' + Math.round(s.health), 0.65 + 0.35 * s.health / 60 - 1]);
    if (st.sick > 0) parts.push(['生病：' + st.sickName, -0.25]);
    if (has('nightowl')) { if (st.minute < 660) parts.push(['夜猫子（上午）', -0.08]); else if (st.minute >= 1250) parts.push(['夜猫子（深夜）', 0.2]); }
    return { total: focus(), parts };
  }

  // ───────────────────────── 学习模型 ─────────────────────────
  function share_() { return share(); }
  function share() { return st.track.first ? 6 / 9 : 1; }
  function classBonus() { return st.classType === 'elite' ? 1.08 : st.classType === 'exp' ? 1.04 : 1; }
  function lecture(k, F, mult) {
    const s = st.subj[k]; if (!s) return 0;
    const q = (D.TEACHERS[k] || { q: 1 }).q;
    const gain = K.lec * F * q * (1 - s.m / 110) * traitMult(k) * classBonus() * share() * (mult == null ? 1 : mult);
    const dm = gain - K.dil;
    s.m = clamp(s.m + dm, 0, 100);
    s.p = clamp(s.p + 0.25 * F * (mult == null ? 1 : mult), 0, 100);
    s.stab = clamp(s.stab + 0.35, 0, 100);
    s.last = st.day;
    return dm;
  }
  function practice(k, minutes, effm) {
    const s = st.subj[k]; if (!s || minutes <= 0) return;
    const F = focus() * (effm || 1);
    const h = minutes / 60 * share(), tm = traitMult(k);
    s.p = clamp(s.p + K.prP * h * F * (0.5 + s.m / 200) * (1 - s.p / 110) * tm, 0, 100);
    s.m = clamp(s.m + K.prM * h * F * (1 - s.m / 110) * tm, 0, 100);
    s.stab = clamp(s.stab + 0.6 * h, 0, 100);
    s.last = st.day;
    count('penMin', minutes); count('studyMin', minutes);
  }
  function recite(keys, amount) {
    // 背诵：按 recall 权重分配
    const ks = keys.filter(k => enrolled().includes(k));
    if (!ks.length) return;
    const F = focus();
    const tot = ks.reduce((a, k) => a + D.SUBJ[k].recall, 0);
    ks.forEach(k => {
      const s = st.subj[k];
      const share = D.SUBJ[k].recall / tot;
      s.m = clamp(s.m + amount * share * share_() * F * (1 - s.m / 110) * traitMult(k) * K.rec, 0, 100);
      s.stab = clamp(s.stab + 0.5 * share, 0, 100);
      s.last = st.day;
    });
  }
  function mistakeWork(minutes) {
    const F = focus(), h = minutes / 60 * share();
    enrolled().forEach(k => { const s = st.subj[k]; s.stab = clamp(s.stab + K.mStab * h * F, 0, 100); });
    const w = weakest();
    const ws = st.subj[w];
    ws.m = clamp(ws.m + K.prM * 0.6 * h * F * (1 - ws.m / 110), 0, 100);
    ws.p = clamp(ws.p + K.prP * 0.45 * h * F * (1 - ws.p / 110), 0, 100);
    st.mistakeQ = clamp(st.mistakeQ + 2.2 * h * F, 0, 100);
    count('mistakePages', h * 2); count('penMin', minutes * 0.7); count('studyMin', minutes);
  }

  // 作业：每节课布置，自习完成
  function hwSpeed() {
    const avgP = enrolled().reduce((a, k) => a + st.subj[k].p, 0) / enrolled().length;
    let sp = (0.75 + avgP / 200) * Math.sqrt(focus());
    if (has('fasthand')) sp *= 1.25;
    return sp;
  }
  function hwRemaining() { return Object.values(st.hw).reduce((a, b) => a + b, 0); }
  function doHomework(minutes) {
    const need = hwRemaining();
    if (need <= 0.5) return minutes;
    const sp = hwSpeed();
    const workable = Math.min(need, minutes * sp);
    const used = workable / sp;
    Object.keys(st.hw).forEach(k => {
      const part = st.hw[k] / need * workable;
      practice(k, part / sp, 0.8);
      st.hw[k] = Math.max(0, st.hw[k] - part);
    });
    count('papers', workable / 45);
    return minutes - used;
  }
  function freeStudy(minutes, mode, idx) {
    if (minutes <= 0.5) return;
    mode = mode || st.routine.study;
    if (mode === 'mistake') { mistakeWork(minutes); return; }
    if (mode === 'balance') { const en = enrolled(); practice(en[(st.day * 3 + (idx || 0)) % en.length], minutes, 1); return; }
    if (mode === 'target') { const k = enrolled().includes(st.routine.target) ? st.routine.target : weakest(); practice(k, minutes, 1); return; }
    if (mode === 'skiphw') { practice(weakest(), minutes * 0.6, 1.1); mistakeWork(minutes * 0.4); return; }
    practice(weakest(), minutes, 1);
  }
  function study(minutes, idx) {
    if (st.flags.comp && st.flags.compActive && minutes >= 50 && idx === 'evening') {
      // 竞赛生：晚自习拿出一部分时间搞竞赛
      const cm = minutes * 0.5;
      st.flags.compSkill = (st.flags.compSkill || 0) + cm / 60 * focus() * 1.2;
      minutes -= cm;
      practice(st.flags.comp, cm * 0.3, 0.8);
    }
    let left = minutes;
    if (st.routine.study !== 'skiphw') left = doHomework(minutes);
    freeStudy(left, st.routine.study, typeof idx === 'number' ? idx : 0);
  }

  // ───────────────────────── 课表 ─────────────────────────
  function genTimetable() {
    const g = grade();
    const r = mkRng(st.seed + st.day * 31);
    let counts;
    if (!st.track.first) counts = { chi: 7, math: 8, eng: 7, phy: 5, chem: 5, bio: 5, pol: 4, his: 4, geo: 4, pe: 2, study: 3 };
    else {
      counts = { chi: 9, math: 10, eng: 9, pe: g === 3 ? 1 : 2, study: g === 3 ? 3 : 2 };
      counts[st.track.first] = 8;
      st.track.second.forEach(k => counts[k] = 7);
    }
    for (let attempt = 0; attempt < 400; attempt++) {
      const pool = [];
      Object.entries(counts).forEach(([k, n]) => { for (let i = 0; i < n; i++) pool.push(k); });
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      const week = [[], [], [], [], [], [], []];
      let ok = true;
      for (let d = 1; d <= 6 && ok; d++) {
        for (let p = 0; p < 9; p++) {
          const idx = pool.findIndex(k => week[d].filter(x => x === k).length < (k === 'pe' || k === 'study' ? 1 : 2) && !(k === 'pe' && p < 2) && week[d][p - 1] !== k);
          if (idx < 0) { ok = false; break; }
          week[d].push(pool.splice(idx, 1)[0]);
        }
      }
      if (!ok) continue;
      week[0] = [null, null, 'chi', 'math', 'eng'];
      const sundayPool = D.CORE.slice().sort(() => r() - 0.5);
      week[0] = [null, null].concat(sundayPool);
      st.timetable = week;
      return;
    }
    // 兜底
    const en = enrolled();
    st.timetable = [0, 1, 2, 3, 4, 5, 6].map(d => Array.from({ length: 9 }, (_, p) => en[(d * 9 + p) % en.length]));
  }

  // ───────────────────────── 一天的安排 ─────────────────────────
  function planDay(idx) {
    if (idx > D.GAOKAO.e) return { type: 'end', slots: [] };
    const t = D.termOf(idx);
    if (!t) return { type: 'vacation', slots: [] };
    if (idx >= D.MILITARY.s && idx <= D.MILITARY.e) return { type: 'military', slots: D.cloneSlots(D.MILITARY_DAY) };
    if (isHoliday(idx)) return { type: 'holiday', slots: [] };
    if (idx >= D.GAOKAO.s) return { type: 'gaokao', slots: gaokaoDay(idx - D.GAOKAO.s + 1) };
    const ex = examCal[idx];
    if (ex) return { type: 'exam', exam: ex, slots: D.examDay(examSessions(ex.dayNo)) };
    const wd = D.dateOf(idx).wd;
    if (wd === 6 && isBigRestSat(idx)) return { type: 'bigrest', slots: D.cloneSlots(D.BIGREST_SAT) };
    if (wd === 0) {
      if (isBigRestSat(idx - 1)) return { type: 'return', slots: D.cloneSlots(D.RETURN_SUN) };
      return { type: 'sunday', slots: D.cloneSlots(D.SUNDAY_DAY) };
    }
    return { type: 'normal', slots: D.cloneSlots(D.NORMAL_DAY) };
  }
  function examSessions(dayNo) {
    if (!st.track.first) {
      return dayNo === 1 ? [['chi'], ['math'], ['eng']] : [['phy', 'chem'], ['bio', 'pol'], ['his', 'geo']];
    }
    return dayNo === 1 ? [['chi'], ['math'], ['eng']] : [[st.track.first], [st.track.second[0]], [st.track.second[1]]];
  }
  function gaokaoDay(n) {
    const S = (id, a, b, kind, label, loc, act, extra) => Object.assign({ id, start: a, end: b, kind, label, loc, act }, extra || {});
    const subs = n === 1 ? [['chi'], ['math']] : n === 2 ? [[st.track.first || 'phy'], ['eng']] : [[st.track.second[0] || 'chem'], [st.track.second[1] || 'bio']];
    return [
      S('wake', 390, 420, 'gk_wake', '起床', 'dorm', 'wake'),
      S('bf', 420, 460, 'meal', '早饭', 'canteen', 'eat', { meal: 'bf' }),
      S('go', 460, 540, 'gk_go', '前往考点', 'gate', 'free'),
      S('ex1', 540, 690, 'exam', '高考', 'exam', 'exam', { subjs: subs[0], gaokao: true }),
      S('lunch', 690, 750, 'meal', '午饭', 'canteen', 'eat', { meal: 'lunch' }),
      S('nap', 750, 870, 'nap', '午休', 'dorm', 'nap'),
      S('ex2', 900, 1020, 'exam', '高考', 'exam', 'exam', { subjs: subs[1], gaokao: true }),
      S('dinner', 1050, 1110, 'meal', '晚饭', 'canteen', 'eat', { meal: 'dinner' }),
      S('ss2', 1110, 1290, 'gk_eve', n === 3 ? '结束了' : '考前回顾', 'classroom', 'selfstudy'),
      S('wash', 1290, 1320, 'wash', '洗漱', 'dorm', 'free'),
      S('sleep', 1320, 1770, 'sleep', '熄灯', 'dorm', 'sleep'),
    ];
  }

  function rollWeather() {
    const s = season();
    const m = D.dateOf(st.day).m;
    const table = s === 'winter' ? [['clear', 42], ['cloudy', 20], ['snow', 12], ['smog', 26]]
      : s === 'spring' ? [['clear', 55], ['cloudy', 25], ['rain', 12], ['smog', 8]]
        : s === 'summer' ? [['clear', 50], ['cloudy', 18], ['rain', 32]]
          : [['clear', 58], ['cloudy', 24], ['rain', 10], ['smog', m === 11 ? 16 : 4]];
    // 连续性：有一半概率保持昨天的天气
    const keep = chance(0.45) && table.some(r => r[0] === st.weather);
    if (!keep) st.weather = wpick(table, r => r[1])[0];
    if (st.weather === 'snow') {
      count('snow');
      if (!st.flags.firstSnow) { st.flags.firstSnow = st.day; }
    }
  }

  // ───────────────────────── 日循环 ─────────────────────────
  function beginDay(first) {
    st.notes = [];
    const plan = planDay(st.day);
    if (plan.type === 'end') { st.over = 'gaokao'; return; }
    if ((plan.type === 'vacation' || plan.type === 'holiday') && st.pendingResult) { enqueue({ type: 'result', exam: st.pendingResult }); st.pendingResult = null; }
    if (plan.type === 'vacation') { enqueue({ type: 'vacation' }); st.slots = []; return; }
    if (plan.type === 'holiday') { enqueue({ type: 'home', holiday: true }); st.slots = []; return; }
    const t = term();
    if (t && st.termId !== t.id) termStart(t);
    if (D.dateOf(st.day).wd === 1) { st.disc.week = 0; st.disc.weekCrit = false; }
    rollWeather();
    st.slots = plan.slots;
    prepSlots(st.day);
    st.dayType = plan.type;
    st.slotIdx = 0;
    st.minute = st.slots[0].start;
    st.dayEvents = 0;
    const g = grade();
    st.dayBudget = wpick([[0, g === 3 ? 64 : 55], [1, g === 3 ? 33 : 38], [2, g === 3 ? 3 : 7]], r => r[1])[0];
    if (plan.type === 'exam' && plan.exam.dayNo === 1) {
      st.curExam = { name: plan.exam.name, day: st.day, term: plan.exam.term, scores: {}, cond: {} };
      log(`今天是${plan.exam.name}。`, 'hl');
      add('stress', 6);
    }
    startSlot();
  }

  function termStart(t) {
    const prev = st.termId;
    st.termId = t.id;
    // 学期总结类成就
    if (prev) {
      if (st.counters.termDeduct === 0) ach('clean_term');
      if (st.counters.termFlash === 0 && st.counters.termNoSleep !== 1) ach('early_bird');
    }
    st.counters.termDeduct = 0; st.counters.termFlash = 0; st.counters.termSick = 0; st.counters.termNoSleep = 0;
    st.disc.term = 0; st.disc.termParents = false;
    if (t.id === 'g2a' && st.track.first) reassignClass('分班');
    if (t.id === 'g3a') reassignClass('高三调班');
    genTimetable();
    st.hw = {};
    enqueue({ type: 'term', term: t });
  }

  function reassignClass(why) {
    const last = st.exams.length ? st.exams[st.exams.length - 1].rank : 800;
    const old = st.classType;
    const nt = last <= 120 ? 'elite' : last <= 600 ? 'exp' : 'std';
    st.classType = nt;
    st.classNo = nt === 'elite' ? 1 + (last % 2) : nt === 'exp' ? 3 + (last % 10) : 13 + (last % 20);
    const order = { std: 0, exp: 1, elite: 2 };
    if (order[nt] > order[old]) { ach('class_up'); add('mood', 8); add('stress', 4); }
    if (order[nt] < order[old]) { add('mood', -8); add('stress', 5); }
    st.flags.lastReassign = { why, from: old, to: nt, no: st.classNo };
  }

  function curSlot() { return st.slots && st.slots[st.slotIdx]; }
  function prepSlots(day) {
    const wd = D.dateOf(day).wd;
    (st.slots || []).forEach(s => {
      if (s.kind !== 'class') return;
      s.subj = st.timetable ? (st.timetable[wd] || [])[s.p] : 'math';
      if (!s.subj) s.subj = 'math';
      if (s.subj === 'pe') { s.label = '体育课'; s.loc = 'field'; s.act = 'free'; }
      else if (s.subj === 'study') { s.label = '自习课'; s.act = 'selfstudy'; }
      else s.label = D.SUBJ[s.subj].name + '课';
    });
  }

  function startSlot() {
    const s = curSlot(); if (!s) return;
    st.minute = Math.max(st.minute, s.start);
    if (s.kind === 'run' && (st.weather === 'rain' || (st.weather === 'smog' && chance(0.7)))) {
      s.cancel = true; s.label = st.weather === 'rain' ? '跑操取消（下雨）· 室内自习' : '雾霾 · 跑操取消'; s.loc = 'classroom'; s.act = 'selfstudy';
    }
    if (s.kind === 'free') enqueue({ type: 'free' });
    if (s.kind === 'gohome') enqueue({ type: 'home' });
    // 事件
    if (HS.EVX) {
      const story = HS.EVX.story(api, s);
      if (story) { enqueue({ type: 'event', ev: story }); }
      else if (st.dayEvents < st.dayBudget && s.kind !== 'sleep' && !queue.length) {
        const pRoll = s.kind === 'class' || s.kind === 'break' ? 0.12 : 0.2;
        if (chance(pRoll)) {
          const ev = HS.EVX.random(api, s);
          if (ev) { st.dayEvents++; enqueue({ type: 'event', ev }); }
        }
      }
      s.caption = HS.EVX.caption(api, s);
    }
    if (s.kind === 'class' && st.timetable && s.p === 0 && st.dayType === 'normal') checkHomework();
    hooks.change('slot', s);
  }

  // 前一天作业没写完 → 被查
  function checkHomework() {
    const missed = st.hwMissed || 0;
    st.hwMissed = 0;
    if (missed < 8) return;
    const p = clamp(0.15 + missed / 160, 0, 0.85);
    if (chance(p)) {
      const k = pick(enrolled());
      const T = D.TEACHERS[k];
      if (missed > 60 && chance(0.4)) deduct(`${D.SUBJ[k].name}作业未完成`, 1);
      else { add('stress', 4); add('mood', -4); rel('teacher', -1.5); log(`${T.call}收作业时发现你的${D.SUBJ[k].name}作业没写完，当着全班的面点了你的名。`, 'bad'); }
    }
  }

  function finishSlot(s) {
    const dur = Math.max(0, Math.min(s.end, 1440 + 330) - s.start);
    const R = st.routine;
    const F = focus();
    const E = (rate, mins) => add('energy', -rate * (mins == null ? dur : mins) * (perk() === 'grit' ? 0.92 : 1));
    switch (s.kind) {
      case 'wake': {
        E(0.03);
        if (st.day === 0 || !st.done.ach_first_bell) ach('first_bell');
        break;
      }
      case 'run': {
        if (s.cancel) { E(0.06); study(dur * 0.8); break; }
        const mult = has('iron') ? 0.6 : 1;
        count('runs');
        if (st.counters.runs === 1) ach('first_run');
        if (st.counters.runs === 500) ach('run500');
        if (R.run === 'hard') { E(0.3 * mult); add('stress', -0.9); add('mood', 0.3); add('health', 0.2); }
        else if (R.run === 'recite') { E(0.3 * mult); recite(['eng', 'chi', 'pol', 'his', 'geo', 'bio'], s.id === 'run1' ? 0.55 : 0.8); add('stress', -0.15); add('health', 0.1); }
        else { E(0.18 * mult); add('health', 0.05); if (chance(caughtP(0.04))) deduct('跑操不齐、口号声音小', 1); }
        break;
      }
      case 'drill': { E(0.12 * (has('iron') ? 0.7 : 1)); add('health', 0.05); if (s.id === 'drill2') add('stress', -0.5); break; }
      case 'orient': { E(0.03); add('stress', 0.4); break; }
      case 'read': {
        E(0.08);
        const amt = dur / 30;
        if (R.read === 'doze') { add('energy', 4 * amt); if (chance(caughtP(0.07))) deduct('早读打瞌睡', 1); }
        else if (R.read === 'eng') { recite(['eng'], 0.8 * amt); practice('eng', 5 * amt, 0.6); }
        else if (R.read === 'chi') { recite(['chi'], 0.8 * amt); }
        else recite(['pol', 'his', 'geo', 'bio'], 1.3 * amt);
        break;
      }
      case 'meal': {
        const cost = { bf: 3, lunch: 7, dinner: 6 }[s.meal] || 6;
        if (st.money >= cost) { add('money', -cost); }
        else { add('energy', -4); add('mood', -3); add('health', -1); note('饭卡没钱了'); if (!st.flags.brokeWarned) { st.flags.brokeWarned = 1; log('饭卡余额不足。你只能啃干粮。', 'bad'); } break; }
        st.flags.brokeWarned = 0;
        if (R.meal === 'sprint') {
          add('energy', 2); add('health', -0.03); add('mood', -0.1); count('sprint');
          if (st.counters.sprint === 100) ach('sprint100');
          study(10);
        } else if (R.meal === 'friends') {
          add('energy', 3.5); add('mood', 1.2); add('stress', -0.8); rel(pick(['roommate', 'deskmate', 'roommate2']), 0.5);
          if (chance(caughtP(0.025))) deduct('就餐时大声说话', 1);
        } else { add('energy', 2.5); add('mood', 0.15); }
        break;
      }
      case 'study': {
        E(K.eStudy);
        study(s.mins || dur, s.evening ? 'evening' : st.slotIdx);
        break;
      }
      case 'class': {
        const k = s.subj;
        if (k === 'pe') {
          if (s.taken) { lecture(s.taken, F); E(0.1); add('mood', -1); break; }
          E(0.06); add('mood', 3); add('stress', -3); add('health', 0.6); break;
        }
        if (k === 'study') { E(K.eStudy); study(dur, st.slotIdx); break; }
        let mode = R.cls;
        if (mode === 'stand') {
          if (st.stats.energy < 42) { E(K.eClass + 0.04); lecture(k, Math.min(1.1, F + 0.18)); }
          else { E(K.eClass); lecture(k, F); }
        } else if (mode === 'own') {
          E(K.eClass); lecture(k, F, 0.3); practice(weakest(), dur * 0.85, 0.8);
          if (chance(caughtP(0.035))) { add('stress', 3); rel('teacher', -2); log(`${D.TEACHERS[k].call}走到你身边，敲了敲你的桌子："听课。"`, 'bad'); }
        } else if (mode === 'doze') {
          add('energy', st.stats.energy > 70 ? 1.5 : 5.5); lecture(k, 0.05, 0.1);
          if (chance(caughtP(0.03))) deduct(`${D.SUBJ[k].name}课睡觉`, 1);
        } else {
          E(K.eClass); lecture(k, F);
          if (st.stats.energy < 22 && chance(0.25)) { note('上课睡着了'); add('energy', 3); if (chance(caughtP(0.25))) deduct(`${D.SUBJ[k].name}课睡觉`, 1); }
        }
        if (D.SUBJ[k] && st.hw) st.hw[k] = (st.hw[k] || 0) + (grade() === 3 ? 21 : grade() === 2 ? 19 : 17);
        st.lastClass = k;
        break;
      }
      case 'break': {
        const b = R.brk;
        if (b === 'nap') add('energy', 1.4);
        else if (b === 'ask') { const k = st.lastClass || 'math'; if (st.subj[k]) { st.subj[k].m = clamp(st.subj[k].m + K.ask * F * (1 - st.subj[k].m / 110) * share(), 0, 100); st.subj[k].stab = clamp(st.subj[k].stab + 0.2, 0, 100); } rel('teacher', 0.12); E(0.03); }
        else if (b === 'drill') { E(0.08); practice(weakest(), dur, 0.9); }
        else { add('mood', 0.8); add('stress', -0.6); rel(pick(['deskmate', 'crush', 'roommate']), 0.2); }
        break;
      }
      case 'nap': {
        const n = R.nap;
        if (n === 'study') { st.napH = 0; E(0.05); practice(weakest(), 50, 0.75); if (chance(caughtP(0.13))) deduct('午休时间看书', 1); }
        else if (n === 'think') { st.napH = 0.3; add('energy', 6); add('stress', -1); }
        else {
          const q = 1 - Math.max(0, st.stats.stress - 65) / 70;
          st.napH = 0.9 * q * (dur / 80);
          add('energy', 16 * q * (dur / 80));
        }
        break;
      }
      case 'news': {
        if (R.news === 'work') { E(0.08); study(dur * 0.9); if (chance(caughtP(0.05))) { add('stress', 2); log('杜老师："新闻时间都不抬头？你这时政本是空的吧？"', 'bad'); } }
        else { add('energy', 1.2); add('mood', 0.1); if (enrolled().includes('pol')) recite(['pol'], 0.5); }
        if (st.pendingResult) { enqueue({ type: 'result', exam: st.pendingResult }); st.pendingResult = null; }
        break;
      }
      case 'wash': { E(0.02); break; }
      case 'exam': { E(0.11); doExamSession(s); break; }
      case 'quiz': { E(0.1); doQuiz(); break; }
      case 'free': case 'gohome': break;
      case 'gk_wake': case 'gk_go': { add('stress', 2); break; }
      case 'gk_eve': { add('energy', 4); break; }
      case 'sleep': { doSleep(); break; }
    }
  }

  function doSleep() {
    const R = st.routine;
    let mode = R.night;
    if (mode === 'phone' && !st.items.phone) mode = 'sleep';
    if (st.dayType === 'exam' || st.dayType === 'gaokao') { if (mode !== 'sleep' && mode !== 'talk') mode = 'sleep'; }
    let h = 7.5;
    if (mode === 'flash30') {
      h = 7.0; practiceNight(30); count('flash'); count('termFlash'); st.counters.termNoSleep = 1;
      if (st.counters.flash === 30) ach('flash30');
      if (chance(caughtP(0.035))) deduct('熄灯后打手电筒', 1);
    } else if (mode === 'flash60') {
      h = 6.5; practiceNight(60); count('flash'); count('termFlash'); st.counters.termNoSleep = 1;
      if (st.counters.flash === 30) ach('flash30');
      if (chance(caughtP(0.06))) deduct('熄灯后打手电筒', 1);
    } else if (mode === 'talk') {
      h = 7.0; add('mood', 3); add('stress', -3); rel('roommate', 1); rel('roommate2', 0.6);
      if (chance(caughtP(0.08))) deduct('熄灯后宿舍说话', 1);
    } else if (mode === 'phone') {
      h = 6.4; add('mood', 6); add('stress', -6); st.counters.termNoSleep = 1;
      if (chance(caughtP(0.07))) { enqueue({ type: 'event', ev: HS.EVX.byId('phone_caught') }); }
    }
    // 失眠
    const sx = st.stats.stress;
    if (sx > 66) { const lose = rand() * (sx - 66) / 34 * 1.6; h -= lose; if (lose > 0.8) note('失眠'); }
    if (st.sick) h -= 0.3;
    h = Math.max(3, h);
    const need = has('shortsleep') ? 7.4 : 8.4;
    st.stats.debt = clamp(st.stats.debt + need - h - st.napH - 0.2, 0, 40);
    if (st.stats.debt > 15) ach('allnighter');
    st.lastSleep = h;
    count('nights'); count('sleepSum', h);
    const q = 1 - Math.max(0, sx - 70) / 100;
    st.stats.energy = clamp(20 + 10 * h * q - 2.2 * st.stats.debt + (st.stats.health - 70) / 8, 8, 100);
    if (has('nightowl')) st.stats.energy = clamp(st.stats.energy - 4, 5, 100);
    st.napH = 0;
    endDay();
  }
  function practiceNight(min) {
    const saveMin = st.minute; st.minute = 1330;
    freeStudy(min, st.routine.study === 'skiphw' ? 'weak' : st.routine.study === 'mistake' ? 'mistake' : 'weak');
    st.minute = saveMin;
  }

  // ───────────────────────── 考试 ─────────────────────────
  function fracOf(e, d, k) { const x = (e - 50 - d) / 12; const top = k === 'chi' ? 0.79 : 0.85; return 0.12 + top / (1 + Math.exp(-x)); }
  // 学科难度差异：语文很难考到高分，英语相对容易
  const SUBJ_D = { chi: 4, math: 2, eng: -1, phy: 1, chem: 0, bio: 0, pol: 1, his: 1, geo: 1 };
  function examCond() {
    let F = focus();
    let c = 0.86 + 0.14 * Math.min(1.15, F);
    if (has('clutch')) c += 0.02;
    if (has('fasthand')) c += 0.01;
    return c;
  }
  function playerScore(k, d) {
    const s = st.subj[k];
    const c = examCond();
    const sigma = (2.6 + Math.max(0, st.stats.stress - 60) * 0.08) * (has('clutch') ? 0.7 : 1);
    let e = eff(k) * c + st.mistakeQ / 100 * 2.5 + Math.min(2, st.exams.length * 0.12) + gauss() * sigma;
    if (st.flags.examBuff) { e += st.flags.examBuff; }
    const f = clamp(fracOf(e, d + SUBJ_D[k], k) + gauss() * 0.012, 0.04, 0.995);
    return { score: Math.round(D.SUBJ[k].full * f), eff: e };
  }
  function npcScore(i, k, d, idx, r) {
    const c = cohort[i];
    const yrs = idx / 365;
    const e = cohortMu(idx) + 12 * c.z + 10 * c.g * yrs + c.o[k] + gauss(r) * 3.5;
    return Math.round(D.SUBJ[k].full * clamp(fracOf(e, d + SUBJ_D[k], k), 0.04, 0.995));
  }
  function namedNpcEff(who, idx) {
    const c = st.cast[who];
    let z = c.z;
    if (who === 'roommate') z += (st.flags.zhBoost || 0) - (st.flags.zhDrop || 0);
    if (who === 'deskmate') z -= (st.flags.cmDrop || 0);
    return cohortMu(idx) + 12 * z;
  }
  function examDiff(name, day) { if (/高考/.test(name)) return K.dGk; return K.dStart - K.dShift * (day == null ? st.day : day) / TOTAL_DAYS - (/模/.test(name) ? 1 : 0); }

  function doExamSession(s) {
    const ex = st.curExam;
    const isGk = !!s.gaokao;
    const d = isGk ? K.dGk : examDiff(ex ? ex.name : '');
    (s.subjs || []).forEach(k => {
      const r = playerScore(k, d);
      if (isGk) { st.gaokao = st.gaokao || { scores: {}, eff: {} }; st.gaokao.scores[k] = r.score; st.gaokao.eff[k] = r.eff; }
      else if (ex) { ex.scores[k] = r.score; ex.cond[k] = r.eff; }
    });
    add('stress', isGk ? 2 : 1.2);
    st.flags.examBuff = 0;
    // 第二天最后一场结束 → 出成绩
    const last = st.slots.filter(x => x.kind === 'exam').slice(-1)[0];
    if (!isGk && ex && s === last && planDay(st.day).exam && planDay(st.day).exam.dayNo === 2) finalizeExam();
    if (isGk && st.day === D.GAOKAO.e && s === last) { st.gkDone = true; }
  }

  function finalizeExam() {
    const ex = st.curExam; if (!ex) return;
    const d = examDiff(ex.name, ex.day);
    const keys = Object.keys(ex.scores);
    const total = keys.reduce((a, k) => a + ex.scores[k], 0);
    const full = keys.reduce((a, k) => a + D.SUBJ[k].full, 0);
    const r = mkRng(st.seed + ex.day * 101);
    let better = 0;
    const subjRank = {}; keys.forEach(k => subjRank[k] = 1);
    const sample = [];
    for (let i = 0; i < COHORT_N; i++) {
      let t = 0;
      keys.forEach(k => { const sc = npcScore(i, k, d, ex.day, r); t += sc; if (sc > ex.scores[k]) subjRank[k]++; });
      if (t > total) better++;
      if (i < 400) sample.push(t);
    }
    const rank = better + 1;
    // 具名同学
    const named = {};
    ['rival', 'deskmate', 'crush', 'roommate', 'roommate2'].forEach(w => {
      const e = namedNpcEff(w, ex.day);
      let t = 0; keys.forEach(k => t += Math.round(D.SUBJ[k].full * clamp(fracOf(e + gauss(r) * 3, d + SUBJ_D[k], k), 0.04, 0.99)));
      // 估算名次
      let b = 0; sample.forEach(x => { if (x > t) b++; });
      named[w] = { total: t, rank: Math.max(1, Math.round(b / sample.length * COHORT_N) + 1) };
    });
    const prev = st.exams.length ? st.exams[st.exams.length - 1] : null;
    const classSize = 52;
    const band = st.classType === 'elite' ? [1, 120] : st.classType === 'exp' ? [121, 600] : [601, COHORT_N];
    let crank = Math.round((rank - band[0]) / (band[1] - band[0] + 1) * classSize) + 1;
    crank = clamp(crank, 1, classSize);
    const avgEff = keys.reduce((a, k) => a + eff(k), 0) / keys.length;
    const rec = { avgEff, name: ex.name, day: ex.day, scores: ex.scores, total, full, rank, classRank: crank, subjRank, named, prev: prev ? prev.rank : null, grade: grade(), term: ex.term };
    st.exams.push(rec);
    st.curExam = null;
    st.pendingResult = rec;
    if (rank < st.peakRank) st.peakRank = rank;
    st.lastRank = rank;
  }

  function doQuiz() {
    const en = enrolled();
    const wk = weekOfTerm(st.day);
    const ks = [en[(wk * 2) % en.length], en[(wk * 2 + 1) % en.length]];
    const out = ks.map(k => {
      const qd = examDiff('周测') - 1;
      const r = playerScore(k, qd);
      const avg = Math.round(D.SUBJ[k].full * fracOf(cohortMu(st.day), qd + SUBJ_D[k], k));
      return { k, score: r.score, avg };
    });
    st.quizzes.push({ d: st.day, out });
    const txt = out.map(o => `${D.SUBJ[o.k].name} ${o.score}/${D.SUBJ[o.k].full}（年级均分 ${o.avg}）`).join('，');
    const good = out.every(o => o.score >= o.avg);
    log(`周测：${txt}`, good ? 'good' : 'warn');
    add('stress', good ? 0.5 : 2.5); add('mood', good ? 2 : -2);
  }

  // 高考赋分
  function assign(k, raw) {
    const r = mkRng(st.seed + 999 + k.length);
    const arr = [];
    const mu = cohortMu(D.GAOKAO.s) - 15;
    for (let i = 0; i < COHORT_N; i++) {
      const e = mu + 16 * gauss(r);
      arr.push(Math.round(D.SUBJ[k].full * clamp(fracOf(e, K.dGk + SUBJ_D[k], k), 0.04, 0.995)));
    }
    const below = arr.filter(x => x < raw).length + arr.filter(x => x === raw).length / 2;
    const pct = below / COHORT_N; // 0..1，越大越好
    const top = 1 - pct;
    const bands = [[0.15, 86, 100], [0.50, 71, 85], [0.85, 56, 70], [0.98, 41, 55], [1.0, 30, 40]];
    let lo = 0;
    for (const [cut, a, b] of bands) {
      if (top <= cut) { const pos = (top - lo) / (cut - lo); return Math.round(b - pos * (b - a)); }
      lo = cut;
    }
    return 30;
  }
  function gaokaoResult() {
    const g = st.gaokao; if (!g) return null;
    if (g.final) return g.final;
    const first = st.track.first || 'phy';
    const sec = st.track.second.length ? st.track.second : ['chem', 'bio'];
    const parts = [];
    let total = 0;
    D.CORE.concat([first]).forEach(k => { const v = g.scores[k] || 0; parts.push({ k, raw: v, final: v }); total += v; });
    sec.forEach(k => { const raw = g.scores[k] || 0; const f = assign(k, raw); parts.push({ k, raw, final: f, assigned: true }); total += f; });
    if (st.flags.compAward === 1) total += 0; // 强基破格在录取阶段体现
    // 省位次估算（河北 物理类约 33 万人；按近年一分一段表的大致形状插值）
    const PTS = [[750, 1], [710, 120], [700, 300], [690, 650], [680, 1300], [665, 3000], [650, 6000], [630, 12000], [610, 20000], [590, 31000], [570, 44000], [550, 59000], [520, 85000], [490, 115000], [460, 150000], [430, 185000], [380, 235000], [300, 290000], [200, 322000], [0, 330000]];
    let provRank = 330000;
    for (let i = 0; i < PTS.length - 1; i++) {
      const [a, ra] = PTS[i], [b, rb] = PTS[i + 1];
      if (total <= a && total >= b) { const t = (a - total) / (a - b); provRank = Math.round(Math.exp(Math.log(ra) + t * (Math.log(rb) - Math.log(ra)))); break; }
    }
    if (first === 'his') provRank = Math.round(provRank * 0.55);
    g.final = { parts, total, provRank, track: first };
    return g.final;
  }

  // ───────────────────────── 日终 ─────────────────────────
  function endDay() {
    const s = st.stats;
    const g = grade();
    // 遗忘
    enrolled().forEach(k => {
      const x = st.subj[k];
      const mem = has('memory') && D.SUBJ[k].recall >= 0.5 ? 0.7 : 1;
      x.m -= x.m * K.fm * mem / (1 + x.stab / K.sm);
      x.p -= x.p * K.fp / (1 + x.stab / K.sp);
      x.stab *= 1 - K.sd;
    });
    st.mistakeQ = clamp(st.mistakeQ * 0.997, 0, 100);
    // 作业未完成
    st.hwMissed = hwRemaining();
    st.hw = {};
    // 心情/压力漂移
    const nextEx = Object.keys(examCal).map(Number).filter(x => x > st.day).sort((a, b) => a - b)[0];
    const near = nextEx != null && nextEx - st.day <= 4 ? 7 : 0;
    const gkNear = daysToGaokao() < 100 ? (100 - daysToGaokao()) / 20 : 0;
    const base = (g === 1 ? 38 : g === 2 ? 45 : 50) + near + gkNear;
    s.stress = clamp(s.stress + (base - s.stress) * 0.06 + 0.2 * stressMult(), 0, 100);
    s.mood = clamp(s.mood + ((g === 1 ? 52 : g === 2 ? 49 : 47) - s.mood) * 0.06, 0, 100);
    if (st.weather === 'smog') s.mood = clamp(s.mood - 1.2, 0, 100);
    if (st.weather === 'snow') s.mood = clamp(s.mood + 1.5, 0, 100);
    if (s.stress > 75) s.mood = clamp(s.mood - (s.stress - 75) / 18, 0, 100);
    // 健康
    let dh = 0.18;
    if (s.debt > 4) dh -= (s.debt - 4) * 0.12;
    if (s.energy < 25) dh -= 0.6;
    if (season() === 'winter') dh -= 0.3;
    if (s.stress > 70) dh -= (s.stress - 70) * 0.02;
    if (st.money <= 1) dh -= 0.8;
    if (has('iron')) dh += 0.3;
    s.health = clamp(s.health + dh, 0, 100);
    st.laundry++;
    // 生病
    if (st.sick > 0) { st.sick--; if (st.sick === 0) log(`${st.sickName}好了。`, 'good'); }
    else {
      let p = s.health < 50 ? (50 - s.health) / 260 : 0;
      if (season() === 'winter') p += 0.004;
      if (has('iron')) p *= 0.5;
      if (chance(p)) enqueue({ type: 'event', ev: HS.EVX.byId('sick') });
    }
    // 崩溃保护
    if (s.stress >= 96 && s.mood <= 8 && (s.debt > 3 || s.energy < 35)) st.flags.edge = (st.flags.edge || 0) + 1; else st.flags.edge = 0;
    if (st.flags.edge === 2 && !st.flags.edgeWarned) { st.flags.edgeWarned = st.day; log('你已经连续好几天睡不着、吃不下了。也许该停下来喘口气。', 'bad'); }
    if (st.flags.edge >= 4) { st.flags.edge = 0; enqueue({ type: 'event', ev: HS.EVX.byId('breakdown') }); }
    // 纪律后果
    if (st.disc.week >= 3 && !st.disc.weekCrit) { st.disc.weekCrit = true; enqueue({ type: 'critique' }); }
    if (st.disc.term >= 9 && !st.disc.termParents) { st.disc.termParents = true; enqueue({ type: 'event', ev: HS.EVX.byId('parents_called') }); }
    // 成就/统计
    if (st.counters.penMin / 600 >= 100) ach('pen100');
    if (st.lastRank) { if (st.lastRank <= 500) ach('top500'); if (st.lastRank <= 100) ach('top100'); if (st.lastRank <= 10) ach('top10'); if (st.lastRank === 1) ach('top1'); }
    // 日记
    if (HS.EVX) { const line = HS.EVX.diary(api); if (line) st.diary.push({ d: st.day, text: line }); }
    hooks.change('day');
    // 进入下一天
    st.day++;
    if (st.gkDone || st.day > D.GAOKAO.e) { st.over = 'gaokao'; st.slots = []; enqueue({ type: 'gaokao_end' }); return; }
    beginDay();
  }

  // ───────────────────────── 推进 ─────────────────────────
  // 返回 true 表示需要暂停（有交互待处理）
  function advance(dm) {
    if (!st || st.over) return true;
    if (queue.length) return true;
    let s = curSlot();
    if (!s) { // 当天无安排（假期等），等待交互
      if (!queue.length) beginDay();
      return true;
    }
    st.minute += dm;
    let guard = 0;
    while (s && st.minute >= s.end && guard++ < 60) {
      finishSlot(s);
      if (st.over) return true;
      if (s.kind === 'sleep') { /* endDay 已经开启新的一天 */ s = curSlot(); if (queue.length) return true; continue; }
      st.slotIdx++;
      s = curSlot();
      if (!s) { return true; }
      startSlot();
      if (queue.length) { st.minute = s.start; return true; }
    }
    return queue.length > 0;
  }

  // 跳到当前时段结束
  function skipSlot() { const s = curSlot(); if (!s) return advance(0); return advance(s.end - st.minute + 0.01); }

  // ───────────────────────── 自由时间 / 回家 / 假期 ─────────────────────────
  function applyActs(list, ctx) {
    const res = [];
    list.forEach(id => {
      const a = HS.ACTS[ctx].find(x => x.id === id);
      if (a) { const r = a.run(api); if (r) res.push(r); }
    });
    return res;
  }
  function resolveFree(ids) { const r = applyActs(ids, 'free'); return r; }
  function resolveHome(ids, holiday) {
    const r = applyActs(ids, 'home');
    // 回家必然：生活费、睡个好觉
    st.money += st.allowance * (holiday ? 0.35 : 1);
    add('debt', -3); add('energy', 30); add('stress', -6); rel('parents', 2);
    st.laundry = 0;
    if (holiday) {
      const h = D.HOLIDAYS.find(h => st.day >= h.s && st.day <= h.e);
      if (h) st.day = h.e + 1;
      beginDay();
    } else {
      // 周六下午回家 → 周日傍晚返校
      st.day += 1;
      st.notes = [];
      st.slots = D.cloneSlots(D.RETURN_SUN);
      st.dayType = 'return';
      st.slotIdx = 0; st.minute = st.slots[0].start; st.dayEvents = 0; st.dayBudget = 1;
      rollWeather();
      startSlot();
    }
    return r;
  }
  function resolveVacation(plan) {
    // plan: {id: weeks}
    const v = D.VACATIONS.find(x => x.after === st.termId) || { weeks: 2 };
    const res = [];
    Object.entries(plan).forEach(([id, w]) => {
      const a = HS.ACTS.vac.find(x => x.id === id);
      if (a && w > 0) { const r = a.run(api, w); if (r) res.push(r); }
    });
    // 假期一般性恢复
    st.stats.debt = Math.max(0, st.stats.debt - 6 * v.weeks);
    st.stats.energy = 95; st.stats.health = clamp(st.stats.health + 8, 0, 100);
    st.stats.stress = clamp(st.stats.stress - 8, 0, 100);
    st.money += st.allowance;
    // 遗忘：假期时间
    enrolled().forEach(k => { const x = st.subj[k]; x.m -= x.m * 0.0015 * v.weeks * 7 / (1 + x.stab / 30); x.p -= x.p * 0.002 * v.weeks * 7 / (1 + x.stab / 40); });
    const next = D.TERMS.find(t => t.s > st.day);
    st.day = next ? next.s : D.GAOKAO.s;
    beginDay();
    return res;
  }

  // ───────────────────────── 选科 / 检讨书 ─────────────────────────
  function setTrack(first, second) {
    st.track.first = first; st.track.second = second.slice(0, 2);
    memory('选科', `你选了${D.SUBJ[first].name}、${D.SUBJ[second[0]].name}、${D.SUBJ[second[1]].name}。`);
    log(`选科确定：${D.SUBJ[first].name} + ${D.SUBJ[second[0]].name} + ${D.SUBJ[second[1]].name}`, 'hl');
  }
  function applyCritique(sincere) {
    count('crit'); st.disc.crit++;
    if (st.counters.crit >= 5) ach('selfcrit5');
    add('mood', -4); add('stress', 2);
    if (sincere >= 2) { rel('teacher', 3); return '老韩把检讨书看完，点了点头："写得还算实在。贴在桌角，每天看一遍。"'; }
    if (sincere >= 0) { rel('teacher', 0.5); return '老韩扫了一眼："字写得太潦草。下不为例。"'; }
    rel('teacher', -4); add('stress', 3);
    return '老韩看完，脸色沉了下来。"你这是检讨还是辩护？重写。明天早读前交给我。"';
  }

  // ───────────────────────── 存档 ─────────────────────────
  function save() {
    if (!st) return;
    const copy = Object.assign({}, st); delete copy.cast;
    try { localStorage.setItem('hs_save_v1', JSON.stringify(copy)); } catch (e) { }
  }
  function loadSaved() {
    try { const s = localStorage.getItem('hs_save_v1'); return s ? JSON.parse(s) : null; } catch (e) { return null; }
  }

  // ───────────────────────── 对事件公开的 API ─────────────────────────
  const api = {
    get s() { return st; },
    get cast() { return st.cast; },
    add, rel, learn, flag, count, note, log, memory, ach, deduct, chance, pick, gauss, rand,
    caughtP, focus, weakest, enrolled, grade, term, season, phase, daysToGaokao, has, perk, eff,
    practice: (k, min, e) => practice(k === 'weak' ? weakest() : k, min, e), recite, mistakeWork, lecture, enqueue,
    date: () => D.dateOf(st.day), weekOfTerm: () => weekOfTerm(st.day),
    name: () => st.player.name,
    ta: who => (who === 'player' ? st.player.gender : st.cast[who].g) === 'f' ? '她' : '他',
    nm: who => st.cast[who].name,
    item: (k, n) => { st.items[k] = Math.max(0, (st.items[k] || 0) + n); },
    sfx: n => hooks.sfx(n),
    nextExam: () => { const n = Object.keys(examCal).map(Number).filter(x => x >= st.day).sort((a, b) => a - b)[0]; return n == null ? null : Object.assign({ day: n }, examCal[n]); },
    lastExam: () => st.exams[st.exams.length - 1] || null,
    slot: () => curSlot(),
    skipDays: n => { // 回家休养等：跳过若干天
      for (let i = 0; i < n; i++) { enrolled().forEach(k => { const x = st.subj[k]; x.m -= x.m * 0.003; x.p -= x.p * 0.004; }); }
      st.day = Math.min(st.day + n, D.GAOKAO.s - 1);
      while ((!D.termOf(st.day) || isHoliday(st.day)) && st.day < D.GAOKAO.s - 1) st.day++;
      st.slots = [];
      // 跳过的日子里排队的回家/假期/自由时间已经失效
      for (let i = queue.length - 1; i >= 0; i--) if (['home', 'vacation', 'free'].includes(queue[i].type)) queue.splice(i, 1);
    },
  };

  return {
    newGame, load, loadSaved, save, advance, skipSlot, queue, hooks, api,
    get st() { return st; },
    curSlot, focus, focusParts, enrolled, grade, term, season, phase, daysToGaokao, weekOfTerm: () => weekOfTerm(st.day),
    planDay, beginDay, resolveFree, resolveHome, resolveVacation, gaokaoResult, cohortMu, eff, weakest,
    reassignClass, genTimetable, setTrack, applyCritique, examDiff, fracOf, hwRemaining, examCal: () => examCal, isBigRestSat, TOTAL_DAYS, COHORT_N,
    rand: () => rand(), K,
  };
})();
