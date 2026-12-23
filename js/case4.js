// 第四案｜九張票：國民法官案件。你是審判長，和六位素人、兩位陪席一起評議。只放定義，比 story.js 先載入
const F0 = () => ({ opened: {}, marks: [], scale: {}, asked: [], clear: 0, lead: 0, open: 0, sway: {}, def: null, sixty: null, v: {}, first: {}, her: [], want59: null, r59: null, r62: null, mine: null, res: null, span: null, votes: null });
const JS6 = ['j1', 'j2', 'j3', 'j4', 'j5', 'j6'];
const NAME4 = { defF: '被告　方女士', dau: '被告的女兒', j1: '1號　早餐店老闆', j2: '2號　工程師', j3: '3號　退休老師', j4: '4號　護理師', j5: '5號　貨車司機', j6: '6號　大學生' };
const CARDS4 = {
  f_30: { t: '孩子們都說：他打她，打了三十多年' }, f_11: { t: '她求救過十一次，光是最後一年就六次' },
  f_threat: { t: '他說過類似「不是你死，就是我活」的話' }, f_aunt: { t: '她逃到二姊家，被找到；二姊撐不住，沒辦法再收留' },
  f_shel: { t: '社工問她要不要去庇護所，她都沒有答應' }, f_order: { t: '她手上，已經有一張保護令' },
  f_sleep: { t: '他睡著了。那一晚只有罵，沒有動手' }, f_tool: { t: '發現他還有氣息時，她沒有停手' },
  f_call: { t: '大約一小時後，她自己打電話報警' }, f_lie: { t: '電話裡，她先說是被打才反擊' },
  f_ill: { t: '她有憂鬱症、恐慌症，但知道自己在做什麼' }, f_pill: { t: '幾個月前，她在他的飲水裡放過安眠藥，被發現' },
  f_care: { t: '丈夫管錢，但也會給她錢、陪她看病' }, f_kids: { t: '子女原諒她，希望她早一點回家' }, f_sib: { t: '他的兄妹說：請法院公正判決' }
};
const THINK4 = {
  f_30: '三十多年。比有些國民法官的年紀還長。', f_11: '每一次，都有人來過。然後，都走了。', f_shel: '她為什麼不走？……這一題，不能只問，要想。', f_sleep: '睡著的人，不會打人。但醒來以後呢？',
  f_tool: '你把這一頁蓋起來，過了一會兒，又翻開。', f_call: '她可以逃，但她拿起了電話。', f_lie: '電話是真的，謊話也是真的。', f_kids: '他們同時是被害人的孩子，和被告的孩子。',
  f_order: '一張紙，擋得住一扇門嗎？', f_care: '打她的人，和陪她看病的人，是同一個人。', f_pill: '那時候，就已經想過了嗎？', f_threat: '她把這句話當真了。'
};
// 卷證傾向：1 有利、-1 不利
const POL4 = { f_30: 1, f_11: 1, f_threat: 1, f_aunt: 1, f_call: 1, f_kids: 1, f_ill: 1, f_shel: -1, f_order: -1, f_sleep: -1, f_tool: -1, f_lie: -1, f_pill: -1, f_care: -1, f_sib: -1 };
const DOCS_F = [
  { id: 'f1', t: '起訴書', l: [['p', '十一月三十日凌晨，方女士（化名）在家裡，殺了她的丈夫。'], ['m', 'f_sleep', '他喝了酒，睡著了。前一晚他罵過她，但沒有動手。'], ['m', 'f_tool', '發現他還有氣息時，她沒有停手。']] },
  { id: 'f2', t: '報案電話', l: [['m', 'f_call', '大約一小時後，她自己打電話報警，留在現場等。'], ['m', 'f_lie', '電話裡，她先說是被打才反擊。打電話之前，她清理過現場。後來，她才全部說出來。']] },
  { id: 'f3', t: '家暴通報紀錄', l: [['m', 'f_11', '七年前，四次。六年前，一次。最後這一年，六次。十一月十九日，一天之內三次。'], ['m', 'f_order', '九月，法院給了她一張保護令。'], ['m', 'f_shel', '十一月，社工連著三天問她要不要去庇護所。她說，不想去住別人家。']] },
  { id: 'f4', t: '家人的證詞', l: [['m', 'f_30', '結婚幾年後就開始了，前後三十多年。多半是在他喝酒之後。'], ['m', 'f_threat', '他說過類似「不是你死，就是我活」的話，也說過要對她娘家的人下手。'], ['m', 'f_care', '孩子們也說：他會給她錢，陪她看醫生。他們之間，是有感情的。']] },
  { id: 'f5', t: '最後半年', l: [['m', 'f_pill', '夏天，她在他的水裡放過安眠藥，被發現。她離開過，因為擔心娘家，又回來。之後，他打得更兇。'], ['m', 'f_aunt', '十一月十九日，她逃到二姊家，他找來了。二姊撐不住。她回家了。']] },
  { id: 'f6', t: '他們的家人', l: [['m', 'f_ill', '她長期有憂鬱症、恐慌症。醫生鑑定：那一晚，她知道自己在做什麼。'], ['m', 'f_kids', '孩子們原諒她，希望她早一點回家。'], ['m', 'f_sib', '他的兄妹：請法院公正判決。']] }
];
const NEWS_F = [
  { k: 'F', h: '結婚四十年　妻涉殺害熟睡丈夫', s: '社會快訊｜某年十一月', c: ['他在睡覺耶，根本沒辦法反抗', '四十年的夫妻，怎麼會走到這裡', '希望法院重判', '隔壁鄰居都沒聽到什麼嗎？'] },
  { k: 'F2', h: '她報過十一次家暴　鄰里：常常看到她身上有傷', s: '幾天後｜追蹤報導', c: ['……我收回昨天的留言', '通報十一次，然後呢？', '可是，他也沒有機會說話了', '為什麼每次都是她要逃？'] }
];
const EXPL = [
  { h: '「晚上回家，可以上網查這個案子嗎？」', by: 'j1', o: [
    { t: '「不可以。要依證據裁判。」', c: 0, r: '「證據裁判……是什麼？」有人小聲問隔壁。' },
    { t: '「請不要。網路上寫的，她沒有機會回應。」', c: 1, r: '「喔——不然對她不公平。」老闆把手機收進包包。' },
    { t: '「可以看，不要受影響就好。」', l: 1, r: '棒法官抬起頭，看了你一眼。' }] },
  { h: '「我不懂法律。要是我判錯了怎麼辦？」', by: 'j3', o: [
    { t: '「法律我們來說明。各位憑良心就好。」', c: 0, r: '「良心」。這兩個字很重，卻幫不上忙。' },
    { t: '「我也會怕。你的一票，和我的一票，一樣重。」', c: 1, r: '退休老師把背挺直了一點。' },
    { t: '「不用怕，看我怎麼判，跟著判就好。」', l: 1, r: '大家都鬆了一口氣。這口氣，鬆得不太對。' }] }
];
// 一次一題；選完看見反應，再往下
function explainPanel(F) {
  let i = 0;
  return UI.panel(`<div class="wrap scw dayw"><h2>六個人，看著你。</h2>
    <div class="jrow">${JS6.map(j => `<div data-j="${j}"><i style="background-image:url(img/${j}.webp)"></i><small>${NAME[j]}</small></div>`).join('')}</div>
    <div id="ex"></div></div>`, (p, done) => {
    const ex = p.querySelector('#ex');
    const show = () => {
      const E = EXPL[i];
      p.querySelectorAll('.jrow div').forEach(d => d.classList.toggle('on', d.dataset.j === E.by));
      ex.innerHTML = `<div class="d1"><p class="big3">${E.h}</p>${E.o.map((o, k) => `<button class="opt" data-e="${k}">${o.t}</button>`).join('')}</div>`;
      ex.querySelectorAll('[data-e]').forEach(b => b.onclick = () => {
        const o = E.o[+b.dataset.e]; F.clear += o.c || 0; F.lead += o.l || 0; UI.sfx(o.c ? 'mark' : 'tick'); save();
        ex.innerHTML = `<div class="d1"><p class="q">${o.t}</p><p class="big3">${o.r}</p><button class="pri" id="go">${i < EXPL.length - 1 ? '又有人舉手' : '開庭'}</button></div>`;
        ex.querySelector('#go').onclick = () => { if (++i < EXPL.length) show(); else done(); };
      });
    };
    show();
  });
}

// ── 她的那半年：每一步都有路，卷宗裡她怎麼走 ──
const HER = [
  { d: '九月', t: '他喝了酒，又動手了。警察來過，走了。法院給了你一張保護令。你把它收在抽屜裡。', o: ['收拾行李，離開。', '一張紙，擋得住他嗎？', '不敢讓他看到。'], r: '她留了下來。錢在他手上。她也怕他去找娘家的人。' },
  { d: '十一月十七日', t: '社工看到你身上的瘀青，問你：要不要去庇護所？', o: ['去。現在就走。', '要住多久？之後去哪裡？', '不用了，我沒事。'], r: '她說，不想去住別人家。這一條路，那時候是開著的。' },
  { d: '十一月十九日', t: '一天之內，三次通報。你逃到二姊家，他找來了。二姊哭著說，她真的撐不住了。', o: ['回家。', '再打一次電話給社工。', '在街上走，走到天亮。'], r: '她回家了。' },
  { d: '十一月二十九日，深夜', t: '他罵了一整晚。這一次，沒有動手。後來，他睡著了。屋子裡很安靜。', o: ['打電話報警。', '趁他睡著，走出門。', '關上房門，什麼都不做。'], r: '這三條路，那一晚都還在。她走的，不是這三條。' }
];
function herPanel(F) {
  F.her = [];
  return UI.panel('<div class="wrap scw dayw"><h2>如果你是她</h2><div id="put"></div></div>', (p, done) => {
    const put = p.querySelector('#put'); let i = 0;
    const show = () => {
      const h = HER[i], last = i === HER.length - 1;
      put.innerHTML = `<div class="d1"><p class="kick">${h.d}</p><p class="big3">${h.t}</p>${h.o.map((x, k) => `<button class="opt" data-e="${k}">${x}</button>`).join('')}</div>`;
      put.querySelectorAll('[data-e]').forEach(b => b.onclick = () => {
        F.her.push(+b.dataset.e); UI.sfx(last ? 'thud' : 'tick'); save();
        put.innerHTML = `<div class="d1"><p class="q">你：${h.o[+b.dataset.e]}</p><p class="big3">${h.r}</p><button class="pri" id="go">${last ? '離開那個房間' : '下一個日子'}</button></div>`;
        put.querySelector('#go').onclick = () => { i++; if (last) done(); else show(); };
      });
    };
    show();
  });
}

// ── 評議桌 ──
const SEAT = ['me', 'chen', 'j1', 'j2', 'j3', 'j4', 'j5', 'j6', 'zhou'];
const SN = { me: '你', chen: '咪法官', zhou: '棒法官', j1: '1號 老闆', j2: '2號 工程師', j3: '3號 老師', j4: '4號 護理師', j5: '5號 司機', j6: '6號 學生' };
const faceF = id => id === 'me' ? `<i class="me">${[...ME.s][0]}</i>` : `<i style="background-image:url(img/${id[0] === 'j' ? id : id + '_n'}.webp)"></i>`;
const seatsF = () => SEAT.map((s, i) => { const a = Math.PI / 2 + i * Math.PI * 2 / 9; return `<div class="st${s[0] === 'j' ? ' cz' : ''}" data-s="${s}" style="--x:${(50 + Math.cos(a) * 41).toFixed(1)}%;--y:${(50 + Math.sin(a) * 38).toFixed(1)}%">${faceF(s)}<small>${SN[s]}</small><b class="chip"></b></div>`; }).join('');
// c: {k,h,q,law,opts:[{t,s,v}],need,line(id),vote(mine,first)->{id:v},end(n,both)->{ok,t}}
function tablePanel(c, F) {
  return UI.panel(`<div class="wrap"><p class="kick">評議・${c.k}</p><h2>${c.h}</h2><p class="rule">${c.law}</p>
    <div class="rt">${seatsF()}<div class="mid"><b id="mn"></b><p id="mt">${c.q}</p></div></div>
    <p class="leanT" id="res" aria-live="polite"></p><div class="bar col" id="os"></div></div>`, (p, done) => {
    const os = p.querySelector('#os'), mn = p.querySelector('#mn'), mt = p.querySelector('#mt'), seat = id => p.querySelector(`[data-s=${id}]`);
    const btn = L => { os.innerHTML = L.map((x, i) => `<button class="pri${x.a ? ' alt' : ''}" data-q="${i}">${x.t}</button>`).join(''); os.querySelectorAll('button').forEach((b, i) => b.onclick = L[i].f); };
    let mine = null, first = false;
    const speak = then => {
      const q = c.say; let i = 0;
      const nx = () => {
        if (i >= q.length) { p.querySelectorAll('.st').forEach(s => s.classList.remove('on')); mn.textContent = ''; return then(); }
        const id = q[i++]; p.querySelectorAll('.st').forEach(s => s.classList.toggle('on', s.dataset.s === id));
        mn.textContent = NAME[id]; mt.textContent = c.line(id, mine, first); mt.parentNode.classList.remove('pop'); void mt.offsetWidth; mt.parentNode.classList.add('pop'); UI.sfx('tick');
        btn([{ t: i < q.length ? '下一位' : '還有人要說嗎？', f: nx }]);
      };
      nx();
    };
    const ask = then => { mn.textContent = '你'; mt.textContent = '輪到你了。'; seat('me').classList.add('on'); btn(c.opts.map((o, i) => ({ t: o.t, a: i > 0, f: () => { mine = o.v; UI.sfx('mark'); then(); } }))); };
    const count = () => {
      const V = c.vote(mine, first); V.me = mine; os.innerHTML = ''; let i = 0;
      p.querySelectorAll('.st').forEach(s => s.classList.remove('on')); mn.textContent = ''; mt.textContent = '九張票，一張一張翻開。';
      const order = [...JS6, 'chen', 'zhou', 'me'];
      const flip = () => {
        if (i < 9) { const id = order[i++], s = seat(id), o = c.opts.find(o => o.v === V[id]); s.querySelector('.chip').textContent = o.s; s.classList.add(V[id] === c.opts[0].v ? 'y' : 'n'); UI.sfx('tick'); return setTimeout(flip, RM ? 0 : 260); }
        const ys = order.filter(id => V[id] === c.opts[0].v), both = ys.some(x => x[0] === 'j') && ys.some(x => x[0] !== 'j'), ok = ys.length >= c.need && both;
        p.querySelector('#res').innerHTML = `「${c.opts[0].s}」${ys.length} 票。<br>${c.end(ok)}`; mt.textContent = `${ys.length}：${9 - ys.length}`; mt.classList.add('big'); UI.sfx('thud');
        if ((mine === c.opts[0].v) !== ok) UI.toast('你是少數。但你不能離開這張桌子。', 'inner');
        btn([{ t: '往下', f: () => done({ mine, first, ok, V, n: ys.length }) }]);
      };
      setTimeout(flip, RM ? 0 : 500);
    };
    if (c.go) return speak(() => ask(count));
    btn([{ t: '請大家先說，我最後說', f: () => speak(() => ask(count)) },
      { t: '我先說我的看法', a: 1, f: () => { first = true; F.lead++; UI.toast('棒法官低聲說：「你先開口，他們就不敢說了。」', 'inner'); ask(() => speak(count)); } }]);
  });
}

// ── 刑度投票：最重的票開始往下數 ──
const PB = { j1: .08, j2: .6, j3: .4, j4: .8, j5: 0, j6: .3, chen: .2, zhou: .65 };
const rangeF = F => F.r62 && F.r59 ? [30, 36, 89] : F.r62 || F.r59 ? [60, 60, 179] : [120, 48, 180];
const tallyF = V => {
  const L = Object.entries(V).sort((a, b) => b[1] - a[1]); let i = 0;
  while (i < 9 && !(i + 1 >= 5 && L.slice(0, i + 1).some(x => x[0][0] === 'j') && L.slice(0, i + 1).some(x => x[0][0] !== 'j'))) i++;
  return { L, i, m: L[i][1] };
};
function yearsPanel(F) {
  const [lo, sp0, hi] = rangeF(F), V = {};
  for (const j in PB) V[j] = Math.round(lo + Math.max(0, Math.min(1, PB[j] - (F.sway[j] || 0) * .07)) * sp0);
  const base = F.r62 && F.r59 ? '減兩次' : F.r62 || F.r59 ? '減一次' : '不減';
  return UI.panel(`<div class="wrap"><h2>每個人，寫下一個數字。</h2>
    <p class="lead">你們決定「${base}」，最輕可以到 ${fmtM(lo)}。檢察官要求 8 到 12 年。最後一張，是你的。</p>
    <div class="ys" id="ys">${[...JS6, 'chen', 'zhou'].map(j => `<div class="yc" data-y="${j}">${faceF(j)}<small>${SN[j]}</small><b>？</b></div>`).join('')}<div class="yc" data-y="me">${faceF('me')}<small>你</small><b>？</b></div></div>
    <div id="sw"><p class="leanT" id="yt"></p><input type="range" id="sl" min="${lo}" max="${hi}" step="1" value="${lo + Math.round(sp0 / 2)}" aria-label="你的刑期（月）">
    <div class="bar"><span></span><button class="pri" id="put">投下我的票</button></div></div>
    <div id="after" hidden><p class="leanT" id="cnt" aria-live="polite"></p><p class="note" id="why" hidden></p><div class="bar"><span></span><button class="pri" id="go" disabled>這就是我們的判決</button></div></div></div>`, (p, done) => {
    const sl = p.querySelector('#sl'), yt = p.querySelector('#yt'), upd = () => yt.textContent = `你寫下：${fmtM(+sl.value)}`; sl.oninput = upd; upd();
    p.querySelector('#put').onclick = () => {
      V.me = +sl.value; const T = tallyF(V), box = p.querySelector('#ys'), cnt = p.querySelector('#cnt'), D = x => RM ? 0 : x;
      p.querySelector('#sw').remove(); p.querySelector('#after').hidden = false; UI.sfx('mark'); cnt.textContent = '翻開。';
      const el = id => box.querySelector(`[data-y=${id}]`), all = [...box.children], old = new Map(all.map(e => [e, e.getBoundingClientRect()]));
      T.L.forEach(([id, m]) => { const e = el(id); e.querySelector('b').textContent = fmtM(m); box.append(e); });
      if (!RM) all.forEach(e => { const a = old.get(e), b = e.getBoundingClientRect(); e.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'none' }], { duration: 900, easing: 'cubic-bezier(.3,.8,.3,1)' }); });
      let i = 0;
      const stepF = () => {
        const [id, m] = T.L[i]; el(id).classList.add('in'); UI.sfx('beat'); cnt.textContent = `從最重的往下數……第 ${i + 1} 票，${fmtM(m)}`;
        if (i++ < T.i) return setTimeout(stepF, D(480));
        el(id).classList.add('hit'); UI.sfx('stamp');
        cnt.textContent = `數到第 ${i} 票，過半了。結論：${fmtM(T.m)}`;
        const at = v => tallyF({ ...V, me: v }).m, a = at(lo), b = at(hi); F.span = [a, b];
        const w = p.querySelector('#why'); w.hidden = false;
        w.innerHTML = `<b>${a === b ? `就算你投最輕或最重，結論都是 ${fmtM(a)}。` : `就算你投最輕或最重，結論也只會落在 ${fmtM(a)} 到 ${fmtM(b)} 之間。`}</b>你的一票，和早餐店老闆的一票，一樣重。`;
        const go = p.querySelector('#go'); go.disabled = false; go.onclick = () => done({ mine: V.me, m: T.m, V });
      };
      setTimeout(stepF, D(1300));
    };
  });
}

// ── 國民法官發問：你拿卷證回應，還是替他們決定 ──
async function askF(F, j, ex, t, good, lead, d) {
  await sp('C', j, ex, t);
  const r = await pick('你要——', [...F.marks.filter(c => good.includes(c)).concat(F.marks.filter(c => !good.includes(c))).slice(0, 3).map(c => ({ t: '請大家再看一次：' + CARDS[c].t, c })),
    { t: '「這一題，我不替大家回答。」', c: '_self', fx: { rea: 1 } }, { t: lead, c: '_lead' }]);
  const sw = (id, n) => F.sway[id] = Math.max(-3, Math.min(3, (F.sway[id] || 0) + n));
  if (r.c === '_self') { F.open++; await sp('C', j, ex, '……好。我自己再看一遍。'); return; }
  if (r.c === '_lead') {
    F.lead++; sw(j, 2 * d); ['j1', 'j3', 'j6'].forEach(x => x !== j && sw(x, d));
    await sp('C', j, ex, '喔……審判長都這樣說了，那就這樣吧。');
    await inn('他們安靜了。我說不上來，這是被說服，還是不敢再問。'); return;
  }
  const g = good.includes(r.c), q = POL4[r.c];
  if (g) { sw(j, 2 * q); ['j3', 'j6'].forEach(x => x !== j && sw(x, q)); UI.st({ rea: 1 }); await sp('C', j, ex, q > 0 ? '……我剛剛沒有想到這一點。' : '嗯。這一點，不能當作沒看到。'); }
  else await sp('C', j, ex, '這個……和我問的，好像不是同一件事。');
}

const TRI3 = {
  k: 'f1', q: '她被打了三十多年。他死在自己的床上。明天就要評議了，你心裡先往哪裡站？',
  law: '保護令在，庇護所在，電話也在。如果熟睡的人可以被殺，保護令就白寫了。',
  emp: '我們問了她一百次「為什麼不走」。有沒有人問過他，為什麼要打？',
  rea: '他是加害人，也是被害人。她也是。我要怎麼在同一份判決裡，把兩句話都寫清楚？',
  opts: [
    { t: '她已經受了三十多年的刑。能輕，就輕。', drop: 'law', cost: '棒法官：「下一個躲在房間裡的人，會從這份判決學到什麼？是打電話，還是等他睡著？」' },
    { t: '不管多苦，都不能這樣殺人。', drop: 'emp', cost: '咪法官：「她報過十一次。我們每一次都告訴她，要相信制度。」' },
    { t: '取個中間，兩邊都能交代。', drop: 'rea', cost: '你想到，明天會有六個人問你：「為什麼是中間？」你答不出來。' }]
};

const ACTS4 = [
  { n: '序　民眾之眼', async f() {
    Stage.bg('street');
    await nar('2022年冬天。早餐店的電視開著，你在等一杯豆漿。');
    await newsPanel(NEWS_F, '2022年11月30日　早上七點', '同一件事，兩則新聞。');
    await inn(G.gut.F !== G.gut.F2 ? '多了一行字，你的答案就不一樣了。' : '你的答案沒有變。可是第二則，你看得比較久。');
    await nar('老闆把豆漿遞給你，看了電視一眼：「要是我當法官，這種的……」');
  } },
  { n: '第一幕　六個陌生人', async f() {
    const F = G.F;
    Stage.bg('chambers');
    await nar('2023年。從這一年開始，一般人也可以坐上法檯，和法官一起判案。');
    await sp('L', 'zhou', 'n', '第一件，輪到我們。六個一般人，加上我們三個。九個人，九張票。');
    await sp('R', 'chen', 's', '他們昨天還在開車、煎蛋、考試。明天就要決定一個人的人生。');
    const r = await pick('你心裡想的是——', [
      { t: '「一般人，真的可以判這種案子嗎？」', fx: { law: 1 } },
      { t: '「也許他們會看見我們看不見的。」', fx: { emp: 1 } },
      { t: '「怎麼說，他們才聽得懂？」', fx: { rea: 1 } }], true);
    logS('f0', '面對素人：' + r.t);
    Stage.bg('room'); Stage.clear();
    await explainPanel(F);
    save();
  } },
  { n: '第二幕　閱卷', async f() {
    Stage.bg('court'); Stage.clear();
    await nar('開庭。這些東西，你和他們一樣，都是第一次看到。');
    await dossier('調查證據｜殺人案（被告 方女士，化名）', DOCS_F, G.F, 5);
    await inn(G.F.marks.filter(x => POL4[x] > 0).length > G.F.marks.length / 2 ? '你收下的，大多是她受過的苦。' : '你收下的，大多是她做過的事。');
    save();
  } },
  { n: '第三幕　最後半年', async f() {
    Stage.bg('night'); Stage.clear();
    await nar('六個人的筆記本上，都寫了同一句話：「她為什麼不走？」');
    await herPanel(G.F);
    await inn('我沒辦法說她沒有選擇。但我也沒辦法再說，她有很多選擇。');
    save();
  } },
  { n: '第四幕　法庭', async f() {
    const F = G.F;
    Stage.bg('court');
    Stage.show('L', 'pros'); Stage.show('R', 'def'); Stage.show('C', 'defF', 'n');
    await TRIAL.open({ name: '方女士，涉嫌殺害配偶一案', rise: ['你坐中間，兩邊各有法官和國民法官。九個人，一起看著台下。', { i: '有六個人，今天是第一次坐在這裡。他們的手，都不知道要放哪裡。' }] });
    await sp('L', 'pros', 'a', '他睡著了。睡著的人，沒有辦法求饒，也沒有辦法道歉。');
    await sp('R', 'def', 's', '她求救過十一次。請各位看的，不只是那一晚，是那之前的三十多年。');
    await sp('C', 'defF', 's', '……是我做的。我都承認。');
    await TRIAL.objection({
      q: [['L', 'pros', 'a', '他睡著了。你看著他睡著的臉，然後你動手了。是不是？']],
      by: ['R', 'def', '她已經承認了。他只是要她在大家面前，再痛一次。'], yt: '她已經承認了，請問別的。', nt: '被告，你可以不回答。',
      y: [['L', 'pros', 'n', '……好。動手之前，你坐在那裡多久？'], ['C', 'defF', 's', '我不知道。我一直在聽他呼吸。']],
      n: [['C', 'defF', 's', '……是。']] });
    await TRIAL.objection({
      q: [['R', 'def', 's', '如果當年有人真的幫到你，今天，你還會坐在這裡嗎？']],
      by: ['L', 'pros', '沒有發生過的事，她要怎麼回答？'], yt: '請問發生過的事。', nt: '被告，請回答。',
      y: [['R', 'def', 'n', '你求救過幾次？'], ['C', 'defF', 's', '……十一次。後來，我就不太敢再打了。']],
      n: [['C', 'defF', 's', '……我不敢想。']] });
    await TRIAL.order(['你身邊傳來吸鼻子的聲音。一位國民法官哭了。旁聽席的記者抬起頭，開始寫字。'], [
      { t: '敲槌：「休息五分鐘。」', bang: 1, fx: { emp: 1 }, a: ['走廊上，那位國民法官一直說對不起。你倒了一杯水給對方。'] },
      { t: '把面紙輕輕推過去，繼續審。', fx: { rea: 1 }, a: ['沒有人說話。那包面紙，後來傳過了好幾個位子。'] },
      { t: '低聲提醒：「請先忍住。她在看。」', fx: { law: 1 }, a: ['對方坐直了，點點頭。被告的眼睛，一直停在那個人臉上。'] }]);
    await nar('5號，開貨車的那位，遞給你一張紙條：「我想問她：你為什麼不離婚？」');
    const a = await pick('這張紙條，你——', [
      { t: '讓他直接問。那是大家心裡的問題。', k: 'raw', fx: { law: 1 } },
      { t: '建議他換個問法：「那時候，你覺得自己有哪些路？」', k: 're', fx: { emp: 1, rea: 1 } },
      { t: '「這個問題不適合。」把紙條收起來。', k: 'no', fx: { tired: 1 } }]);
    logS('f_q', '國民法官的紙條：' + a.t);
    if (a.k === 'raw') { await sp('C', 'defF', 'a', '……我不知道怎麼回答。大家都這樣問。'); await inn('她低下頭。這個問題，聽起來像是她做錯了。'); }
    else if (a.k === 're') { await sp('C', 'defF', 's', '我想過回娘家。他說，會去找他們。我想過去庇護所。可是，我這個年紀了，要去跟誰住？'); F.sway.j5 = 1; await inn('換了一個問法，聽到的是另一個答案。'); }
    else { F.lead++; await inn('他把手放下了。那一天，再也沒有人舉手。'); }
    await TRIAL.ask([
      { nm: '被告', a: ['C', 'defF', 'n'], q: [
        { id: 'why', t: '「那一晚，他沒有動手。為什麼是那一晚？」', a: [['C', 'defF', 's', '他睡著了，很安靜。我在想，明天他醒來，又要開始了。']],
          fu: [{ t: '「他說過類似『不是你死，就是我活』的話？」', need: 'f_threat', fx: { emp: 1 }, a: [['C', 'defF', 's', '……我每天都在想那句話。他醒著的時候，我連想都不敢想。']] },
            { t: '「幾個月前，你在他的水裡放過安眠藥。」', need: 'f_pill', fx: { law: 1 }, a: [['C', 'defF', 'a', '……我只是想讓他睡。他睡了，那一天就過去了。']], i: '這是她的說法。我沒有辦法知道，是不是全部。' }] },
        { id: 'lye', t: '「你發現他還有氣息。那時候，你可以停下來。」', a: [['C', 'defF', 'a', '……']],
          fu: [{ t: '（不說話，等她。）', fx: { emp: 1 }, mute: '沒有人翻紙。九個人，都在等同一句話。', a: [['C', 'defF', 'a', '我怕他站起來。']] }, { t: '「你要不要回答，都可以。」', fx: { law: 1 }, a: [['C', 'defF', 's', '……我不說了。對不起。']] }] },
        { id: 'lie', t: '「你打電話的時候，為什麼先說是他打你？」', a: [['C', 'defF', 'a', '我怕。……我後來都說了，我沒有要騙你們。']],
          fu: [{ t: '「可是，打電話報警的也是你自己。」', need: 'f_call', fx: { emp: 1 }, a: [['C', 'defF', 's', '總要有人來。……那天晚上，我也不知道還能打給誰。']] }] },
        { id: 'love', t: '「你恨他嗎？」', a: [['C', 'defF', 's', '他會陪我去看病，坐在外面等我。……他不喝酒的時候，不是那樣的人。']], i: '我以為會聽到一個字。結果，是這麼長的一段。' }] },
      { nm: '檢察官', a: ['L', 'pros'], q: [
        { id: 'pros', t: '「睡著的人，和正在動手的人，法律上差在哪裡？」', a: [['L', 'pros', 'a', '差在危險有沒有正在發生。他睡著了，她就不是在保護自己。']],
          fu: [{ t: '「她手上有保護令。它保護到她了嗎？」', need: 'f_order', fx: { emp: 1 }, a: [['L', 'pros', 's', '……沒有。'], ['L', 'pros', 'n', '可是今天要審的，是她做的事。']] },
            { t: '「那她要怎麼做，才算對？」', fx: { rea: 1 }, a: [['L', 'pros', 's', '……這一題，我也想過。我沒有答案。']] }] }] },
      { nm: '辯護人', a: ['R', 'def'], q: [
        { id: 'def', t: '「三十多年的事，和那一晚，要怎麼連在一起？」', a: [['R', 'def', 's', '我們看到的是一個晚上。她看到的，是下一個晚上。']],
          fu: [{ t: '「社工問過她要不要去庇護所，她沒有答應。」', need: 'f_shel', fx: { law: 1 }, a: [['R', 'def', 's', '她逃過。逃到她二姊家，還是被找到了。'], ['R', 'def', 'n', '逃過一次又被找到的人，第二次會更難。']] }] }] }
    ], { st: F, n: 6, back: ['defF', 's'] });
    Stage.hide('C');
    await sp('C', 'dau', 's', '我是她的女兒，也是他的女兒。……我沒有爸爸了，我不想再沒有媽媽。');
    await sp('C', 'dau', 'a', '小時候聽到聲音，我就把棉被蓋起來。如果那時候有人出來講一句話，今天我們是不是就不用坐在這裡？');
    await inn('沒有人回答她。九個人都在看自己的筆記。');
    Stage.show('C', 'defF', 's');
    await TRIAL.judge('被告，最後還有什麼話要說？');
    await sp('C', 'defF', 's', '……對不起。對孩子，也對他。');
    await TRIAL.close(['九個人一起站起來。你聽見有人的膝蓋，撞到了桌子。']);
    logS('f_dau', '女兒說：「我沒有爸爸了，我不想再沒有媽媽。」');
    save();
  } },
  { n: '第五幕　走廊', async f() {
    const F = G.F;
    Stage.bg('chambers'); Stage.clear();
    await nar('休庭。5號一個人站在走廊盡頭，手裡的紙杯捏扁了。');
    await sp('C', 'j5', 'n', '審判長……我媽以前，也是這樣過日子的。我這樣，還可以坐在這裡嗎？');
    const r = await pick('你說——', [
      { t: '「不用忘掉它。但請你問自己：如果沒有那段過去，你會怎麼想？」', k: 1, fx: { emp: 1, rea: 1 } },
      { t: '「如果真的太難，可以跟我說，有人可以接替你。」', k: 2, fx: { law: 1 } },
      { t: '「那你最了解她。等一下，請你幫大家說明。」', k: 3 }]);
    logS('f_j5', '對5號司機：' + r.t);
    if (r.k === 3) { F.lead++; F.sway.j1 = 1; await inn('話一出口，我就知道不對。我把他的傷口，變成了別人的證據。'); }
    else if (r.k === 1) { F.sway.j5 = 0; await sp('C', 'j5', 'n', '……我試試看。這題，比開車難。'); }
    else await sp('C', 'j5', 'n', '……我想留下來。我會好好想。');
    save();
  } },
  { n: '第六幕　第一夜', async f() {
    Stage.bg('night'); Stage.clear();
    await nar('安養院。電視正在播這件案子。母親忽然說：「你爸喝了酒，我都帶你去陽台看星星。」');
    await inn('我記得那些星星。我一直以為，是媽媽喜歡看星星。');
    const a = await pick('你——', [
      { t: '「媽，他有沒有打過你？」', k: 'ask', fx: { emp: 2 } },
      { t: '把電視關掉。', k: 'off', fx: { tired: 1 } },
      { t: '「……那天的星星，很漂亮。」', k: 'star', fx: { emp: 1, tired: 1 } }]);
    logS('f_mom', '母親說到陽台的星星，你' + (a.k === 'off' ? '關掉了電視。' : '說：' + a.t));
    if (a.k === 'ask') await nar('母親想了很久，笑了一下：「誰？」她已經不記得了。');
    const b = await pick('白天，5號才問過：「我這樣，還可以坐在這裡嗎？」現在，輪到你。', [
      { t: '小心。我可能會想替母親討回什麼。', fx: { rea: 1 } },
      { t: '小心。我可能會為了證明自己公正，判得太重。', fx: { law: 1 } },
      { t: '法官也是某個人的孩子。這件事，不用假裝不存在。', fx: { emp: 1 } }], true);
    logS('f_self', b.t);
    save();
  } },
  { n: '第七幕　情・理・法', async f() {
    Stage.bg('chambers'); Stage.clear();
    await triPanel(TRI3);
    save();
  } },
  { n: '第八幕　心證', async f() {
    const F = G.F;
    Stage.bg('night'); Stage.clear();
        F.want59 = await scalePanel(F.marks, F, '就算判到最輕，對她來說，<b>還是太重嗎</b>？');
    await inn('明天，我只有一張票。要是另外八個人都不同意呢？');
    save();
  } },
  { n: '第九幕　評議：有罪嗎', async f() {
    const F = G.F;
    Stage.bg('room'); Stage.clear();
    await nar('門關上。手機收進櫃子。這個房間裡誰說了什麼，一輩子都不能說出去。');
    await sp('C', 'j5', 'n', '她被打了三十年。她那樣做，不算正當防衛嗎？');
    const e = await pick('你說——', [
      { t: '「法條寫的是：對於『現在不法之侵害』，才可以防衛。」', k: 0, fx: { law: 1 } },
      { t: '「防衛，是擋下正在發生的攻擊。那一刻，他睡著了。」', k: 1, fx: { law: 1, emp: 1 } },
      { t: '「這個不用討論，一定是有罪。」', k: 2 }]);
    F.def = e.k; if (e.k === 1) F.clear++; if (e.k === 2) F.lead++;
    await sp('C', 'j5', 'n', ['「現在」……可是她每天都在怕啊。', '……我不喜歡這個答案。但是我聽懂了。', '……喔。'][e.k]);
    const no = id => (id === 'j5' && F.def === 0) || (id === 'j6' && F.def === 0 && F.clear < 2);
    const L = {
      j1: '她很可憐。可是……人，確實是她殺的。', j2: '我把時間排過一次。那個時候，沒有正在發生的攻擊。', j3: '同情她，和認定她做了什麼，是兩件事。要分開。',
      j4: '我在醫院看過很多傷。他身上那些，不是一時擋開造成的。', chen: '有罪。我希望後面談刑度的時候，大家還記得今天的沉默。', zhou: '有罪。那一刻，沒有人在攻擊她。'
    };
    const r = await tablePanel({
      k: '第一題', h: '她有罪嗎？', q: '是殺人，還是在保護自己？', need: 6, say: ['j4', 'j5', 'j6', 'zhou'],
      law: '九個人，要六票，才能說她有罪。',
      opts: [{ t: '有罪', s: '有罪', v: 1 }, { t: '她在保護自己。無罪', s: '無罪', v: 0 }],
      line: id => id === 'j5' ? (no(id) ? '三十年，每一天都是危險。我覺得這就是防衛。' : '我很想說她沒有錯。……但是，那一刻他睡著了。有罪。') : id === 'j6' ? (no(id) ? '我聽不太懂「現在」是多近。如果他明天就會打她呢？我投無罪。' : '有罪。可是我覺得，不是只有她一個人有錯。') : L[id],
      vote: () => Object.fromEntries([...JS6, 'chen', 'zhou'].map(id => [id, no(id) ? 0 : 1])),
      end: ok => ok ? '她有罪。' : '不到六票，不能判她有罪。'
    }, F);
    F.v.g = r.mine; F.first.g = r.first;
    logS('f_v1', `有罪表決 ${r.n} 比 ${9 - r.n}，你投「${r.mine ? '有罪' : '無罪'}」。`);
    if (!r.mine) await inn('我輸了。可是我還是得和大家一起，決定她要關多久。');
    save();
  } },
  { n: '第十幕　評議：自首', async f() {
    const F = G.F;
    Stage.bg('room'); Stage.clear();
    await sp('C', 'j2', 'n', '她先清理現場，電話裡還說謊。這樣，算自首嗎？');
    const e = await pick('你說——', [
      { t: '「算。她在被發現以前，自己打了電話。但要不要減，由我們決定。」', k: 1, fx: { law: 1, rea: 1 } },
      { t: '「依第62條，是『得減』，不是『必減』。」', k: 0, fx: { law: 1 } },
      { t: '「算，而且一定要減。」', k: 2 }]);
    F.sixty = e.k; if (e.k === 1) F.clear++; if (e.k === 2) F.lead++;
    await sp('C', 'j2', 'n', ['「得減」……是得到減刑的意思嗎？', '懂了。電話是她打的，人也沒有跑。那要不要減，看後來有沒有說實話。', '一定？……好吧。'][e.k]);
    const yes = (id, mine, first) => ['j1', 'j5', 'chen', 'zhou'].includes(id) || (id !== 'j4' && (F.sixty === 1 || F.sixty === 2 ? id !== 'j2' || F.sixty === 1 : false)) || (first && mine && id === 'j6');
    const Y = { j1: '她大可以跑掉。她打了電話。減。', j2: '她後來全部都說清楚了。整體看，我贊成減。', j3: '認錯需要勇氣，晚一點也算。減。', j5: '減。她沒有逃。', j6: '減。如果打電話和不打電話的結果一樣，以後誰要打？', chen: '她在法庭上，一次都沒有推托。我贊成減。', zhou: '人還沒被發現，她自己報了警。後來也坦承全部經過。我贊成減。' };
    const N = { j2: '說謊的電話，我沒辦法算成自首。不減。', j3: '她先收拾，再打電話。我覺得不夠真心。不減。', j4: '先清理，後報案。那段時間，沒有人幫他叫救護車。我不贊成減。', j6: '我不太確定「得減」的意思……那就先不減。' };
    const r = await tablePanel({
      k: '第二題', h: '她自己報了警。要減刑嗎？', q: '可是她先清理過，也說了謊。', need: 5, go: 1, say: ['j3', 'j2', 'j4'],
      law: '自首的人，「可以」判輕一點，不是「一定要」。你投你的票，九個人裡五票決定。',
      opts: [{ t: '減', s: '減', v: 1 }, { t: '不減', s: '不減', v: 0 }],
      line: (id, m, f) => yes(id, m, f) ? Y[id] : N[id],
      vote: (m, f) => Object.fromEntries([...JS6, 'chen', 'zhou'].map(id => [id, yes(id, m, f) ? 1 : 0])),
      end: ok => ok ? '減一次。' : '不減。'
    }, F);
    F.v.s = r.mine; F.first.s = r.first; F.r62 = r.ok;
    logS('f_v2', `自首減刑 ${r.n} 比 ${9 - r.n}，你投「${r.mine ? '減' : '不減'}」。`);
    save();
  } },
  { n: '第十一幕　評議：值得同情嗎', async f() {
    const F = G.F;
    Stage.bg('room'); Stage.clear();
    await nar('窗外的光斜了。下一題，大家都知道會最久。');
    await askF(F, 'j6', 'n', '求救了十一次，還是走到這一步。那些來過的人，都沒有責任嗎？', ['f_11', 'f_30', 'f_aunt', 'f_order', 'f_shel'], '「制度的錯，不能算在她頭上。我們應該減。」', 1);
    await askF(F, 'j4', 'n', '他也是一條命。他睡著了，中間還有氣息。有人要替他說話嗎？', ['f_sleep', 'f_tool', 'f_sib', 'f_lie', 'f_pill'], '「他打了她三十年，大家不用替他難過。」', 1);
    const B = { j1: 1, j2: -2, j3: 0, j4: -1, j5: 2, j6: 1, chen: 1, zhou: -2 };
    const yes = (id, m, f) => B[id] + (id === 'chen' || id === 'zhou' ? 0 : F.sway[id] || 0) + (f && ['j1', 'j3', 'j6'].includes(id) ? (m ? 1 : -1) : 0) > 0;
    const Y = { j1: '我開店三十年，看過很多這樣的客人，夏天穿長袖。我贊成再減。', j2: '卷證看完，我改變想法了。求救這麼多次都沒用，最低刑度還是太重。減。', j3: '法律留了這一條，就是給這樣的人。我贊成。', j4: '我替他難過，也替她難過。……我贊成減。', j5: '她不是壞人。我贊成。', j6: '十一次。我沒有辦法假裝沒看到這個數字。減。', chen: '就算判到最輕，對她還是太重。我贊成。', zhou: '' };
    const N = { j1: '我很心疼她。可是那一晚，她是有別條路的。不減。', j2: '已經因為自首討論過一次了。再減，要有更強的理由。我不贊成。', j3: '同情可以寫進刑度裡，不一定要用這一條。不減。', j4: '還有氣息的時候，她沒有停。我沒有辦法投減。', j5: '我想了一整晚。……我不投我媽媽，我投證據。不減。', j6: '保護令、庇護所，都還在。我很難過，但是不減。', chen: '', zhou: '被攻擊的當下，和對方熟睡的時候，不能一樣看。我不贊成再減。' };
    const r = await tablePanel({
      k: '第三題', h: '她值得，再減一次嗎？', q: '最後一次機會。', need: 5, say: ['j1', 'j5', 'j4', 'chen', 'zhou'],
      law: '就算判到最輕，還是太重嗎？是的話，「可以」再減一次，也可以不減。五票決定。',
      opts: [{ t: '她值得，再減一次', s: '再減', v: 1 }, { t: '不該再減了', s: '不減', v: 0 }],
      line: (id, m, f) => yes(id, m, f) ? Y[id] : N[id],
      vote: (m, f) => Object.fromEntries([...JS6, 'chen', 'zhou'].map(id => [id, yes(id, m, f) ? 1 : 0])),
      end: ok => ok ? '再減一次。' : '不再減了。'
    }, F);
    F.v.p = r.mine; F.first.p = r.first; F.r59 = r.ok; F.n59 = r.n;
    logS('f_v3', `再減一次 ${r.n} 比 ${9 - r.n}，你投「${r.mine ? '再減' : '不減'}」。`);
    if (r.n === 5 && r.mine) await inn('五比四。我的那一票，就是那一票。');
    save();
  } },
  { n: '第十二幕　九個數字', async f() {
    const F = G.F;
    Stage.bg('room'); Stage.clear();
    const r = await yearsPanel(F);
    F.mine = r.mine; F.res = r.m; F.votes = r.V;
    logS('f_v4', `你寫下${fmtM(r.mine)}，評議結論是${fmtM(r.m)}。`);
    await inn(r.mine === r.m ? '和我寫的一樣。我沒有鬆一口氣。' : r.m > r.mine ? '比我寫的重。明天，我要親口唸出來。' : '比我寫的輕。明天，我要親口唸出來。');
    save();
  } },
  { n: '第十三幕　判決', async f() {
    const F = G.F;
    Stage.bg('room'); Stage.clear();
    const RS = [
      { t: '她在三十多年的婚姻裡，長期被打、被罵，也多次求救過。' },
      { t: '他當時睡著了，沒有立即的危險。失去的生命，沒有辦法回來。' },
      { t: '她自己報警，後來也說出全部的經過。' },
      { t: '她有保護令，也有人願意幫她。她不是完全沒有別的路。' },
      { t: '要離開一個打你的人，沒有旁人想的那麼容易。' },
      { t: '孩子們失去了父親，現在又要看著母親坐牢。' }];
    const AP = [{ k: 'none', t: '不多寫' }, { k: 'policy', t: '多寫一句：保護令之後，還要有人接得住她' }, { k: 'cit', t: '多寫一句：謝謝六位國民法官' }];
    const r = await reasonsPanel(RS, AP, 'none');
    G.reasons = r.rs; G.appx = r.ap;
    const main = `方○○犯殺人罪，處有期徒刑${fmtM(F.res)}。`;
    await judgPanel('○○地方法院刑事判決', '方○○（化名）', main, [...r.rs.map(i => RS[i].t),
      ...(r.ap === 'policy' ? ['保護令是開始，不是結束。希望求救的人，有地方可以去，有人陪。'] : r.ap === 'cit' ? ['六位國民法官放下工作和家庭，一起扛了這件事。謝謝。'] : [])], '○○<br>地方法院');
    Stage.bg('court');
    Stage.show('C', 'defF', 'n');
    await nar('全場起立。你的左右兩邊，站著八個人。');
    Stage.zoom('C');
    await MOOD.verdict(`被告犯殺人罪，處有期徒刑${fmtM(F.res)}。`); Stage.zoom(null);
    await PLAY.safe(() => PLAY.tell());
    await sp('C', 'defF', 's', '……謝謝。對不起。');
    await nar('旁聽席的兩邊，都有人安靜地站起來，走了出去。');
    const w = await pick('宣判之後，你看著空了一半的旁聽席。', [
      { t: '「他也是有名字、有家人的人。判決裡，有寫到他。」', fx: { law: 1, emp: 1 } },
      { t: '「下一次有人求救，希望不用等到第十二次。」', fx: { emp: 1, rea: 1 } },
      { t: '（把判決書闔上，一句話也沒有說。）', fx: { law: 1 } }], true);
    logS('words', '宣判後：' + w.t);
    save();
  } },
  { n: '第十四幕　解散', async f() {
    const F = G.F;
    Stage.bg('room'); Stage.clear();
    await nar('六個人回到評議室拿東西。沒有人先走。');
    await sp('L', 'j6', 'n', '我以前都在網路上罵恐龍法官。……我昨天晚上，一個字都打不出來。');
    await sp('R', 'j4', 'n', '我明天要上大夜班。然後，這些都不能跟任何人說，對不對？');
    const r = await pick('你說——', [
      { t: '「誰說了什麼，不能說。但你們的心情，可以說。」', fx: { law: 1, emp: 1 } },
      { t: '「如果睡不著，請跟法院說，有人可以陪你們談。」', fx: { emp: 2 } },
      { t: '「謝謝。這幾天，我也學到很多。」', fx: { rea: 1 } }]);
    logS('f_bye', '送別六位國民法官：' + r.t);
    await sp('C', 'j1', 'n', '審判長，以後來我店裡，豆漿算我的。……啊，這樣算不算賄賂？');
    await nar('有人笑了。這幾天，第一次。');
    await inn(F.lead >= 3 ? '那些票，真的是他們自己的嗎？' : '桌上有九個紙杯。我一個一個，慢慢收起來。');
    save();
  } },
  { n: '揭曉　真實的判決', async f() {
    Stage.bg('night'); Stage.clear();
    await revealF();
  } }
];

function revealF() {
  const F = G.F, m = F.res, gap = m - 86, n = [], P = persona(), T = G.tri;
  const row = (ok, h, t) => n.push(`<li class="ck ${ok ? 'ok' : 'ng'}"><b>${h}</b>${t}</li>`);
  row(F.clear >= 3, '說得清楚嗎？', F.clear >= 3 ? '你把法律說成了大家聽得懂的話。聽得懂，才有辦法真的不同意你。' : `四次說明裡，有 ${F.clear} 次大家真的聽懂了。聽不懂的人，通常不會舉手，只會安靜地投票。`);
  row(F.lead < 2, '是誰的判決？', F.lead === 0 ? '你沒有替任何人決定。那九張票，是九個人的。' : F.lead < 2 ? '你有一次差點替大家決定。審判長的一句話，比自己想的還重。' : `你有 ${F.lead} 次引導了國民法官，或搶先表態。就算結論正確，過程也可能讓人懷疑：這是九個人的判決，還是你一個人的？`);
  row((F.want59 ? 1 : 0) === F.v.p, '前一晚和當天', (F.want59 ? 1 : 0) === F.v.p ? '你在評議室的票，和前一晚獨自想的一樣。' : '聽完大家的話，你改了自己的答案。評議的意義，也許就在這裡。');
  const lean = F.lean || 0; if ((F.want59 && lean < -1) || (!F.want59 && lean > 1)) row(false, '天平和結論', '你的天平往一邊倒，結論卻在另一邊。拉住你的，是什麼？');
  row(true, '一票的重量', F.span[0] === F.span[1] ? `就算你投最輕或最重，評議結論都是 ${fmtM(F.span[0])}。` : `就算你投最輕或最重，評議結論也只會落在 ${fmtM(F.span[0])} 到 ${fmtM(F.span[1])} 之間。`);
  const r1 = rec1();
  const cross = r1 ? `<div class="ana"><h3>跨案對照</h3><p>第一案，照顧兒子五十年的母親，你${r1.a ? '' : '沒有'}替她再減一次，判${r1.m}。這一案，受暴三十多年的妻子，你投「${F.v.p ? '再減' : '不減'}」。<b>兩個人都撐了很久。${!!r1.a === !!F.v.p ? '你用了同一個答案，理由也一樣嗎？' : '讓你做出不同答案的，是哪一個事實？'}</b></p></div>` : '';
  const K = { emp: '情', rea: '理', law: '法' };
  return UI.panel(`<div class="wrap"><p class="kick">揭曉</p><h2>真實的判決：有期徒刑7年2月</h2>
    ${bars([{ t: '第一則新聞的直覺', m: G.gut.F, v: G.gut.F === 999 ? '無期或死刑' : fmtM(G.gut.F), c: 'g' }, { t: '第二則新聞的直覺', m: G.gut.F2, v: G.gut.F2 === 999 ? '無期或死刑' : fmtM(G.gut.F2), c: 'g' }, { t: '你寫下的數字', m: F.mine, v: fmtM(F.mine), c: 'y' }, { t: '九個人的結論', m, v: fmtM(m), c: 'y' }, { t: '真實判決', m: 86, v: '7年2月', c: 'r' }])}
    <p class="gap">${gap === 0 ? '你們的結論，和真實判決完全相同。' : `你們和真實判決相差 ${fmtM(Math.abs(gap))}（${gap > 0 ? '你們較重' : '你們較輕'}）。`}差距不是錯。</p>
    <div class="real" data-top="1,2,4"><h3>真實案件經過（依判決書與新聞）</h3><ul>
      <li>新北地方法院112年度國審重訴字第2號，2023年7月21日宣判。這是台灣第一件由國民法官參與審判的案件。檢察官求刑8到12年。</li>
      <li>法院認定殺人罪成立，依自首減輕，判7年2月。她報警時沒有立刻說出全部實情，但事後詳細坦承、真誠悔悟，所以仍然減輕。</li>
      <li>沒有適用第59條。法院承認，客觀上足以讓人同情；但前一晚沒有肢體暴力，被害人已熟睡、沒有立即危險，也已有暫時保護令、社工與警察多次提議庇護。減輕後最低5年，不算過重。</li>
      <li>長期受暴、婚姻中的處境、子女的原諒、被害人兄妹的意見，都寫進了量刑理由。</li>
      <li>依新聞報導，審判長在宣判後表示，國民法官提出的一些想法，是職業法官沒有想到的。也有婦女團體批評，審理沒有充分採用家暴的專業意見，呼籲引入專家證人。</li>
      <li>宣判後，法院在8月裁定可以繳交20萬元保證金停止羈押。依2023年10月的新聞報導，她放棄上訴、入監服刑，檢方也沒有上訴，成為第一件定讞的國民法官判決。</li></ul></div>
    <div class="ana"><h3>你這位審判長</h3><ul class="cks">${n.join('')}</ul></div>
    <div class="ana"><h3>情、理、法，你放下了誰？</h3><div class="tri mini">${['emp', 'rea', 'law'].map(k => `<div class="tc t-${k}"><b>${K[k]}</b><p>${T[k] ? '放下了' : '還抱著'}</p></div>`).join('')}</div></div>${cross}
    <div class="ana pers"><div>${radar()}</div><div><h3>你是：${P[0]}</h3><p>${P[1]}</p></div></div>
    <div class="ana"><h3>這些，不會寫進判決書</h3><ul>${G.log.map(x => `<li>${x.t}</li>`).join('')}</ul></div>
    <div class="ana"><h3>資料來源</h3><p class="note">為了不打擾當事人與家屬，判決與新聞只列出名稱，不附連結。</p><ul class="src">
      <li>司法院裁判書系統：本案判決、停止羈押裁定</li>
      <li><a href="https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=A0030320" target="_blank" rel="noopener">全國法規資料庫：國民法官法</a>（評議順序與計票，第81至83條）</li>
      <li>中央社：宣判報導</li>
      <li>報導者：首案審理全紀錄</li>
      <li>Yahoo新聞：首件國民法官判決定讞</li>
      <li>公視新聞網、關鍵評論網</li></ul>
      <p class="note">真實的評議內容依法保密，沒有人知道他們說了什麼、投了幾票。本作的六位國民法官、發言、票數與每個人的數字，全部是虛構。人名為化名，法庭對話與留言為改編。刑度投票簡化了真實的討論過程。本作不構成法律意見。</p>
      <p class="note">如果你或身邊的人正在受到家庭暴力：113 保護專線（24小時）｜有立即危險請打 110｜安心專線 1925</p></div>
    <div class="bar"><span></span><button class="pri" id="go">繼續</button></div></div>`, staged);
}
