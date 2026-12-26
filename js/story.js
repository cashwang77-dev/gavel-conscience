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
  tape: { t: '前一天，買了封箱膠帶', lean: -1 },
  lock: { t: '趁看護去洗臉，把房門反鎖', lean: -1 },
  method: { t: '用準備好的東西，讓無法自救的兒子停止呼吸', lean: -1 },
  fear: { t: '確診隔離中，覺得自己快不行了，怕兒子沒人顧', lean: 1 },
  self: { t: '請家人報警、自首並認罪', lean: 1 },
  bed: { t: '兒子從小癱瘓，她照顧了五十年', lean: 1 },
  clean: { t: '兒子衣服乾淨，身上一個褥瘡都沒有', lean: 1 },
  health: { t: '她79歲，骨折過，心臟裝了好幾根支架', lean: 1 },
  carer: { t: '家裡有請外籍看護幫忙', lean: -1 },
  forgive: { t: '家人都原諒她', lean: 1 },
  nursing: { t: '看護說：阿嬤照顧得比我還仔細', lean: 1 },
  noway: { t: '她說：「能想的，都想過了。」', lean: 0 },
  // 案 B
  knife: { t: '持刀攻擊母親致死', lean: -1 },
  leave: { t: '沒有報案，也沒有求救；傳了訊息給姊妹，就離開', lean: -1 },
  admit: { t: '事後坦承犯行', lean: 1 },
  claim: { t: '母親兩次中風，都是他長期陪著復健', lean: 1 },
  share: { t: '大姊同住，二姊每週給餐費，白天還有看護', lean: -1 },
  prime: { t: '他正值壯年，身體健康', lean: -1 },
  eval: { t: '專家評估：容易動手，再犯的可能性高', lean: -1 },
  prior: { t: '有好幾次暴力前科，最近一次出獄還不到五年', lean: -1 }
};
const THINK = {
  tape: '前一天就買了膠帶。這不是一時失控。', clean: '五十年，一個褥瘡都沒有。', method: '這一頁很短。你看了很久。',
  carer: '家裡有看護。她不是完全一個人。', fear: '「我先走了，他怎麼辦。」這句話，你在安養院聽過。',
  share: '大姊、看護、餐費……「獨自照顧」？', eval: '專家寫的是「再犯的可能性高」。'
};

const DOCS_A = [
  { id: 'ind', t: '起訴書（摘要）', l: [['m', 'tape', '案發前一天，她買了一捲封箱膠帶。'], ['m', 'lock', '那天早上，看護離開房間去洗臉。她把門反鎖。'], ['m', 'method', '她用準備好的東西，讓無法自救的兒子停止了呼吸。']] },
  { id: 'stm', t: '她的筆錄', l: [['p', '問：為什麼這麼做？'], ['m', 'fear', '答：我確診了，人很不舒服，覺得自己快不行了。我怕我先走了，他還要繼續受苦。'], ['p', '問：事後你做了什麼？'], ['m', 'self', '答：我叫家裡的人報警。是我做的，我承認。']] },
  { id: 'med', t: '照顧與醫療紀錄', l: [['m', 'bed', '兒子小時候生了一場病，從此癱瘓在床。吃飯、翻身、擦身體，都是她。五十年。'], ['m', 'clean', '檢查遺體的紀錄：衣服乾淨，身上沒有褥瘡。'], ['m', 'health', '她那年79歲，跌斷過骨頭，心臟裝了好幾根支架。案發前確診新冠，關在房間裡隔離。'], ['m', 'carer', '家裡請了一位外籍看護幫忙。'], ['p', '為了照顧他，她賣掉了房子。年老的丈夫，也是她在顧。']] },
  { id: 'fam', t: '家人的話', l: [['m', 'forgive', '家人說：我們都原諒她。請法院判輕一點。']] }
];
const DOCS_B = [
  { id: 'bind', t: '犯罪事實', l: [['m', 'knife', '他拿刀攻擊中風的母親。母親過世。'], ['m', 'leave', '他沒有報案，也沒有叫同住的大姊幫忙。傳了訊息給姊妹，就離開了。'], ['m', 'admit', '事後，他承認了。']] },
  { id: 'blife', t: '生活與照顧狀況', l: [['m', 'claim', '他說：十幾年來，我一個人顧她，一時失控。母親兩次中風，確實都是他陪著復健。'], ['m', 'share', '但大姊和他們同住，二姊每週給餐費。最近兩個月，還有看護從清晨做到晚上。那「十幾年」裡，他坐過兩次牢。'], ['m', 'prime', '他正值壯年，沒有生病。']] },
  { id: 'beval', t: '專家評估與前科', l: [['m', 'eval', '專家評估：智力正常，但管不住脾氣，再犯的可能性高。'], ['m', 'prior', '年輕時傷過人，也差點把人打成重傷。最近一次出獄，還不到五年。']] }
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
// 一次一則，像在滑手機；點了直覺就滑到下一則
const gutBtns = k => `<p class="q">憑直覺，該判多重？</p><div class="gut" data-k="${k}">${GUT.map(g => `<button data-v="${g.v}">${g.t}</button>`).join('')}</div>`;
function newsPanel(list = NEWS, kick = '2025年5月27日　晚上十點', lead = '你看得到的，只有標題和留言。') {
  const card = (n, i) => `<article class="nw" ${i ? 'hidden' : ''}><span class="src">新聞快訊${list.length > 1 ? '　' + (i + 1) + '／' + list.length : ''}</span><h3>${n.h}</h3><p>${n.s}</p>
    <ul class="cm">${n.c.map((x, i) => `<li style="animation-delay:${.3 + i * .4}s">${x}</li>`).join('')}</ul>
    ${gutBtns(n.k)}</article>`;
  return UI.panel(`<div class="wrap phw"><p class="kick">${kick}</p><h2>此刻的你，是滑著手機的一般民眾。</h2>
    <p class="lead">${lead}</p><div class="feed one">${list.map(card).join('')}</div>
    <button class="pri" id="go" hidden>放下手機</button></div>`, (p, done) => {
    const A = [...p.querySelectorAll('.nw')], go = p.querySelector('#go'); let t = 0;
    p.querySelectorAll('.gut button').forEach(b => b.onclick = () => {
      const k = b.parentNode.dataset.k, i = A.indexOf(b.closest('.nw')); G.gut[k] = +b.dataset.v;
      b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      UI.sfx('tick'); clearTimeout(t);
      if (i < A.length - 1) t = setTimeout(() => { A[i].hidden = true; A[i + 1].hidden = false; p.scrollTop = 0; }, 650);
      if (list.every(n => n.k in G.gut)) { go.hidden = false; go.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' }); }
    });
    go.onclick = () => { clearTimeout(t); done(); };
  });
}

// ── 面板：閱卷室 ──
// 一頁一頁翻。劃線的句子點一下就變成證據卡
function dossier(title, docs, store, limit) {
  return UI.panel(`<div class="wrap dsw"><h2>${title}</h2><p class="lead">覺得重要的句子，點一下劃線${limit ? `（最多 ${limit} 句）` : ''}。後面開會，你只能拿這些出來說。</p>
    <div class="dos"><nav aria-label="卷宗頁籤">${docs.map((d, i) => `<button data-i="${i}">${d.t}</button>`).join('')}</nav><div class="doc" id="doc" tabindex="-1"></div></div>
    <div class="bar dsb"><button class="lk" id="pv">← 上一份</button><span id="cnt"></span><button class="opt" id="go">闔上卷宗</button><button class="pri" id="nx">翻下一份</button></div></div>`, (p, done) => {
    const q = x => p.querySelector(x), doc = q('#doc'), nav = [...p.querySelectorAll('nav button')]; let at = 0;
    const upd = () => {
      const last = at === docs.length - 1, all = docs.every(d => store.opened[d.id]);
      q('#cnt').textContent = `劃了 ${store.marks.length}${limit ? '／' + limit : ''} 句`;
      q('#pv').style.visibility = at ? '' : 'hidden'; q('#nx').hidden = last; q('#go').className = last || all ? 'pri' : 'opt'; q('#go').hidden = !last && !all && store.marks.length < 3;
      nav.forEach((b, k) => { b.classList.toggle('on', k === at); b.classList.toggle('rd1', !!store.opened[docs[k].id]); });
    };
    const show = (i, quiet) => {
      const d = docs[at = Math.max(0, Math.min(docs.length - 1, i))]; store.opened[d.id] = 1;
      doc.innerHTML = `<h3>${d.t}</h3>` + d.l.map(([ty, a, b]) => ty === 'p' ? `<p>${a}</p>` : `<p class="mk${store.marks.includes(a) ? ' on' : ''}" data-c="${a}" role="button" tabindex="0" aria-pressed="${store.marks.includes(a)}"><span>${b}</span></p>`).join('');
      if (!quiet) { MOOD.hit('page'); doc.classList.remove('turn'); void doc.offsetWidth; doc.classList.add('turn'); p.scrollTop = 0; }
      nav[at].scrollIntoView?.({ block: 'nearest', inline: 'center' });
      doc.querySelectorAll('.mk').forEach(e => {
        e.onclick = () => {
          const c = e.dataset.c, on = store.marks.includes(c);
          if (on) store.marks = store.marks.filter(x => x !== c);
          else {
            if (limit && store.marks.length >= limit) return UI.toast(`已經劃滿 ${limit} 句，先取消一句`);
            store.marks.push(c); UI.sfx('mark');
            if (THINK[c]) UI.toast('心聲：' + THINK[c], 'inner');
          }
          e.classList.toggle('on', !on); e.setAttribute('aria-pressed', !on); upd(); save();
        };
        e.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); e.click(); } };
      });
      upd();
    };
    nav.forEach(b => b.onclick = () => show(+b.dataset.i));
    q('#nx').onclick = () => show(at + 1); q('#pv').onclick = () => show(at - 1);
    const off = SWIPE(doc, d => show(at + (d < 0 ? 1 : -1)), true);
    q('#go').onclick = () => { off(); done(); };
    show(0, true);
  });
}
// 左右滑與方向鍵。cb(-1)＝往左，cb(1)＝往右；keep＝不讓紙跟著手指移動
function SWIPE(el, cb, keep) {
  let x = 0, y = 0, on = false;
  const mv = e => { if (!on) return; const d = e.clientX - x; if (!keep && Math.abs(d) > 6) { el.style.transition = 'none'; el.style.transform = `translateX(${d}px) rotate(${d / 40}deg)`; el.dataset.dir = d < -30 ? 'l' : d > 30 ? 'r' : ''; } };
  const up = e => { if (!on) return; on = false; const d = e.clientX - x, v = e.clientY - y; el.style.transition = ''; el.style.transform = ''; el.dataset.dir = ''; if (e.type === 'pointerup' && Math.abs(d) > 70 && Math.abs(d) > Math.abs(v) * 1.5 && !String(getSelection())) cb(Math.sign(d)); };
  const key = e => { if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName) || e.ctrlKey || e.altKey || e.metaKey) return; if (e.key === 'ArrowLeft') cb(-1); if (e.key === 'ArrowRight') cb(1); };
  el.style.touchAction = 'pan-y';
  el.addEventListener('pointerdown', e => { on = true; x = e.clientX; y = e.clientY; });
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('keydown', key);
  return () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); removeEventListener('keydown', key); };
}
// 法條收起來，白話放外面
const EZ = h => { const m = /<span class="ez">(?:白話：)?([\s\S]*?)<\/span>/.exec(h || ''), l = (h || '').replace(/<span class="ez">[\s\S]*?<\/span>/, ''); return { z: m ? m[1] : '', l }; };
const lawBox = (h, t = '看法條怎麼寫') => { const e = EZ(h); return (e.z ? `<p class="plain">${e.z}</p>` : '') + `<details class="lw1"><summary>${t}</summary><p class="law">${e.l}</p></details>`; };

// ── 面板：心證天平 ──
const SCALE59 = {
  law: '刑法第59條：犯罪之情狀顯可憫恕，認科以最低度刑仍嫌過重者，得酌量減輕其刑。<span class="ez">白話：有時候，連法律允許的最低刑度都嫌太重。這一條，讓法官可以再往下減。</span>',
  l: '體諒她', r: '不能原諒', L: '偏向體諒', R: '偏向不能原諒', a: '體諒', b: '不能原諒',
  btn: [{ t: '她值得，再減一次', v: true }, { t: '不該再減了', v: false }]
};
// 一次放一張：往左、往右、或不放。全部放完，再問哪一張最重
function scalePanel(ids, store, q, X = SCALE59) {
  ids.forEach(id => store.scale[id] = store.scale[id] || { s: 0, w: 1 });
  return UI.panel(`<div class="wrap scw"><h2>心證天平</h2><p class="lead">${q}</p>
    <div class="stk"><svg id="sc" viewBox="0 0 400 170" class="scale" aria-hidden="true"><rect x="196" y="40" width="8" height="110" fill="#8a94a6"/><rect x="150" y="148" width="100" height="12" rx="4" fill="#8a94a6"/>
      <g id="beam" style="transform-origin:200px 44px"><rect x="40" y="40" width="320" height="8" rx="4" fill="#c9d2e0"/>
      <path d="M70 48 L40 100 L100 100Z M330 48 L300 100 L360 100Z" fill="none" stroke="#c9d2e0" stroke-width="2"/>
      <g id="wl"></g><g id="wr"></g><rect x="34" y="100" width="72" height="8" rx="3" fill="#3d6fd1"/><rect x="294" y="100" width="72" height="8" rx="3" fill="#c8102e"/></g></svg>
    <p class="lg2"><b>${X.l}</b><span id="lean" class="leanT"></span><b class="r">${X.r}</b></p></div>
    <div id="put"></div>
    <div id="end" hidden><p class="q" id="hq">這裡面，哪一張最重？<small>點一張。說不出來，也可以不點。</small></p><div class="tls" id="tl"></div>
      ${lawBox(X.law)}
      <div class="bar col">${X.btn.map((b, i) => `<button class="pri${i ? ' alt' : ''}" data-b="${i}">${b.t}</button>`).join('')}</div></div>
    <div class="bar"><button class="lk" id="bk">← 重放上一張</button><button class="lk" id="sk" hidden>夠了，直接下決定</button></div></div>`, (p, done) => {
    const $q = x => p.querySelector(x), put = $q('#put'); let n = 0, off = () => { }, busy = false;
    const placed = () => ids.filter(id => store.scale[id].s);
    const draw = () => {
      let L = 0; const W = { 1: 0, '-1': 0 };
      ids.forEach((id, i) => { const v = store.scale[id]; L += v.s * v.w; if (v.s) W[v.s] += v.w; });
      store.lean = L;
      $q('#beam').style.transform = `rotate(${Math.max(-16, Math.min(16, -L * 3))}deg)`;
      const pile = (k, x, c) => Array.from({ length: Math.min(9, W[k]) }, (_, i) => `<rect x="${x + i % 3 * 20}" y="${90 - (i / 3 | 0) * 11}" width="18" height="9" rx="2" fill="${c}"/>`).join('');
      $q('#wl').innerHTML = pile(1, 41, '#8fb0f0'); $q('#wr').innerHTML = pile(-1, 301, '#ec8a97');
      $q('#lean').textContent = placed().length ? (L > 1 ? '← ' + X.L : L < -1 ? X.R + ' →' : '還分不出輕重') : '';
    };
    const show = () => {
      off(); off = () => { }; busy = false; const end = n >= ids.length;
      $q('#bk').style.visibility = n ? '' : 'hidden'; $q('#end').hidden = !end; put.hidden = end; $q('#sk').hidden = end || placed().length < 3;
      if (end) {
        const T = placed();
        $q('#hq').hidden = !T.length;
        $q('#tl').innerHTML = T.map(id => { const v = store.scale[id]; return `<button class="tl s${v.s}${v.w > 1 ? ' on' : ''}" data-k="${id}" aria-pressed="${v.w > 1}">${CARDS[id].t}</button>`; }).join('');
        p.querySelectorAll('.tl').forEach(b => b.onclick = () => { const v = store.scale[b.dataset.k], w = v.w > 1 ? 1 : 3; T.forEach(id => store.scale[id].w = 1); v.w = w; UI.sfx(w > 1 ? 'thud' : 'tick'); p.querySelectorAll('.tl').forEach(y => { const o = store.scale[y.dataset.k].w > 1; y.classList.toggle('on', o); y.setAttribute('aria-pressed', o); }); draw(); save(); });
        draw(); return;
      }
      const id = ids[n];
      put.innerHTML = `<p class="note ctr">第 ${n + 1} 張，共 ${ids.length} 張　可以左右滑</p><div class="cd big" data-id="${id}"><p>${CARDS[id].t}</p></div>
        <div class="seg big3"><button class="L" data-s="1">← ${X.a}</button><button data-s="0">不放</button><button class="R" data-s="-1">${X.b} →</button></div>`;
      const cd = put.querySelector('.cd');
      const go = v => {
        if (busy) return; busy = true; off(); store.scale[id] = { s: v, w: 1 }; UI.sfx(v ? 'thud' : 'tick'); cd.classList.add(v > 0 ? 'fl' : v < 0 ? 'fr' : 'fd'); draw(); save(); n++;
        RM ? show() : setTimeout(show, 260);
      };
      put.querySelectorAll('[data-s]').forEach(b => b.onclick = () => go(+b.dataset.s));
      off = SWIPE(cd, d => go(-d)); draw();
    };
    $q('#bk').onclick = () => { if (n && !busy) { n--; ids.slice(n).forEach(id => store.scale[id] = { s: 0, w: 1 }); show(); } };
    $q('#sk').onclick = () => { if (!busy) { ids.slice(n).forEach(id => store.scale[id] = { s: 0, w: 1 }); n = ids.length; show(); } };
    p.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { off(); done(X.btn[+b.dataset.b].v); });
    ids.forEach(id => store.scale[id] = { s: 0, w: 1 }); show();
  });
}

// ── 面板：量刑 ──
// 讓數字變成日子：今天出生的孩子，那時候幾歲
const KID = m => '今天出生的孩子，到那天' + (m < 1 ? '，還在睡覺。' : m < 12 ? '，剛學會坐。' : m < 24 ? '，剛會走路。' : m < 42 ? '，會問「為什麼」了。' : m < 72 ? '，正在上幼兒園。' : m < 84 ? '，背著書包上小學。' : m < 144 ? `，讀小學${'一二三四五六'[Math.min(5, Math.floor((m - 72) / 12))]}年級。` : m < 180 ? '，已經是國中生。' : m < 216 ? '，已經在讀高中。' : m < 240 ? '，可以投公投、考駕照了。' : '，二十歲，可以投票了。');
// red：ok＝有這個減輕事由；lock＝前面已經決定（on 是結論）；其餘由玩家按「減／不減」，不預設
function sentencing(cfg) {
  const free0 = cfg.red.filter(r => r.ok && !r.lock), dec = Object.fromEntries(cfg.red.filter(r => r.lock).map(r => [r.id, r.on]));
  return UI.panel(`<div class="wrap snt"><p class="kick">量刑</p><h2 id="sh">你要寫下的數字</h2>
    ${free0.length ? '<p class="lead" id="dn">法律寫的是「得」減輕：可以減，也可以不減。沒有標準答案，由你決定。</p>' : ''}
    <div class="reds">${cfg.red.map(r => `<div class="rd2${r.ok ? '' : ' no'}"><b>${r.label}</b><small>${r.note}</small>${r.ok && !r.lock ? `
      <div class="yn"><button data-r="${r.id}" data-y="1" aria-pressed="false"><b>減</b><small>${r.yes}</small></button><button data-r="${r.id}" data-y="0" aria-pressed="false"><b>不減</b><small>${r.nah}</small></button></div>` : ''}</div>`).join('')}</div>
    <div id="nb"${free0.length ? ' hidden' : ''}>
    <p id="rt" class="num" aria-live="polite"></p><p id="kid" class="kid"></p>
    <input type="range" id="sl" step="1" aria-label="刑期（月）">
    <div class="rng"><div class="trk"><i id="seg"></i><em id="pin"></em></div><div class="tks"><span>0</span><span>5年</span><span>10年</span><span>15年</span><span>20年</span></div><p class="note" id="rg"></p></div>
    <p id="why" class="law" aria-live="polite" hidden></p>
    <label class="rd" id="prw"><input type="checkbox" id="pr"><span><b>宣告緩刑：先不關，期間沒再犯就不用關</b><small>判2年以下才可以（刑法第74條）。</small></span></label>
    <div class="seg big" id="ty" hidden><button data-t="term">有期徒刑</button><button data-t="life">無期徒刑</button>${cfg.noDeath ? '' : '<button data-t="death">死刑</button>'}</div>
    <button class="lk" id="hv">我想判更重：無期徒刑${cfg.noDeath ? '' : '、死刑'}</button>
    ${cfg.conf ? '<input type="checkbox" id="cf" checked hidden>' : ''}
    ${lawBox(cfg.base + '<br>' + cfg.crime + (cfg.conf ? '<br>' + cfg.conf + '：犯罪所用之物，得沒收。' : '') + (cfg.note ? '<br>' + cfg.note : ''))}
    <div class="bar"><span></span><button class="pri" id="go">就寫這個數字</button></div></div></div>`, (p, done) => {
    p.querySelector('#hv').onclick = e => { e.target.hidden = true; p.querySelector('#ty').hidden = false; };
    let ty = 'term';
    const sl = p.querySelector('#sl');
    const calc = () => {
      let r = ty === 'term' ? { type: 'term', lo: cfg.term[0], hi: cfg.term[1] } : { type: ty };
      const on = cfg.red.filter(x => dec[x.id]).map(x => x.id);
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
        w.innerHTML = `你選了${fmt({ type: ty })} → ${why.join(' → ')}。<span class="ez">${free.length ? `改變主意，可以回上面改按「不減」。` : ''}${lock.length ? `「${lock.join('、')}」是你前面已經做的決定，這裡不能改。` : ''}</span>`;
      }
      p.querySelectorAll('#ty button').forEach(b => b.classList.toggle('on', b.dataset.t === ty));
      const seg = p.querySelector('#seg'), pin = p.querySelector('#pin');
      if (r.type === 'term') {
        sl.hidden = false; sl.min = r.lo; sl.max = r.hi;
        if (reset || +sl.value < r.lo || +sl.value > r.hi) sl.value = r.lo;
        const m = +sl.value;
        seg.style.left = r.lo / 240 * 100 + '%'; seg.style.width = (r.hi - r.lo) / 240 * 100 + '%';
        pin.style.left = m / 240 * 100 + '%'; pin.hidden = false;
        p.querySelector('#rt').textContent = fmtM(m); p.querySelector('#kid').textContent = KID(m);
        p.querySelector('#rg').textContent = `法律允許：${fmtM(r.lo)} ～ ${fmtM(r.hi)}${m === r.lo ? '。這已經是最低了。' : ''}`;
        const can = m <= 24; const pr = p.querySelector('#pr');
        pr.disabled = !can; if (!can) pr.checked = false;
        p.querySelector('#prw').hidden = !can;
      } else {
        sl.hidden = true; seg.style.left = '0'; seg.style.width = '100%'; pin.hidden = true;
        p.querySelector('#rt').textContent = fmt(r); p.querySelector('#rg').textContent = r.type === 'death' ? '憲法法庭說過：死刑只能用在最嚴重的情形，而且每一步程序都不能有瑕疵。' : '';
        p.querySelector('#kid').textContent = r.type === 'death' ? '這個數字，寫下去就不能收回。' : '沒有寫出口的日期。';
        p.querySelector('#pr').disabled = true; p.querySelector('#pr').checked = false; p.querySelector('#prw').hidden = true;
      }
      return { r, on };
    };
    p.querySelectorAll('#ty button').forEach(b => b.onclick = () => { ty = b.dataset.t; draw(true); });
    p.querySelectorAll('[data-r]').forEach(x => x.onclick = () => {
      dec[x.dataset.r] = x.dataset.y === '1'; UI.sfx('tick');
      p.querySelectorAll(`[data-r="${x.dataset.r}"]`).forEach(b => { b.classList.toggle('on', b === x); b.setAttribute('aria-pressed', b === x); });
      const nb = p.querySelector('#nb'), was = nb.hidden;
      nb.hidden = free0.some(r => !(r.id in dec)); draw(true);
      if (was && !nb.hidden) nb.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' });
    });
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
  // 最多拿三張：能回應的優先，再補一張別的，照劃線的順序排
  const all = [...(W.marks || G.marks)], hit = [...all.filter(c => good.includes(c)).slice(0, 2), ...all.filter(c => mid.includes(c)).slice(0, 1)], rest = all.filter(c => !hit.includes(c));
  const keep = [...hit, ...rest.slice(0, Math.max(1, 3 - hit.length))].slice(0, 3);
  const own = all.filter(c => keep.includes(c)).map(c => ({ t: '出示證據：' + CARDS[c].t, c }));
  const list = [...own, ...(extra || []), { t: W.concede || '「你說得對，這一點對她不利。」', c: '_concede', fx: { law: 1 } }];
  const r = await pick('你要怎麼回應？', list);
  if (r.c === '_concede') { await sp(at, id, 'n', '……謝謝你沒有迴避這一點。'); return 0; }
  const s = r.c === '_g' ? 1 : good.includes(r.c) ? 2 : mid.includes(r.c) ? 1 : 0;
  G.zhou += s;
  await sp(at, id, s === 2 ? 'n' : 'a', ['這張卡回應不了我的問題。', '有一點道理，但還不夠。', '……這一點，我得重新想想。'][s]);
  return s;
}

// ── 面板：判決理由、判決書 ──
// RS 裡有 no 的句子＝少數意見的人自己的看法：一選就被同事劃掉，不能寫進判決書
function reasonsPanel(RS, AP, def, lead) {
  return UI.panel(`<div class="wrap"><h2>撰寫判決理由</h2><p class="lead">${lead || '最多 3 句。社會讀到的你，就是這幾句。'}</p>
    <div class="rs pap">${RS.map((x, i) => `<label class="rd"><input type="checkbox" data-i="${i}"><span>${x.t}</span></label>`).join('')}</div>
    <h3>要不要多寫一句？</h3><div class="rs">${AP.map(a => `<label class="rd"><input type="radio" name="ap" value="${a.k}" ${a.k === def ? 'checked' : ''}><span>${a.t}</span></label>`).join('')}</div>
    <div class="bar"><span id="c"></span><button class="pri" id="go" disabled>完成判決書</button></div></div>`, (p, done) => {
    const cb = [...p.querySelectorAll('[data-i]')];
    const upd = () => { const n = cb.filter(x => x.checked).length; cb.forEach(x => x.disabled = x.dataset.no || !x.checked && n >= 3); p.querySelector('#go').disabled = !n; p.querySelector('#c').textContent = `已選 ${n}/3`; };
    cb.forEach(x => x.onchange = () => {
      const no = RS[+x.dataset.i].no;
      if (no) { x.checked = false; x.dataset.no = 1; UI.sfx('mark'); const l = x.closest('.rd'); l.classList.add('cut'); l.insertAdjacentHTML('beforeend', `<small role="status">${no}</small>`); }
      else if (x.checked) MOOD.hit('pen');
      upd();
    });
    p.querySelector('#go').onclick = () => done({ rs: (G.rt = [], cb.filter(x => x.checked).map(x => { G.rt.push(RS[+x.dataset.i].t); return +x.dataset.i; })), ap: p.querySelector('[name=ap]:checked').value });
    upd();
  });
}
function judgPanel(court, who, main, paras, seal, h = '量刑理由（節錄）', foot = '') {
  return UI.panel(`<div class="wrap"><article class="judg"><p class="ct">${court}</p><p>被　告　${who}</p>
    <h3>主　文</h3><p class="main">${main}</p>
    <h3>${h}</h3>${paras.map(t => `<p>${t}</p>`).join('')}
    <p class="sig">審判長法官　${ME.sign()}</p><div class="seal" id="seal">${seal}</div></article>
    ${foot ? `<p class="dnf">${foot}</p>` : ''}<p class="note">本判決書為遊戲模擬，不是真實的司法文書。</p>
    <div class="bar"><span></span><button class="pri" id="go">宣判</button></div></div>`, (p, done) => {
    setTimeout(() => { const s = p.querySelector('#seal'); if (s) { s.classList.add('on'); UI.sfx('stamp'); } }, RM ? 0 : 500);
    p.querySelector('#go').onclick = () => done();
  });
}

// ── 各幕 ──
const ACTS = [
  { n: '序　民眾之眼', async f() {
    Stage.bg('metro');
    if ('A' in G.gut) { // 在標題頁已經答過第一則，直接滑到第二則
      await nar('深夜的捷運上，你把手機往下滑。又是一則照顧者的新聞。');
      await newsPanel([NEWS[1]], '2025年5月27日　晚上十點', '同一天，另一個法院。');
    } else {
      await nar('深夜的捷運上，你滑著手機。兩則新聞同時跳了出來。');
      await newsPanel();
    }
    await nar('你關掉螢幕。明天，大家就會忘了。');
    await nar('——但如果，要判這件案子的人，就是你呢？');
  } },
  { n: '第一幕　分案', async f() {
    Stage.bg('chambers');
    await nar('時間倒回一年多前。你是王法官，當了十六年法官。桌上有一疊新的卷宗：殺人案。被告，八十多歲。');
    await inn('上週安養院打電話來，說母親又認不得我了。');
    await sp('L', 'zhou', 'n', '王法官，這件媒體盯得很緊。網路上，已經有人在喊「無罪」了。');
    await sp('R', 'chen', 'n', '我先看過卷了。她認罪。難的不是有沒有做，是該判多少。');
    const r = await pick('你心裡想的是——', [
      { t: '「輿論不能進法庭。」', fx: { law: 1 } },
      { t: '「……八十多歲，還要走進法庭。」', fx: { emp: 1 } },
      { t: '「先看卷吧。」', fx: { tired: 1 } }], true);
    logS('n0', r.t);
  } },
  { n: '第二幕　閱卷室', async f() {
    Stage.bg('chambers'); Stage.clear();
    await dossier('閱卷室｜殺人案（被告 江阿嬤，化名）', DOCS_A, G, 5);
    const n = Object.keys(G.opened).length;
    if (n < DOCS_A.length) await inn(`四份文件，你只讀了 ${n} 份。……明天再補吧。`);
    else await inn('事實很清楚。難的是接下來。');
    save();
  } },
  { n: '第三幕　第一夜', async f() {
    Stage.bg('night');
    await nar('晚上十一點，雨下個不停。手機亮了，是安養院：「令堂今晚又在找您，一直說要回家。」');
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
    Stage.show('L', 'pros'); Stage.show('R', 'def');
    await TRIAL.open({ name: '江阿嬤，涉嫌殺人一案', rise: ['旁聽席坐滿記者，椅子一張一張往後推。只有一個人沒有站起來。', { i: '她坐著輪椅。' }] });
    Stage.show('C', 'defA', 's');
    await inn('她的手背布滿老人斑——和母親的一樣。');
    const v = await pick('你——', [{ t: '移開視線，看向卷宗。', fx: { law: 1 } }, { t: '看著她。', fx: { emp: 1 } }]);
    logS('court', v.t);
    await sp('L', 'pros', 'a', '她前一天就買了膠帶，等看護離開，把門反鎖。她想得很清楚。請法院依法判刑。');
    await sp('R', 'def', 's', '她照顧兒子五十年，連房子都賣了。那幾天，她自己也病得很重。法律給了法官一條路，可以再減一次。請您用它。');
    G.asked = [];
    await TRIAL.order(['旁聽席有人小聲說：「好可憐。」另一個人回他：「殺人就是殺人。」兩邊吵了起來。'], [
      { t: '敲槌：「安靜。再有一次，就請離開。」', bang: 1, fx: { law: 1 }, a: ['沒有人再出聲。被告被槌聲嚇了一跳，縮了一下肩膀。'] },
      { t: '「大家心裡都不好受。請讓該說話的人說話。」', fx: { emp: 1 }, a: ['吵架的兩個人，都坐了下來。'] },
      { t: '不說話，看著他們，直到安靜。', fx: { rea: 1 }, a: ['過了很久，法庭裡只剩下冷氣的聲音。'] }]);
    await TRIAL.judge('傳證人。');
    Stage.show('C', 'carer', 'n');
    await TRIAL.objection({
      q: [['R', 'def', 'n', '證人，你在這個家做了好幾年。阿嬤很愛她的兒子，對不對？']],
      by: ['L', 'pros', '他把答案都先講好了，證人只要點頭。'], yt: '請讓證人自己說。', nt: '證人，請回答。',
      y: [['R', 'def', 'n', '那我換個問法。你平常看到的，是什麼樣子？'], ['C', 'carer', 's', '阿嬤每天起床，第一件事，就是先去看他。']],
      n: [['C', 'carer', 'n', '……對。'], { i: '就一個字。而且這個答案，是辯護人給她的。' }] });
    G.obj = await TRIAL.objection({
      q: [['L', 'pros', 'a', '證人，依你看，被告是不是早就打算這麼做了？']],
      by: ['R', 'def', '他在叫證人用猜的。'], nt: '證人，請回答。',
      y: [['L', 'pros', 'n', '……那我問她看到的。門，是誰鎖的？'], ['C', 'carer', 's', '是阿嬤。']],
      n: [['C', 'carer', 's', '……我不知道。我真的不知道。']] });
    const imp = async () => {
      await nar('看護說到一半，眼眶紅了。');
      const m = await pick('你怎麼看這段證詞？', [
        { t: '眼淚說明她說的是真話。', k: 'tear', fx: { emp: 1 } },
        { t: '眼淚不代表什麼，要看有沒有別的證據。', k: 'corro', fx: { law: 1 } },
        { t: '先記下來，不急著判斷。', k: 'hold' }], true);
      G.imp = m.k;
    };
    await TRIAL.ask([
      { nm: '被告', a: ['C', 'defA', 's'], q: [
        { id: 'q1', t: '「為什麼是那一天？」', c: 'fear', fx: { emp: 1 }, a: [['C', 'defA', 's', '那幾天……我一直咳、一直喘。'], ['C', 'defA', 's', '我想，我如果先走了，誰來顧他。']],
          fu: [{ t: '「膠帶是前一天買的。那時候，你就想好了嗎？」', need: 'tape', fx: { law: 1 }, a: [['C', 'defA', 's', '……有想。'], ['C', 'defA', 's', '買回來，放著，看了一個晚上。']], i: '她沒有躲開這個問題。對她不利的話，她也說了。' },
            { t: '「那幾天，你有找人幫忙嗎？」', a: [['C', 'defA', 's', '……大家都有自己的家要顧。']] }] },
        { id: 'q2', t: '「你有想過其他辦法嗎？」', c: 'noway', a: [['C', 'defA', 's', '能想的，都想過了。']], i: '她沒有說是哪些辦法。卷裡，也沒有。',
          fu: [{ t: '（不說話，等她。）', fx: { emp: 1 }, mute: '十秒。二十秒。書記官的手停在鍵盤上。', a: [['C', 'defA', 's', '……法官，你有媽媽嗎？']], i: '在法庭上，應該是我問她。我沒有回答。' }] }] },
      { nm: '證人　看護', a: ['C', 'carer', 'n'], q: [
        { id: 'q3', t: '「被告平常怎麼照顧他？」', c: 'nursing', a: [['C', 'carer', 's', '阿嬤每天幫他擦身體、翻身。比我還仔細。']], fn: imp,
          fu: [{ t: '「家裡有你幫忙。為什麼她還是撐不住？」', need: 'carer', a: [['C', 'carer', 's', '我可以幫忙做事。可是晚上他一出聲，先醒來的，都是阿嬤。']] }] },
        { id: 'q4', t: '「案發那天早上，你看到什麼？」', c: 'lock', a: [['C', 'carer', 'n', '我去洗臉。回來的時候，門已經鎖了。'], ['C', 'carer', 's', '我從陽台看進去……阿嬤在裡面哭。']],
          fu: [{ t: '「那天早上，她和平常有什麼不一樣？」', a: [['C', 'carer', 's', '……沒有。她和平常一樣，跟我說早安。']], i: '這句話，兩邊都可以拿去用。' }] }] },
      { nm: '家屬', a: ['C', 'fam', 's'], q: [
        { id: 'q5', t: '「你們希望法院怎麼判？」', c: 'forgive', fx: { emp: 1 }, a: [['C', 'fam', 's', '他生過好幾次大病，都是她救回來的。她從來不要我們分擔。'], ['C', 'fam', 's', '我們都原諒她。請法院輕判。']] }] },
      { nm: '檢察官', a: ['L', 'pros'], q: [
        { id: 'q6', t: '「主張預謀，依據是什麼？」', c: 'tape', a: [['L', 'pros', 'a', '膠帶是前一天買的，門是她自己鎖的。這不是一時失控。']],
          fu: [{ t: '「但她請家人報警，也認罪了。這一點呢？」', need: 'self', a: [['L', 'pros', 'n', '所以法律已經可以減一次。她要的，是再減一次。那是例外。']] },
            { t: '「檢察官，你認為她該關多久？」', a: [['L', 'pros', 's', '……法律給的，最少是十年。我站在這裡，只能說到這裡。']] }] }] },
      { nm: '辯護人', a: ['R', 'def'], q: [
        { id: 'q7', t: '「被告目前的身體狀況？」', c: 'health', a: [['R', 'def', 'n', '心臟裝了好幾根支架，跌斷過骨頭，現在走路要人扶。']],
          fu: [{ t: '「身體不好，就可以判得比別人輕嗎？」', fx: { law: 1 }, a: [['R', 'def', 's', '不是比別人輕。是同樣的一年，對她來說，比別人長。']] }] }] }
    ], { st: G, n: 6, back: ['defA', 's'] });
    Stage.show('C', 'defA', 's');
    await UI.say('審判長（王法官）', '被告，最後還有什麼話要說？', { who: null });
    await sp('C', 'defA', 's', '……我認罪。');
    await inn('八十多年的人生，最後在法庭上，只剩這三個字。');
    await TRIAL.close(['所有人又站了起來。輪椅轉過去的時候，她回頭，對你點了點頭。']);
  } },
  { n: '第五幕　第二夜', async f() {
    Stage.bg('night');
    await nar('又是深夜。你的名字出現在新聞裡。');
    const a = await pick('要點開留言嗎？', [{ t: '點開來看。', k: 1, fx: { pub: 2, tired: 1 } }, { t: '不看。把手機關機。', k: 0, fx: { law: 1 } }]);
    logS('n2', a.t);
    if (a.k) {
      const cm = ['法官有照顧過家人嗎？', '我媽照顧我外婆十二年，我看得懂她的眼神', '兒子也是一條命，誰替他說話？', '關她，到底是在保護誰？', '法律就是法律，不能看誰可憐', '喘息服務我排了四個月', '如果他會說話，他會想說什麼？', '我不知道怎麼判。還好不是我判'];
      await UI.panel(`<div class="wrap flood"><h2>留言 3,482 則</h2>${cm.map((x, i) => `<p style="animation-delay:${i * .25}s">${x}</p>`).join('')}<button class="pri" id="go">關掉</button></div>`, (p, done) => p.querySelector('#go').onclick = () => done());
      await inn('判輕，有人說我縱容殺人；判重，有人說我沒有人性。可是他們，都沒有讀過卷。');
    } else await inn('外面在吵什麼，我猜得到。那些聲音，不能寫進判決書。');
  } },
  { n: '第六幕　心證', async f() {
    Stage.bg('night');
    G.ap59 = await scalePanel(G.marks, G, '殺人最少關10年。她自首，可以減一次。問題是：她值不值得<b>再減一次</b>？');
    await inn(G.ap59 ? '我想再減一次。明天，要說服另外兩位法官。' : '我不打算再減。明天，有人會反對。');
    save();
  } },
  { n: '第七幕　合議庭', async f() {
    Stage.bg('chambers');
    await nar('門關上了。三位法官，一張桌子，少數服從多數。');
    G.zhou = 0;
    Stage.show('R', 'chen');
    await argue('zhou', '前一天買膠帶，等看護離開才鎖門。她早就想好了。這樣，也算值得同情嗎？', ['fear', 'health', 'bed'], ['clean', 'nursing', 'noway']);
    await argue('zhou', '判得太輕，會不會有人覺得：照顧太累，就可以殺人？', ['clean', 'nursing', 'bed'], ['self', 'health'], [{ t: '「我們判的是她這一件，不是替所有人訂規矩。」', c: '_g' }]);
    await sp('L', 'zhou', 'n', '……王法官，我直接問了。你是不是想到你母親了？');
    const h = await pick('你——', [
      { t: '「是。所以我更要把理由寫清楚。」', k: 'yes', fx: { emp: 1, law: 1 } },
      { t: '「這跟本案無關。」', k: 'no', fx: { law: 1 } },
      { t: '「……我不知道。」', k: 'idk', fx: { tired: 1, emp: 1 } }]);
    G.honest = h.k; logS('honest', h.t);
    await sp('R', 'chen', 's', '自首減一次，最少還是5年。她八十多歲，心臟裝了支架。5年，可能就是……');
    await sp('L', 'zhou', 'n', '法律有寫，滿八十歲可以減刑。但看的是做那件事的那一天。那天，她七十九。');
    if (G.ap59) {
      await sp('R', 'chen', 'n', '就算減到最低，也是2年6月。超過兩年，就一定要關。我們能做的，好像只剩一件事。');
      const d = await pick('你說——', [{ t: '「在判決裡，請總統特赦她。」', k: 1, fx: { emp: 1 } }, { t: '「判決書不是請願書。」', k: 0, fx: { law: 1 } }]);
      G.pardonIdea = !!d.k;
    }
    const zhouYes = G.ap59 ? G.zhou >= 3 : true, chenYes = G.ap59 ? true : false;
    const votes = 1 + (zhouYes ? 1 : 0) + (chenYes ? 1 : 0);
    await nar(`表決。${G.ap59 ? '再減一次' : '不再減'}：${votes} 比 ${3 - votes}。你的看法，成了結論。`);
    if (votes === 2) await sp(zhouYes ? 'R' : 'L', zhouYes ? 'chen' : 'zhou', 'a', '我不同意。但結論，照多數。');
    else await sp('L', 'zhou', 'n', '……好。我被你說服了。');
    const k = await pick('門打開之前，你還可以反悔。', [{ t: '就這樣。' }, { t: `等一下。我想改成：${G.ap59 ? '不再減' : '再減一次'}。`, sw: 1 }]);
    if (k.sw) { G.ap59 = !G.ap59; G.switched = true; await inn('我推翻了自己。這是勇氣，還是動搖？'); }
    save();
  } },
  { n: '第八幕　量刑', async f() {
    Stage.bg('chambers'); Stage.clear();
    await triPanel(TRI1);
    Stage.clear();
    const self = !!G.opened.stm || G.marks.includes('self');
    G.sent = await sentencing({
      crime: '罪名：刑法第271條第1項　殺人罪', base: '法定刑：死刑、無期徒刑或10年以上有期徒刑（有期徒刑上限15年）。減輕時，有期徒刑上下限各減至二分之一；死刑減為無期，無期減為15～20年。<span class="ez">白話：不減，最少關10年。減一次，最低5年。減兩次，最低2年6月。</span>',
      term: [120, 180],
      red: [
        { id: '62', label: '自首，減一次　（刑法第62條）', ok: true, note: self ? '她請家人報警，坐著等警察來。' : '你沒有讀她的筆錄。開庭時你才知道，她請家人報了警。', yes: '她沒有逃，也沒有要別人替她瞞。', nah: '有人會問：做完再說出來，就能判輕嗎？' },
        { id: '59', label: '很值得同情，再減一次　（刑法第59條）', ok: true, on: G.ap59, lock: true, note: '三位法官剛才的結論：' + (G.ap59 ? '再減一次。' : '不再減。') }],
      conf: '扣案膠帶沒收'
    });
    UI.sfx('thud');
    await inn(`${fmt(G.sent)}。這個數字，會跟著她走完剩下的人生。`);
    save();
  } },
  { n: '第九幕　判決', async f() {
    const RS = [
      { t: '她先買了膠帶，鎖上門。她知道自己要做什麼，而他沒有辦法保護自己。', l: -1 },
      { t: '她照顧他將近五十年。他身上乾乾淨淨，沒有一處褥瘡。', l: 1 },
      { t: '她老了，病了，又確診隔離。她怕自己先走，留下他一個人受苦。', l: 1 },
      { t: '她請家人報警，等在那裡，什麼都承認了。', l: 1 },
      { t: '沒有人可以替別人決定要不要活下去。就算是因為心疼，也不行。', l: -1 },
      { t: '家人原諒了她。可是他自己，沒有機會說。', l: 0 }];
    const AP = [{ k: 'none', t: '不多寫' }, { k: 'pardon', t: '多寫一句：請總統考慮特赦' }, { k: 'policy', t: '多寫一句：請看見在家照顧的人' }];
    const r = await reasonsPanel(RS, AP, G.pardonIdea ? 'pardon' : 'none');
    G.reasons = r.rs; G.appx = r.ap; G.rsLean = r.rs.reduce((a, i) => a + RS[i].l, 0);
    const s = G.sent;
    await judgPanel('○○地方法院刑事判決', '江○○（化名）', `江○○犯殺人罪，處${fmt(s)}${s.prob ? '，緩刑貳年' : ''}。${s.conf ? '扣案之膠帶沒收。' : ''}`,
      [...r.rs.map(i => RS[i].t), ...(r.ap === 'pardon' ? ['本院認對被告執行刑罰之必要性已甚薄弱，爰建請總統審酌依赦免法予以特赦。'] : r.ap === 'policy' ? ['本院亦盼政府正視家庭照顧者之困境，強化長照支持，以免悲劇重演。'] : [])], '○○<br>地方法院');
    Stage.bg('court');
    Stage.show('C', 'defA', 's');
    await nar('全場起立。');
    Stage.zoom('C');
    await MOOD.verdict(`被告犯殺人罪，處${fmt(s)}${s.prob ? '，緩刑貳年' : ''}。`);
    await PLAY.safe(() => PLAY.tell());
    const w = await pick('她沒有抬頭。你要對她說一句話嗎？', [
      { t: '「請保重身體。」', fx: { emp: 1 } }, { t: '「本院已經盡力了。」', fx: { tired: 1 } }, { t: '（什麼都不說。法官只說判決。）', fx: { law: 1 } }]);
    G.words = w.t; logS('words', w.t);
    Stage.zoom(null);
    save();
  } },
  { n: '揭曉　真實的判決', async f() {
    Stage.bg('chambers'); Stage.clear();
    await revealA();
  } },
  { n: '第十幕　同一天的另一個判決', async f() {
    Stage.bg('chambers');
    await nar('還記得捷運上的第二則新聞嗎？同一天，另一個法院。標題幾乎一模一樣。如果這件，也在你面前呢？');
    await dossier('閱卷室｜殺人案（被告 何先生，化名）', DOCS_B, G.B, 0);
    if (G.B.opened.blife) await inn('他說自己「獨自照顧」。卷裡卻寫著：大姊、看護、餐費。');
    Stage.show('C', 'defB', 'n');
    await sp('C', 'defB', 's', '我顧她顧了十幾年，我也是會累的……那天我只是一時失控。');
    const r = await pick('他值得再減一次嗎？', [{ t: '再減一次。他的累，也是真的。', v: true, fx: { emp: 1 } }, { t: '不減。卷宗裡的他，和標題不一樣。', v: false, fx: { law: 1 } }]);
    G.B.ap59 = r.v;
    G.B.sent = await sentencing({
      crime: '罪名：殺害直系血親尊親屬（刑法第272條：犯第271條之罪，加重其刑至二分之一）', base: '法定刑：死刑、無期徒刑，或10年以上有期徒刑。殺害直系尊親屬與累犯都要加重，但死刑、無期徒刑不能再加重。<span class="ez">白話：最輕從10年起跳，加重之後只會更長。除非你認為他的處境值得減刑。</span>',
      term: [122, 240], red: [{ id: '59', label: '很值得同情，減一次　（刑法第59條）', ok: true, on: G.B.ap59, lock: true, note: '你剛才的決定：' + (G.B.ap59 ? '減一次。' : '不減。') }],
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
// 揭曉三頁：比數字 → 真實經過的重點 → 回頭看你自己。其餘收在最後一頁的「想看更多」
const staged = (p, done) => {
  const wrap = p.querySelector('.wrap'), go = p.querySelector('#go'), bar = go.parentElement, end = go.textContent;
  const h3 = e => e.querySelector('h3')?.textContent || '', K = [...wrap.children].filter(e => e !== bar && !e.matches('.kick'));
  const isMe = e => e.matches('.pers') || /回頭看你自己|你這位審判長|前後的你|兩個故事/.test(h3(e)), box = e => e.matches('.real,.ana');
  const real = K.find(e => box(e) && e.dataset.top), me = K.filter(e => box(e) && isMe(e)), more = K.filter(e => box(e) && e !== real && !isMe(e)), head = K.filter(e => !box(e));
  // 自己的觀察最多先看兩則
  const fold = (e, keep, label) => {
    const rest = [...e.querySelectorAll('li')].filter((x, i) => !keep(i)); if (!rest.length) return;
    rest.forEach(x => x.hidden = true);
    const b = document.createElement('button'); b.type = 'button'; b.className = 'mor'; b.textContent = `${label}（還有 ${rest.length} 項）`;
    b.onclick = () => { rest.forEach(x => { x.hidden = false; x.classList.add('nw1'); }); b.remove(); LAW.mark(); };
    e.append(b);
  };
  if (real) { const top = real.dataset.top.split(',').map(Number); fold(real, i => top.includes(i), '看完整經過'); real.querySelector('h3').textContent = '真實案件，後來怎麼了'; }
  me.filter(e => !e.matches('.pers')).forEach(e => fold(e, i => i < 2, '再看'));
  const tail = [];
  if (more.length) {
    const t = document.createElement('p'); t.className = 'kick mrk'; t.textContent = '想看更多'; tail.push(t);
    more.forEach(e => {
      const d = document.createElement('details'), s = document.createElement('summary'), h = e.querySelector('h3'); d.className = 'mrd'; s.textContent = h ? h.textContent : '更多'; h?.remove(); d.append(s, e); tail.push(d);
      e.querySelectorAll('.note').forEach(x => { if (/專線|1925|113（/.test(x.textContent)) tail.push(x); }); // 求助電話不收起來
    });
  }
  const pages = [head, ...(real ? [[real]] : []), [...me, ...tail]].filter(x => x.length), names = ['', ...(real ? ['真實的經過'] : []), '回頭看你自己'];
  const els = pages.map((list, i) => {
    const d = document.createElement('section'); d.className = 'pg' + (i ? '' : ' p0'); d.tabIndex = -1; d.append(...list); bar.before(d); return d;
  });
  const back = document.createElement('button'); back.type = 'button'; back.className = 'lk'; back.textContent = '← 上一段';
  bar.firstElementChild.replaceWith(back);
  const dots = document.createElement('p'); dots.className = 'dots'; bar.before(dots);
  let n = 0;
  const show = first => {
    els.forEach((e, i) => e.hidden = i !== n);
    back.style.visibility = n ? '' : 'hidden';
    go.textContent = n < els.length - 1 ? names[n + 1] : end;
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
  if (G.ap59 && lean < -1) notes.push('你的天平偏向「不能原諒」，結論卻是再減一次。最後推了你一下的，是什麼？');
  else if (!G.ap59 && lean > 1) notes.push('你的天平明顯偏向「體諒」，結論卻不再減。你在擔心什麼？是那捲膠帶，還是外面的聲音？');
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
    : A && B ? '兩件你都多減了一次。值得想一想：你是被事實說服，還是被「長照悲歌」這個標籤說服？'
      : !A && B ? '你沒有替自首的母親再減，卻替沒有報案的兒子減了。你在他身上，看見了什麼她沒有的？'
        : '你對兩案都不減刑：對殺人罪一視同仁地嚴格。也想想，法律留著「再減一次」這條路，是為了誰？';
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
  window.GSTAT&&GSTAT('start');
  const acts = CASES[G.case].acts;
  UI.bgm('chambers'); await Stage.full(G.case); UI.logReset(); MOOD.on = true; CUT.ahead(G.case);
  if (!from) await MOOD.thing(G.case, 0);
  for (let i = from; i < acts.length; i++) {
    if (i === 1 && !ME.set) await ME.ask();
    G.act = i; save(); snap = JSON.stringify(G);
    await PLAY.safe(() => CUT.play(G.case, i));
    await UI.card(acts[i].n, CASES[G.case].t.replace('｜', '　'), i && !/判決|揭曉/.test(acts[i].n));
    await acts[i].f();
    await PLAY.safe(() => PLAY.after(G.case, acts[i].n)); window.GSTAT&&(GSTAT('first'), GSTAT(`a${G.case}-${i}`)); // 完成第幾幕：看玩家在哪裡離開
  }
  // 留下第一案的紀錄，第二案終章做跨案比較
  if (G.case === 1) try { localStorage.setItem('hcxz_rec1', JSON.stringify({ a: !!G.ap59, m: fmt(G.sent) })); } catch (e) { }
  await MOOD.thing(G.case, 1); snap = null;
  try { await EYES.play(G); } catch (e) { console.error(e); } // 隔天早上：出錯也不能擋住結案
  MOOD.on = false;
  try { REC.add(G); } catch (e) { console.error(e); }
  window.GSTAT&&GSTAT('clear'); LIFE.finish(G); snap = null;
  try { localStorage.setItem('hcxz1', JSON.stringify(G0())); } catch (e) { } // 已記入，重新整理也不會再算一次
  const nx = lifeNext(); let on = false;
  try { on = await CARD.show(G, nx); } catch (e) { console.error(e); on = !!nx; } // 圖卡出錯也不能擋住結案
  G = G0(); save(); UI.hud();
  if (on) await life(() => LIFE.play(LIFE.G.read));
  title();
}
async function life(f) { await Stage.full(0); UI.logReset(); $('#app').classList.add('life'); try { await f(); } finally { $('#app').classList.remove('life'); } }

function title() {
  Stage.bg('title');
  $('#dlg').classList.add('hide');
  const cont = G.act > 0, dn = LIFE.G.done, fresh = !cont && !dn.length;
  UI.panel(`<div class="ttl${fresh ? ' fr' : ''}"><p class="nth cnt" id="cnt"></p><p class="kick">依真實案件改編</p><h1>法槌之下<span>－心證－</span></h1>
    <p class="lead">如果你是法官，你會怎麼判？</p><p class="nth" id="nth"></p>
    ${cont ? `<div class="col"><button class="pri" id="c">繼續：第${'　一二三四五'[G.case]}案・${CASES[G.case].acts[G.act].n}</button></div>` : ''}
    ${fresh ? HOOK() + QK : ''}
    <details class="all" ${cont || dn.length ? 'open' : ''}><summary class="nolw">${cont || dn.length ? '所有案件' : '雙人評議、其他案件'}</summary>${fresh ? DJ : ''}<div class="cases">${Object.entries(CASES).map(([k, c]) => `<button class="case" data-case="${k}"><b>${c.t}${dn.includes(+k) ? '<em>已判過</em>' : !dn.length && !cont && k === '1' ? '<em class="fst">第一次玩，建議從這裡開始</em>' : ''}</b><span>${c.d}</span></button>`).join('')}</div>
    <div class="more"><button class="mo${LIFE.open() ? ' new' : ''}" id="lf"><b>法官的日常　${LIFE.G.read}/${CHAP.length}</b><span>${LIFE.open() ? '新的一章可以看了。' : LIFE.G.read >= CHAP.length ? '故事已經走完，可以重看，換一種選擇。' : '貫穿各案的故事。每判完一案，解開一章。'}</span></button>
      <button class="mo" id="du"><b>同一把尺</b><span>${LIFE.G.duty ? `值日 ${LIFE.G.duty.n} 次，最小落差 ${LIFE.G.duty.best} 格。再來一天？` : '六件小案子，每件四十秒。你判得一致嗎？'}</span></button>
      ${cont || dn.length ? DJ.replace('mo q1', 'mo wide') : ''}
      ${REC.list().length ? `<button class="mo wide${REC.fresh ? ' new' : ''}" id="rc"><b>我的心證紀錄　${REC.list().length}/${Object.keys(CASES).length}</b><span>${REC.list().length > 1 ? '把你判過的案子放在一起，看看前後的標準一不一樣。' : '你的直覺、判決和理由都留在這裡。再判一案，就能開始比較。'}</span></button>` : ''}
      ${PLAY.ready() ? `<button class="mo wide${localStorage.getItem('hcxz_let') === null ? ' new' : ''}" id="lt"><b>十年後的信</b><span>${localStorage.getItem('hcxz_let') === null ? '五個案子都判完了。有一封信，寄到你的辦公室。' : '再讀一次那封信。'}</span></button>` : ''}
      ${cont || dn.length ? QK.replace('mo q1', 'mo wide') : ''}</div></details>
    <div class="lks"><button class="lk" id="sg"></button><button class="lk" id="nm1">你是王法官（改名字）</button><button class="lk" id="ab">關於本作</button><a class="lk" href="https://ko-fi.com/cash703856" target="_blank" rel="noopener" style="display:inline-flex;align-items:center">☕ 贊助作者</a></div>
    <p class="warn">${fresh ? '其他案件的內容提醒' : '內容提醒'}：${fresh ? '' : '第一案涉及照顧者殺人；'}第二案涉及殺人與精神疾病；第三案涉及殺人、死刑與刑求主張；第四案涉及家庭暴力與殺人；第五案涉及火災與多人傷亡。</p></div>`, (p, done) => {
    p.classList.add('tp'); NTH.show(p.querySelector('#nth'), p.querySelector('#cnt'));
    const sg = p.querySelector('#sg'), ps = () => { sg.textContent = `♪ 主題曲〈心證〉：${UI.sound.on() ? '開' : '關'}`; }; ps(); sg.onclick = () => { UI.sound(); ps(); };
    p.querySelectorAll('[data-case]').forEach(b => b.onclick = () => done({ from: 0, c: +b.dataset.case }));
    p.querySelectorAll('.hk .gut button').forEach(b => b.onclick = () => { UI.sfx('tick'); b.classList.add('on'); Stage.ahead(1); setTimeout(() => done({ c: 1, gut: +b.dataset.v }), RM ? 0 : 420); });
    if (cont) p.querySelector('#c').onclick = () => done({ from: G.act });
    p.querySelector('#lf').onclick = () => done({ x: 'life' });
    p.querySelector('#du').onclick = () => done({ x: 'duty' });
    p.querySelector('#dj').onclick = () => done({ x: 'duo' });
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
    if (v.c) return open1(v.c, v.gut);
    UI.hud(); run(v.from);
  });
}
// 故事線與快審：玩完回標題，不動到進行中的案件存檔
const QK = '<button class="mo q1" id="qk"><b>五分鐘版</b><span>先試第一案：法律說「可以減刑」，減不減由你決定。</span></button>';
const DJ = '<button class="mo q1" id="dj"><b>雙人評議</b><span>和身邊的人判同一件案子，再試著說服對方。一個人也可以玩。</span></button>';
// 第一次來：標題頁就是那則新聞，選了直覺直接開庭。提醒與求助專線放在新聞前後，取代另開的提醒頁
const HOOK = () => `<section class="hk"><p class="hw"><b>內容提醒：</b>${WARN[1]}。改編自真實案件，人名是化名，對話與留言是虛構。請不要搜尋或打擾任何一方的當事人與家屬。</p>
    <article class="nw"><span class="src">新聞快訊</span><h3>${NEWS[0].h}</h3>${gutBtns('A')}</article>
    <p class="hw">選一個，故事就開始。全程約 20 分鐘，隨時可以關掉，下次再繼續。<br>${HELP[1]}｜安心專線 1925（24小時）</p></section>`;
async function open1(c, gut) {
  if (gut === undefined && !await notice(c)) return title();
  G = G0(); G.case = c; if (gut !== undefined) G.gut.A = gut; UI.hud(); run(0);
}
async function recs() {
  const c = await REC.show();
  if (!c) return title();
  if (c?.[0] === 't') { const k = +c[1]; await PLAY.safe(() => TALK.open(k, CROWD.bk(REC.d[k].m))); return recs(); }
  if (typeof c === 'string') { const k = +c[1], r = REC.d[k]; await PLAY.safe(async () => { let d = null; try { d = await CROWD.call(k); } catch (e) { } await CROWD.show(k, d, CROWD.bk(r.g), CROWD.bk(r.m)); }); return recs(); } // 只讀取，不送出
  $('#dlg').classList.remove('hide'); await life(() => PLAY.safe(() => SWAP.again(c))); $('#dlg').classList.add('hide');
  return recs();
}
async function extra(x, code) {
  if (x === 'quick') {
    if (!await notice(1, true)) return title(); window.GSTAT && GSTAT('start');
    $('#dlg').classList.remove('hide'); let r = 0;
    await life(async () => { r = await PLAY.safe(() => PLAY.quick()); });
    return r ? open1(1) : title();
  }
  if (x === 'duo') { await life(() => PLAY.safe(() => code ? DUO.open(code) : DUO.play())); return title(); }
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
    <p>每判完一案，會解開一章「法官的日常」。「同一把尺」則是六件小案子的快審，看看自己判得一不一致。「雙人評議」是兩個人一起判同一件案子，只有一個人時，可以和棒法官或咪法官評議。這三個部分的人物與案件全部是虛構的。</p>
    <p>宣判之後，「上級審的提問」會針對你寫的理由追問，這一段是模擬。「隔天早上」的新聞標題、留言與街頭訪問都是虛構的，它想問的是：滑手機的你和簽名的你，各看見了什麼？「換一個字」放在「我的心證紀錄」裡，每次只換掉一個條件，條件都是虛構的假設。「證據能不能看」裡的東西，是用來說明規則的虛構例子；「當面說給他們聽」是模擬，旁聽席的反應不代表任何真實的人。每一案的選擇會留在「我的心證紀錄」，只存在你的裝置裡。${CROWD.url() ? '只有你在「車廂裡的其他人」按下「放進去」，才會送出一份不記名的選項：哪一案、直覺和判決的區間、一個開場白的編號。不包含名字和你寫的字。標題上的「第幾位法官」，是第一次打開時向同一個服務領的號碼，它只把總數加一，不記錄你是誰。' : ''}${TALK.url() ? '「判後評議」只有你按下「放上評議桌」才會送出你寫的那段話、哪一案、判決的區間和送出的日期時間，作者看過才公開，你可以在原本的裝置收回。按「有道理」或「檢舉」，只會讓那一則的次數加一。連線位址只用來防止洗版，不寫進資料庫。' : ''}另外有匿名次數統計（開始、玩到第幾案第幾幕、結案、停留時間），不含你的選擇、名字或裝置資料，第一次進來時可以按「關閉統計」。</p>
    <p>你是審判長王法官（名字可以在標題改）。身邊的棒法官守著「法」，咪法官看著「情」，「理」要靠你自己找。三個聲音，常常不能同時聽。</p>
    <p>本作沒有標準答案。真實判決也不是標準答案，它是另一個人簽下的名字。</p>
    <p>台灣的法庭其實不使用法槌。書名裡的法槌，是審判責任的象徵；開庭和散庭時讓你親手敲的那一下，是遊戲的安排；宣判仍以宣讀主文與蓋院印呈現。</p>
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
  UI.hud(); if (location.hash === '#short') { history.replaceState(null, '', location.pathname + location.search); $('#dlg').classList.add('hide'); extra('quick'); } else if (/^#duo/.test(location.hash)) { const code = location.hash.slice(5); history.replaceState(null, '', location.pathname + location.search); $('#dlg').classList.add('hide'); extra('duo', code); } else title();
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
// 遊戲開著的時候又點了評議連結：重新載入，才會進到那一件
addEventListener('hashchange', () => { if (/^#duo=/.test(location.hash)) location.reload(); });
