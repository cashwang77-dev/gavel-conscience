// 舞台：Phaser 3 負責場景、角色、動畫、雨、燈光、鏡頭
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
let stageReady;
const Stage = {
  ready: new Promise(r => (stageReady = r)),
  slots: {},
  K: 4 / 3, // 場景座標一律 960×540，實際用 1280×720 畫，和原圖同樣清楚
  X: { L: 200, C: 480, R: 760 },
  d: ms => (RM ? 0 : ms),

  bg(name) {
    const sc = this.sc; if (!sc) return;
    for (const k of ['bgI', 'fgI']) {
      const old = this[k];
      if (old) sc.tweens.add({ targets: old, alpha: 0, duration: this.d(400), onComplete: () => old.destroy() });
      this[k] = null;
    }
    this.clear(); this.now = name;
    const ph = name === 'chambers' ? MOOD.phase() : 0; // 辦公室的窗外會從黃昏走到天亮
    const add = (key, depth, prop) => {
      if (!sc.textures.exists(key)) { // 圖還在路上：到了再補上
        if (prop === 'bgI') Stage.fetch(key, true).then(() => { if (this.now === name && !this.bgI && sc.textures.exists(key)) add(key, depth, prop); });
        return;
      }
      const im = sc.add.image(480, 270, key).setDisplaySize(996, 560).setDepth(depth).setAlpha(0), k = im.scale;
      sc.tweens.add({ targets: im, alpha: 1, duration: this.d(600) });
      if (!RM) sc.tweens.add({ targets: im, scale: { from: k * 1.07, to: k }, duration: 2600, ease: 'Cubic.easeOut' }); // 走進這個地方
      this[prop] = im;
    };
    UI.bgm?.(name);
    add('bg_' + MOOD.key(name), 0, 'bgI'); add('fg_' + name, 10, 'fgI');
    const nightOn = name === 'night';
    if (nightOn) this.rain.start(); else this.rain.stop();
    sc.tweens.killTweensOf(this.glow);
    this.glow.setAlpha(0);
    if (ph === 1) this.steam.start(); else this.steam.stop();
    this.glow.setPosition(nightOn ? 790 : 545, nightOn ? 300 : 285).setScale(nightOn ? .6 : .45);
    if (nightOn || ph > 1) sc.tweens.add({ targets: this.glow, alpha: nightOn ? { from: .55, to: .75 } : { from: .16, to: .26 }, duration: 1800, yoyo: true, repeat: -1 });
    this.beam.setVisible(name === 'court' || name === 'title');
    if (/court|chambers|title|room|care/.test(name)) this.dust.start(); else this.dust.stop();
    this.big = this.who = null; this.mood(.3);
  },

  show(slot, id, ex = 'n') {
    const sc = this.sc; if (!sc) return;
    const key = id + '_' + ex, cur = this.slots[slot];
    if (cur && cur.id === id) {
      if (cur.ex !== ex) {
        cur.ex = ex; this.put(cur, key);
        if (!RM) sc.tweens.add({ targets: cur, s: { from: 1.045, to: 1 }, duration: 320, ease: 'Back.easeOut' });
      }
      return;
    }
    if (cur) this.hide(slot);
    const x = this.X[slot], img = sc.add.image(x, 540, key).setOrigin(.5, 1).setDepth(5).setAlpha(0);
    // 位置、大小、亮度都記在這裡，由 tick() 每格套用：呼吸、說話、視差才不會互相打架
    const c = this.slots[slot] = { id, ex, img, x: x + (x < 480 ? -60 : x > 480 ? 60 : 0), a: 0, s: 1, hop: 0, lit: 1, ph: Math.random() * 6 };
    sc.tweens.add({ targets: c, x, a: 1, duration: this.d(620), ease: 'Cubic.easeOut' });
    if (!RM) sc.tweens.add({ targets: c, hop: 5, duration: 105, yoyo: true, repeat: 2, onComplete: () => (c.hop = 0) }); // 走進來的腳步
    this.face(c);
    this.put(c, key); this.look(slot);
  },
  put(cur, key) {
    if (this.sc.textures.exists(key)) return cur.img.setTexture(key).setVisible(true);
    const base = cur.id + '_n'; // 這個表情還沒到：先用基本表情頂著
    if (this.sc.textures.exists(base)) cur.img.setTexture(base); else if (cur.img.texture.key === '__MISSING') cur.img.setVisible(false);
    this.fetch(key, true).then(() => { if (cur.img.active && cur.id + '_' + cur.ex === key && this.sc.textures.exists(key)) cur.img.setTexture(key).setVisible(true); });
  },
  hide(slot) {
    const cur = this.slots[slot]; if (!cur) return;
    delete this.slots[slot]; cur.eye?.destroy(); cur.mou?.destroy();
    this.sc.tweens.add({ targets: cur.img, alpha: 0, x: cur.img.x + (RM ? 0 : slot === 'L' ? -34 : slot === 'R' ? 34 : 0), duration: this.d(340), ease: 'Sine.easeIn', onComplete: () => cur.img.destroy() });
  },
  // ── 臉：眨眼、說話時嘴巴動（貼片與位置由 tools/face.py 產生；還沒載到就只是不動）──
  face(c) {
    if (RM || c.eye || !this.faces) return;
    const mk = () => this.sc.add.image(0, 0, 'face').setVisible(false);
    c.eye = mk(); c.mou = mk(); c.nb = 0;
  },
  wear(o, img, key, k) { // 把貼片對到人物臉上
    const f = k && FACE[key]?.[k]; if (!f || img.alpha < .98 || !img.visible) return o.setVisible(false);
    o.setTexture('face', key + k).setPosition(img.x + f[4] * img.scaleX, img.y - f[5] * img.scaleY).setScale(img.scaleX / 2, img.scaleY / 2).setDepth(img.depth + .1).setTint(img.tintTopLeft).setVisible(true);
  },
  alive(q, t, talk) {
    if (!q.eye) return this.face(q);
    const key = q.img.texture.key;
    if (!q.nb) q.nb = t + 600 + Math.random() * 2600;
    if (t > q.nb + 130) q.nb = t + (Math.random() < .18 ? 160 : 2000 + Math.random() * 3600); // 偶爾連眨兩下
    this.wear(q.eye, q.img, key, t > q.nb || q.shut > t ? 'e' : '');
    if (talk && t > (q.nm || 0)) { const r = Math.random(); q.mo = q.mo ? (r < .45 ? '' : q.mo === 'm' ? 'M' : 'm') : r < .6 ? 'm' : 'M'; q.nm = t + 70 + Math.random() * 70; }
    this.wear(q.mou, q.img, key, talk ? q.mo : '');
  },
  // 依台詞做一個小動作：答應時點頭，說不出口時低頭
  gest(slot, t) {
    const c = this.slots[slot]; if (!c || RM) return;
    const to = (v, d, o) => c.gt = this.sc.tweens.add({ targets: c, dip: v, duration: d, ease: 'Sine.easeInOut', yoyo: true, ...o });
    c.gt?.remove(); c.gt = null; c.dip = 0; // 只停點頭，不能停掉走進來的動畫
    if (/^「?(……|⋯⋯)/.test(t) && c.ex !== 'a') { to(9, 620, { hold: 900 }); c.shut = this.sc.time.now + 520; }
    else if (/^「?(是[。，的]|好[。，]|對[。，]|嗯|有[。，]|謝謝|了解|知道了)/.test(t)) to(6, 150, { repeat: 1, delay: 240 });
  },
  clear() { for (const s in this.slots) this.hide(s); this.at = null; },
  focus(slot) {
    this.who = slot && this.slots[slot] ? slot : null;
    const cur = this.who && this.slots[this.who];
    if (cur) {
      this.look(slot);
      if (!RM) this.sc.tweens.add({ targets: cur, hop: 7, duration: 110, yoyo: true, repeat: 1, onComplete: () => (cur.hop = 0) });
    }
  },

  // ── 鏡頭：平常慢慢飄，誰說話就往誰靠一點；直式手機畫面窄，鏡頭直接跟著說話的人走 ──
  cam: { x: 480, y: 270, z: 1 }, tg: { x: 480, z: 1 }, px: 0, py: 0, mx: 0, my: 0, dk: .3, dim: .3,
  look(slot) { this.at = slot; },
  mood(v) { this.dim = v; }, // 四周暗下來的程度：心裡的聲音比較暗
  tick(t, dt) {
    const sc = this.sc, C = sc.cameras.main, w = sc.scale, c = this.cam, s = t / 1000;
    const pw = w.parentSize.width || 960, ph = w.parentSize.height || 540, k = Math.max(pw / 960, ph / 540);
    const vw = Math.min(1, pw / k / 960), vh = Math.min(1, ph / k / 540), slim = vw < .78; // 實際看得到的比例
    const on = this.at && this.slots[this.at] ? this.at : Object.keys(this.slots)[0], X = on ? this.X[on] : 480;
    let z = 1.03, x = slim ? X : 480 + (X - 480) * .1;
    if (on && this.who) z = 1.07;
    if (this.big) { z = slim ? 1.22 : 1.5; x = this.X[this.big]; }
    if (!on && slim && !RM) x = 480 + Math.sin(s / 9) * 480 * (1 - vw) * .8; // 沒有人的時候，慢慢看過整個房間
    const e = RM ? 1 : 1 - Math.exp(-dt / (this.big ? 620 : 520));
    c.z += (z - c.z) * e; c.x += (x - c.x) * e;
    const hw = 480 * vw / c.z, hh = 270 * vh / c.z;
    const sw = RM ? 0 : 1, cx = Phaser.Math.Clamp(c.x + sw * Math.sin(s / 5) * 5, hw, 960 - hw);
    const ty = this.big ? 236 : Math.min(270, hh + 6); // 上下被裁掉的時候，留住臉
    c.y += (ty - c.y) * e;
    const cy = Phaser.Math.Clamp(c.y + sw * Math.sin(s / 7) * 2, hh, 540 - hh);
    C.setZoom(c.z * this.K); C.setScroll(cx - 480 * this.K, cy - 270 * this.K);
    this.px += (this.mx - this.px) * .05; this.py += (this.my - this.py) * .05;
    const px = sw * (this.px + Math.sin(s / 6) * .3), py = sw * this.py;
    if (this.bgI) this.bgI.setPosition(480 - px * 6, 270 - py * 4);
    for (const n in this.slots) {
      const q = this.slots[n], me = !this.who || n === this.who, br = sw * Math.sin(s * 1.7 + q.ph);
      q.lit += ((me ? 1 : .46) - q.lit) * (RM ? 1 : .12);
      const g = Math.round(q.lit * 255), up = this.talk && n === this.who && sw ? Math.abs(Math.sin(s * 8)) * 2.4 : 0;
      q.img.setPosition(q.x - px * 14, 541 - q.hop - up + (q.dip || 0) - py * 5).setScale(q.s * (1 - br * .0015), q.s * (1.004 + br * .0045)).setAlpha(q.a).setDepth(me ? 6 : 5).setTint(g << 16 | g << 8 | g);
      if (sw) this.alive(q, t, this.talk && n === this.who);
    }
    this.dk += (this.dim - this.dk) * .05; this.vg.setAlpha(this.dk);
    if (this.beam.visible) this.beam.setAlpha(.1 + sw * Math.sin(s / 3) * .035);
  },
  shake(i = .008) { if (!RM) this.sc?.cameras.main.shake(260, i); },
  flash(c = 0xffffff) {
    if (!this.sc) return;
    this.fl.setFillStyle(c, 1).setAlpha(.8);
    this.sc.tweens.add({ targets: this.fl, alpha: 0, duration: this.d(500) });
  },
  zoom(slot) { this.big = slot && this.slots[slot] ? slot : null; if (slot) this.look(slot); }
};

class MainScene extends Phaser.Scene {
  constructor() { super('main'); }
  create() {
    for (const [k, img] of window.__imgs) this.textures.addImage(k, img);
    const g = this.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0xbcd4ff, 1); g.fillRect(0, 0, 2, 16); g.generateTexture('drop', 2, 16); g.destroy();
    const ct = this.textures.createCanvas('glow', 420, 420), c = ct.getContext();
    const gr = c.createRadialGradient(210, 210, 10, 210, 210, 210);
    gr.addColorStop(0, 'rgba(255,226,170,.9)'); gr.addColorStop(1, 'rgba(255,226,170,0)');
    c.fillStyle = gr; c.fillRect(0, 0, 420, 420); ct.refresh();
    Stage.glow = this.add.image(790, 300, 'glow').setScale(.6).setDepth(11).setAlpha(0).setBlendMode(Phaser.BlendModes.ADD);
    Stage.rain = this.add.particles(0, 0, 'drop', {
      x: { min: 640, max: 900 }, y: 90, lifespan: 420, speedY: { min: 520, max: 660 }, speedX: -50,
      frequency: RM ? 120 : 16, alpha: { start: .7, end: .15 }, scaleY: { min: .6, max: 1.3 }
    }).setDepth(1);
    Stage.rain.stop();
    Stage.steam = this.add.particles(398, 352, 'glow', { // 熱茶的蒸氣，入夜後就沒有了
      lifespan: 2600, speedY: { min: -14, max: -9 }, speedX: { min: -3, max: 3 }, frequency: RM ? 900 : 260, scale: { start: .02, end: .075 }, alpha: { start: .16, end: 0 }, tint: 0xffffff
    }).setDepth(1);
    Stage.steam.stop();
    Stage.fl = this.add.rectangle(480, 270, 1400, 900, 0xffffff, 0).setDepth(50);
    // 光裡的灰塵、斜斜的光、四周的暗
    Stage.dust = this.add.particles(0, 0, 'glow', {
      x: { min: 60, max: 900 }, y: { min: 40, max: 420 }, lifespan: 9000, speedX: { min: -5, max: 7 }, speedY: { min: -4, max: 5 },
      frequency: RM ? 2000 : 420, scale: { min: .006, max: .016 }, alpha: { onEmit: () => 0, onUpdate: (p, k, t) => Math.sin(t * Math.PI) * .5 }, blendMode: 'ADD'
    }).setDepth(7);
    Stage.dust.stop();
    const bt = this.textures.createCanvas('beam', 256, 256), b = bt.getContext(), bg = b.createLinearGradient(0, 0, 0, 256);
    bg.addColorStop(0, 'rgba(255,232,190,.95)'); bg.addColorStop(1, 'rgba(255,232,190,0)'); b.filter = 'blur(9px)'; b.fillStyle = bg;
    b.beginPath(); b.moveTo(96, 0); b.lineTo(160, 0); b.lineTo(236, 256); b.lineTo(20, 256); b.fill(); bt.refresh();
    Stage.beam = this.add.image(300, -30, 'beam').setOrigin(.5, 0).setDisplaySize(620, 560).setAngle(-16).setDepth(4).setBlendMode(Phaser.BlendModes.ADD).setVisible(false);
    const vt = this.textures.createCanvas('vig', 480, 270), v = vt.getContext(), vr = v.createRadialGradient(240, 120, 70, 240, 135, 290);
    vr.addColorStop(0, 'rgba(6,7,12,0)'); vr.addColorStop(.55, 'rgba(6,7,12,.35)'); vr.addColorStop(1, 'rgba(6,7,12,.96)');
    v.fillStyle = vr; v.fillRect(0, 0, 480, 270); vt.refresh();
    Stage.vg = this.add.image(480, 270, 'vig').setDisplaySize(1000, 562).setDepth(20).setAlpha(.3);
    if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => { Stage.mx = e.clientX / innerWidth * 2 - 1; Stage.my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
    Stage.sc = this;
    stageReady();
  }
  update(t, dt) { Stage.tick(t, Math.min(dt, 60)); }
}

// 每一案用到的人物與場景；新增案件要在這裡補一行（漏了也不會壞，只是圖會晚一點出現）
const NEED = {
  0: 'chen zhou wmom bg_chambers bg_court bg_street bg_care',
  1: 'zhou chen pros defA defB def carer fam bg_street bg_metro bg_chambers bg_chambers2 bg_chambers3 bg_court bg_night',
  2: 'zhou chen pros defC def mom docA docB bg_street bg_metro bg_chambers bg_chambers2 bg_chambers3 bg_court bg_night bg_station',
  3: 'zhou chen pros defD defE def famD fam docF cop bg_street bg_metro bg_chambers bg_chambers2 bg_chambers3 bg_court bg_night bg_ktv',
  4: 'zhou chen pros defF def dau j1 j2 j3 j4 j5 j6 bg_street bg_metro bg_chambers bg_chambers2 bg_chambers3 bg_court bg_night bg_room',
  5: 'zhou chen pros defG def vic dad bg_street bg_metro bg_chambers bg_chambers2 bg_chambers3 bg_court bg_night bg_care bg_stage'
};
Stage.fetch = (k, first) => ART.get(k, first).then(im => { if (im && !Stage.sc.textures.exists(k)) Stage.sc.textures.addImage(k, im); });
Stage.boot = async () => {
  // 只載標題圖就進標題，其餘在背景載入；開庭前用 Stage.full(案號) 等這一案的場景與基本表情，其他表情邊玩邊補
  const im = await Promise.race([ART.get('bg_title'), new Promise(r => setTimeout(r, 2500))]); // 網路慢就先進標題，圖到了再補
  window.__imgs = im ? [['bg_title', im]] : [];
  const game = new Phaser.Game({
    type: Phaser.AUTO, parent: 'stage', width: 960 * Stage.K, height: 540 * Stage.K, backgroundColor: '#000',
    scale: { mode: Phaser.Scale.ENVELOP, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene: [MainScene], banner: false
  });
  new ResizeObserver(() => { if (game.scale?.canvas) { game.scale.getParentBounds(); game.scale.refresh(); } }).observe($('#stage')); // 版面改變（橫放、轉向）時畫面跟著調整
  await Stage.ready;
  Promise.all(ART.list.map(([k]) => Stage.fetch(k))).then(() => { Stage.done = true; UI.bgm(); Stage.loadFace(); });
};
Stage.loadFace = () => { // 眨眼與嘴型的合輯：人物都到齊了才抓
  if (RM) return;
  const im = new Image(); im.onload = () => {
    const T = Stage.sc.textures, x = T.addImage('face', im);
    for (const k in FACE) for (const p in FACE[k]) x.add(k + p, 0, ...FACE[k][p].slice(0, 4));
    Stage.faces = true;
  };
  im.src = 'img/face.webp';
};
Stage.keys = (c, all) => { const a = NEED[c].split(' '), p = a.filter(k => !k.startsWith('bg_')); return [...a.filter(k => k.startsWith('bg_')), ...p.map(k => k + '_n'), ...(all ? p.flatMap(k => [k + '_s', k + '_a']) : [])]; };
Stage.ahead = c => { for (const k of Stage.keys(c, true).reverse()) ART.get(k, true); }; // 選了案子就先抓那一案
Stage.full = async c => {
  const ks = Stage.keys(c).filter(k => !Stage.sc.textures.exists(k)); if (!ks.length) return;
  Stage.ahead(c);
  const d = document.createElement('div'); d.id = 'load';
  d.innerHTML = '<div>卷宗準備中……<i><b></b></i></div>'; $('#app').append(d);
  let n = 0;
  const all = Promise.all(ks.map(k => Stage.fetch(k, true).then(() => { d.querySelector('b').style.width = Math.round(++n / ks.length * 100) + '%'; })));
  await Promise.race([all, new Promise(r => setTimeout(r, 4000))]); // 最多等 4 秒，晚到的圖由 Stage 自動補上
  d.remove();
};
