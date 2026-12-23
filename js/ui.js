// 介面：對話、選項、面板、提示、心境量表、音效
const $ = s => document.querySelector(s);
const UI = {};
{
  const dlg = $('#dlg'), nm = $('#nm'), tx = $('#tx'), opts = $('#opts');
  let adv = null;
  const go = () => { if (adv) adv(); };
  dlg.addEventListener('click', go);
  addEventListener('keydown', e => {
    if ($('#panel').classList.contains('on')) return;
    if ((e.key === 'Enter' || e.key === ' ') && adv && !opts.children.length) { e.preventDefault(); go(); }
  });

  // 回看：留下最近的對話，點太快也找得回來
  const LOG = [], log = (n, t) => { if (t) { LOG.push([ME.t(n), ME.t(t)]); if (LOG.length > 80) LOG.shift(); } };
  UI.note = log; UI.logReset = () => { LOG.length = 0; };
  const bk = document.createElement('div'); bk.id = 'back'; bk.setAttribute('role', 'dialog'); bk.setAttribute('aria-label', '回看對話');
  bk.innerHTML = '<div class="in"><h2>回看對話</h2><div class="ls"></div><button class="pri" type="button">關閉</button></div>';
  $('#app').append(bk);
  const shut = () => { bk.classList.remove('on'); $('#logbtn').focus({ preventScroll: true }); };
  bk.addEventListener('click', e => { e.stopPropagation(); if (e.target === bk) shut(); });
  bk.querySelector('button').onclick = shut;
  addEventListener('keydown', e => { if (bk.classList.contains('on')) { if (e.key === 'Escape') shut(); if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); shut(); } } }, true);
  $('#logbtn').onclick = e => {
    e.stopPropagation(); LAW.hide();
    const ls = bk.querySelector('.ls'); ls.textContent = LOG.length ? '' : '還沒有對話。';
    for (const [n, t] of LOG) { const p = document.createElement('p'), b = document.createElement('b'); b.textContent = n || ''; if (n) p.append(b); p.append(t); ls.append(p); }
    bk.classList.add('on'); ls.scrollTop = ls.scrollHeight; bk.querySelector('button').focus({ preventScroll: true });
  };

  UI.say = (name, text, o = {}) => new Promise(res => {
    name = ME.t(name); text = ME.t(text);
    dlg.classList.toggle('inner', !!o.inner);
    nm.textContent = name || ''; log(name, text);
    opts.innerHTML = ''; tx.textContent = ''; LAW.hide(); dlg.classList.remove('next');
    if ('who' in o) Stage.focus(o.who);
    let i = 0, done = false; dlg.setAttribute('aria-busy', 'true'); // 逐字顯示時先不報讀，整句好了再念
    const fin = () => { done = true; clearInterval(t); dlg.removeAttribute('aria-busy'); tx.innerHTML = LAW.html(text); LAW.dlg(tx); dlg.classList.add('next'); };
    const t = setInterval(() => {
      i++; tx.textContent = text.slice(0, i);
      if (i >= text.length) fin();
    }, RM ? 1 : 24);
    if (UI.fast) fin();
    adv = () => { if (!done) return fin(); adv = null; UI.sfx('tick'); res(); };
  });

  UI.choice = (text, list, o = {}) => new Promise(res => {
    adv = null;
    dlg.classList.toggle('inner', !!o.inner);
    log(o.name, text); nm.textContent = o.name || ''; tx.innerHTML = LAW.html(text || ''); LAW.dlg(tx); dlg.classList.remove('next');
    opts.innerHTML = '';
    for (const it of list) {
      const b = document.createElement('button');
      b.textContent = it.t; b.disabled = !!it.dis;
      b.onclick = e => { e.stopPropagation(); opts.innerHTML = ''; UI.sfx('tick'); log('你選擇', it.t); res(it); };
      opts.append(b);
    }
    dlg.scrollTop = 0;
  });

  UI.panel = (html, mount) => new Promise(res => {
    const p = $('#panel'); LAW.hide();
    p.innerHTML = ME.t(html); MOOD.place(p); p.classList.add('on'); p.scrollTop = 0;
    mount(p, v => { if (UI.duck.v < 1) UI.duck(1, 2); p.classList.remove('on'); p.innerHTML = ''; res(v); });
  });

  UI.card = (t, s) => new Promise(res => {
    const c = $('#chap');
    c.innerHTML = `<div><small>${s}</small><b>${ME.t(t)}</b></div>`;
    c.classList.add('on'); UI.sfx('thud');
    setTimeout(() => { c.classList.remove('on'); res(); }, RM ? 900 : 1900);
  });

  UI.toast = (t, cls = '') => {
    const d = document.createElement('div');
    d.className = 'toast ' + cls; d.textContent = t;
    $('#toasts').append(d);
    setTimeout(() => d.remove(), cls === 'inner' ? 4200 : 2400);
  };

  const LB = { emp: '情', rea: '理', law: '法', pub: '輿論', tired: '疲憊' };
  UI.LB = LB;
  UI.hud = () => {
    $('#hud').innerHTML = Object.keys(LB).map(k =>
      `<span class="m m-${k}">${LB[k]}<i><b style="width:${Math.min(100, G.st[k] * 14)}%"></b></i></span>`).join('');
  };
  UI.st = fx => {
    if (!fx) return;
    for (const k in fx) {
      G.st[k] = Math.max(0, G.st[k] + fx[k]);
      UI.toast(`${LB[k]} ${fx[k] > 0 ? '+' : ''}${fx[k]}`, 'st-' + k);
    }
    UI.hud();
  };

  let ac;
  UI.ac = () => ac;
  UI.sfx = k => {
    try {
      ac = ac || new AudioContext();
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      const p = { tick: [520, .03, .04], mark: [880, .06, .08], thud: [70, .25, .5], stamp: [110, .4, .35], beat: [58, .35, .16], shot: [150, .3, .22] }[k];
      o.frequency.setValueAtTime(p[0], t);
      if (k !== 'tick' && k !== 'mark') o.frequency.exponentialRampToValueAtTime(40, t + p[2]);
      g.gain.setValueAtTime(p[1], t); g.gain.exponentialRampToValueAtTime(.001, t + p[2]);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + p[2]);
    } catch (e) { }
  };

  // 背景音樂：Gemini 生成的兩首純演奏曲，依場景交叉淡入淡出；第一次點擊後才能播放（瀏覽器規定）
  const TR = { court: 'audio/bgm_court.mp3', night: 'audio/bgm_night.mp3' };
  const SCENE = { title: 'court', court: 'court', street: 'court', chambers: 'night', night: 'night', station: 'night', ktv: 'night', room: 'night', care: 'night', stage: 'night' };
  const tr = {}; let want = null, muted = false;
  try { muted = localStorage.getItem('hcxz_mute') === '1'; } catch (e) { }
  const node = k => {
    if (tr[k]) return tr[k];
    const a = new Audio(TR[k]); a.loop = true; a.preload = 'auto';
    const g = ac.createGain(); g.gain.value = 0;
    ac.createMediaElementSource(a).connect(g).connect(ac.destination);
    return (tr[k] = { a, g });
  };
  // 音樂和環境聲一起壓低：重大決定前慢慢安靜，宣判時完全停下
  let dtc = .8;
  UI.duck = (v, tc = .8) => { UI.duck.v = v; dtc = tc; apply(); MOOD.level(v, tc); dtc = .8; }; UI.duck.v = 1;
  const apply = () => {
    if (!ac) return;
    MOOD.air();
    if (!Stage.done || document.hidden) return; // 圖片優先，載完才抓音樂
    if (want && !muted) node(want);
    for (const k in tr) {
      const on = k === want && !muted, t = tr[k], now = ac.currentTime;
      t.g.gain.cancelScheduledValues(now); t.g.gain.setTargetAtTime(on ? .32 * UI.duck.v : 0, now, dtc);
      if (on) t.a.play().catch(() => { });
      else setTimeout(() => { if (!(k === want && !muted)) t.a.pause(); }, 3000);
    }
  };
  UI.bgm = scene => { want = SCENE[scene] || want; apply(); };
  const unlock = () => {
    try { ac = ac || new AudioContext(); ac.resume().then(() => MOOD.air()); apply(); } catch (e) { }
    removeEventListener('pointerdown', unlock); removeEventListener('keydown', unlock);
  };
  addEventListener('pointerdown', unlock); addEventListener('keydown', unlock);
  // 切到別的分頁或 App 就停音樂，回來再接著播
  document.addEventListener('visibilitychange', () => {
    if (!ac) return;
    if (document.hidden) { for (const k in tr) tr[k].a.pause(); ac.suspend(); } else { ac.resume().then(() => MOOD.air()); apply(); }
  });
  const mb = $('#mute');
  UI.sound = () => { mb.click(); return !muted; }; UI.sound.on = () => !muted;
  const paint = () => { mb.textContent = muted ? '🔇' : '🎵'; mb.setAttribute('aria-label', muted ? '開啟音樂' : '關閉音樂'); mb.classList.toggle('off', muted); };
  mb.onclick = e => { e.stopPropagation(); muted = !muted; try { localStorage.setItem('hcxz_mute', muted ? '1' : '0'); } catch (x) { } paint(); apply(); };
  paint();

  // 選單：進度、音樂、字級、文字速度、回標題
  const conf = k => { try { return localStorage.getItem('hcxz_' + k) === '1'; } catch (e) { return false; } };
  const keep = (k, v) => { try { localStorage.setItem('hcxz_' + k, v ? '1' : '0'); } catch (e) { } };
  let big = conf('big'); UI.fast = conf('fast');
  document.documentElement.classList.toggle('big', big);
  const mn = document.createElement('div'); mn.id = 'menu'; mn.setAttribute('role', 'dialog'); mn.setAttribute('aria-label', '選單'); $('#app').append(mn);
  const close = () => { mn.classList.remove('on'); $('#menubtn').focus({ preventScroll: true }); };
  const draw = () => {
    const w = UI.where?.();
    mn.innerHTML = `<div class="in"><h2>選單</h2>${w ? `<p>${w.t}</p>${w.r ? `<div class="pg"><i style="width:${Math.round(w.r * 100)}%"></i></div>` : ''}` : ''}
      <button type="button" data-m="snd">音樂<b>${UI.sound.on() ? '開' : '關'}</b></button>
      <button type="button" data-m="amb">環境聲<b>${MOOD.amb() ? '開' : '關'}</b></button>
      <button type="button" data-m="big">文字大小<b>${big ? '大' : '標準'}</b></button>
      <button type="button" data-m="fast">文字出現方式<b>${UI.fast ? '整句' : '逐字'}</b></button>
      ${w ? `<button type="button" data-m="out">回標題<b>${w.o}</b></button>` : ''}
      <button type="button" class="pri" data-m="x">繼續</button></div>`;
  };
  mn.addEventListener('click', e => {
    e.stopPropagation(); const m = e.target.closest('[data-m]')?.dataset.m;
    if (m === 'x' || e.target === mn) return close();
    if (m === 'out') return UI.leave();
    if (m === 'snd') UI.sound(); else if (m === 'amb') MOOD.amb(!MOOD.amb()); else if (m === 'big') { keep('big', big = !big); document.documentElement.classList.toggle('big', big); } else if (m === 'fast') keep('fast', UI.fast = !UI.fast); else return;
    draw(); mn.querySelector(`[data-m=${m}]`).focus({ preventScroll: true });
  });
  addEventListener('keydown', e => { if (mn.classList.contains('on')) { if (e.key === 'Escape') close(); e.stopPropagation(); } }, true);
  $('#menubtn').onclick = e => { e.stopPropagation(); LAW.hide(); draw(); mn.classList.add('on'); mn.querySelector('.pri').focus({ preventScroll: true }); };
}

const fmt = s => {
  if (!s) return '';
  if (s.type === 'death') return '死刑';
  if (s.type === 'life') return '無期徒刑';
  const y = Math.floor(s.m / 12), mo = Math.round(s.m % 12);
  return '有期徒刑' + (y ? y + '年' : '') + (mo ? mo + '月' : '');
};
const fmtM = m => m >= 999 ? '無期徒刑以上' : m === 0 ? '不處罰' : (Math.floor(m / 12) ? Math.floor(m / 12) + '年' : '') + (m % 12 ? Math.round(m % 12) + '月' : '');
