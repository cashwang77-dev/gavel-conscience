// 過場動畫：幾秒鐘、點一下就過；圖還沒到、或系統關閉動態效果時直接略過，不讓玩家等
const CUT = {
  // 第幾幕之前（從 0 數；v＝宣判前）: [哪一段, 一句話]
  LIST: {
    1: { 3: ['file', '晚上十一點。還有兩百頁。'], 4: ['hall', '這條走廊，你走過幾百次。今天特別長。'], v: ['rise', '除了輪椅上的她，所有人都站起來了。'] },
    2: { 4: ['train', '下班，你搭的也是這條線。'], 5: ['hall', '門的另一邊，有人想要一個答案。'], v: ['rise', '所有人都站起來，等你開口。'] },
    3: { 4: ['hall', '這案子已經走過這道門很多次了。今天輪到你。'], 10: ['arch', '判決確定。卷宗，被收進了檔案室。'], 15: ['hall', '同一條走廊。換了一個人走。'], v: ['rise', '所有人都站起來，等你開口。'] },
    4: { 4: ['hall', '今天，你不是一個人走進去。'], 9: ['nine', '門關上以後，每個人都只有一票。'], v: ['rise', '所有人都站起來，等你開口。'] },
    5: { 2: ['cart', '你數了數推車，又數了一次。'], 4: ['hall', '門還沒開，你已經聽見裡面的人聲。'], v: ['rise', '所有人都站起來，等你開口。'] }
  },
  IMG: { hall: ['cn_hall', 'walk'], file: ['cn_file'], arch: ['cn_arch'], nine: ['cn_nine'], cart: ['cn_cart'], train: ['bg_station'], rise: ['bg_court'] },
  WHO: { 1: ['pros', 'defA', 'def'], 2: ['pros', 'defC', 'def'], 3: ['pros', 'defD', 'def'], 4: ['pros', 'defF', 'def'], 5: ['pros', 'defG', 'def'] },
  got: {},
  need(c, k) { return [...this.IMG[k], ...(k === 'rise' ? [...this.WHO[c], ...(c === 3 ? ['defE'] : [])].map(x => x + '_n') : [])]; },
  get(k) { return this.got[k] = this.got[k] || new Promise(r => { const i = new Image(); i.onload = () => { i.ok = 1; r(i); }; i.onerror = () => { delete this.got[k]; r(null); }; i.src = this.src(k); this.got['=' + k] = i; }); },
  src: k => `img/${k}.webp`,
  // 等人物和場景都載完，再一張一張抓這一案的過場圖
  async ahead(c) {
    if (RM) return;
    for (let i = 0; i < 60 && !Stage.done; i++) await new Promise(r => setTimeout(r, 500));
    for (const [k] of Object.values(this.LIST[c] || {})) for (const n of this.need(c, k)) await this.get(n);
  },
  async play(c, act) {
    const x = this.LIST[c]?.[act]; if (!x || RM || document.hidden) return;
    const [k, t] = x; if (!this.need(c, k).every(n => this.got['=' + n]?.ok)) return;
    UI.duck(.55, .6);
    const L = MOOD.layer('cut', `<div class="cv k-${k}">${this.V[k].h(c)}</div><p class="ct">${ME.t(t)}</p><i class="sk" aria-hidden="true">點一下略過</i>`);
    const v = L.d.querySelector('.cv'); let live = true;
    const fit = () => { const W = L.d.clientWidth, H = L.d.clientHeight, w = Math.max(W, k === 'file' && H > W ? W * 1.6 : H * 16 / 9); // 直拿手機看卷宗時退遠一點，才看得到手
      v.style.setProperty('--u', w / 100 + 'px'); };
    fit(); addEventListener('resize', fit);
    const T0 = performance.now(), loop = now => { if (!live) return; this.V[k].f?.(v, Math.max(0, now - T0) / 1000); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
    const snd = (this.V[k].s || []).map(([ms, n]) => setTimeout(() => MOOD.hit(n), ms));
    await L.rest(this.V[k].ms);
    snd.forEach(clearTimeout); UI.duck(1, 1.2);
    await L.end(); live = false; removeEventListener('resize', fit);
  },
  V: {
    // 穿著法袍走過走廊，門打開，走進光裡
    hall: {
      ms: 6600, s: [[60, 'step'], [2540, 'step'], [4300, 'rise']],
      h: () => '<div class="im" style="background-image:url(img/cn_hall.webp)"></div><b class="gl"></b><b class="dr l"></b><b class="dr r"></b><i class="sun"></i><div class="wk"></div><div class="wh"></div>',
      f(v, t) {
        const w = v.querySelector('.wk'), p = Math.min(1, t / 5.6), h = 1 / (1 / 92 + (1 / 20 - 1 / 92) * p), on = p < 1; // 等速往前走，看起來越來越小
        const ph = t / 1.24 * 4, bob = Math.abs(Math.sin(ph * Math.PI / 4)) * h * .012;
        w.style.setProperty('--h', h); w.style.setProperty('--y', 46 + h * .95 - bob);
        w.style.backgroundPositionX = [0, 1, 2, 1][on ? Math.floor(ph) % 4 : 1] / 3 * 100 + '%';
        w.style.filter = `brightness(${1 - p * .25})`; w.style.opacity = Math.max(0, Math.min(1, (6.1 - t) / .6));
      }
    },
    // 深夜翻卷宗：四格手繪畫面輪流翻頁
    file: {
      ms: 6400, s: [[900, 'page'], [2700, 'page'], [4500, 'page']],
      h: () => '<div class="im q"></div><div class="im q"></div><i class="lamp"></i>',
      f(v, t) {
        const [a, b] = v.querySelectorAll('.q'), u = t % 1.8, S = [[0, 0], [.85, 1], [1.02, 2], [1.24, 3], [1.62, 0]];
        let i = S.length - 1; while (u < S[i][0]) i--;
        const pos = n => `${n % 2 * 100}% ${(n >> 1) * 100}%`, soft = i === 4 ? (u - 1.62) / .18 : Math.min(1, (u - S[i][0]) / .09);
        a.style.backgroundPosition = pos(i ? S[i - 1][1] : 0); b.style.backgroundPosition = pos(S[i][1]); b.style.opacity = i ? soft : 1;
      }
    },
    arch: { ms: 6800, s: [[300, 'page']], h: () => '<div class="im" style="background-image:url(img/cn_arch.webp)"></div><i class="yr"></i><i class="ray"></i>' },
    nine: { ms: 5600, s: [[700, 'tick'], [950, 'tick']], h: () => '<div class="im" style="background-image:url(img/cn_nine.webp)"></div><i class="off"></i>' },
    cart: { ms: 6000, s: [[300, 'step'], [2780, 'step']], h: () => '<div class="im" style="background-image:url(img/cn_cart.webp)"></div>' },
    train: { ms: 5600, h: () => '<div class="im" style="background-image:url(img/bg_station.webp)"></div><i class="rn"></i><i class="rn b"></i>' },
    // 全場起立：從座位上一個一個站起來
    rise: { ms: 5000, s: [[500, 'rise'], [900, 'rise']], h: c => '<div class="im" style="background-image:url(img/bg_court.webp)"></div>' + CUT.WHO[c].map(k => k === 'defD' && G.act > 9 ? 'defE' : k).map((k, i) => `<img alt="" class="up u${i}${k === 'defA' ? ' sit' : ''}" src="img/${k}_n.webp">`).join('') + '<i class="desk"></i>' }
  }
};

// 標題頁：你是第幾位法官（只向計數服務要一個號碼，不送任何資料）
const NTH = {
  no() { try { return +localStorage.getItem('hcxz_no') || 0; } catch (e) { return 0; } },
  html(n) { return `你是第 <b>${n.toLocaleString('en-US')}</b> 位坐上這個位子的法官`; },
  // 目前玩過的總人數：剛領號的人，號碼就是總數；其他人只讀不加
  async all(el, t) {
    if (!t && CROWD.url()) try { t = +(await CROWD.call('j')).no || 0; } catch (e) { }
    if (t && el.isConnected) { el.innerHTML = `目前 <b>${t.toLocaleString('en-US')}</b> 人玩過`; el.classList.add('on'); }
  },
  async show(el, top) {
    let n = this.no(), t = 0;
    if (!n && !navigator.webdriver && CROWD.url()) try { // 自動測試不算人數
      n = +(await (this.p = this.p || CROWD.call('j', { j: 1 }))).no || 0;
      t = n; if (n) localStorage.setItem('hcxz_no', n);
    } catch (e) { this.p = null; }
    this.all(top, t);
    if (n && el.isConnected) { el.innerHTML = this.html(n); el.classList.add('on'); }
  }
};
