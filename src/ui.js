import { clamp, hhmm, pad2 } from './util.js';
const h = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }, L = 'ABCDEF';
export const esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]);
export class UI {
  constructor(G) {
    this.G = G; const r = this.r = document.getElementById('ui');
    this.hud = h(`<div class="hud off"><div class="tl"><div class="clock">05:30</div><div class="phase"></div></div><div class="tr"><div class="days"></div><div class="dq"></div></div><div class="tasks"></div><div class="bl"><div class="m en"><label><span>精力</span><span class="v"></span></label><div class="bar"><i></i></div></div><div class="m sp"><label><span>心气</span><span class="v"></span></label><div class="bar"><i></i></div></div></div><div class="dot"></div><div class="alert"></div><div class="keys"></div></div>`); r.append(this.hud);
    this.prm = h('<div class="prompt hide"></div>'); this.sb = h('<div class="sub" style="opacity:0"></div>'); this.ts = h('<div class="toasts"></div>'); this.mk = h('<div class="wm hide"></div>'); r.append(this.prm, this.sb, this.ts, this.mk);
    this.cur = h('<div id="cur"><svg viewBox="0 0 22 22"><path d="M3 2l14 9-6.2 1.2L8 18z" fill="#fff" stroke="#111" stroke-width="1.4"/></svg></div>'); document.body.append(this.cur); this.cx = innerWidth / 2; this.cy = innerHeight / 2; this.modal = 0;
    this.$ = s => this.hud.querySelector(s);
  }
  // ── HUD ──
  tick(dt) {
    const S = this.G.S; if (S) { const c = Math.floor(this.G.min), sc = Math.floor(this.G.min * 60) % 60, t = hhmm(c); if (this._c !== t + sc) { this._c = t + sc; this.$('.clock').innerHTML = `${t}<small>:${pad2(sc)}</small>`; } for (const [k, q] of [['en', '.en'], ['sp', '.sp']]) { const v = Math.round(S[k]); if (this['_' + k] !== v) { this['_' + k] = v; const e = this.$(q); e.querySelector('i').style.width = v + '%'; e.querySelector('.v').textContent = v; e.classList.toggle('low', v < 25); } } }
    const f = this.G.locked && this.modal > 0; this.cur.style.display = f ? 'block' : 'none'; if (f) this.cur.style.transform = `translate(${this.cx}px,${this.cy}px)`;
    if (this.sbT > 0 && (this.sbT -= dt) <= 0) this.sb.style.opacity = 0;
  }
  move(dx, dy) { this.cx = clamp(this.cx + dx, 0, innerWidth - 4); this.cy = clamp(this.cy + dy, 0, innerHeight - 4); const e = document.elementFromPoint(this.cx, this.cy)?.closest?.('button'); if (e !== this._hv) { this._hv?.classList.remove('hv'); this._hv = e; if (e?.parentNode?.classList.contains('ops')) { [...e.parentNode.children].forEach(x => x.classList.toggle('sel', x === e)); } } }
  click() { const e = document.elementFromPoint(this.cx, this.cy)?.closest?.('button,input'); if (e) e.click(); }
  show(v) { this.hud.classList.toggle('off', !v); } phase(t, i = '') { this.$('.phase').innerHTML = `${t}<i>${i}</i>`; }
  days(n) { this.$('.days').innerHTML = n > 0 ? `距高考 <b>${n}</b> 天` : `<b>高考</b>`; } dq(n) { this.$('.dq').innerHTML = '量化扣分 ' + Array.from({ length: 10 }, (_, i) => `<span class="${i < n ? 'x' : ''}"></span>`).join(''); }
  tasks(a, t = '任务') { this.$('.tasks').innerHTML = a && a.length ? `<h4>${t}</h4>` + a.map(x => `<li class="${x.f ? 'f' : x.d ? 'd' : ''}">${x.t}${x.n ? `<em>${x.n}</em>` : ''}</li>`).join('') : ''; }
  keys(a) { this.$('.keys').innerHTML = (a || []).map(([k, t]) => `<span>${k ? `<kbd>${k}</kbd>` : ''}${t}</span>`).join(''); }
  dot(m) { const d = this.$('.dot'); d.classList.toggle('hide', m === 0); d.classList.toggle('ring', m === 2); } ring(p) { this.$('.dot').style.setProperty('--p', p * 100 + '%'); }
  alert(t, c = '') { const a = this.$('.alert'); if (t) a.textContent = t; a.className = 'alert ' + c + (t ? ' v' : ''); }
  prompt(k, t, p) { if (!k) { if (this._p) { this._p = ''; this.prm.classList.add('hide'); } return; } const id = k + t; if (this._p !== id) { this._p = id; this.prm.innerHTML = `<kbd>${k}</kbd><span>${t}</span><div class="pb"><i></i></div>`; this.prm.classList.remove('hide'); } const b = this.prm.querySelector('.pb'); b.style.display = p > 0 ? '' : 'none'; if (p > 0) b.firstChild.style.width = p * 100 + '%'; }
  toast(t, c = '', d = 2.6) { const e = h(`<div class="toast ${c}">${t}</div>`); this.ts.append(e); while (this.ts.children.length > 4) this.ts.firstChild.remove(); setTimeout(() => { e.style.opacity = 0; setTimeout(() => e.remove(), 400); }, d * 1000); }
  sub(t, d = 3, who) { this.sb.innerHTML = (who ? `<b>${who}</b>` : '') + t; this.sb.style.opacity = 1; this.sbT = d; }
  marker(t, pos, cam, y = 1.4) { if (!pos) { this.mk.classList.add('hide'); return; } const v = this._v ||= cam.position.clone(); v.set(pos.x, (pos.y || 0) + y, pos.z); const d = v.distanceTo(cam.position); v.project(cam); let x = v.x, yy = v.y; const back = v.z > 1; if (back) { x = -x; yy = -.8; } const o = Math.max(Math.abs(x) / .88, Math.abs(yy) / .8); if (o > 1 || back) { const k = Math.max(o, .01); x /= k; yy /= k; } this.mk.classList.remove('hide'); this.mk.style.transform = `translate(${(x * .5 + .5) * innerWidth}px,${(-yy * .5 + .5) * innerHeight}px) translate(-50%,-100%)`; const s = t + Math.round(d); if (this._mk !== s) { this._mk = s; this.mk.innerHTML = `${t}<small>${Math.round(d)}m</small><i></i>`; } }
  // ── 对话 ──
  async say(who, text, o = {}) {
    const G = this.G; this.modal++; const e = h(`<div class="sheet dlg on"><div class="who">${who || ''}</div><div class="tx"></div>${o.opts ? '<div class="ops hide"></div>' : '<div class="go">空格 继续</div>'}</div>`); if (!who) e.querySelector('.who').remove(); this.r.append(e); if (o.v) G.A.say(o.v, o.vo || {});
    const tx = e.querySelector('.tx'), full = text; let n = 0, res = -1, sel = 0, clicked = false; e.addEventListener('click', () => clicked = true); G.input.eat();
    try {
      await G.loop(dt => { n += dt * 34; if (G.input.hit('Space', 'KeyE', 'Enter') || clicked) { clicked = false; if (n < full.length) n = full.length; else if (!o.opts) return true; } const k = Math.min(full.length, Math.floor(n)); if (tx._k !== k) { tx._k = k; tx.innerHTML = esc(full.slice(0, k)) + `<span style="opacity:0">${esc(full.slice(k))}</span>`; } return !!o.opts && n >= full.length; });
      if (o.opts) { const ops = e.querySelector('.ops'); ops.classList.remove('hide'); o.opts.forEach((t, i) => { const [a, b] = Array.isArray(t) ? t : [t]; const q = h(`<button class="${i ? '' : 'sel'}"><b>${L[i]}</b><span>${a}${b ? `<small>${b}</small>` : ''}</span></button>`); q.onclick = ev => { ev.stopPropagation(); res = i; }; q.onmouseenter = () => { sel = i; up(); }; ops.append(q); }); const up = () => [...ops.children].forEach((x, i) => x.classList.toggle('sel', i === sel)); G.input.eat();
        await G.loop(() => { const N = o.opts.length; for (let i = 0; i < N; i++) if (G.input.hit('Digit' + (i + 1), 'Numpad' + (i + 1))) res = i; if (G.input.hit('ArrowDown', 'KeyS')) { sel = (sel + 1) % N; up(); } if (G.input.hit('ArrowUp', 'KeyW')) { sel = (sel + N - 1) % N; up(); } if (G.input.hit('Enter', 'Space', 'KeyE')) res = sel; return res >= 0; }); G.A.ui(); }
    } finally { e.remove(); this.modal = Math.max(0, this.modal - 1); G.input.eat(); }
    return res;
  }
  async talk(list) { for (const l of list) await this.say(l[0], l[1], { v: l[2], vo: l[3] }); }
  slip(t) { const e = h(`<div class="slip"></div>`); e.textContent = t; this.r.append(e); this.G.A.page(); return e; }
  // ── 试题面板：返回控制器 ──
  quiz({ top, title = '' } = {}) {
    const G = this.G, e = h(`<div class="sheet qz on ${top ? 'top' : ''}"><div class="hd"><span class="a">${title}</span><span class="b"></span></div><div class="st"></div><div class="ops"></div><div class="tm"><i style="width:100%"></i></div></div>`); this.r.append(e); this.modal++; const $ = s => e.querySelector(s); let cur = null, lock = 0, onA = null; const self = this;
    return this.qc = { e, get cur() { return cur; }, get lock() { return lock; }, set(q, extra = '') { cur = q; lock = 0; e.querySelector('.mark')?.remove(); $('.st').textContent = q.stem; $('.b').textContent = extra; const o = $('.ops'); o.innerHTML = ''; q.opts.forEach((t, i) => { const b = h(`<button><b>${L[i]}</b><span></span></button>`); b.lastChild.textContent = t; b.onclick = () => this.pick(i); if (q.dim?.includes(i)) b.classList.add('out'); o.append(b); }); },
      title(t) { $('.a').innerHTML = t; }, time(p) { $('.tm i').style.width = clamp(p) * 100 + '%'; }, y(v) { e.style.setProperty('--dy', v); }, haze(p) { e.classList.toggle('haze', p > 0); e.style.setProperty('--hz', p + 'px'); }, on(f) { onA = f; },
      pick(i) { if (!cur || lock > 0) return; const ok = i === cur.ans; lock = .55; const b = $('.ops').children; b[cur.ans].classList.add('yes'); if (!ok) b[i].classList.add('wrong'); e.append(h(`<div class="mark">${ok ? '✓' : '✗'}</div>`)); ok ? G.A.ok() : G.A.bad(); onA && onA(ok, cur); },
      upd(dt, active = true) { if (lock > 0) { lock -= dt; if (lock <= 0) return true; return false; } if (active) for (let i = 0; i < 4; i++) if (G.input.hit('Digit' + (i + 1), 'Numpad' + (i + 1))) this.pick(i); return false; },
      close() { if (e.isConnected) { e.remove(); self.modal = Math.max(0, self.modal - 1); } } };
  }
  // ── 满屏卷面 ──
  async paper(html, { btn = '继续', cls = '', score, onOpen, btns } = {}) {
    const G = this.G; this.modal++; const list = btns || [btn], e = h(`<div class="full on"><div class="sheet exam ${cls} ${score ? 'sc' : ''}" style="position:relative">${html}<div class="row">${list.map((b, i) => `<button class="btn ${i ? 'g' : ''}" data-i="${i}">${b}</button>`).join('')}</div>${score ? `<div class="score">${score}</div>` : ''}</div></div>`); this.r.append(e); let r = -1; e.querySelectorAll('.row .btn').forEach(b => b.onclick = () => r = +b.dataset.i); onOpen && onOpen(e, v => r = v); G.input.eat(); if (score) setTimeout(() => G.A.stamp(), 250);
    try { let t = 0; await G.loop(dt => { t += dt; if (t > .4 && !btns && !e.querySelector('input') && G.input.hit('Enter', 'Space')) { const b = e.querySelector('.row .btn'); if (!b.disabled) b.click(); } return r >= 0; }); } finally { e.classList.add('bye'); e.style.opacity = 0; e.style.pointerEvents = 'none'; setTimeout(() => e.remove(), 500); this.modal = Math.max(0, this.modal - 1); G.input.eat(); } G.A.page(); return r;
  }
  clear() { this.prompt(); this.keys(); this.tasks(); this.alert(); this.marker(); this.dot(1); this.r.querySelectorAll('.qz,.lane,.slip,.slider,.judge,.combo,.dlg').forEach(e => e.remove()); this.modal = this.r.querySelectorAll('.full:not(.bye)').length; }
  wipe() { this.clear(); this.r.querySelectorAll('.full,.title').forEach(e => e.remove()); this.modal = 0; this.sb.style.opacity = 0; this.ts.innerHTML = ''; }
}
