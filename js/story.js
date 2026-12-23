// 劇本與流程
const G0 = () => ({
  case: 1, C: C0(), D: D0(), F: F0(), H: H0(), tri: { emp: 0, rea: 0, law: 0 }, act: 0, gut: {}, st: { emp: 0, rea: 0, law: 0, pub: 0, tired: 0 }, opened: {}, marks: [], scale: {},
  asked: [], obj: null, imp: null, log: [], ap59: null, zhou: 0, honest: null, pardonIdea: false,
  sent: null, reasons: [], appx: 'none', words: null, B: { opened: {}, marks: [], ap59: null, sent: null }
});
let G = G0();
const save = () => { try { localStorage.setItem('hcxz1', JSON.stringify(G)); } catch (e) { } };
const logS = (k, t) => { G.log = G.log.filter(x => x.k !== k); G.log.push({ k, t }); };

const NAME = { zhou: '棒法官（陪席）', chen: '咪法官（受命）', pros: '檢察官', def: '辯護人', defA: '被告　江阿嬤', carer: '證人　看護', fam: '家屬', defB: '被告　何先生' };
const sp = (slot, id, ex, t) => { Stage.show(slot, id, ex); return UI.say(NAME[id], t, { who: slot }); };
const nar = t => UI.say('', t, { who: null });
const inn = t => UI.say('你的心聲', t, { inner: true, who: null });
const pick = async (t, list, inner) => { const r = await UI.choice(t, list, { inner, name: inner ? '你的心聲' : '' }); UI.st(r.fx); return r; };
const wait = ms => new Promise(r => setTimeout(r, RM ? 0 : ms));

// ── 證據卡 ──
const CARDS = {
  tape: { t: '案發前一日購買封箱膠帶', lean: -1 },
  lock: { t: '趁看護盥洗時反鎖房門', lean: -1 },
  method: { t: '以事先準備的物品，使無法自救的被害人停止呼吸', lean: -1 },
  fear: { t: '確診隔離中，自覺時日無多，不願兒子繼續受苦', lean: 1 },
  self: { t: '請家人報警、自首並認罪', lean: 1 },
  bed: { t: '被害人自幼癱瘓、極重度身障，由被告照顧約50年', lean: 1 },
  clean: { t: '相驗：被害人衣著整潔、身上無褥瘡', lean: 1 },
  health: { t: '被告案發時79歲，曾跌倒骨折、心臟裝多根支架', lean: 1 },
  carer: { t: '家中聘有外籍看護協助照顧', lean: -1 },
  forgive: { t: '家屬表示原諒被告', lean: 1 },
  nursing: { t: '看護證述：阿嬤照顧得比我還仔細', lean: 1 },
  noway: { t: '被告：「能想的，都想過了。」（未具體說明）', lean: 0 },
  // 案 B
  knife: { t: '持刀攻擊母親致死', lean: -1 },
  leave: { t: '沒有報案，也沒有請同住的大姊幫忙送醫；只傳訊息告知姊妹，離開現場', lean: -1 },
  admit: { t: '事後坦承犯行', lean: 1 },
  claim: { t: '母親兩度中風，都由被告長期陪同復健；法院認定他是主要照顧者', lean: 1 },
  share: { t: '與大姊同住；案發前兩個月起，白天有外籍看護；二姊每週給餐費', lean: -1 },
  prime: { t: '被告正值壯年、無身體疾病', lean: -1 },
  eval: { t: '量刑鑑定：反社會人格、攻擊傾向、再犯可能高', lean: -1 },
  prior: { t: '多次暴力犯罪前科；其中妨害公務罪執行完畢未滿五年，構成累犯', lean: -1 }
};
const THINK = {
  tape: '前一天就買了膠帶。這不是一時失控。', clean: '五十年，一個褥瘡都沒有。', method: '這一頁很短。你看了很久。',
  carer: '家裡有看護。她不是完全一個人。', fear: '「我先走了，他怎麼辦。」這句話，你在安養院聽過。',
  share: '大姊、看護、餐費……「獨自照顧」？', eval: '鑑定報告寫的是「再犯可能性高」。'
};

const DOCS_A = [
  { id: 'ind', t: '起訴書（摘要）', l: [['p', '檢察官起訴要旨：'], ['m', 'tape', '被告於案發前一日購買封箱膠帶。'], ['m', 'lock', '案發當日上午，被告趁外籍看護離開房間盥洗之際，將房門反鎖。'], ['m', 'method', '被告以事先準備之物品，使無法自救之被害人停止呼吸，致其死亡。'], ['p', '核被告所為，係犯刑法第271條第1項殺人罪。']] },
  { id: 'stm', t: '被告筆錄（改編摘錄）', l: [['p', '問：為什麼這麼做？'], ['m', 'fear', '答：我確診了，人很不舒服，覺得自己快不行了。我怕我先走了，他還要繼續受苦。'], ['p', '問：事後你做了什麼？'], ['m', 'self', '答：我叫家裡的人報警。是我做的，我承認。']] },
  { id: 'med', t: '照顧與醫療紀錄', l: [['m', 'bed', '被害人自幼因腦膜炎等病症致癱瘓臥床，領有極重度身心障礙證明，生活無法自理，由被告照顧約50年。'], ['m', 'clean', '相驗紀錄：被害人衣著整潔，身上無褥瘡。'], ['m', 'health', '被告案發時79歲，曾跌倒骨折，心臟裝有多根支架；案發前確診新冠肺炎，在房內隔離。'], ['m', 'carer', '家中聘有外籍看護一名，協助日常照顧。'], ['p', '為了籌措照顧費用，被告賣掉了房子。年邁的丈夫，也由她照顧。']] },
  { id: 'fam', t: '家屬陳述（改編）', l: [['m', 'forgive', '家屬到庭表示：已原諒被告，希望法院從輕。']] }
];
const DOCS_B = [
  { id: 'bind', t: '犯罪事實', l: [['m', 'knife', '被告持刀攻擊被害人（其母，中風），致其死亡。'], ['m', 'leave', '被告未自行報案，也未請同住的大姊協助送醫；只傳訊息告知姊妹，便離開現場。'], ['m', 'admit', '被告事後坦承犯行。']] },
  { id: 'blife', t: '生活與照顧狀況', l: [['m', 'claim', '被告主張：十餘年來獨自照顧母親，生活封閉，一時情緒失控。母親兩度中風，確實都由被告長期陪同復健；他沒有受過照顧訓練，身心負荷沉重。'], ['m', 'share', '卷證顯示：被告與大姊同住，二姊每週提供餐費；案發前約兩個月起，外籍看護從清晨工作到晚上。「十餘年」之間，被告還有兩段時間在監服刑。'], ['m', 'prime', '被告正值壯年，無身體疾病。']] },
  { id: 'beval', t: '量刑鑑定與前科', l: [['m', 'eval', '量刑鑑定（跨專業團隊）：智能正常，但法律意識薄弱，情緒與行為控制不佳，再犯可能性高。'], ['m', 'prior', '被告早年犯過傷害、重傷未遂；近年又犯妨害公務，執行完畢未滿五年再犯本案，構成累犯。']] }
];

Object.assign(NAME, NAME2); Object.assign(CARDS, CARDS2); Object.assign(THINK, THINK2);
Object.assign(NAME, NAME3); Object.assign(CARDS, CARDS3); Object.assign(THINK, THINK3);
Object.assign(NAME, NAME4); Object.assign(CARDS, CARDS4); Object.assign(THINK, THINK4);
Object.assign(NAME, NAME5); Object.assign(CARDS, CARDS5); Object.assign(THINK, THINK5);

// ── 面板：新聞 ──
const GUT = [{ t: '不該處罰', v: 0 }, { t: '輕判、給緩刑', v: 18 }, { t: '3～5年', v: 48 }, { t: '5～10年', v: 90 }, { t: '10～20年', v: 180 }, { t: '無期徒刑以上', v: 999 }];
const NEWS = [
  { k: 'A', h: '照顧重度身障兒五十年　高齡母親涉殺人', s: '高齡母親照顧極重度身障兒子近50年。確診新冠隔離期間，結束了兒子的生命，隨後請家人報警。', c: ['這不是犯罪，是社會的失敗', '生命不能由別人決定，媽媽也不行', '國家長照到底在哪裡？', '判她有罪的法官良心過得去嗎'] },
  { k: 'B', h: '男子涉殺害中風母親　又一起長照悲歌？', s: '50多歲男子照顧中風母親，案發後稱長期照顧壓力大、一時失控。', c: ['我也在照顧中風的爸爸，看了好難過', '先別急著同情，等調查結果', '她生病，不是她的錯', '他有沒有找人幫過忙？'] }
];
function newsPanel(list = NEWS, kick = '2025年5月27日　晚上十點', lead = '你看得到的，只有標題和留言。') {
  const card = n => `<article class="nw"><span class="src">新聞快訊</span><h3>${n.h}</h3><p>${n.s}</p>
    <ul class="cm">${n.c.map((x, i) => `<li style="animation-delay:${.4 + i * .5}s">${x}</li>`).join('')}</ul>
    <p class="q">憑直覺，你覺得該判多重？</p><div class="gut" data-k="${n.k}">${GUT.map(g => `<button data-v="${g.v}">${g.t}</button>`).join('')}</div></article>`;
  return UI.panel(`<div class="wrap"><p class="kick">${kick}</p><h2>此刻的你，是滑著手機的一般民眾。</h2>
    <p class="lead">${lead}</p><div class="feed">${list.map(card).join('')}</div>
    <button class="pri" id="go" disabled>送出我的直覺</button></div>`, (p, done) => {
    p.querySelectorAll('.gut button').forEach(b => b.onclick = () => {
      const k = b.parentNode.dataset.k; G.gut[k] = +b.dataset.v;
      b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      UI.sfx('tick'); p.querySelector('#go').disabled = !list.every(n => n.k in G.gut);
    });
    p.querySelector('#go').onclick = () => done();
  });
}

// ── 面板：閱卷室 ──
function dossier(title, docs, store, limit) {
  return UI.panel(`<div class="wrap"><h2>${title}</h2><p class="lead">點左邊的文件閱讀。看到你認為重要的句子，點一下就會<b>標記成證據卡</b>${limit ? `（最多 ${limit} 張）` : ''}。你標記什麼，你的心證就從哪裡開始。</p>
    <div class="dos"><nav>${docs.map((d, i) => `<button data-i="${i}">${d.t}</button>`).join('')}</nav><div class="doc" id="doc"><p class="hint">← 先選一份文件</p></div></div>
    <div class="bar"><span id="cnt"></span><button class="pri" id="go">闔上卷宗</button></div></div>`, (p, done) => {
    const doc = p.querySelector('#doc'), cnt = p.querySelector('#cnt');
    const upd = () => cnt.textContent = `已讀 ${Object.keys(store.opened).length}/${docs.length} 份｜證據卡 ${store.marks.length}${limit ? '/' + limit : ''} 張`;
    const show = i => {
      const d = docs[i]; store.opened[d.id] = 1;
      p.querySelectorAll('nav button').forEach((b, k) => b.classList.toggle('on', k === i));
      doc.innerHTML = `<h3>${d.t}</h3>` + d.l.map(([ty, a, b]) => ty === 'p' ? `<p>${a}</p>` : `<p class="mk${store.marks.includes(a) ? ' on' : ''}" data-c="${a}">${b}</p>`).join('');
      doc.querySelectorAll('.mk').forEach(e => e.onclick = () => {
        const c = e.dataset.c, on = store.marks.includes(c);
        if (on) store.marks = store.marks.filter(x => x !== c);
        else {
          if (limit && store.marks.length >= limit) return UI.toast(`證據卡已滿 ${limit} 張，先取消一張`);
          store.marks.push(c); UI.sfx('mark');
          if (THINK[c]) UI.toast('心聲：' + THINK[c], 'inner');
        }
        e.classList.toggle('on', !on); upd(); save();
      });
      upd();
    };
    p.querySelectorAll('nav button').forEach(b => b.onclick = () => show(+b.dataset.i));
    p.querySelector('#go').onclick = () => done();
    upd();
  });
}

// ── 面板：心證天平 ──
const SCALE59 = {
  law: '刑法第59條：犯罪之情狀顯可憫恕，認科以最低度刑仍嫌過重者，得酌量減輕其刑。<span class="ez">白話：有時候，連法律允許的最低刑度都嫌太重。這一條，讓法官可以再往下減。</span>',
  l: '有利被告', r: '不利被告', L: '偏向有利被告', R: '偏向不利被告', a: '有利', b: '不利',
  btn: [{ t: '我認為：適用§59（情狀顯可憫恕）', v: true }, { t: '我認為：不適用§59', v: false }]
};
function scalePanel(ids, store, q, X = SCALE59) {
  ids.forEach(id => store.scale[id] = store.scale[id] || { s: 0, w: 1 });
  return UI.panel(`<div class="wrap"><h2>心證天平</h2><p class="lead">${q}</p>
    <p class="law">${X.law}</p>
    <div class="stk"><svg id="sc" viewBox="0 0 400 170" class="scale"><text x="70" y="20" text-anchor="middle" class="sl">${X.l}</text><text x="330" y="20" text-anchor="middle" class="sl">${X.r}</text>
      <rect x="196" y="40" width="8" height="110" fill="#8a94a6"/><rect x="150" y="148" width="100" height="12" rx="4" fill="#8a94a6"/>
      <g id="beam" style="transform-origin:200px 44px"><rect x="40" y="40" width="320" height="8" rx="4" fill="#c9d2e0"/>
      <path d="M70 48 L40 100 L100 100Z M330 48 L300 100 L360 100Z" fill="none" stroke="#c9d2e0" stroke-width="2"/>
      <rect x="34" y="100" width="72" height="8" rx="3" fill="#3d6fd1"/><rect x="294" y="100" width="72" height="8" rx="3" fill="#c8102e"/></g></svg>
    <div class="lt"><p id="lean" class="leanT"></p><p class="lg"><i></i>${X.l}　<i class="r"></i>${X.r}</p></div></div>
    <div class="cards">${ids.map(id => `<div class="cd" data-id="${id}"><p>${CARDS[id].t}</p><div class="seg">
      <button data-s="1">${X.a}</button><button data-s="0">不採</button><button data-s="-1">${X.b}</button></div>
      <div class="seg w"><span>份量</span><button data-w="1">輕</button><button data-w="2">中</button><button data-w="3">重</button></div></div>`).join('')}</div>
    <div class="bar col">${X.btn.map((b, i) => `<button class="pri${i ? ' alt' : ''}" data-b="${i}" disabled>${b.t}</button>`).join('')}</div></div>`, (p, done) => {
    const draw = () => {
      let L = 0, n = 0;
      p.querySelectorAll('.cd').forEach(e => {
        const v = store.scale[e.dataset.id];
        e.querySelectorAll('[data-s]').forEach(b => b.classList.toggle('on', +b.dataset.s === v.s));
        e.querySelectorAll('[data-w]').forEach(b => b.classList.toggle('on', +b.dataset.w === v.w));
        e.className = 'cd s' + v.s; L += v.s * v.w; if (v.s) n++;
      });
      store.lean = L;
      p.querySelector('#beam').style.transform = `rotate(${Math.max(-18, Math.min(18, -L * 3))}deg)`;
      p.querySelector('#lean').textContent = n ? `心證傾向：${L > 1 ? X.L : L < -1 ? X.R : '大致平衡'}（${L > 0 ? '+' : ''}${L}）${n < 3 ? `｜再放 ${3 - n} 張就能下決定` : ''}` : `把證據卡放上天平：${X.a}、${X.b}，或不採。至少放 3 張。`;
      p.querySelectorAll('[data-b]').forEach(b => b.disabled = n < 3);
    };
    p.querySelectorAll('.cd').forEach(e => e.onclick = ev => {
      const b = ev.target.closest('button'); if (!b) return;
      const v = store.scale[e.dataset.id];
      if (b.dataset.s) v.s = +b.dataset.s; else v.w = +b.dataset.w;
      UI.sfx('tick'); draw(); save();
    });
    p.querySelectorAll('[data-b]').forEach(b => b.onclick = () => done(X.btn[+b.dataset.b].v));
    draw();
  });
}

// ── 面板：量刑工作台 ──
function sentencing(cfg) {
  return UI.panel(`<div class="wrap"><h2>量刑工作台</h2><p class="lead">${cfg.crime}</p><p class="law">${cfg.base}</p>
    <div class="seg big" id="ty">${cfg.noDeath ? '' : '<button data-t="death">死刑</button>'}<button data-t="life">無期徒刑</button><button data-t="term">有期徒刑</button></div>
    <div class="reds">${cfg.red.map(r => `<label class="rd${r.ok ? '' : ' no'}"><input type="checkbox" data-r="${r.id}" ${r.on ? 'checked' : ''} ${r.lock || !r.ok ? 'disabled' : ''}><span><b>${r.label}</b><small>${r.note}</small></span></label>`).join('')}</div>
    <div class="rng"><div class="trk"><i id="seg"></i><em id="pin"></em></div><div class="tks"><span>0</span><span>5年</span><span>10年</span><span>15年</span><span>20年</span></div></div>
    <p id="rt" class="leanT"></p><p id="why" class="law" aria-live="polite" hidden></p><input type="range" id="sl" step="1" aria-label="刑期（月）">
    <label class="rd" id="prw"><input type="checkbox" id="pr"><span><b>宣告緩刑</b><small>刑法第74條：受2年以下有期徒刑之宣告者，始得緩刑。</small></span></label>
    ${cfg.conf ? `<label class="rd"><input type="checkbox" id="cf" checked><span><b>${cfg.conf}</b><small>犯罪所用之物，得沒收。</small></span></label>` : ''}
    <p class="note">${cfg.note || ''}</p><div class="bar"><span></span><button class="pri" id="go">確定刑度</button></div></div>`, (p, done) => {
    let ty = 'term';
    const sl = p.querySelector('#sl');
    const calc = () => {
      let r = ty === 'term' ? { type: 'term', lo: cfg.term[0], hi: cfg.term[1] } : { type: ty };
      const on = [...p.querySelectorAll('[data-r]')].filter(x => x.checked).map(x => x.dataset.r);
      const why = [];
      for (const id of on) {
        const from = r.type;
        if (r.type === 'death') r = { type: 'life' };
        else if (r.type === 'life') r = { type: 'term', lo: 180, hi: 240 };
        else r = { type: 'term', lo: r.lo / 2, hi: r.hi / 2 };
        const n = cfg.red.find(x => x.id === id).label.replace(/　.*/, '');
        why.push(`因為${n}減輕，${from === 'death' ? '死刑依法減為無期徒刑' : from === 'life' ? '無期徒刑依法減為15～20年有期徒刑' : '刑期上下限再減至二分之一'}`);
      }
      return { r, on, why };
    };
    const draw = (reset) => {
      const { r, on, why } = calc(), w = p.querySelector('#why');
      w.hidden = ty === 'term' || !why.length;
      if (!w.hidden) {
        const own = cfg.red.filter(x => on.includes(x.id)), free = own.filter(x => !x.lock).map(x => x.label.replace(/　.*/, '')), lock = own.filter(x => x.lock).map(x => x.label.replace(/　.*/, ''));
        w.innerHTML = `你選了${fmt({ type: ty })} → ${why.join(' → ')}。<span class="ez">${free.length ? `不想減輕，可以取消勾選上面的「${free.join('、')}」。` : ''}${lock.length ? `「${lock.join('、')}」是你前面已經做的決定，這裡不能改。` : ''}</span>`;
      }
      p.querySelectorAll('#ty button').forEach(b => b.classList.toggle('on', b.dataset.t === ty));
      const seg = p.querySelector('#seg'), pin = p.querySelector('#pin');
      if (r.type === 'term') {
        sl.hidden = false; sl.min = r.lo; sl.max = r.hi;
        if (reset || +sl.value < r.lo || +sl.value > r.hi) sl.value = r.lo;
        const m = +sl.value;
        seg.style.left = r.lo / 240 * 100 + '%'; seg.style.width = (r.hi - r.lo) / 240 * 100 + '%';
        pin.style.left = m / 240 * 100 + '%'; pin.hidden = false;
        p.querySelector('#rt').textContent = `可判範圍：${fmtM(r.lo)} ～ ${fmtM(r.hi)}｜你選擇：${fmt({ type: 'term', m })}${m === r.lo ? '（已是法定最低）' : ''}`;
        const can = m <= 24; const pr = p.querySelector('#pr');
        pr.disabled = !can; if (!can) pr.checked = false;
        p.querySelector('#prw').classList.toggle('no', !can);
      } else {
        sl.hidden = true; seg.style.left = '0'; seg.style.width = '100%'; pin.hidden = true;
        p.querySelector('#rt').textContent = `宣告刑：${fmt(r)}` + (r.type === 'death' ? '｜憲法法庭113年憲判字第8號：死刑僅限犯罪情節最嚴重之情形，並須經最嚴密之正當程序。' : '');
        p.querySelector('#pr').disabled = true; p.querySelector('#pr').checked = false; p.querySelector('#prw').classList.add('no');
      }
      return { r, on };
    };
    p.querySelectorAll('#ty button').forEach(b => b.onclick = () => { ty = b.dataset.t; draw(true); });
    p.querySelectorAll('[data-r]').forEach(x => x.onchange = () => draw(true));
    sl.oninput = () => draw();
    p.querySelector('#go').onclick = () => {
      const { r, on } = draw();
      done({ type: r.type, m: r.type === 'term' ? +sl.value : 999, red: on, prob: p.querySelector('#pr').checked, conf: !!p.querySelector('#cf')?.checked, min: r.type === 'term' && +sl.value === r.lo });
    };
    draw(true);
  });
}

// ── 合議：拿證據卡回應 ──
async function argue(id, t, good, mid, extra, W = {}) {
  const at = id === 'chen' ? 'R' : 'L';
  await sp(at, id, 'a', t);
  const own = (W.marks || G.marks).map(c => ({ t: '出示證據：' + CARDS[c].t, c }));
  const list = [...own, ...(extra || []), { t: W.concede || '「你說得對，這一點對她不利。」', c: '_concede', fx: { law: 1 } }];
  const r = await pick('你要怎麼回應？', list);
  if (r.c === '_concede') { await sp(at, id, 'n', '……謝謝你沒有迴避這一點。'); return 0; }
  const s = r.c === '_g' ? 1 : good.includes(r.c) ? 2 : mid.includes(r.c) ? 1 : 0;
  G.zhou += s;
  await sp(at, id, s === 2 ? 'n' : 'a', ['這張卡回應不了我的問題。', '有一點道理，但還不夠。', '……這一點，我得重新想想。'][s]);
  return s;
}

// ── 面板：判決理由、判決書 ──
function reasonsPanel(RS, AP, def) {
  return UI.panel(`<div class="wrap"><h2>撰寫判決理由</h2><p class="lead">挑選最多 3 句寫進判決理由。你寫下的，就是社會讀到的你。</p>
    <div class="rs pap">${RS.map((x, i) => `<label class="rd"><input type="checkbox" data-i="${i}"><span>${x.t}</span></label>`).join('')}</div>
    <h3>判決附言</h3><div class="rs">${AP.map(a => `<label class="rd"><input type="radio" name="ap" value="${a.k}" ${a.k === def ? 'checked' : ''}><span>${a.t}</span></label>`).join('')}</div>
    <div class="bar"><span id="c"></span><button class="pri" id="go" disabled>完成判決書</button></div></div>`, (p, done) => {
    const cb = [...p.querySelectorAll('[data-i]')];
    const upd = () => { const n = cb.filter(x => x.checked).length; cb.forEach(x => x.disabled = !x.checked && n >= 3); p.querySelector('#go').disabled = !n; p.querySelector('#c').textContent = `已選 ${n}/3`; };
    cb.forEach(x => x.onchange = () => { if (x.checked) MOOD.hit('pen'); upd(); });
    p.querySelector('#go').onclick = () => done({ rs: (G.rt = [], cb.filter(x => x.checked).map(x => { G.rt.push(RS[+x.dataset.i].t); return +x.dataset.i; })), ap: p.querySelector('[name=ap]:checked').value });
    upd();
  });
}
function judgPanel(court, who, main, paras, seal, h = '量刑理由（節錄）') {
  return UI.panel(`<div class="wrap"><article class="judg"><p class="ct">${court}</p><p>被　告　${who}</p>
    <h3>主　文</h3><p class="main">${main}</p>
    <h3>${h}</h3>${paras.map(t => `<p>${t}</p>`).join('')}
    <p class="sig">審判長法官　${ME.sign()}</p><div class="seal" id="seal">${seal}</div></article>
    <p class="note">本判決書為遊戲模擬，不是真實的司法文書。</p>
    <div class="bar"><span></span><button class="pri" id="go">宣判</button></div></div>`, (p, done) => {
    setTimeout(() => { const s = p.querySelector('#seal'); if (s) { s.classList.add('on'); UI.sfx('stamp'); } }, RM ? 0 : 500);
    p.querySelector('#go').onclick = () => done();
  });
}

// ── 各幕 ──
const ACTS = [
  { n: '序　民眾之眼', async f() {
    Stage.bg('street');
    await nar('2025年5月27日，深夜。');
    await nar('你剛下班，在捷運上滑著手機。兩則新聞同時跳了出來。');
    await newsPanel();
    await nar('你按下送出，關掉螢幕。明天，大家就會忘了這兩則新聞。');
    await nar('——但如果，你就是要判這件案子的法官呢？');
  } },
  { n: '第一幕　分案', async f() {
    Stage.bg('chambers');
    await nar('時間倒回一年多前。某地方法院，刑事庭法官辦公室。');
    await nar('你是王法官，這一庭的審判長，任官第十六年。桌上放著新分到的卷宗——殺人案，被告欄寫著：八十多歲。');
    await inn('上週安養院打電話來，說你母親又認不得你了。');
    await sp('L', 'zhou', 'n', '王法官，這案子媒體很關注。網路上已經有人在喊「無罪」了。');
    await sp('R', 'chen', 'n', '我先看過卷了。被告認罪，事實大概沒有爭議。爭點會在量刑。');
    const r = await pick('你心裡想的是——', [
      { t: '「輿論不能進法庭。」', fx: { law: 1 } },
      { t: '「……八十多歲，還要走進法庭。」', fx: { emp: 1 } },
      { t: '「先看卷吧。」', fx: { tired: 1 } }], true);
    logS('n0', r.t);
    await sp('L', 'zhou', 'n', '那我們分頭讀卷。三天後準備程序。');
  } },
  { n: '第二幕　閱卷室', async f() {
    Stage.bg('chambers'); Stage.clear();
    await nar('卷宗攤開在桌上。法官看得到的，比新聞多得多——但每一頁都要自己讀。');
    await dossier('閱卷室｜殺人案（被告 江阿嬤，化名）', DOCS_A, G, 7);
    const n = Object.keys(G.opened).length;
    if (n < DOCS_A.length) await inn(`四份文件，你只讀了 ${n} 份。……明天再補吧。`);
    else await inn('卷讀完了。事實很清楚，難的是接下來。');
    save();
  } },
  { n: '第三幕　第一夜', async f() {
    Stage.bg('night');
    await nar('晚上十一點。雨下個不停，卷宗還攤在書桌上。');
    await nar('手機亮了，是安養院的訊息：「令堂今晚又在找您，一直說要回家。」');
    const a = await pick('你要怎麼做？', [
      { t: '明天下班去看她。', fx: { emp: 1, tired: 1 } },
      { t: '回訊息：「麻煩你們了，這週案子多。」', fx: { tired: 1 } },
      { t: '把手機蓋上，繼續看卷。', fx: { law: 1 } }]);
    logS('n1a', a.t);
    await inn('「我怕我先走了，他沒有人照顧。」');
    await inn('如果有一天，撐不下去的人是我呢？');
    const b = await pick('這個念頭，會不會讓我判得太輕？', [
      { t: '法官也是人。承認它，然後把它放在一邊。', fx: { law: 1, emp: 1 }, k: 'aware' },
      { t: '也許正因為懂，才判得出公道。', fx: { emp: 2 }, k: 'emp' },
      { t: '我該更嚴格，免得被說同情被告。', fx: { pub: 1, law: 1 }, k: 'over' }], true);
    G.n1 = b.k; logS('n1b', b.t);
  } },
  { n: '第四幕　審理庭', async f() {
    Stage.bg('court');
    await nar('審判期日。旁聽席坐滿了記者。');
    Stage.show('L', 'pros'); Stage.show('R', 'def');
    await nar('法警推著輪椅進來。');
    Stage.show('C', 'defA', 's');
    await inn('她的手背布滿老人斑——和母親的一樣。');
    const v = await pick('你——', [{ t: '移開視線，看向卷宗。', fx: { law: 1 } }, { t: '看著她。', fx: { emp: 1 } }]);
    logS('court', v.t);
    await sp('L', 'pros', 'a', '被告預先購買膠帶、趁看護離開時反鎖房門，犯意明確。請鈞院依法量處適當之刑。');
    await sp('R', 'def', 's', '被告照顧兒子五十年，連房子都賣了。案發時她自己也重病在身。請鈞院審酌刑法第59條，酌減其刑。');
    await nar('（以上檢辯主張為改編。）');
    G.asked = [];
    const Q = [
      { id: 'q1', t: '問被告：「為什麼是那一天？」', c: 'fear', fx: { emp: 1 }, a: [['C', 'defA', 's', '那幾天……我一直咳、一直喘。'], ['C', 'defA', 's', '我想，我如果先走了，誰來顧他。']] },
      { id: 'q2', t: '問被告：「你有想過其他辦法嗎？」', c: 'noway', a: [['C', 'defA', 's', '……'], ['C', 'defA', 's', '能想的，都想過了。']], i: '她沒有說是哪些辦法。卷裡，也沒有。' },
      { id: 'q3', t: '問證人（看護）：「被告平常怎麼照顧他？」', c: 'nursing', w: 'carer', a: [['C', 'carer', 's', '阿嬤每天幫他擦身體、翻身。比我還仔細。']], imp: 1 },
      { id: 'q4', t: '問證人（看護）：「案發那天早上，你看到什麼？」', c: 'lock', w: 'carer', a: [['C', 'carer', 'n', '我去洗臉。回來的時候，門已經鎖了。'], ['C', 'carer', 's', '我從陽台看進去……阿嬤在裡面哭。']] },
      { id: 'q5', t: '問家屬：「你們希望法院怎麼判？」', c: 'forgive', w: 'fam', fx: { emp: 1 }, a: [['C', 'fam', 's', '他生過好幾次大病，都是她救回來的。她從來不要我們分擔。'], ['C', 'fam', 's', '我們都原諒她。請法院輕判。']] },
      { id: 'q6', t: '問檢察官：「主張預謀，依據是什麼？」', c: 'tape', a: [['L', 'pros', 'a', '購買膠帶與犯行只相隔一天，又刻意反鎖房門。犯意早已形成。']] },
      { id: 'q7', t: '問辯護人：「被告目前的身體狀況？」', c: 'health', a: [['R', 'def', 'n', '被告心臟裝有多根支架，曾骨折，現在行動需要人攙扶。']] }
    ];
    const [q1, q2, q3, q4, q5, q6, q7] = Q;
    await PLAY.three([[q1, q2], [q3, q4], [q5, q6, q7]], async q => {
      G.asked.push(q.id); save();
      if (q.w) Stage.show('C', q.w, 'n');
      for (const [s, id, ex, t] of q.a) await sp(s, id, ex, t);
      UI.st(q.fx);
      if (!G.marks.includes(q.c)) { G.marks.push(q.c); UI.sfx('mark'); UI.toast('獲得證據卡：' + CARDS[q.c].t); }
      if (q.i) await inn(q.i);
      if (q.imp) {
        await nar('證人說到一半，眼眶紅了，一直低著頭。');
        const m = await pick('你怎麼看這段證詞？', [
          { t: '眼淚說明她說的是真話。', k: 'tear', fx: { emp: 1 } },
          { t: '眼淚不代表什麼，要看有沒有其他證據佐證。', k: 'corro', fx: { law: 1 } },
          { t: '先記下來，不急著判斷。', k: 'hold' }], true);
        G.imp = m.k;
      }
      if (q.w) Stage.show('C', 'defA', 's');
    });
    await nar('交互詰問。檢察官再度傳喚看護。');
    Stage.show('C', 'carer', 'n');
    await sp('L', 'pros', 'a', '證人，依你看，被告是不是早就打算這麼做了？');
    Stage.shake();
    await sp('R', 'def', 'a', '異議！檢察官在要求證人陳述個人推測。');
    const o = await pick('審判長，請裁決。', [{ t: '異議成立。檢察官請換個問法。', ok: true }, { t: '異議駁回。證人請回答。', ok: false }]);
    G.obj = o.ok;
    if (o.ok) { UI.st({ law: 1 }); await sp('L', 'pros', 'n', '……問題撤回。'); }
    else { await sp('C', 'carer', 's', '……我不知道。我真的不知道。'); }
    await nar('（刑事訴訟法第166條之7：詰問不得要求證人陳述個人意見或推測、評論。第160條：證人的意見或推測，以實際經驗為基礎的，才可以當證據。）');
    Stage.show('C', 'defA', 's');
    await UI.say('審判長（王法官）', '被告，最後還有什麼話要說？', { who: null });
    await sp('C', 'defA', 's', '……我認罪。');
    await inn('八十多年的人生，最後在法庭上，只剩這三個字。');
    await nar('辯論終結。定期宣判。');
  } },
  { n: '第五幕　第二夜', async f() {
    Stage.bg('night');
    await nar('又是深夜。手機推播一則接一則，你的名字出現在新聞裡。');
    const a = await pick('要點開留言嗎？', [{ t: '點開來看。', k: 1, fx: { pub: 2, tired: 1 } }, { t: '不看。把手機關機。', k: 0, fx: { law: 1 } }]);
    logS('n2', a.t);
    if (a.k) {
      const cm = ['法官有照顧過家人嗎？', '輕判的話，別的身障者會不會害怕？', '我媽照顧我外婆十二年，我看得懂她的眼神', '兒子也是一條命，誰替他說話？', '關她，到底是在保護誰？', '法律就是法律，不能看誰可憐', '喘息服務我排了四個月', '看完新聞，我打了電話回家', '如果他會說話，他會想說什麼？', '不要只罵法官，法條是立法院訂的', '她這五十年，有放過一天假嗎？', '我不知道怎麼判。還好不是我判'];
      await UI.panel(`<div class="wrap flood"><h2>留言 3,482 則</h2>${cm.map((x, i) => `<p style="animation-delay:${i * .25}s">${x}</p>`).join('')}<button class="pri" id="go">關掉</button></div>`, (p, done) => p.querySelector('#go').onclick = () => done());
      await inn('判輕，有人說你縱容殺人；判重，有人說你沒有人性。');
      await inn('可是這些人，都沒有讀過卷。');
    } else await inn('你知道外面在吵什麼。你也知道，那些聲音不能寫進判決書。');
  } },
  { n: '第六幕　心證', async f() {
    Stage.bg('night');
    await nar('你把證據卡一張一張攤在桌上。');
    G.ap59 = await scalePanel(G.marks, G, '本案最大的爭點：被告的犯罪情狀，是否「顯可憫恕」？逐張決定每張卡在你心中的方向與份量。沒有標準答案。');
    await inn(G.ap59 ? '你傾向減刑。明天要說服另外兩位法官。' : '你不打算酌減。明天，有人會反對。');
    save();
  } },
  { n: '第七幕　合議庭', async f() {
    Stage.bg('chambers');
    await nar('評議室。三位法官，一張桌子。判決由多數決定。');
    G.zhou = 0;
    Stage.show('R', 'chen');
    await argue('zhou', '前一天買膠帶、趁看護離開時反鎖房門——這是預謀。§59要的是「情狀顯可憫恕」，預謀殺人也算嗎？', ['fear', 'health', 'bed'], ['clean', 'nursing', 'noway']);
    await argue('zhou', '還有，如果判得太輕，社會會不會覺得「照顧壓力大，就可以殺人」？一般預防也要考慮。', ['clean', 'nursing', 'bed'], ['self', 'health'], [{ t: '「個案判決不是政策宣示。這個案子的事實，非常特殊。」', c: '_g' }]);
    await sp('L', 'zhou', 'n', '……王法官，我直接問了。你是不是想到你母親了？');
    const h = await pick('你——', [
      { t: '「是。所以我更要把理由寫清楚。」', k: 'yes', fx: { emp: 1, law: 1 } },
      { t: '「這跟本案無關。」', k: 'no', fx: { law: 1 } },
      { t: '「……我不知道。」', k: 'idk', fx: { tired: 1, emp: 1 } }]);
    G.honest = h.k; logS('honest', h.t);
    await sp('R', 'chen', 's', '殺人罪最低10年，自首減輕後最低5年。對一個八十多歲、心臟裝了支架的人，5年可能就是……');
    await sp('L', 'zhou', 'n', '刑法第18條，滿八十歲可以減輕。但看的是行為那一天。那天，她七十九。');
    const c = await pick('你回答——', [{ t: '「刑期不能只看她還剩多少壽命。」', fx: { law: 1 } }, { t: '「我明白你的意思。」', fx: { emp: 1 } }]);
    logS('chen', c.t);
    if (G.ap59) {
      await sp('R', 'chen', 'n', '就算一路減到最低，2年6月也超過緩刑的上限。法院能做的……好像只剩一件事。');
      const d = await pick('你說——', [{ t: '「在判決裡，建請總統特赦，免去她的刑罰。」', k: 1, fx: { emp: 1 } }, { t: '「判決書不是請願書。」', k: 0, fx: { law: 1 } }]);
      G.pardonIdea = !!d.k;
    }
    const zhouYes = G.ap59 ? G.zhou >= 3 : true, chenYes = G.ap59 ? true : false;
    const votes = 1 + (zhouYes ? 1 : 0) + (chenYes ? 1 : 0);
    await nar(`表決：關於是否適用§59，你的看法以 ${votes} 比 ${3 - votes} 成為合議結論。`);
    if (votes === 2) await sp(zhouYes ? 'R' : 'L', zhouYes ? 'chen' : 'zhou', 'a', '我保留我的意見。但結論，就照多數。');
    else await sp('L', 'zhou', 'n', '……好。我被你說服了。');
    const k = await pick('評議結束前，你要不要改變判斷？', [{ t: '維持我的心證。' }, { t: `改變判斷：${G.ap59 ? '不適用' : '適用'}§59。`, sw: 1 }]);
    if (k.sw) { G.ap59 = !G.ap59; G.switched = true; await inn('你推翻了自己。這需要勇氣，也可能只是動搖。'); }
    save();
  } },
  { n: '第八幕　量刑', async f() {
    Stage.bg('chambers'); Stage.clear();
    await triPanel(TRI1);
    Stage.clear();
    await nar('最後一步：刑度。法律給你一個範圍，你要在裡面找到一個數字。');
    const self = !!G.opened.stm || G.marks.includes('self');
    G.sent = await sentencing({
      crime: '罪名：刑法第271條第1項　殺人罪', base: '法定刑：死刑、無期徒刑或10年以上有期徒刑（有期徒刑上限15年）。減輕時，有期徒刑上下限各減至二分之一；死刑減為無期，無期減為15～20年。<span class="ez">白話：不減，最少關10年。減一次，最低5年。減兩次，最低2年6月。</span>',
      term: [120, 180],
      red: [
        { id: '62', label: '§62 自首　得減輕其刑', ok: self, on: self, note: self ? '被告請家人報警並自首。是否減輕，由你裁量。' : '你沒有讀到筆錄，卷中的自首事實沒有進入你的心證。' },
        { id: '59', label: '§59 情狀顯可憫恕　酌量減輕', ok: true, on: G.ap59, lock: true, note: '依你在合議庭的結論' + (G.ap59 ? '：適用。' : '：不適用。') }],
      conf: '扣案膠帶沒收'
    });
    UI.sfx('thud');
    await inn(`${fmt(G.sent)}。這個數字，會跟著她走完剩下的人生。`);
    if (G.sent.type === 'term' && !G.sent.prob && G.sent.m > 24 && G.ap59) await inn('最低也只能到2年6月——超過2年，不能緩刑。');
    save();
  } },
  { n: '第九幕　判決', async f() {
    const RS = [
      { t: '被告預先購買膠帶、反鎖房門，犯意明確，剝奪無自救能力之人之生命，惡性非輕。', l: -1 },
      { t: '被告照顧被害人約50年，被害人衣著整潔、無褥瘡，足見照顧用心。', l: 1 },
      { t: '被告高齡多病且確診隔離，自覺時日無多，不忍被害人繼續受苦，心力交瘁下犯案，情狀堪憫。', l: 1 },
      { t: '被告犯後請家人報警並自首，坦承犯行，態度良好。', l: 1 },
      { t: '生命權不容他人處分，縱出於憐憫，仍不能正當化殺人行為。', l: -1 },
      { t: '家屬雖表示原諒，然家屬之原諒不等同於被害人本人之意思。', l: 0 }];
    const AP = [{ k: 'none', t: '不加附言' }, { k: 'pardon', t: '附言：建請總統審酌特赦' }, { k: 'policy', t: '附言：呼籲政府正視家庭照顧者困境' }];
    const r = await reasonsPanel(RS, AP, G.pardonIdea ? 'pardon' : 'none');
    G.reasons = r.rs; G.appx = r.ap; G.rsLean = r.rs.reduce((a, i) => a + RS[i].l, 0);
    const s = G.sent;
    await judgPanel('○○地方法院刑事判決', '江○○（化名）', `江○○犯殺人罪，處${fmt(s)}${s.prob ? '，緩刑貳年' : ''}。${s.conf ? '扣案之膠帶沒收。' : ''}`,
      [...r.rs.map(i => RS[i].t), ...(r.ap === 'pardon' ? ['本院認對被告執行刑罰之必要性已甚薄弱，爰建請總統審酌依赦免法予以特赦。'] : r.ap === 'policy' ? ['本院亦盼政府正視家庭照顧者之困境，強化長照支持，以免悲劇重演。'] : [])], '○○<br>地方法院');
    Stage.bg('court');
    Stage.show('C', 'defA', 's');
    await nar('宣判庭。全場起立。');
    Stage.zoom('C');
    await MOOD.verdict(`被告犯殺人罪，處${fmt(s)}${s.prob ? '，緩刑貳年' : ''}。`);
    await PLAY.safe(() => PLAY.tell());
    await nar('她沒有抬頭。');
    const w = await pick('宣判後，你要對她說一句話嗎？', [
      { t: '「請保重身體。」', fx: { emp: 1 } }, { t: '「本院已經盡力了。」', fx: { tired: 1 } }, { t: '（什麼都不說。法官只說判決。）', fx: { law: 1 } }]);
    G.words = w.t; logS('words', w.t);
    Stage.zoom(null);
    await nar('退庭。');
    save();
  } },
  { n: '揭曉　真實的判決', async f() {
    Stage.bg('chambers'); Stage.clear();
    await revealA();
  } },
  { n: '第十幕　同一天的另一個判決', async f() {
    Stage.bg('chambers');
    await nar('宣判那天下午，你在司法院新聞上看到另一件「長照悲歌」——國民法官參與審判，被害人是被告的母親。');
    await inn('新聞標題幾乎一模一樣。如果這件，也在你面前呢？');
    await dossier('閱卷室｜殺人案（被告 何先生，化名）', DOCS_B, G.B, 0);
    if (G.B.opened.blife) await inn('他說自己「獨自照顧」。卷裡卻寫著：大姊、看護、餐費。');
    if (G.B.opened.beval) await inn('鑑定報告裡，有一個詞：再犯可能性高。');
    Stage.show('C', 'defB', 'n');
    await sp('C', 'defB', 's', '我顧她顧了十幾年，我也是會累的……那天我只是一時失控。');
    const r = await pick('本案是否「犯罪情狀顯可憫恕」而適用§59？', [{ t: '適用§59。照顧壓力是真實的。', v: true, fx: { emp: 1 } }, { t: '不適用。卷證和「長照悲歌」的標題不一樣。', v: false, fx: { law: 1 } }]);
    G.B.ap59 = r.v;
    G.B.sent = await sentencing({
      crime: '罪名：殺害直系血親尊親屬（刑法第272條：犯第271條之罪，加重其刑至二分之一）', base: '法定刑：死刑、無期徒刑，或10年以上有期徒刑。殺害直系尊親屬與累犯都要加重，但死刑、無期徒刑不能再加重。<span class="ez">白話：最輕從10年起跳，加重之後只會更長。除非你認為他的處境值得減刑。</span>',
      term: [122, 240], red: [{ id: '59', label: '§59 情狀顯可憫恕　酌量減輕', ok: true, on: G.B.ap59, lock: true, note: '依你的判斷' + (G.B.ap59 ? '：適用。' : '：不適用。') }],
      conf: '扣案刀械沒收', note: '※ 加重後，有期徒刑可在10年2月到20年之間選擇。'
    });
    Stage.hide('C');
    save();
  } },
  { n: '終章　法官之眼', async f() {
    Stage.bg('night');
    await revealFinal();
  } }
];

// ── 揭曉：案 A ──
function bars(rows) {
  return `<div class="bars">${rows.map(r => { const m = r.m >= 999 ? 240 : Math.min(240, r.m); return `<div class="br ${r.c || ''}"><span>${r.t}</span><div><i style="width:${Math.max(1.5, m / 240 * 100)}%"></i></div><b>${r.v}</b></div>`; }).join('')}<div class="br ax"><span></span><div><small>0</small><small>5年</small><small>10年</small><small>15年</small><small>20年+</small></div><b></b></div></div>`;
}
// 揭曉分段看：先比數字，再一段一段往下。每段只剩一顆主按鈕，最後一段才離開。
const staged = (p, done) => {
  const wrap = p.querySelector('.wrap'), go = p.querySelector('#go'), bar = go.parentElement, end = go.textContent;
  const pages = [[]], names = [''];
  for (const e of [...wrap.children]) {
    if (e === bar || e.matches('.kick')) continue;
    const box = e.matches('.real,.ana'), h = e.querySelector('h3')?.textContent || '';
    const join = h === '跨案對照' || (e.matches('.pers') && names.at(-1).startsWith('情、理、法'));
    const lone = pages.length === 1 && !pages[0].some(x => !x.matches('h2')); // 只有一句標題時，和第一段放一起
    if (box && !join && !lone) { pages.push([]); names.push(e.matches('.pers') ? '你是哪一種法官' : h.split('（')[0]); }
    pages.at(-1).push(e);
  }
  const els = pages.map((list, i) => {
    const d = document.createElement('section'); d.className = 'pg' + (i ? '' : ' p0'); d.tabIndex = -1; d.append(...list); bar.before(d); return d;
  });
  // 真實經過：先列重點，其餘收起來
  wrap.querySelectorAll('[data-top]').forEach(e => {
    const top = e.dataset.top.split(',').map(Number), rest = [...e.querySelectorAll('li')].filter((x, i) => !top.includes(i));
    rest.forEach(x => x.hidden = true);
    const b = document.createElement('button'); b.type = 'button'; b.className = 'mor'; b.textContent = `看完整經過（還有 ${rest.length} 項）`;
    b.onclick = () => { rest.forEach(x => { x.hidden = false; x.classList.add('nw'); }); b.remove(); LAW.mark(); };
    e.append(b);
  });
  const back = document.createElement('button'); back.type = 'button'; back.className = 'lk'; back.textContent = '← 上一段';
  bar.firstElementChild.replaceWith(back);
  const dots = document.createElement('p'); dots.className = 'dots'; bar.before(dots);
  let n = 0;
  const show = first => {
    els.forEach((e, i) => e.hidden = i !== n);
    back.style.visibility = n ? '' : 'hidden';
    go.textContent = n < els.length - 1 ? `接著看：${names[n + 1]}` : end;
    dots.innerHTML = els.map((e, i) => `<i class="${i === n ? 'on' : i < n ? 'ok' : ''}"></i>`).join('');
    dots.setAttribute('aria-label', `第 ${n + 1} 段，共 ${els.length} 段`); dots.setAttribute('role', 'img');
    if (!first) { p.scrollTop = 0; els[n].focus({ preventScroll: true }); els[0].classList.add('sn'); }
    LAW.mark();
  };
  go.onclick = () => { if (n < els.length - 1) { n++; UI.sfx('tick'); show(); } else done(); };
  back.onclick = () => { if (n) { n--; UI.sfx('tick'); show(); } };
  // 數字一條一條出現，真實判決最後
  const rows = [...els[0].querySelectorAll('.br:not(.ax),.vs>div')];
  rows.forEach((r, i) => r.style.setProperty('--d', i * .45 + 's'));
  els[0].style.setProperty('--e', rows.length * .45 + .2 + 's');
  show(true);
};
function revealA() {
  const s = G.sent, m = s.type === 'term' ? s.m : 999, gap = m - 30;
  const notes = [];
  const lean = G.lean || 0;
  if (G.ap59 && lean < -1) notes.push('你的天平偏向「不利被告」，結論卻適用§59。最後推了你一下的，是什麼？');
  else if (!G.ap59 && lean > 1) notes.push('你的天平明顯偏向「有利被告」，結論卻不減刑——你在擔心什麼？是預謀，還是輿論？');
  else notes.push('你的天平和結論，站在同一邊。');
  if (!s.red.includes('62')) notes.push(G.opened.stm ? '她請家人報警，坐著等警察來。你沒有因此減輕。如果有人問，你會怎麼回答？' : '你沒有讀她的筆錄。她請家人報警、坐著等警察來，這件事沒有進到你的判決裡。');
  if (G.obj === false) notes.push('你讓證人回答了：「依你看，她是不是早就打算這麼做？」那是請證人用猜的。可是，全台灣都想知道答案。');
  if (G.imp === 'tear') notes.push('證人流淚的時候，你相信了她。研究說，憑表情分辨真假，只比擲硬幣準一點。可是在那個當下，誰不會信？');
  if (G.n1 === 'over') notes.push('第一夜你想著「該更嚴格，免得被說同情被告」。那一刻，你看的是卷宗，還是別人的眼睛？');
  if (G.appx === 'pardon' && !s.min) notes.push('你希望她被特赦，卻沒有判到最低。最後那一步，你留給了別人。');
  return UI.panel(`<div class="wrap"><p class="kick">揭曉</p><h2>真實的判決：有期徒刑2年6月</h2>
    ${bars([{ t: '你的直覺（民眾）', m: G.gut.A, v: fmtM(G.gut.A), c: 'g' }, { t: '你的判決（法官）', m, v: fmt(s).replace('有期徒刑', ''), c: 'y' }, { t: '真實判決', m: 30, v: '2年6月', c: 'r' }])}
    <p class="gap">${gap === 0 ? '你的判決與法院完全相同。' : `你和法院相差 ${s.type === 'term' ? fmtM(Math.abs(gap)) : '一個刑種'}${gap > 0 ? '（你判得較重）' : '（你判得較輕）'}。`}差距不是錯。</p>
    <div class="real" data-top="0,4,5"><h3>真實案件經過（一審依判決書全文，確定與特赦依新聞報導）</h3><ul>
      <li>臺北地方法院113年度重訴字第14號，2025年5月27日宣判（原依國民法官制度起訴，法院裁定改由三位職業法官審理）：殺人罪，依§62自首、§59情堪憫恕<b>遞減其刑</b>，判處有期徒刑2年6月，沒收犯案工具。</li>
      <li>殺人罪最輕10年，自首減輕後最低5年，再依§59酌減，2年6月已是法律允許的最低刑度。滿80歲者另可減刑，但她行為時79歲，不適用。</li>
      <li>判決書寫到：被害人長年臥床，身形卻與一般成年男子無異，衣著整潔、沒有褥瘡；她為照顧費用賣了房子。家屬到庭表示諒解，請求從輕。</li>
      <li>法官認為，照顧者走到絕望，已不是刑罰能遏止的，國家必須給照顧者更多支持。也請執行機關審慎斟酌她的身體能否入監。</li>
      <li>判決書認為：從應報、一般預防與特別預防的角度，對被告執行刑罰的必要性已相當薄弱，<b>建請總統特赦</b>。</li>
      <li>被告上訴後撤回，2026年1月16日確定。2026年2月12日，總統以「免刑不免罪」方式特赦，免除發監執行。</li></ul></div>
    <div class="ana"><h3>回頭看你自己</h3><ul>${notes.map(x => `<li>${x}</li>`).join('')}</ul></div>
    <div class="ana"><h3>這些，不會寫進判決書</h3><ul>${G.log.map(x => `<li>${x.t}</li>`).join('')}</ul><p class="note">失眠、母親、留言、動搖——判決書只會留下主文與理由。法官的掙扎，社會看不見。</p></div>
    <div class="bar"><span></span><button class="pri" id="go">繼續：同一天的另一個判決</button></div></div>`, staged);
}

// ── 終章 ──
const PERSONA = {
  emp: ['人本型法官', '你看見了被告背後的人生。要提醒自己的是：同理心可以讓你聽見更多，但不能取代證據。'],
  rea: ['論理型法官', '你一直在問「這說得通嗎」。要提醒自己的是：說得通的故事，不一定就是真相。'],
  law: ['法理型法官', '你守住了標準與程序。值得問自己的是：卷宗以外的苦，你也聽見了嗎？'],
  pub: ['輿論敏感型法官', '你在意社會怎麼看判決——這是司法信賴的一部分，但輿論不能是判決的理由。'],
  tired: ['過勞型法官', '法官也會累。案件量和疲憊，是判決書裡看不見、卻真實存在的變數。']
};
const persona = () => PERSONA[Object.entries(G.st).sort((x, y) => y[1] - x[1])[0][0]];
function radar() {
  const k = ['emp', 'rea', 'law', 'pub', 'tired'], mx = Math.max(6, ...k.map(x => G.st[x]));
  const pt = (i, r) => { const a = -Math.PI / 2 + i * Math.PI * 2 / k.length; return [150 + Math.cos(a) * r, 130 + Math.sin(a) * r]; };
  const poly = k.map((x, i) => pt(i, 20 + G.st[x] / mx * 90).join(',')).join(' ');
  const grid = [40, 75, 110].map(r => `<polygon points="${k.map((x, i) => pt(i, r).join(',')).join(' ')}" fill="none" stroke="#39414d"/>`).join('');
  const lb = k.map((x, i) => { const [a, b] = pt(i, 126); return `<text x="${a}" y="${b + 5}" text-anchor="middle" class="sl">${UI.LB[x]} ${G.st[x]}</text>`; }).join('');
  return `<svg viewBox="0 -10 300 272" class="radar">${grid}<polygon points="${poly}" fill="rgba(61,111,209,.35)" stroke="#6f97e6" stroke-width="2"/>${lb}</svg>`;
}
function revealFinal() {
  const b = G.B.sent, bm = b.type === 'term' ? b.m : 999, am = G.sent.type === 'term' ? G.sent.m : 999;
  const P = persona();
  const A = G.ap59, B = G.B.ap59;
  const cons = A && !B ? '你區分了兩案的事實差異——同樣的標題，不同的卷證。讓它們變得不一樣的，是哪一頁？'
    : A && B ? '兩案你都適用§59。值得想一想：你是被事實說服，還是被「長照悲歌」這個標籤說服？'
      : !A && B ? '你沒有替自首的母親再減，卻替沒有報案的兒子減了。你在他身上，看見了什麼她沒有的？'
        : '你對兩案都不減刑：對殺人罪一視同仁地嚴格。也想想，§59這條規定，存在是為了什麼？';
  return UI.panel(`<div class="wrap"><p class="kick">終章</p><h2>同一天，同一個標題，相差8倍的刑期。</h2>
    <h3>案A｜照顧五十年的母親</h3>${bars([{ t: '你的直覺', m: G.gut.A, v: fmtM(G.gut.A), c: 'g' }, { t: '你的判決', m: am, v: fmt(G.sent).replace('有期徒刑', ''), c: 'y' }, { t: '真實判決', m: 30, v: '2年6月', c: 'r' }])}
    <h3>案B｜中風的母親與兒子</h3>${bars([{ t: '你的直覺', m: G.gut.B, v: fmtM(G.gut.B), c: 'g' }, { t: '你的判決', m: bm, v: fmt(b).replace('有期徒刑', ''), c: 'y' }, { t: '真實判決', m: 240, v: '20年', c: 'r' }])}
    <div class="real" data-top="0,1,3"><h3>案B 真實案件經過</h3><ul>
      <li>臺南地方法院113年度國審重訴字第2號（國民法官參審），2025年5月27日宣判。檢方求處無期徒刑，法院判處有期徒刑20年。</li>
      <li>國民法官與法官認為：被告手段與再犯風險都不輕，不符「情狀顯可憫恕」，未適用§59；累犯部分加重其刑。對他有利的事也寫進了判決：坦承犯行、長期陪母親復健、欠缺照顧專業與支持，經修復式司法獲得部分家人諒解。</li>
      <li>臺灣高等法院臺南分院114年度國審上訴字第8號，2025年9月9日駁回上訴。檢察官沒有上訴，只有被告就刑度上訴。二審原則上尊重國民法官的量刑，只看有沒有明顯不當。</li>
      <li>二審認為：他是主要照顧者，但不是單獨、全天候照顧，與貧病交迫、欠缺支持仍獨自承擔的「長照悲歌」不同，所以不適用§59。（在判決系統中沒有查到三審判決，不能確定是否曾再上訴。）</li></ul></div>
    <div class="ana"><h3>兩個故事，放在一起看</h3><p>${cons}</p></div>
    <div class="ana pers"><div>${radar()}</div><div><h3>你是：${P[0]}</h3><p>${P[1]}</p>
      <p class="note">滑手機的人問：「她已經這麼苦了，還要罰她嗎？」穿法袍的人問：「如果不罰，下一個人呢？」兩個問題都是真的。</p></div></div>
    <div class="ana"><h3>資料來源</h3><p class="note">為了不打擾當事人與家屬，判決與新聞只列出名稱，不附連結。</p><ul class="src">
      <li>公視新聞網：兩案同日宣判報導</li>
      <li>司法院：臺南高分院114年度國審上訴字第8號新聞稿</li>
      <li>司法院裁判書系統：案A一審判決</li>
      <li>司法院裁判書系統：案B一審判決</li>
      <li>司法院裁判書系統：案B二審判決</li>
      <li>LINE TODAY：特赦與判決書內容報導</li>
      <li>蕃新聞：特赦證明書送達、判決字號</li></ul>
      <p class="note">人名皆為化名；法庭對話、筆錄與留言為改編，判決結果依公開資料。本作不構成法律意見。</p>
      <p class="note">如果你也是照顧者，覺得撐不下去：長照專線 1966｜家庭照顧者關懷專線 0800-507-272｜安心專線 1925（24小時）</p></div>
    <div class="bar"><span></span><button class="pri" id="go">繼續</button></div></div>`, staged);
}

// ── 主流程 ──
const CASES = {
  1: { t: '第一案｜最後的照顧', d: '高齡母親與臥床五十年的兒子。爭點：該不該酌減刑度？', acts: ACTS },
  2: { t: '第二案｜最後一班車', d: '一名員警在列車上執勤時殉職，兩份精神鑑定結論不同。爭點：他要負多少責任？', acts: ACTS2 },
  3: { t: '第三案｜同一份卷宗', d: '員警殉職案，被告自白過，卻一直喊冤。你要簽下死刑嗎？爭點：你有多確定？', acts: ACTS3 },
  4: { t: '第四案｜九張票', d: '受暴三十多年的妻子，奪走了丈夫的生命。你和六位素人一起評議。爭點：九個人，怎麼決定一個數字？', acts: ACTS4 },
  5: { t: '第五案｜五年', d: '一場夏夜派對起火，近五百人死傷，法律的上限只有五年。爭點：刑度裝不下的，該放在哪裡？', acts: ACTS5 }
};
for (const k in CASES) ASK.into(CASES[k].acts); // 每一案在揭曉前加一幕「上級審的提問」
const rec1 = () => { try { return JSON.parse(localStorage.getItem('hcxz_rec1') || 'null'); } catch (e) { return null; } };
// 選單「回標題」：案件回到這一幕的開頭存好；故事與快審不動到案件存檔
let snap = null;
UI.where = () => {
  if ($('#app').classList.contains('life')) return { t: '法官的日常・同一把尺', o: '這一段下次重來' };
  if (!snap) return null;
  const c = CASES[G.case], n = c.acts.length;
  return { t: `${c.t}　${c.acts[G.act].n}（${G.act + 1}／${n}）`, r: (G.act + 1) / n, o: G.act ? '從這一幕接著玩' : '還在第一幕，下次重來' };
};
UI.leave = () => { if (snap) try { localStorage.setItem('hcxz1', snap); } catch (e) { } location.reload(); };
async function run(from) {
  const acts = CASES[G.case].acts;
  await Stage.full(G.case); UI.logReset(); MOOD.on = true;
  if (!from) await MOOD.thing(G.case, 0);
  for (let i = from; i < acts.length; i++) {
    G.act = i; save(); snap = JSON.stringify(G);
    await UI.card(acts[i].n, `${CASES[G.case].t.replace('｜', '　')}　${i + 1}／${acts.length}`);
    await acts[i].f();
    await PLAY.safe(() => PLAY.after(G.case, acts[i].n));
  }
  // 留下第一案的紀錄，第二案終章做跨案比較
  if (G.case === 1) try { localStorage.setItem('hcxz_rec1', JSON.stringify({ a: !!G.ap59, m: fmt(G.sent) })); } catch (e) { }
  await MOOD.thing(G.case, 1); snap = null;
  try { await EYES.play(G); } catch (e) { console.error(e); } // 隔天早上：出錯也不能擋住結案
  MOOD.on = false;
  try { REC.add(G); } catch (e) { console.error(e); }
  try { await CARD.show(G); } catch (e) { console.error(e); } // 圖卡出錯也不能擋住結案
  LIFE.finish(G); snap = null;
  G = G0(); save(); UI.hud();
  if (LIFE.open()) await life(async () => { if (await lifeGate()) await LIFE.play(LIFE.G.read); });
  title();
}
async function life(f) { await Stage.full(0); UI.logReset(); $('#app').classList.add('life'); try { await f(); } finally { $('#app').classList.remove('life'); } }

function title() {
  Stage.bg('title');
  $('#dlg').classList.add('hide');
  const cont = G.act > 0, dn = LIFE.G.done;
  UI.panel(`<div class="ttl"><p class="kick">依真實案件改編</p><h1>法槌之下<span>－心證－</span></h1>
    <p class="lead">如果你是法官，你會怎麼判？</p>
    ${cont ? `<div class="col"><button class="pri" id="c">繼續：第${'　一二三四五'[G.case]}案・${CASES[G.case].acts[G.act].n}</button></div>` : ''}
    ${!cont && !dn.length ? QK : ''}
    <div class="cases">${Object.entries(CASES).map(([k, c]) => `<button class="case" data-case="${k}"><b>${c.t}${dn.includes(+k) ? '<em>已判過</em>' : !dn.length && !cont && k === '1' ? '<em class="fst">第一次玩，建議從這裡開始</em>' : ''}</b><span>${c.d}</span></button>`).join('')}</div>
    <div class="more"><button class="mo${LIFE.open() ? ' new' : ''}" id="lf"><b>法官的日常　${LIFE.G.read}/${CHAP.length}</b><span>${LIFE.open() ? '新的一章可以看了。' : LIFE.G.read >= CHAP.length ? '故事已經走完，可以重看，換一種選擇。' : '貫穿各案的故事。每判完一案，解開一章。'}</span></button>
      <button class="mo" id="du"><b>同一把尺</b><span>${LIFE.G.duty ? `值日 ${LIFE.G.duty.n} 次，最小落差 ${LIFE.G.duty.best} 格。再來一天？` : '六件小案子，每件四十秒。你判得一致嗎？'}</span></button>
      ${REC.list().length ? `<button class="mo wide${REC.fresh ? ' new' : ''}" id="rc"><b>我的心證紀錄　${REC.list().length}/${Object.keys(CASES).length}</b><span>${REC.list().length > 1 ? '把你判過的案子放在一起，看看前後的標準一不一樣。' : '你的直覺、判決和理由都留在這裡。再判一案，就能開始比較。'}</span></button>` : ''}
      ${PLAY.ready() ? `<button class="mo wide${localStorage.getItem('hcxz_let') === null ? ' new' : ''}" id="lt"><b>十年後的信</b><span>${localStorage.getItem('hcxz_let') === null ? '五個案子都判完了。有一封信，寄到你的辦公室。' : '再讀一次那封信。'}</span></button>` : ''}
      ${cont || dn.length ? QK.replace('mo q1', 'mo wide') : ''}</div>
    <div class="lks"><button class="lk" id="nm1">你是王法官（改名字）</button><button class="lk" id="ab">關於本作</button></div>
    <p class="warn">內容提醒：第一案涉及照顧者殺人；第二案涉及殺人與精神疾病；第三案涉及殺人、死刑與刑求主張；第四案涉及家庭暴力與殺人；第五案涉及火災與多人傷亡。</p></div>`, (p, done) => {
    p.classList.add('tp');
    p.querySelectorAll('[data-case]').forEach(b => b.onclick = () => done({ from: 0, c: +b.dataset.case }));
    if (cont) p.querySelector('#c').onclick = () => done({ from: G.act });
    p.querySelector('#lf').onclick = () => done({ x: 'life' });
    p.querySelector('#du').onclick = () => done({ x: 'duty' });
    if (p.querySelector('#rc')) p.querySelector('#rc').onclick = () => done({ x: 'rec' });
    if (p.querySelector('#lt')) p.querySelector('#lt').onclick = () => done({ x: 'letter' });
    p.querySelector('#qk').onclick = () => done({ x: 'quick' });
    p.querySelector('#nm1').onclick = () => done({ x: 'name' });
    p.querySelector('#ab').onclick = () => done(null);
  }).then(v => {
    $('#panel').classList.remove('tp');
    if (!v) return about();
    if (v.x === 'rec') return recs();
    if (v.x === 'name') return ME.ask().then(title);
    if (v.x) return extra(v.x);
    $('#dlg').classList.remove('hide');
    if (v.c) return open1(v.c);
    UI.hud(); run(v.from);
  });
}
// 故事線與快審：玩完回標題，不動到進行中的案件存檔
const QK = '<button class="mo q1" id="qk"><b>五分鐘版</b><span>先試一個決定：第一案，要不要再減一次刑？</span></button>';
async function open1(c) {
  if (!await notice(c)) return title();
  if (!ME.set) await ME.ask();
  G = G0(); G.case = c; UI.hud(); run(0);
}
async function recs() {
  const c = await REC.show();
  if (!c) return title();
  $('#dlg').classList.remove('hide'); await life(() => PLAY.safe(() => SWAP.again(c))); $('#dlg').classList.add('hide');
  return recs();
}
async function extra(x) {
  if (x === 'quick') {
    if (!await notice(1, true)) return title();
    $('#dlg').classList.remove('hide'); let r = 0;
    await life(async () => { r = await PLAY.safe(() => PLAY.quick()); });
    return r ? open1(1) : title();
  }
  if (!ME.set) await ME.ask();
  if (x === 'letter') { await life(() => PLAY.safe(() => PLAY.letter())); return title(); }
  await life(async () => {
    if (x === 'duty') { Stage.bg('court'); return duty(false); }
    const i = await lifeMenu(); if (i >= 0) await LIFE.play(i);
  });
  title();
}
// 開場前的提醒：每一案都對應真實的人
const WARN = { 1: '照顧者殺人、長期照顧的壓力', 2: '員警殉職、精神疾病', 3: '員警殉職、死刑、刑求主張', 4: '家庭暴力、伴侶間的殺人', 5: '火災、多人傷亡、失去子女' };
const HELP = { 1: '長照專線 1966｜家庭照顧者關懷專線 0800-507-272', 2: '犯罪被害人保護協會 0800-005-850', 3: '犯罪被害人保護協會 0800-005-850', 4: '保護專線 113（24小時）｜立即危險請撥 110', 5: '犯罪被害人保護協會 0800-005-850' };
function notice(c, q) {
  Stage.ahead(c);
  return UI.panel(`<div class="wrap"><p class="kick">開庭之前</p><h2>這個故事，改編自真實案件。</h2>
    <p>案件裡的每一個人，都有還在生活的家人。逝去的人不是劇情，被告的家人也沒有犯錯。</p>
    <p>遊戲中的人名是化名，對話、心情與留言都是虛構。請不要搜尋、公開或打擾任何一方的當事人與家屬。</p>
    <p><b>內容提醒：</b>${WARN[c]}。你可以隨時關掉，下次再繼續。</p>
    ${G.act > 0 && !q ? `<p class="ovr"><b>注意：</b>第${'　一二三四五'[G.case]}案還沒判完（停在「${CASES[G.case].acts[G.act].n}」）。現在開始${G.case === c ? '，會從頭來過' : '新的一案，那邊的進度就會清掉'}。想接著玩，請按「先不要」，再按標題的「繼續」。</p>` : ''}
    <p class="note">${HELP[c]}｜安心專線 1925（24小時）</p>
    <div class="bar"><button class="opt" id="no">先不要</button><button class="pri" id="go">我了解，開始</button></div></div>`, (p, done) => {
    p.querySelector('#go').onclick = () => done(true);
    p.querySelector('#no').onclick = () => done(false);
  });
}
function about() {
  UI.panel(`<div class="wrap"><h2>關於本作</h2>
    <p>《法槌之下－心證》讓你先用一般民眾的眼光看新聞，再穿上法袍，從閱卷、訊問、心證、合議到量刑，重新判一次，最後和真實判決比對。</p>
    <p>第一案談「處境能不能減輕刑度」，第二案談「生病的人要負多少責任」，第三案談「你有多確定」，第四案談「九個人怎麼一起決定」，第五案談「法律的上限不夠用時，怎麼判」。玩過第一案，後面的案子會多一項跨案對照。</p>
    <p>每判完一案，會解開一章「法官的日常」。「同一把尺」則是六件小案子的快審，看看自己判得一不一致。這兩個部分的人物與案件全部是虛構的。</p>
    <p>宣判之後，「上級審的提問」會針對你寫的理由追問，這一段是模擬。「隔天早上」的新聞標題與留言是虛構的，它想問的是：滑手機的你和簽名的你，各看見了什麼？「換一個字」放在「我的心證紀錄」裡，每次只換掉一個條件，條件都是虛構的假設。「證據能不能看」裡的東西，是用來說明規則的虛構例子；「當面說給他們聽」是模擬，旁聽席的反應不代表任何真實的人。每一案的選擇會留在「我的心證紀錄」，只存在你的裝置裡。${CROWD.url() ? '只有你在「車廂裡的其他人」按下「放進去」，才會送出一份不記名的選項：哪一案、直覺和判決的區間、一個開場白的編號。不包含名字和你寫的字。' : ''}</p>
    <p>你是審判長王法官（名字可以在標題改）。身邊的棒法官守著「法」，咪法官看著「情」，「理」要靠你自己找。三個聲音，常常不能同時聽。</p>
    <p>本作沒有標準答案。真實判決也不是標準答案，它是另一個人簽下的名字。</p>
    <p>台灣的法庭其實不使用法槌。書名裡的法槌，是審判責任的象徵；遊戲中的宣判，以宣讀主文與蓋院印呈現。</p>
    <p class="note">人名皆為化名；法庭對話、筆錄與留言為改編，判決結果依公開判決與新聞。本作不構成法律意見。</p>
    <p>本作想談的是審判的重量，不是評價任何一個真實的人。請不要搜尋、公開或打擾案件中的當事人與家屬。如果您是相關當事人或家屬，覺得內容不妥，請到<a href="https://github.com/cashwang77-dev/gavel-conscience/issues" target="_blank" rel="noopener">專案留言區</a>告訴我們（留言是公開的，請不要寫下個人資料）。</p>
    <p class="note">長照專線 1966｜家庭照顧者關懷專線 0800-507-272｜安心專線 1925（24小時）｜家暴與保護 113</p>
    <div class="bar"><span></span><button class="pri" id="go">返回</button></div></div>`, (p, done) => p.querySelector('#go').onclick = () => done()).then(title);
}

async function start(d) {
  try { const s = d && d.act != null ? d : JSON.parse(localStorage.getItem('hcxz1') || 'null'); if (s && s.st) { G = Object.assign(G0(), s); G.st = Object.assign(G0().st, s.st); if (!CASES[G.case]?.acts[G.act]) G = G0(); } } catch (e) { }
  window.claude?.hot?.snapshot?.(() => G);
  await Stage.boot();
  $('#load').remove();
  UI.hud(); if (location.hash === '#short') { history.replaceState(null, '', location.pathname + location.search); $('#dlg').classList.add('hide'); extra('quick'); } else title();
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
