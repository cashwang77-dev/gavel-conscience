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
    this.clear();
    const add = (key, depth, prop) => {
      if (!sc.textures.exists(key)) return;
      const im = sc.add.image(480, 270, key).setDisplaySize(960, 540).setDepth(depth).setAlpha(0);
      sc.tweens.add({ targets: im, alpha: 1, duration: this.d(450) });
      this[prop] = im;
    };
    UI.bgm?.(name);
    add('bg_' + name, 0, 'bgI'); add('fg_' + name, 10, 'fgI');
    const nightOn = name === 'night';
    if (nightOn) this.rain.start(); else this.rain.stop();
    sc.tweens.killTweensOf(this.glow);
    this.glow.setAlpha(0);
    if (nightOn) sc.tweens.add({ targets: this.glow, alpha: { from: .55, to: .75 }, duration: 1800, yoyo: true, repeat: -1 });
    if (name === 'street') this.drift(); else this.stopDrift();
  },

  show(slot, id, ex = 'n') {
    const sc = this.sc; if (!sc) return;
    const key = id + '_' + ex, cur = this.slots[slot];
    if (cur && cur.id === id) {
      if (cur.ex !== ex) {
        cur.img.setTexture(key); cur.ex = ex;
        sc.tweens.add({ targets: cur.img, scale: { from: 1.05, to: 1 }, duration: this.d(220), ease: 'Back.easeOut' });
      }
      return;
    }
    if (cur) this.hide(slot);
    const x = this.X[slot], from = x + (x < 480 ? -60 : x > 480 ? 60 : 0);
    const img = sc.add.image(from, 540, key).setOrigin(.5, 1).setDepth(5).setAlpha(0);
    sc.tweens.add({ targets: img, x, alpha: 1, duration: this.d(380), ease: 'Cubic.easeOut' });
    this.slots[slot] = { id, ex, img };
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
    Stage.fl = this.add.rectangle(480, 270, 960, 540, 0xffffff, 0).setDepth(50).setScrollFactor(0);
    Stage.sc = this;
    stageReady();
  }
}

Stage.boot = async () => {
  window.__imgs = await ART.load();
  new Phaser.Game({
    type: Phaser.AUTO, parent: 'stage', width: 960, height: 540, backgroundColor: '#000',
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene: [MainScene], banner: false
  });
  return Stage.ready;
};
