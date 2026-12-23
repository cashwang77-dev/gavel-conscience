// 換一個字：從「我的心證紀錄」進去（選玩），同一案只換一個條件，再判一次。條件全部虛構，不替任何真實的人發言。
// k：no＝法律上說不出差別；yes＝法律允許因此不同；mid＝要看理由怎麼寫。o→n＝被換掉的那個字
const SWAP = {
  C: {
    1: [
      { k: 'no', s: '母親換成父親', o: '一位母親', n: '一位父親', t: '其他都一樣。照顧了一樣久，也一樣是自己請家人報警。', w: '法律沒有說，照顧孩子的應該是母親。同樣的五十年，不應該因為性別變輕或變重。' },
      { k: 'yes', s: '五十年換成五年', o: '五十年', n: '五年', t: '其他都一樣。她照顧孩子的時間，短了四十五年。', w: '犯罪時所受的刺激、被告的生活狀況，都是刑法第57條要法官考慮的事。長年照顧的壓力，可以寫進理由。' },
      { k: 'mid', s: '賣掉房子換成很有錢', o: '賣掉了房子', n: '家裡很有錢', t: '其他都一樣。只是錢對她來說，從來不是問題。', w: '「有錢」本身不能當作加重的理由。但法律要法官看生活狀況：她有沒有別的路可以走？差別只在理由怎麼寫。' }
    ],
    2: [
      { k: 'no', s: '新聞沒有報', o: '每一台都在報', n: '沒有人報導', t: '其他都一樣。沒有留言，沒有記者，旁聽席是空的。', w: '有多少人在看，不會改變那一天發生的事，也不會改變他那一刻的病情。' },
      { k: 'yes', s: '知道停藥會發病', o: '不知道自己生病', n: '知道一停藥就會出事', t: '其他都一樣。只是這一次，他清楚停藥的後果，還是決定停掉。', w: '刑法第19條第3項：如果是自己故意或過失造成那個狀態，就不適用不罰或減輕。知不知道，是很重要的差別。' },
      { k: 'mid', s: '員警換成乘客', o: '執勤的員警', n: '下班回家的乘客', t: '其他都一樣。一樣有人在家裡等他回來。', w: '每一條命在殺人罪裡都一樣重。但攻擊正在執行公務的人，還傷害了公務的執行。這能不能讓刑度不同，要在理由裡說清楚。' }
    ],
    3: [
      { k: 'no', s: '沒有人打電話來', o: '電話一直響', n: '一通都沒有', t: '其他都一樣。沒有記者、沒有匿名信，也沒有人催你。', w: '卷宗裡的證據，一張都沒有變。變的只有你身邊的聲音。' },
      { k: 'yes', s: '沒有那張自白', o: '有一張自白', n: '從頭到尾都否認', t: '其他都一樣。卷宗裡，只是少了他早上說過的那幾句話。', w: '證據變了，心證本來就可以跟著變。反過來也可以問：原本的判決，有多少是靠那一張紙撐著的？' },
      { k: 'no', s: '被告換成名醫', o: '一個普通人', n: '一位有名的醫生', t: '其他都一樣。同樣的包廂，同樣的證據，同樣說自己沒有開槍。', w: '身分不是證據。如果換成醫生，你就多了一點懷疑，那個懷疑原本也該給另一個人。' }
    ],
    4: [
      { k: 'no', s: '先生換成動手的人', o: '受暴的太太', n: '受暴的先生', t: '其他都一樣。被打了三十多年的是他，最後動手的也是他。', w: '家庭暴力防治法保護的是每一個人，沒有分性別。同樣的三十年，應該用同樣的標準。' },
      { k: 'yes', s: '沒有通報紀錄', o: '十一次通報', n: '一次都沒有', t: '其他都一樣。只是沒有人看過她的傷，三十年的事，只有她自己說。', w: '沒有通報，不等於沒有發生。但法官只能從看得到的證據去判斷。你覺得可以信到哪裡，答案可能不同。' },
      { k: 'mid', s: '孩子沒有來', o: '子女來求情', n: '子女沒有出現', t: '其他都一樣。沒有人知道他們怎麼想，座位只是空著。', w: '家屬的意見，法官可以參考，但不會因此受拘束。原諒能減輕多少？沒有人來說原諒的被告，又該怎麼辦？' }
    ],
    5: [
      { k: 'no', s: '旁聽席是空的', o: '全國都在看', n: '沒有人在看', t: '其他都一樣。名冊還是一樣厚，只是外面沒有記者。', w: '名冊上的人數沒有變。有沒有人在看，不應該改變主文上的數字。' },
      { k: 'yes', s: '他盡力賠償', o: '沒有賠償', n: '賣掉所有財產來賠', t: '其他都一樣。這一次，他也一家一家去道歉。', w: '刑法第57條要法官看「犯罪後之態度」。賠償和道歉不能把人還回來，但法律允許把它算進去。' },
      { k: 'mid', s: '上限變成十五年', o: '最重五年', n: '最重十五年', hi: 180, t: '他做的事完全一樣。變的不是他，是法律。', w: '原本的數字，是你認為剛好，還是法律只讓你寫到那裡？這一題的答案，會告訴你。' }
    ]
  },
  // 刻度；玩家自己的判決不在刻度上時，會插進去
  steps(c, hi) {
    if (c === 3) return [[0, '無罪'], [180, '有期徒刑15年'], [998, '無期徒刑'], [999, '死刑']];
    const a = c === 5 ? hi ? [12, 24, 36, 48, 60, 84, 120, 150, 180] : [6, 12, 24, 36, 48, 60] : [...(c === 2 ? [0] : []), 30, 60, 90, 120, 150, 180, 240, 999];
    return a.map(m => [m, m ? fmtM(m) : '無罪']);
  },
  base(g) {
    if (g.case === 3) { const m = { acquit: 0, term: 180, life: 998, death: 999 }[g.D.s1]; return [m, V1[g.D.s1]]; }
    const s = REC.sum(g); return [s.m, s.v];
  },
  // 只有兩個都是年數才算得出差多少
  diff(c, a, b) {
    if (a === b) return '沒有改';
    const w = b > a ? '重' : '輕';
    return c !== 3 && a && b && a < 999 && b < 999 ? `${w}了${fmtM(Math.abs(a - b)).replace(/^(\d+)月$/, '$1個月')}` : `變${w}了`;
  },
  // 從「我的心證紀錄」進來：用留下的判決當原判
  async again(c) {
    const r = REC.d[c], k = c === 3 && Object.keys(V1).find(x => V1[x] === r.v), g = { case: c, D: { s1: k } };
    await this.play(g, c === 3 ? this.base(g) : [r.m, r.v]);
    if (g.sw) { r.sw = g.sw.r; REC.put(); }
  },
  async play(g, B = this.base(g)) {
    const L = this.C[g.case];
    if (!L || B[0] == null) return;
    Stage.bg('night'); Stage.clear();
    if (!await this.intro(g, B)) return;
    const R = [];
    for (let i = 0; i < L.length; i++) R.push(await this.ask(g, L[i], B, i, L.length));
    g.sw = { b: B[0], bv: B[1], r: R.map((x, i) => ({ s: L[i].s, k: L[i].k, m: x[0], v: x[1], d: this.diff(g.case, B[0], x[0]) })) };
    await this.end(g, L);
  },
  intro(g, B) {
    return UI.panel(`<div class="wrap"><p class="kick">換一個字</p><h2>換一個字，你還會這樣判嗎？</h2>
      <p class="lead">同一個案子，接下來三次，每次只換掉一件事。其他的，一個字都沒有動。</p>
      <p>${g.case === 3 ? '回到你第一次判決的那個晚上。那時候，你判的是' : '這一案，你判的是'}<b class="swb nolw">${B[1]}</b>。看完換掉的那一句，再決定一次。</p>
      <p>你可以維持原判，也可以改。沒有標準答案，只是看看是什麼讓你的手移動。</p>
      <p class="note">換掉的條件都是虛構的假設，和真實案件中的任何人無關。刻度是為遊戲簡化的，不是真實的量刑標準。</p>
      <div class="bar"><button class="opt" id="no">先不要</button><button class="pri" id="go">開始，一共三題</button></div></div>`, (p, done) => {
      p.querySelector('#go').onclick = () => done(true); p.querySelector('#no').onclick = () => done(false);
    });
  },
  ask(g, x, B, i, N) {
    const S = this.steps(g.case, x.hi).filter(s => s[0] !== B[0]).concat([B]).sort((a, b) => a[0] - b[0]);
    const at = S.indexOf(B), L = n => n / (S.length - 1) * 100;
    return UI.panel(`<div class="wrap swp"><p class="kick">只換一件事　${i + 1}／${N}</p><h2 class="swh nolw"><s>${x.o}</s><span class="vh">換成</span><b>${x.n}</b></h2>
      <p class="lead">${x.t}</p>
      <div class="ruler"><div class="rk">${S.map((_, n) => `<i style="left:${L(n)}%"></i>`).join('')}<q style="left:${L(at)}%">原判</q><em class="pn" style="left:${L(at)}%"></em></div>
        <input type="range" id="sl" min="0" max="${S.length - 1}" step="1" value="${at}" aria-label="換掉條件之後的判決"><div class="tks"><span>輕</span><span>重</span></div></div>
      <p class="leanT nolw" id="v" aria-live="polite"></p><p class="note swn nolw" id="df"></p>
      <div class="bar"><span></span><button class="pri" id="go"></button></div></div>`, (p, done) => {
      const q = s => p.querySelector(s), sl = q('#sl'), go = q('#go');
      const draw = () => {
        const s = S[+sl.value], same = s === B;
        q('.pn').style.left = L(+sl.value) + '%'; q('#v').textContent = s[1]; sl.setAttribute('aria-valuetext', s[1] + (same ? '，和原判相同' : ''));
        q('#df').textContent = same ? '和原本一樣。拉動刻度，可以改判。' : `原本判${B[1]}，${this.diff(g.case, B[0], s[0])}。`;
        go.textContent = same ? '維持原判' : '就這樣改判';
      };
      sl.oninput = () => { draw(); UI.sfx('tick'); };
      go.onclick = () => { go.disabled = sl.disabled = true; UI.sfx('stamp'); done(S[+sl.value]); };
      draw();
    });
  },
  end(g, L) {
    const { r: R, bv } = g.sw, ch = R.filter(x => x.d !== '沒有改'), no = ch.filter(x => x.k === 'no').length;
    const say = (x, c) => x.k === 'no' ? c ? '你改了。法律說不出這有什麼差別。可是你感覺得到。' : '你沒有改。這件事沒有動到你的尺。'
      : x.k === 'yes' ? c ? '你改了。這個理由，法律允許你寫。' : '你沒有改。法律允許你考慮，但沒有要求你一定要改。'
        : c ? '你改了。站不站得住，要看理由怎麼寫。' : '你沒有改。如果有人問為什麼，你也要說得出來。';
    const lead = !ch.length ? '三次，你都沒有動。是標準很穩，還是第一個數字就把你留住了？' : no ? `你改了 ${ch.length} 次。其中 ${no} 次，換掉的是法律說不出差別的事。是法律漏了，還是我們的眼睛偏了？` : `你改了 ${ch.length} 次。每一次，都還有理由可以寫。`;
    return UI.panel(`<div class="wrap swp"><p class="kick">換一個字</p><h2>${ch.length ? '讓你的手移動的，是這些' : '你的尺，沒有移動'}</h2><p class="lead">${lead}</p>
      ${R.map((x, i) => { const c = x.d !== '沒有改'; return `<section class="swr" style="--d:${i * .35}s"><h3 class="nolw">${L[i].o} → ${L[i].n}</h3>
        <div class="gv nolw"><div><small>原判</small><b>${bv}</b></div><i aria-hidden="true">${c ? x.d.includes('重') ? '▲' : '▼' : '＝'}</i><div class="${c ? 'y' : ''}"><small>${x.d}</small><b>${x.v}</b></div></div>
        <p><b class="sk sk-${x.k}">${{ no: '法律說不出差別', yes: '法律允許不同', mid: '要看理由' }[x.k]}</b>${say(x, c)}</p><p class="note">${L[i].w}</p></section>`; }).join('')}
      <p class="note">換掉的條件都是虛構的假設。結果會留在「我的心證紀錄」。</p>
      <div class="bar"><span></span><button class="pri" id="go">返回</button></div></div>`, (p, done) => p.querySelector('#go').onclick = () => done());
  }
};
