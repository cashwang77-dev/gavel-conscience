// 舞台：Phaser 3 負責場景、角色、動畫、雨、燈光、鏡頭
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
let stageReady;
const Stage = {
  ready: new Promise(r => (stageReady = r)),
  slots: {},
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
        if (prop === 'bgI') Stage.fetch(key, true).then(() => { if (this.now === name && !this.bgI && sc.textures.exists(key)) { add(key, depth, prop); if (name === 'street') this.drift(); } });
        return;
      }
      const im = sc.add.image(480, 270, key).setDisplaySize(960, 540).setDepth(depth).setAlpha(0);
      sc.tweens.add({ targets: im, alpha: 1, duration: this.d(450) });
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
    if (name === 'street') this.drift(); else this.stopDrift();
  },

  show(slot, id, ex = 'n') {
    const sc = this.sc; if (!sc) return;
    const key = id + '_' + ex, cur = this.slots[slot];
    if (cur && cur.id === id) {
      if (cur.ex !== ex) {
        cur.ex = ex; this.put(cur, key);
        sc.tweens.add({ targets: cur.img, scale: { from: 1.05, to: 1 }, duration: this.d(220), ease: 'Back.easeOut' });
      }
      return;
    }
    if (cur) this.hide(slot);
    const x = this.X[slot], from = x + (x < 480 ? -60 : x > 480 ? 60 : 0);
    const img = sc.add.image(from, 540, key).setOrigin(.5, 1).setDepth(5).setAlpha(0);
    sc.tweens.add({ targets: img, x, alpha: 1, duration: this.d(380), ease: 'Cubic.easeOut' });
    this.put(this.slots[slot] = { id, ex, img }, key);
  },
  put(cur, key) {
    if (this.sc.textures.exists(key)) return cur.img.setTexture(key).setVisible(true);
    const base = cur.id + '_n'; // 這個表情還沒到：先用基本表情頂著
    if (this.sc.textures.exists(base)) cur.img.setTexture(base); else if (cur.img.texture.key === '__MISSING') cur.img.setVisible(false);
    this.fetch(key, true).then(() => { if (cur.img.active && cur.id + '_' + cur.ex === key && this.sc.textures.exists(key)) cur.img.setTexture(key).setVisible(true); });
  },
  hide(slot) {
    const cur = this.slots[slot]; if (!cur) return;
    delete this.slots[slot];
    this.sc.tweens.add({ targets: cur.img, alpha: 0, duration: this.d(250), onComplete: () => cur.img.destroy() });
  },
  clear() { for (const s in this.slots) this.hide(s); },
  focus(slot) {
    for (const s in this.slots) {
      const im = this.slots[s].img;
      if (!slot || s === slot) im.clearTint(); else im.setTint(0x777777);
    }
    const cur = slot && this.slots[slot];
    if (cur && !RM) {
      const y = cur.img.y;
      this.sc.tweens.add({ targets: cur.img, y: y - 7, duration: 110, yoyo: true, repeat: 1, onComplete: () => (cur.img.y = y) });
    }
  },
  shake(i = .008) { if (!RM) this.sc?.cameras.main.shake(260, i); },
  flash(c = 0xffffff) {
    if (!this.sc) return;
    this.fl.setFillStyle(c, 1).setAlpha(.8);
    this.sc.tweens.add({ targets: this.fl, alpha: 0, duration: this.d(500) });
  },
  zoom(slot) {
    const cam = this.sc?.cameras.main; if (!cam) return;
    if (!slot) { cam.pan(480, 270, this.d(700), 'Sine.easeInOut'); cam.zoomTo(1, this.d(700)); return; }
    cam.pan(this.X[slot], 250, this.d(900), 'Sine.easeInOut'); cam.zoomTo(1.6, this.d(900));
  },
  drift() {
    this.stopDrift();
    if (RM || !this.bgI) return;
    this.bgI.setDisplaySize(1000, 562);
    this.dt = this.sc.tweens.add({ targets: this.bgI, x: 500, duration: 6000, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  },
  stopDrift() { if (this.dt) { this.dt.stop(); this.dt = null; } }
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
    Stage.fl = this.add.rectangle(480, 270, 960, 540, 0xffffff, 0).setDepth(50).setScrollFactor(0);
    Stage.sc = this;
    stageReady();
  }
}

// 每一案用到的人物與場景；新增案件要在這裡補一行（漏了也不會壞，只是圖會晚一點出現）
const NEED = {
  0: 'chen zhou wmom bg_chambers bg_court bg_street bg_care',
  1: 'zhou chen pros defA defB def carer fam bg_street bg_chambers bg_chambers2 bg_chambers3 bg_court bg_night',
  2: 'zhou chen pros defC def mom docA docB bg_street bg_chambers bg_chambers2 bg_chambers3 bg_court bg_night bg_station',
  3: 'zhou chen pros defD defE def famD fam docF bg_street bg_chambers bg_chambers2 bg_chambers3 bg_court bg_night bg_ktv',
  4: 'zhou chen pros defF def dau j1 j2 j3 j4 j5 j6 bg_street bg_chambers bg_chambers2 bg_chambers3 bg_court bg_night bg_room',
  5: 'zhou chen pros defG def vic dad bg_street bg_chambers bg_chambers2 bg_chambers3 bg_court bg_night bg_care bg_stage'
};
Stage.fetch = (k, first) => ART.get(k, first).then(im => { if (im && !Stage.sc.textures.exists(k)) Stage.sc.textures.addImage(k, im); });
Stage.boot = async () => {
  // 只載標題圖就進標題，其餘在背景載入；開庭前用 Stage.full(案號) 等這一案的場景與基本表情，其他表情邊玩邊補
  const im = await ART.get('bg_title');
  window.__imgs = im ? [['bg_title', im]] : [];
  const game = new Phaser.Game({
    type: Phaser.AUTO, parent: 'stage', width: 960, height: 540, backgroundColor: '#000',
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene: [MainScene], banner: false
  });
  new ResizeObserver(() => { if (game.scale?.canvas) game.scale.refresh(); }).observe($('#stage')); // 版面改變（橫放、轉向）時畫面跟著調整
  await Stage.ready;
  Promise.all(ART.list.map(([k]) => Stage.fetch(k))).then(() => { Stage.done = true; UI.bgm(); });
};
Stage.keys = (c, all) => { const a = NEED[c].split(' '), p = a.filter(k => !k.startsWith('bg_')); return [...a.filter(k => k.startsWith('bg_')), ...p.map(k => k + '_n'), ...(all ? p.flatMap(k => [k + '_s', k + '_a']) : [])]; };
Stage.ahead = c => { for (const k of Stage.keys(c, true).reverse()) ART.get(k, true); }; // 選了案子就先抓那一案
Stage.full = async c => {
  const ks = Stage.keys(c).filter(k => !Stage.sc.textures.exists(k)); if (!ks.length) return;
  Stage.ahead(c);
  const d = document.createElement('div'); d.id = 'load';
  d.innerHTML = '<div>卷宗準備中……<i><b></b></i></div>'; $('#app').append(d);
  let n = 0;
  await Promise.all(ks.map(k => Stage.fetch(k, true).then(() => { d.querySelector('b').style.width = Math.round(++n / ks.length * 100) + '%'; })));
  d.remove();
};
