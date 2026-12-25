// 氛圍：環境聲、宣判那一刻、判斷畫面的地方感、時間推移、每案的代表物件
window.MOOD = { on: false };
{
  const app = $('#app'), z = ms => new Promise(r => setTimeout(r, ms));

  // ── 時間：黃昏 1 → 深夜 2 → 天亮 3。[第幾幕起入夜, 第幾幕起天亮, 判決是第幾幕]（從 0 數；第三案有兩輪）
  const TIME = { 1: [[5, 9, 9]], 2: [[6, 10, 10]], 3: [[5, 9, 9], [16, 17, 17]], 4: [[7, 13, 13]], 5: [[7, 12, 12]] };
  MOOD.phase = () => {
    if (!MOOD.on) return 1;
    for (const [n, d, j] of TIME[G.case] || []) if (G.act >= n && G.act <= j) return G.act >= d ? 3 : 2;
    return 1;
  };
  MOOD.key = name => name === 'chambers' && MOOD.phase() > 1 ? name + MOOD.phase() : name;

  // ── 判斷畫面：書桌前 desk、判決紙 paper、空的法庭 hall ──
  const HEAVY = /你要寫下的數字|監護處分|五年之內|每個人寫下一個數字|撰寫判決理由|簽下/;
  MOOD.place = p => {
    p.classList.remove('pl-desk', 'pl-paper', 'pl-hall', 'ph1', 'ph2', 'ph3');
    p.classList.toggle('pl-train', !!p.querySelector('.mrn')); p.classList.toggle('pl-road', !!p.querySelector('.vxw')); if (p.querySelector('.mrn,.vxw')) return; // 隔天早上人在車廂，不套辦公室
    if (!MOOD.on || p.querySelector('.nw,.share,.days,.flood,.rm')) return;
    const k = p.querySelector('.kick')?.textContent || '', h = p.querySelector('h2')?.textContent || '';
    if (/包廂重建|六張骨牌|如果你是她|聽一場道歉/.test(h)) return;
    p.classList.add(h === '撰寫判決理由' ? 'pl-paper' : /^(揭曉|終章)/.test(k) ? 'pl-hall' : 'pl-desk', 'ph' + MOOD.phase());
    if (HEAVY.test(h + k) || p.querySelector('.sgn')) UI.duck(.3, 2.5);
  };

  // ── 環境聲：全部即時合成，不用下載 ──
  let amb = true, bed = null, kind = '', nb = null, sec = 0, next = 6;
  try { const v = localStorage.getItem('hcxz_amb'); amb = v === null ? localStorage.getItem('hcxz_mute') !== '1' : v === '1'; } catch (e) { }
  MOOD.amb = v => { if (v !== undefined) { amb = v; try { localStorage.setItem('hcxz_amb', v ? '1' : '0'); } catch (e) { } MOOD.air(); } return amb; };
  const ctx = () => { const a = UI.ac(); return a && a.state === 'running' ? a : null; };
  const noise = a => {
    if (nb) return nb;
    nb = a.createBuffer(1, a.sampleRate * 4, a.sampleRate);
    const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return nb;
  };
  // 一小段雜音：翻紙、腳步、落筆、蓋印
  const puff = (f, q, vol, dur, at = 0, type = 'bandpass', out) => {
    const a = ctx(); if (!a) return;
    const s = a.createBufferSource(), b = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime + at;
    s.buffer = noise(a); b.type = type; b.frequency.value = f; b.Q.value = q;
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + dur * .2); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(b).connect(g).connect(out || a.destination); s.start(t, Math.random() * 3); s.stop(t + dur + .02);
  };
  const HIT = {
    page: o => { puff(2600, .8, .05, .22, 0, 'bandpass', o); puff(4200, .7, .035, .3, .16, 'bandpass', o); },
    step: o => { for (let i = 0; i < 4; i++) { puff(190, 1.2, .16 - i * .03, .1, i * .62, 'bandpass', o); puff(1400, 2, .012, .05, i * .62 + .02, 'bandpass', o); } },
    tick: o => puff(sec % 2 ? 2300 : 1900, 9, .05, .035, 0, 'bandpass', o),
    pen: () => { for (let i = 0; i < 5; i++) puff(3400 + i * 260, 1.6, .03, .11, i * .1); },
    rise: () => { for (let i = 0; i < 7; i++) puff(260 + i * 45, .9, .07, .22, i * .09); puff(1500, .6, .03, .7, .1); },
    seal: () => { puff(120, .7, .9, .3, 0, 'lowpass'); puff(900, .8, .12, .06); }
  };
  MOOD.hit = k => { try { HIT[k](); } catch (e) { } };
  const LAYER = { // 每個地方的底聲：[濾波型態, 頻率, 音量]
    hall: [['lowpass', 170, .11], ['bandpass', 520, .006]],
    office: [['lowpass', 130, .08]],
    rain: [['highpass', 1500, .011], ['bandpass', 700, .012], ['lowpass', 110, .07]],
    street: [['lowpass', 240, .1]]
  };
  const PLACE = { court: 'hall', title: 'hall', chambers: 'office', night: 'rain', station: 'rain', street: 'street', metro: 'street', room: 'office', care: 'office', ktv: '', stage: '' };
  MOOD.air = () => {
    const a = ctx(); if (!a) return;
    const k = amb ? PLACE[Stage.now] || '' : '';
    if (k === kind) return;
    if (bed) { const old = bed; old.g.gain.setTargetAtTime(0, a.currentTime, .5); setTimeout(() => { old.s.forEach(x => x.stop()); old.g.disconnect(); }, 2600); bed = null; }
    kind = k; if (!k) return;
    const g = a.createGain(); g.gain.value = 0; g.connect(a.destination); g.gain.setTargetAtTime(UI.duck.v, a.currentTime, 1.2);
    bed = { g, s: LAYER[k].map(([type, f, v]) => {
      const s = a.createBufferSource(), b = a.createBiquadFilter(), v0 = a.createGain();
      s.buffer = noise(a); s.loop = true; b.type = type; b.frequency.value = f; v0.gain.value = v;
      s.connect(b).connect(v0).connect(g); s.start(0, Math.random() * 3); return s;
    }) };
  };
  MOOD.level = (v, tc) => { const a = UI.ac(); if (bed && a) { bed.g.gain.cancelScheduledValues(a.currentTime); bed.g.gain.setTargetAtTime(v, a.currentTime, tc); } };
  setInterval(() => {
    if (!bed || document.hidden || !ctx()) return;
    sec++;
    if (kind === 'rain' || kind === 'office') HIT.tick(bed.g);
    if (sec < next) return;
    const walk = kind === 'hall' || (G.case === 4 && G.act === 5 && MOOD.on);
    next = sec + 9 + Math.random() * 14;
    if (walk && Math.random() < .5) HIT.step(bed.g); else if (kind !== 'rain' && kind !== 'street') HIT.page(bed.g);
  }, 1000);

  // ── 蓋在最上層的短畫面：點一下就跳過 ──
  const layer = (id, html) => {
    const d = document.createElement('div'); d.id = id; d.innerHTML = html; app.append(d);
    let hit, n = 0; const tap = () => { n++; hit?.(); };
    const key = e => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (!e.repeat) tap(); } };
    d.addEventListener('click', e => { e.stopPropagation(); tap(); }); addEventListener('keydown', key, true);
    return {
      d, get n() { return n; },
      rest: ms => new Promise(r => { const t = setTimeout(r, ms); hit = () => { clearTimeout(t); r(); }; }),
      async end() { hit = null; d.classList.add('bye'); await z(RM ? 0 : 500); removeEventListener('keydown', key, true); d.remove(); }
    };
  };

  MOOD.layer = layer; // 過場動畫（js/cut.js）共用

  // ── 宣判那一刻：音樂停、起立、逐字宣讀、蓋院印、安靜 ──
  const back = (x, s, low) => `<g class="bk${low ? ' low' : ''}" style="--d:${(x * 7 % 5) * .09}s"><g transform="translate(${x} ${low ? 118 : 60}) scale(${s})"><path d="M-64 420 L-62 150 Q-62 78 -22 62 Q-16 58 -16 34 L16 34 Q16 58 22 62 Q62 78 62 150 L64 420Z"/><ellipse cx="0" cy="14" rx="29" ry="36"/></g></g>`;
  MOOD.verdict = async (main, { seal = '○○<br>地方法院', sit = [] } = {}) => {
    await PLAY.safe(() => CUT.play(G.case, 'v'));
    UI.duck(0, .5); UI.note('審判長（王法官）', '主文：' + main);
    const L = layer('vdt', `<svg class="vd-au" viewBox="0 0 1000 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${[70, 215, 350, 500, 640, 785, 930].map((x, i) => back(x, [1.05, .96, 1.1, 1, 1.08, .95, 1.06][i], sit.includes(i))).join('')}</svg>
      <div class="vd-in"><p class="vh" role="status"></p><p class="vd-h" aria-hidden="true">主　文</p><p class="vd-t" aria-hidden="true"></p><div class="vd-s" aria-hidden="true">${seal}</div></div>`);
    const t = L.d.querySelector('.vd-t'); MOOD.hit('rise');
    await z(20); L.d.classList.add('up'); L.d.querySelector('.vh').textContent = '主文：' + main;
    // 全文先佔好位置，再一個字一個字顯出來，版面就不會跳
    t.innerHTML = [...main].map(c => `<i>${c}</i>`).join('');
    const cs = [...t.children];
    if (RM) cs.forEach(c => c.className = 'on');
    else {
      await L.rest(1700); const n = L.n;
      for (const c of cs) {
        if (L.n > n) { cs.forEach(x => x.className = 'on'); break; }
        c.className = 'on'; await L.rest(/[。，；]/.test(c.textContent) ? 520 : UI.fast ? 55 : 125);
      }
    }
    await L.rest(RM ? 300 : 900);
    L.d.querySelector('.vd-s').classList.add('on'); setTimeout(() => { UI.sfx('stamp'); MOOD.hit('seal'); if (!RM) L.d.querySelector('.vd-in').classList.add('hit'); }, RM ? 0 : 260);
    await L.rest(3000 + (RM ? main.length * 70 : 0)); // 蓋完印，留幾秒安靜
    await L.end(); UI.duck(1, 3);
  };

  // ── 每案的代表物件：開場一次，結尾一次（後面那次有一點不一樣）──
  const TH = {
    1: ['一盞沒有關的燈', e => `<rect class="t-dawn" x="0" y="0" width="300" height="300"/><path class="t-cone" d="M112 128 L188 128 L262 262 L38 262Z"/><path d="M122 62 L178 62 L196 128 L104 128Z" class="t-lit"/><path class="ln" d="M122 62 L178 62 L196 128 L104 128Z M150 128 V244 M116 256 Q150 236 184 256Z M168 128 V150"/><circle class="ln" cx="168" cy="154" r="3"/><path class="ln dim" d="M30 262 H270"/>`],
    2: ['月台上的時鐘', e => `<rect class="t-dawn" x="0" y="0" width="300" height="300"/><path class="ln" d="M150 0 V58 M128 58 H172"/><circle class="t-face" cx="150" cy="140" r="78"/><circle class="ln" cx="150" cy="140" r="78"/>${Array.from({ length: 12 }, (_, i) => `<path class="ln tk" d="M150 ${i % 3 ? 72 : 70} V${i % 3 ? 79 : 86}" transform="rotate(${i * 30} 150 140)"/>`).join('')}<path class="hd" d="M150 146 V98" transform="rotate(${e ? 160 : 355} 150 140)"/><path class="hd" d="M150 148 V78" transform="rotate(${e ? 120 : 300} 150 140)"/><g class="t-sec"><path d="M150 156 V74"/></g><circle cx="150" cy="140" r="5" fill="#e8dcc0"/><path class="ln dim" d="M20 268 H280 M20 278 H280"/>`],
    3: ['一支筆', e => `<path class="t-page" d="M50 60 H250 V262 H50Z"/><path class="ln dim" d="M72 92 H228 M72 112 H228 M72 132 H190"/><path class="ln" d="M72 226 H146 M160 226 H228"/>${e ? ['M96 184 h30 M99 200 h24 M111 184 v34 M94 218 h34', 'M180 184 h30 M183 200 h24 M195 184 v34 M178 218 h34'].map((d, i) => `<path class="ink" style="--d:${.5 + i * .7}s" pathLength="1" d="${d}"/>`).join('') : ''}<g transform="${e ? 'translate(150 160) rotate(90)' : 'translate(176 214) rotate(28)'}"><g class="${e ? '' : 't-pen'}"><path class="pn0" d="M-7 -118 H7 V-34 L0 -8 L-7 -34Z"/><path class="ln" d="M-7 -118 H7 V-34 L0 -8 L-7 -34Z M-7 -34 H7 M0 -26 V-10 M7 -112 V-74"/></g></g>`],
    4: ['紙杯', e => { const c = (x, y, s, i) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="cp" style="--d:${.25 + i * .16}s"><path class="t-cup" d="M-34 -84 H34 L25 0 H-25Z"/><path class="ln" d="M-34 -84 H34 L25 0 H-25Z M-37 -84 H37 M-30 -52 H30"/></g></g>`; return (e ? Array.from({ length: 9 }, (_, i) => c(38 + i * 28, 232, .34, i)).join('') : c(150, 238, 1.15, 0) + '<path class="t-stm" d="M136 128 q-10 -16 0 -30 q10 -14 0 -30 M164 128 q-10 -16 0 -30 q10 -14 0 -30"/>') + '<path class="ln dim" d="M14 240 H286"/>'; }],
    5: ['一本桌曆', e => `<path class="t-cal" d="M66 84 H234 L250 246 H50Z"/><path class="ln" d="M66 84 H234 L250 246 H50Z M50 246 L60 258 H240 L250 246"/>${Array.from({ length: 7 }, (_, i) => `<path class="ln" d="M${84 + i * 22} 74 V94"/>`).join('')}<g class="dt">${Array.from({ length: 28 }, (_, i) => `<circle cx="${80 + i % 7 * 23.4}" cy="${134 + (i / 7 | 0) * 27}" r="4"/>`).join('')}</g>${Array.from({ length: e ? 5 : 1 }, (_, i, a) => `<path class="fl" style="--d:${.6 + i * .42}s" d="M66 84 H234 L250 246 H50Z"/>`).join('')}`]
  };
  MOOD.thing = async (c, e) => {
    if (!TH[c]) return;
    UI.duck(.45, .8);
    const L = layer('thg', `<svg class="t${c}${e ? ' e' : ''}" viewBox="0 0 300 300" role="img" aria-label="${TH[c][0]}"><defs><linearGradient id="tcg" x2="0" y2="1"><stop stop-color="#ffdf9a" stop-opacity=".55"/><stop offset="1" stop-color="#ffdf9a" stop-opacity="0"/></linearGradient></defs>${TH[c][1](e)}</svg>`);
    await L.rest(RM ? 1800 : e && c === 5 ? 4600 : 3700);
    await L.end(); UI.duck(1, 1.5);
  };
}
