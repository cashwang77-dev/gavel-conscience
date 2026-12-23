// 開庭：起立、敲槌、檢辯詰問、異議裁決、法官親自問、拿證據當面問、維持秩序、辯論終結
// 台詞一行 = [位置, 人物, 表情, 文字]；純文字 = 旁白；{ i: 文字 } = 心裡的聲音
const TRIAL = {
  judge: t => UI.say('審判長（王法官）', t, { who: null }),
  async lines(L) {
    for (const x of L || []) {
      if (typeof x === 'string') await nar(x); else if (x.i) await inn(x.i); else if (x.j) await this.judge(x.j); else await sp(...x);
    }
  },

  // ── 法槌：每一次都由玩家親手敲 ──
  bang(n = 1) {
    const d = document.createElement('div'); d.id = 'gavel'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<svg viewBox="0 0 220 180"><g class="gh"><rect x="86" y="82" width="126" height="13" rx="6"/><rect x="40" y="52" width="52" height="74" rx="7"/><rect x="34" y="60" width="64" height="9" rx="4" class="gd"/><rect x="34" y="109" width="64" height="9" rx="4" class="gd"/></g><rect x="22" y="150" width="96" height="16" rx="5" class="gb"/></svg>';
    $('#app').append(d);
    const hit = () => { UI.sfx('gavel'); Stage.shake(.006); };
    if (RM) hit(); else for (let i = 0; i < n; i++) setTimeout(hit, 230 + i * 420);
    if (n > 1) d.classList.add('two');
    setTimeout(() => d.remove(), RM ? 300 : 700 + n * 420);
    return wait(300 + n * 420);
  },
  async gavel(t, btn, n) { await UI.choice(t, [{ t: btn, cls: 'gvb' }]); await this.bang(n); },

  async open(o) {
    await UI.say('法警', '起立——', { who: null });
    if (o.rise) await this.lines(o.rise);
    await UI.say('書記官', `${o.name}，現在開始審理。`, { who: null });
    await this.gavel('所有人都站著，等你。', '敲下法槌，開庭', 1);
    await this.judge(o.say || '請坐。被告，你可以回答，也可以不說話。不說話，不會因此對你不利。');
    if (o.re) await this.lines(o.re);
  },
  async close(end) {
    await this.gavel('該問的、能問的，都到這裡了。', '敲下法槌：「辯論終結，擇期宣判。」', 1);
    await UI.say('法警', '起立——', { who: null });
    if (end) await this.lines(end);
  },

  // ── 法庭秩序：旁聽席吵起來了，由你處理 ──
  async order(L, list) {
    Stage.shake(.004); await this.lines(L);
    const r = await pick('你是這個法庭的主人。', list);
    if (r.bang) await this.bang(2);
    if (r.say) await this.judge(r.say);
    await this.lines(r.a);
    return r;
  },

  // ── 異議：兩邊都看著你，當場就要決定 ──
  async objection(o) {
    await this.lines(o.q);
    Stage.shake(); UI.sfx('thud');
    const [s, id, why] = o.by; await sp(s, id, 'a', (o.soft ? '' : '異議！') + why);
    const r = await UI.choice('所有人都看向你。', [
      { t: '「異議成立。' + (o.yt || '請換個問法。') + '」', ok: true }, { t: '「異議駁回。' + (o.nt || '請回答。') + '」', ok: false }]);
    await this.bang(1);
    if (r.ok) UI.st({ law: 1 });
    await this.lines(r.ok ? o.y : o.n);
    return r.ok;
  },

  exhibit(c) { // 把卷宗裡畫過線的那一句，拿出來給對方看
    const d = document.createElement('div'); d.className = 'exh'; d.innerHTML = '<small>卷　證</small>'; d.append(CARDS[c].t);
    $('#app').append(d); UI.sfx('mark'); return d;
  },

  // ── 法官親自問：先選人，再選題；可以一路追下去，也可以換人。每問一句，時間就少一格 ──
  async ask(P, o) {
    const st = o.st, say = x => (x.t.match(/「.*」/) || [x.t])[0], rest = p => p.q.filter(q => !q.done);
    let n = o.n || 6, cur = null, last = null, first = true;
    st.asked = st.asked || [];
    const answer = async (q, p, mainQ) => {
      q.done = true; n--; if (mainQ) st.asked.push(q.id); save();
      const ex = q.need && this.exhibit(q.need);
      try {
        Stage.zoom(p.a[0]);
        if (q.mute) { await wait(900); await nar(q.mute); }
        await this.lines(q.a);
      } finally { ex?.remove(); Stage.zoom(null); }
      UI.st(q.fx);
      if (q.c && !st.marks.includes(q.c)) { st.marks.push(q.c); UI.sfx('mark'); UI.toast('獲得證據卡：' + CARDS[q.c].t); }
      if (q.i) await inn(q.i);
      if (q.fn) await q.fn();
      save();
    };
    while (n > 0) {
      if (!cur) {
        const L = P.filter(p => rest(p).length); if (!L.length) break;
        const r = await UI.choice(first ? `輪到你親自問了。今天的時間，只夠你問 ${n} 句。先問誰？` : `還能問 ${n} 句。接下來問誰？`,
          [...L.map(p => ({ t: p.nm, p })), ...(first ? [] : [{ t: '夠了。我問完了。', end: 1 }])]);
        if (r.end) break;
        cur = r.p; last = null; first = false;
        if (cur.a[0] === 'C') { Stage.show('C', cur.a[1], cur.a[2] || 'n'); }
        Stage.focus(cur.a[0]);
        if (cur.pre) { await this.lines(cur.pre); cur.pre = null; }
      }
      const fu = (last?.fu || []).filter(f => !f.done && (!f.need || st.marks.includes(f.need)));
      const list = fu.length ? [...fu.map(q => ({ t: (q.need ? '【拿出卷證】' : '【追問】') + q.t, q, cls: q.need ? 'ev' : '' })), { t: '不追了。', no: 1 }]
        : [...rest(cur).map(q => ({ t: q.t, q, m: 1 })), { t: '換一個人問。', sw: 1 }];
      if (!fu.length && list.length === 1) { cur = null; continue; }
      const r = await UI.choice(fu.length ? `答案停在這裡。你要追下去嗎？（還能問 ${n} 句）` : `你看著${cur.nm}。（還能問 ${n} 句）`, list);
      if (r.no) last = null; else if (r.sw) cur = null;
      else { await answer(r.q, cur, r.m); if (r.m) last = r.q; }
    }
    if (o.back) Stage.show('C', ...o.back);
    const left = P.flatMap(p => p.q.filter(q => !q.done).map(say));
    G.unq = left.slice(0, 4);
    if (n <= 0) await nar('書記官看了看時鐘，對你搖頭。後面還有別的案子在等。');
    if (left.length) { await inn(`${left[0]}……這一題，我沒有問。`); await inn('卷宗上不會寫，法官有什麼沒有問。'); }
  }
};
