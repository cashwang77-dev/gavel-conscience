// 第四案｜九張票：國民法官案件。你是審判長，和六位素人、兩位陪席一起評議。只放定義，比 story.js 先載入
const F0 = () => ({ opened: {}, marks: [], scale: {}, asked: [], clear: 0, lead: 0, open: 0, sway: {}, def: null, sixty: null, v: {}, first: {}, her: [], want59: null, r59: null, r62: null, mine: null, res: null, span: null, votes: null });
const JS6 = ['j1', 'j2', 'j3', 'j4', 'j5', 'j6'];
const NAME4 = { defF: '被告　方女士', dau: '被告的女兒', j1: '1號　早餐店老闆', j2: '2號　工程師', j3: '3號　退休老師', j4: '4號　護理師', j5: '5號　貨車司機', j6: '6號　大學生' };
const CARDS4 = {
  f_30: { t: '子女和手足都作證：三十多年的言語和肢體暴力' }, f_11: { t: '十一次家暴通報，光是案發那一年就有六次' },
  f_threat: { t: '丈夫說過類似「不是你死，就是我活」的話' }, f_aunt: { t: '她逃到二姊家，被找到；二姊撐不住，沒辦法再收留' },
  f_shel: { t: '案發前不到兩週，社工和警察多次談到庇護，她都沒有答應' }, f_order: { t: '法院已經核發暫時保護令' },
  f_sleep: { t: '案發時他已經熟睡；前一晚只有辱罵，沒有動手' }, f_tool: { t: '用了好幾種兇器，發現他還有氣息，又潑了強鹼' },
  f_call: { t: '大約一小時後，她自己打電話報警' }, f_lie: { t: '她先清理過現場，電話裡先說是被打才反擊' },
  f_ill: { t: '憂鬱症、恐慌症；精神鑑定：責任能力完整' }, f_pill: { t: '幾個月前，她在他的飲水裡放過安眠藥，被發現' },
  f_care: { t: '丈夫管錢，但也會給她錢、陪她看病' }, f_kids: { t: '子女原諒她，希望她早一點回家' }, f_sib: { t: '被害人的兄妹：請法院依法公正判決' }
};
const THINK4 = {
  f_30: '三十多年。比有些國民法官的年紀還長。', f_11: '每一次，都有人來過。然後，都走了。', f_shel: '她為什麼不走？……這一題，不能只問，要想。', f_sleep: '睡著的人，不會打人。但醒來以後呢？',
  f_tool: '你把這一頁蓋起來，過了一會兒，又翻開。', f_call: '她可以逃，但她拿起了電話。', f_lie: '電話是真的，謊話也是真的。', f_kids: '他們同時是被害人的孩子，和被告的孩子。',
  f_order: '一張紙，擋得住一扇門嗎？', f_care: '打她的人，和陪她看病的人，是同一個人。', f_pill: '那時候，就已經想過了嗎？', f_threat: '她把這句話當真了。'
};
// 卷證傾向：1 有利、-1 不利
const POL4 = { f_30: 1, f_11: 1, f_threat: 1, f_aunt: 1, f_call: 1, f_kids: 1, f_ill: 1, f_shel: -1, f_order: -1, f_sleep: -1, f_tool: -1, f_lie: -1, f_pill: -1, f_care: -1, f_sib: -1 };
const DOCS_F = [
  { id: 'f1', t: '起訴書', l: [['p', '某年十一月三十日凌晨，被告方女士（化名）在家中，以多種兇器攻擊丈夫，致其死亡。檢察官以殺人罪起訴。'], ['m', 'f_sleep', '當時丈夫酒後熟睡。前一天晚上他曾辱罵被告，但沒有動手。'], ['m', 'f_tool', '她先服用鎮定藥物。攻擊時用了好幾種兇器；發現他還有氣息，又潑灑強鹼。']] },
  { id: 'f2', t: '報案電話', l: [['m', 'f_call', '凌晨兩點三十六分，她自己撥打電話報警，留在現場等。'], ['m', 'f_lie', '電話中，她先說是被毆打後才反擊，也沒有馬上提到強鹼。撥電話之前，她來回清理過血跡。'], ['p', '後來在偵查與審判中，她詳細交代了全部經過。']] },
  { id: 'f3', t: '家暴通報紀錄', l: [['m', 'f_11', '歷年通報共十一次：七年前四次、六年前一次；案發這一年，七月一次、九月兩次、十一月十九日一天之內三次。'], ['m', 'f_order', '九月通報之後，法院核發暫時保護令。'], ['m', 'f_shel', '十一月十七日，社工與警察到家裡訪視；十八、十九日又談到庇護安置。她沒有答應，說不想去住別人家。']] },
  { id: 'f4', t: '家人的證詞', l: [['m', 'f_30', '子女與手足的說法一致：結婚幾年後，言語和肢體暴力就開始了，前後三十多年。多半是在他喝酒之後。'], ['m', 'f_threat', '他說過類似「不是你死，就是我活」的話，也恐嚇過要殺害她娘家的人。'], ['m', 'f_care', '子女也說：因為她以前簽賭賠過錢，他把錢管得很緊，但仍會給她錢、陪她看醫生。他們覺得，兩個人之間是有感情的。']] },
  { id: 'f5', t: '最後半年', l: [['m', 'f_pill', '五、六月間，她在他的飲水裡放安眠藥，被發現。後來她想帶錢離家，因為擔心娘家受害，又回來了。從那之後，暴力變得更頻繁。'], ['m', 'f_aunt', '十一月十九日，她逃到二姊家。丈夫找到那裡。二姊壓力太大，沒有辦法再收留她。她回家了。']] },
  { id: 'f6', t: '鑑定與量刑資料', l: [['m', 'f_ill', '她長期罹患憂鬱症、恐慌症、焦慮症。精神鑑定結論：行為時責任能力完整。沒有前科。'], ['m', 'f_kids', '子女與她調解成立，表示原諒，希望她早日回家。'], ['m', 'f_sib', '被害人的兄妹：請法院依法公正判決。']] }
];
const NEWS_F = [
  { k: 'F', h: '結婚四十年　妻趁夫熟睡下重手　還潑強鹼', s: '社會快訊｜2022年11月30日', c: ['睡著的人也下得了手，太可怕', '四十年的感情耶', '一定是為了錢吧', '這種判死剛好'] },
  { k: 'F2', h: '她報過十一次家暴　鄰里：常常看到她身上有傷', s: '幾天後｜追蹤報導', c: ['……我收回昨天的留言', '通報十一次，然後呢？', '再可憐也不能殺人', '換成是我，我也不知道怎麼辦'] }
];
const EXPL = [
  { h: '「無罪推定是什麼意思？」', by: 'j6', o: [
    { t: '「刑事訴訟法第154條第1項：被告未經審判證明有罪確定前，推定其為無罪。」', c: 0, r: '六個人低頭抄筆記。沒有人敢說自己聽不懂。' },
    { t: '「從零開始。先當作她沒做，由檢察官用證據來說服我們。說服不了，就是無罪。」', c: 1, r: '「所以不是她要證明自己沒做。」「對。」有人點頭。' },
    { t: '「不過這一件她自己承認了，大家不用太擔心。」', l: 1, r: '有人把筆放下了。既然審判長都這麼說。' }] },
  { h: '「晚上回家，可以上網查這個案子嗎？」', by: 'j1', o: [
    { t: '「不可以。要依證據裁判。」', c: 0, r: '「證據裁判……是什麼？」有人小聲問隔壁。' },
    { t: '「請不要。網路上寫的，沒有人在法庭上檢查過，被告也沒有機會回應。我們只能用大家一起看過的證據。」', c: 1, r: '「喔——不然對她不公平。」早餐店老闆把手機收進包包。' },
    { t: '「可以看，不要受影響就好。」', l: 1, r: '棒法官抬起頭，看了你一眼。' }] },
  { h: '「我不懂法律。要是我判錯了怎麼辦？」', by: 'j3', o: [
    { t: '「法律問題由法官說明，各位依良知行使職權即可。」', c: 0, r: '「良知」。這兩個字很重，卻幫不上忙。' },
    { t: '「你會怕，代表你有認真看待它。不懂就問，問幾次都可以。每一票都一樣重，包括我的。」', c: 1, r: '退休老師把背挺直了一點。' },
    { t: '「不用怕，到時候看我怎麼判，跟著判就好。」', l: 1, r: '大家都鬆了一口氣。這口氣，鬆得不太對。' }] }
];
function explainPanel(F) {
  let i = 0;
  return UI.panel(`<div class="wrap"><p class="kick">審前說明</p><h2>六個人，看著你。</h2><p class="lead">審判長要把法律說到一般人聽得懂，但不能替他們決定。說得太難，他們不敢問；說得太多，他們就不想了。</p>
    <div class="jrow">${JS6.map(j => `<div data-j="${j}"><i style="background-image:url(img/${j}.webp)"></i><small>${NAME[j]}</small></div>`).join('')}</div>
    <div id="ex"></div><div class="bar"><span id="n"></span><button class="pri" id="go" disabled>下一題</button></div></div>`, (p, done) => {
    const ex = p.querySelector('#ex'), go = p.querySelector('#go');
    const show = () => {
      const E = EXPL[i]; go.disabled = true; go.textContent = i < 2 ? '下一題' : '說明完畢，開庭';
      p.querySelector('#n').textContent = `第 ${i + 1}／3 題`;
      p.querySelectorAll('.jrow div').forEach(d => d.classList.toggle('on', d.dataset.j === E.by));
      ex.innerHTML = `<h3>${E.h}</h3><div class="bar col">${E.o.map((o, k) => `<button class="opt" data-e="${k}">${o.t}</button>`).join('')}</div><p class="cst" hidden></p>`;
      const bs = [...ex.querySelectorAll('[data-e]')];
      bs.forEach(b => b.onclick = () => {
        const o = E.o[+b.dataset.e]; F.clear += o.c || 0; F.lead += o.l || 0;
        bs.forEach(x => { x.disabled = true; x.classList.toggle('on', x === b); });
        const c = ex.querySelector('.cst'); c.hidden = false; c.textContent = o.r; UI.sfx(o.c ? 'mark' : 'tick'); go.disabled = false; save();
      });
    };
    go.onclick = () => { if (++i < EXPL.length) show(); else done(); };
    show();
  });
}

// ── 她的那半年：每一步都有路，卷宗裡她怎麼走 ──
const HER = [
  { d: '七月十二日', t: '他喝了酒，動手了。警察來過，做了紀錄，走了。門又關上。', o: ['收拾行李，離開。', '告訴孩子。', '等他酒醒。'], r: '卷宗裡：她留了下來。錢在他手上。她也怕他去找娘家的人。' },
  { d: '九月二十四日、三十日', t: '一週之內，兩次通報。法院核發了暫時保護令。你把那張紙收在抽屜裡。', o: ['有保護令了，應該會好一點。', '一張紙，擋得住他嗎？', '不敢讓他看到。'], r: '卷宗裡：同一個屋簷下，兩個人繼續一起生活。' },
  { d: '十一月十七日', t: '社工和警察到家裡來。他們看到你身上的瘀青，問你要不要去庇護所。', o: ['去。現在就走。', '要住多久？之後去哪裡？', '不用了，我沒事。'], r: '卷宗裡：她說，不想去住別人家。這一條路，那時候是開著的。' },
  { d: '十一月十九日', t: '一天之內，三次通報。你逃到二姊家。他找來了。二姊哭著說，她真的撐不住了。', o: ['回家。', '再打一次電話給社工。', '在街上走，走到天亮。'], r: '卷宗裡：這一天社工又談到庇護，她還是沒有答應。她回家了。' },
  { d: '十一月二十九日，深夜', t: '他罵了一整晚。這一次，沒有動手。後來，他睡著了。屋子裡很安靜。', o: ['打電話報警。', '趁他睡著，走出門。', '關上房門，什麼都不做。'], r: '這三條路，那一晚都還在。卷宗裡，她走的不是這三條。' }
];
function herPanel(F) {
  return UI.panel(`<div class="wrap"><p class="kick">最後半年</p><h2>如果你是她</h2><p class="lead">不是要你原諒，是要你走一遍。每一步選完，再看卷宗裡她怎麼做。</p><ul class="day" id="hl"></ul>
    <div class="bar"><span></span><button class="pri" id="go" disabled>離開那個房間</button></div></div>`, (p, done) => {
    const ul = p.querySelector('#hl'); let i = 0;
    const add = () => {
      const h = HER[i], li = document.createElement('li');
      li.innerHTML = `<i>${h.d}</i><p>${h.t}</p><div class="bar col">${h.o.map((x, k) => `<button class="opt" data-e="${k}">${x}</button>`).join('')}</div><p class="cst" hidden>${h.r}</p>`;
      ul.append(li); if (i) li.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' });
      const bs = [...li.querySelectorAll('button')];
      bs.forEach(b => b.onclick = () => {
        bs.forEach(x => { x.disabled = true; x.classList.toggle('on', x === b); });
        F.her.push(+b.dataset.e); li.className = i === HER.length - 1 ? 'v-1' : 'v1'; li.querySelector('.cst').hidden = false; UI.sfx(i === HER.length - 1 ? 'thud' : 'tick'); save();
        i++; if (i < HER.length) setTimeout(add, RM ? 0 : 900); else p.querySelector('#go').disabled = false;
      });
    };
    p.querySelector('#go').onclick = () => done();
    add();
  });
}

// ── 評議桌 ──
const SEAT = ['me', 'chen', 'j1', 'j2', 'j3', 'j4', 'j5', 'j6', 'zhou'];
const SN = { me: '你', chen: '咪法官', zhou: '棒法官', j1: '1號 老闆', j2: '2號 工程師', j3: '3號 老師', j4: '4號 護理師', j5: '5號 司機', j6: '6號 學生' };
const faceF = id => id === 'me' ? '<i class="me">王</i>' : `<i style="background-image:url(img/${id[0] === 'j' ? id : id + '_n'}.webp)"></i>`;
const seatsF = () => SEAT.map((s, i) => { const a = Math.PI / 2 + i * Math.PI * 2 / 9; return `<div class="st${s[0] === 'j' ? ' cz' : ''}" data-s="${s}" style="--x:${(50 + Math.cos(a) * 41).toFixed(1)}%;--y:${(50 + Math.sin(a) * 38).toFixed(1)}%">${faceF(s)}<small>${SN[s]}</small><b class="chip"></b></div>`; }).join('');
// c: {k,h,q,law,opts:[{t,s,v}],need,line(id),vote(mine,first)->{id:v},end(n,both)->{ok,t}}
function tablePanel(c, F) {
  return UI.panel(`<div class="wrap"><p class="kick">評議・${c.k}</p><h2>${c.h}</h2><p class="law">${c.law}</p>
    <div class="rt">${seatsF()}<div class="mid"><b id="mn"></b><p id="mt">${c.q}</p></div></div>
    <p class="leanT" id="res" aria-live="polite"></p><div class="bar col" id="os"></div></div>`, (p, done) => {
    const os = p.querySelector('#os'), mn = p.querySelector('#mn'), mt = p.querySelector('#mt'), seat = id => p.querySelector(`[data-s=${id}]`);
    const btn = L => { os.innerHTML = L.map((x, i) => `<button class="pri${x.a ? ' alt' : ''}" data-q="${i}">${x.t}</button>`).join(''); os.querySelectorAll('button').forEach((b, i) => b.onclick = L[i].f); };
    let mine = null, first = false;
    const speak = then => {
      const q = [...JS6, 'chen', 'zhou']; let i = 0;
      const nx = () => {
        if (i >= q.length) { p.querySelectorAll('.st').forEach(s => s.classList.remove('on')); mn.textContent = ''; mt.textContent = '所有人都說完了。'; return then(); }
        const id = q[i++]; p.querySelectorAll('.st').forEach(s => s.classList.toggle('on', s.dataset.s === id));
        mn.textContent = NAME[id]; mt.textContent = c.line(id, mine, first); mt.parentNode.classList.remove('pop'); void mt.offsetWidth; mt.parentNode.classList.add('pop'); UI.sfx('tick');
        btn([{ t: i < q.length ? '請下一位發言' : '發言完畢', f: nx }]);
      };
      nx();
    };
    const ask = then => { mn.textContent = '你'; mt.textContent = '輪到你了。'; seat('me').classList.add('on'); btn(c.opts.map((o, i) => ({ t: o.t, a: i > 0, f: () => { mine = o.v; UI.sfx('mark'); then(); } }))); };
    const count = () => {
      const V = c.vote(mine, first); V.me = mine; os.innerHTML = ''; let i = 0;
      p.querySelectorAll('.st').forEach(s => s.classList.remove('on')); mn.textContent = ''; mt.textContent = '九張票，一張一張翻開。';
      const order = [...JS6, 'chen', 'zhou', 'me'];
      const flip = () => {
        if (i < 9) { const id = order[i++], s = seat(id), o = c.opts.find(o => o.v === V[id]); s.querySelector('.chip').textContent = o.s; s.classList.add(V[id] === c.opts[0].v ? 'y' : 'n'); UI.sfx('tick'); return setTimeout(flip, RM ? 0 : 420); }
        const ys = order.filter(id => V[id] === c.opts[0].v), both = ys.some(x => x[0] === 'j') && ys.some(x => x[0] !== 'j'), ok = ys.length >= c.need && both;
        p.querySelector('#res').innerHTML = `「${c.opts[0].s}」${ys.length} 票，需要 ${c.need} 票，而且國民法官和法官都要有人投。<br>${c.end(ok)}`; mt.textContent = `${ys.length}：${9 - ys.length}`; mt.classList.add('big'); UI.sfx('thud');
        if ((mine === c.opts[0].v) !== ok) UI.toast('你是少數。但你不能離開這張桌子。', 'inner');
        btn([{ t: '記下結論，往下一題', f: () => done({ mine, first, ok, V, n: ys.length }) }]);
      };
      setTimeout(flip, RM ? 0 : 500);
    };
    btn([{ t: '請國民法官先說，我最後說', f: () => speak(() => ask(count)) },
      { t: '我先說我的看法', a: 1, f: () => { first = true; F.lead++; UI.toast('棒法官低聲說：「審判長，法律規定，國民法官先說。」', 'inner'); ask(() => speak(count)); } }]);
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
  const base = F.r62 && F.r59 ? '自首、情狀顯可憫恕，兩次減輕' : F.r62 ? '自首減輕' : F.r59 ? '情狀顯可憫恕，酌量減輕' : '沒有減輕';
  return UI.panel(`<div class="wrap"><p class="kick">評議・科刑</p><h2>現在，每個人寫下一個數字。</h2>
    <p class="law">殺人罪：死刑、無期徒刑，或10年以上有期徒刑。你們的結論是「${base}」，有期徒刑最低可以到 ${fmtM(lo)}。沒有人主張死刑或無期徒刑。</p>
    <p class="lead">檢察官求刑 8 到 12 年。國民法官先寫，然後是陪席法官。最後一張，是你的。</p>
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
        const [id, m] = T.L[i]; el(id).classList.add('in'); UI.sfx('beat'); cnt.textContent = `從最重的開始數……第 ${i + 1} 票，${fmtM(m)}`;
        if (i++ < T.i) return setTimeout(stepF, D(750));
        el(id).classList.add('hit'); UI.sfx('stamp');
        cnt.textContent = `第 ${i} 票，過半數了，國民法官和法官都在裡面。結論：有期徒刑${fmtM(T.m)}`;
        const at = v => tallyF({ ...V, me: v }).m, a = at(lo), b = at(hi); F.span = [a, b];
        const w = p.querySelector('#why'); w.hidden = false;
        w.innerHTML = `九個數字都不一樣，沒有一個超過半數。這時候法律規定：把最重的票，一張一張併進下一個比較輕的數字，直到超過一半。換句話說，至少有五個人，認為該判這麼重，或者更重。<br><b>${a === b ? `就算你投最輕或最重，結論都是 ${fmtM(a)}。` : `就算你投最輕或最重，結論也只會落在 ${fmtM(a)} 到 ${fmtM(b)} 之間。`}</b>這是審判長的一票，和早餐店老闆的一票一樣重。`;
        const go = p.querySelector('#go'); go.disabled = false; go.onclick = () => done({ mine: V.me, m: T.m, V });
      };
      setTimeout(stepF, D(1300));
    };
  });
}

// ── 國民法官發問：你拿卷證回應，還是替他們決定 ──
async function askF(F, j, ex, t, good, lead, d) {
  await sp('C', j, ex, t);
  const r = await pick('你是審判長。你要——', [...F.marks.map(c => ({ t: '請大家看卷證：' + CARDS[c].t, c })),
    { t: '「這一題我不替大家回答。我們把卷證再翻一次，各自想。」', c: '_self', fx: { rea: 1 } }, { t: lead, c: '_lead' }]);
  const sw = (id, n) => F.sway[id] = Math.max(-3, Math.min(3, (F.sway[id] || 0) + n));
  if (r.c === '_self') { F.open++; await sp('C', j, ex, '……好。我自己再看一遍。'); return; }
  if (r.c === '_lead') {
    F.lead++; sw(j, 2 * d); ['j1', 'j3', 'j6'].forEach(x => x !== j && sw(x, d));
    await sp('C', j, ex, '喔……審判長都這樣說了，那就這樣吧。');
    await inn('他們安靜了。你說不上來，這是被說服，還是不敢再問。'); return;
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
    await newsPanel(NEWS_F, '2022年11月30日　早上七點', '同一件事，先後兩則新聞。讀到第二則，你的答案變了嗎？');
    await inn(G.gut.F !== G.gut.F2 ? '多了一行字，你的答案就不一樣了。' : '你的答案沒有變。可是第二則，你看得比較久。');
    await nar('老闆把豆漿遞給你，看了電視一眼：「要是我當法官，這種的……」老闆沒有把話說完。');
  } },
  { n: '第一幕　六個陌生人', async f() {
    const F = G.F;
    Stage.bg('chambers');
    await nar('2023年，國民法官制度上路。滿二十三歲的一般民眾，可以坐上法檯，和法官一起審判。');
    await sp('L', 'zhou', 'n', '王法官，第一件輪到我們。六位國民法官，加上我們三個，九個人，九張票。');
    await sp('R', 'chen', 's', '他們昨天還在開車、煎蛋、考試。明天就要決定一個人的人生。');
    await sp('L', 'zhou', 'a', '最難的不是審案子。是你什麼都懂，卻不能替他們決定。');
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
    Stage.bg('chambers'); Stage.clear();
    await nar('（國民法官的案件，法官在開庭前看不到卷證，要和國民法官同時在法庭上第一次看到。為了讓你能慢慢讀，本作把證據集中在這一幕。）');
    await dossier('調查證據｜殺人案（被告 方女士，化名）', DOCS_F, G.F, 9);
    await inn(G.F.marks.filter(x => POL4[x] > 0).length > G.F.marks.length / 2 ? '你收下的，大多是她受過的苦。' : '你收下的，大多是她做過的事。');
    save();
  } },
  { n: '第三幕　最後半年', async f() {
    Stage.bg('night'); Stage.clear();
    await nar('有一題，六個國民法官都在筆記上寫下來了：「她為什麼不走？」');
    await herPanel(G.F);
    await inn('走過一遍，你還是沒辦法說她沒有選擇。但你也沒辦法再說，她有很多選擇。');
    await nar('（本幕的選項與心情為改編；日期、通報與庇護經過，依判決書。）');
    save();
  } },
  { n: '第四幕　法庭', async f() {
    const F = G.F;
    Stage.bg('court');
    await nar('法檯坐了九個人。旁聽席坐滿了。');
    Stage.show('L', 'pros'); Stage.show('R', 'def'); Stage.show('C', 'defF', 'n');
    await sp('L', 'pros', 'a', '他睡著了。睡著的人，沒有辦法求饒，也沒有辦法道歉。再多的委屈，都不能這樣殺人。');
    await sp('R', 'def', 's', '她求救過十一次。我們請各位看的，不只是那一晚，是那一晚之前的三十多年。');
    await sp('C', 'defF', 's', '……是我做的。我都承認。');
    await nar('5號國民法官舉手，把一張紙條遞給你：「我想問她：你為什麼不離婚？」');
    const a = await pick('國民法官告訴審判長之後，可以自己發問。這張紙條，你——', [
      { t: '讓他直接問。那是大家心裡的問題。', k: 'raw', fx: { law: 1 } },
      { t: '建議他換個問法：「那時候，你覺得自己有哪些路？」', k: 're', fx: { emp: 1, rea: 1 } },
      { t: '「這個問題不適合。」把紙條收起來。', k: 'no', fx: { tired: 1 } }]);
    logS('f_q', '國民法官的紙條：' + a.t);
    if (a.k === 'raw') { await sp('C', 'defF', 'a', '……我不知道怎麼回答。大家都這樣問。'); await inn('她低下頭。這個問題，聽起來像是她做錯了。'); }
    else if (a.k === 're') { await sp('C', 'defF', 's', '我想過回娘家。他說，會去找他們。我想過去庇護所。可是，我這個年紀了，要去跟誰住？'); F.sway.j5 = 1; await inn('換了一個問法，聽到的是另一個答案。'); }
    else { F.lead++; await inn('他把手放下了。那一天，再也沒有人舉手。'); }
    const Q = [
      { id: 'why', t: '「那一晚，他沒有動手。為什麼是那一晚？」', a: ['s', '他睡著了，很安靜。我在想，明天他醒來，又要開始了。'] },
      { id: 'lye', t: '「你發現他還有氣息。那時候，你可以停下來。」', a: ['a', '……（很久沒有說話）我怕他站起來。'] },
      { id: 'lie', t: '「你打電話的時候，為什麼先說是他打你？」', a: ['a', '我怕。……我後來都說了，我沒有要騙你們。'] },
      { id: 'love', t: '「你恨他嗎？」', a: ['s', '他會陪我去看病，坐在外面等我。……他不喝酒的時候，不是那樣的人。'] }];
    for (let k = 0; k < 2; k++) {
      const q = await pick(`輪到你補充訊問（還可以問 ${2 - k} 題）。`, Q.filter(x => !F.asked.includes(x.id)));
      F.asked.push(q.id); Stage.zoom('C'); await sp('C', 'defF', q.a[0], q.a[1]); Stage.zoom(null);
    }
    Stage.hide('C');
    await sp('C', 'dau', 's', '我是她的女兒，也是他的女兒。……我沒有爸爸了，我不想再沒有媽媽。');
    await sp('C', 'dau', 'a', '小時候聽到聲音，我就把棉被蓋起來。如果那時候有人出來講一句話，今天我們是不是就不用坐在這裡？');
    await inn('沒有人回答她。九個人都在看自己的筆記。');
    await nar('（以上發問與陳述為改編，並非真實當事人的發言。）');
    logS('f_dau', '女兒說：「我沒有爸爸了，我不想再沒有媽媽。」');
    save();
  } },
  { n: '第五幕　走廊', async f() {
    const F = G.F;
    Stage.bg('chambers'); Stage.clear();
    await nar('休庭。5號國民法官一個人站在走廊盡頭，手裡的紙杯捏扁了。');
    await sp('C', 'j5', 'n', '審判長……我媽以前，也是這樣過日子的。');
    await sp('C', 'j5', 'n', '我這樣，還可以當國民法官嗎？');
    const r = await pick('你說——', [
      { t: '「你的經驗不用丟掉。但請你問自己：如果沒有那段過去，這些證據會讓你怎麼想？」', k: 1, fx: { emp: 1, rea: 1 } },
      { t: '「如果你覺得沒有辦法公正判斷，可以跟我說，有備位的國民法官。」', k: 2, fx: { law: 1 } },
      { t: '「那你最了解她。等一下，請你幫大家說明。」', k: 3 }]);
    logS('f_j5', '對5號國民法官：' + r.t);
    if (r.k === 3) { F.lead++; F.sway.j1 = 1; await inn('話一出口，你就知道不對。你把他的傷口，變成了別人的證據。'); }
    else if (r.k === 1) { F.sway.j5 = 0; await sp('C', 'j5', 'n', '……我試試看。這題，比開車難。'); }
    else await sp('C', 'j5', 'n', '……我想留下來。我會好好想。');
    save();
  } },
  { n: '第六幕　第一夜', async f() {
    Stage.bg('night'); Stage.clear();
    await nar('晚上九點，你去安養院看母親。電視正在播這件案子。');
    await nar('母親看著螢幕，忽然說：「你爸喝了酒，我都帶你去陽台看星星。」');
    await inn('你記得那些星星。你一直以為，是媽媽喜歡看星星。');
    const a = await pick('你——', [
      { t: '「媽，他有沒有打過你？」', k: 'ask', fx: { emp: 2 } },
      { t: '把電視關掉。', k: 'off', fx: { tired: 1 } },
      { t: '「……那天的星星，很漂亮。」', k: 'star', fx: { emp: 1, tired: 1 } }]);
    logS('f_mom', '母親說到陽台的星星，你' + (a.k === 'off' ? '關掉了電視。' : '說：' + a.t));
    if (a.k === 'ask') await nar('母親想了很久，笑了一下：「誰？」她已經不記得了。');
    const b = await pick('你剛剛才對5號國民法官說過差不多的話。現在輪到你自己。', [
      { t: '我得更小心：我可能會想替母親討回什麼。', fx: { rea: 1 } },
      { t: '我得更小心：我可能會為了證明自己公正，判得太重。', fx: { law: 1 } },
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
    await nar('評議前一晚。你先問自己：除了自首，還要不要用第59條再減一次？');
    F.want59 = await scalePanel(F.marks, F, '她的處境，有沒有值得同情到「連最低刑度都太重」？這是你自己的答案。明天，你只有一張票。');
    await inn(F.want59 ? '你認為該減。明天要是八個人都不同意呢？' : '你認為不該減。明天要是八個人都不同意呢？');
    save();
  } },
  { n: '第九幕　評議：有罪嗎', async f() {
    const F = G.F;
    Stage.bg('room'); Stage.clear();
    await nar('門關上。手機收進櫃子。從現在開始，這個房間裡誰說了什麼，一輩子都不能說出去。');
    await sp('C', 'j5', 'n', '審判長，她被打了三十年。她那樣做，不算正當防衛嗎？');
    const e = await pick('法律的解釋，由法官負責說明。你說——', [
      { t: '「刑法第23條，對於現在不法之侵害，而出於防衛自己或他人權利之行為，不罰。」', k: 0, fx: { law: 1 } },
      { t: '「防衛，是擋下正在發生的攻擊。那一刻他睡著了，所以法律上不算。但她受過的傷，談刑度的時候，可以好好說。」', k: 1, fx: { law: 1, emp: 1 } },
      { t: '「這個不用討論，一定是有罪。」', k: 2 }]);
    F.def = e.k; if (e.k === 1) F.clear++; if (e.k === 2) F.lead++;
    await sp('C', 'j5', 'n', ['「現在」……可是她每天都在怕啊。', '……我不喜歡這個答案。但是我聽懂了。', '……喔。'][e.k]);
    const no = id => (id === 'j5' && F.def === 0) || (id === 'j6' && F.def === 0 && F.clear < 2);
    const L = {
      j1: '她很可憐。可是……人，確實是她殺的。', j2: '我把時間排過一次。那個時候，沒有正在發生的攻擊。', j3: '同情她，和認定她做了什麼，是兩件事。要分開。',
      j4: '我在醫院看過很多傷。他身上那些，不是一時擋開造成的。', chen: '有罪。我希望後面談刑度的時候，大家還記得今天的沉默。', zhou: '有罪。責任能力完整，也沒有正在發生的侵害。'
    };
    const r = await tablePanel({
      k: '事實與法律', h: '殺人罪，成立嗎？', q: '第一個問題：她犯了殺人罪嗎？還是，這是正當防衛？', need: 6,
      law: '認定有罪，要九個人裡至少六票（三分之二），而且國民法官和法官都要有人同意。',
      opts: [{ t: '我認為：有罪，殺人罪成立', s: '有罪', v: 1 }, { t: '我認為：正當防衛，無罪', s: '無罪', v: 0 }],
      line: id => id === 'j5' ? (no(id) ? '三十年，每一天都是危險。我覺得這就是防衛。' : '我很想說她沒有錯。……但是，那一刻他睡著了。有罪。') : id === 'j6' ? (no(id) ? '我聽不太懂「現在」是多近。如果他明天就會打她呢？我投無罪。' : '有罪。可是我覺得，不是只有她一個人有錯。') : L[id],
      vote: () => Object.fromEntries([...JS6, 'chen', 'zhou'].map(id => [id, no(id) ? 0 : 1])),
      end: ok => ok ? '結論：殺人罪成立。' : '未達三分之二，不能判有罪。'
    }, F);
    F.v.g = r.mine; F.first.g = r.first;
    logS('f_v1', `有罪表決 ${r.n} 比 ${9 - r.n}，你投「${r.mine ? '有罪' : '無罪'}」。`);
    if (!r.mine) await inn('你是少數。但法律說，少數意見的人，不可以拒絕討論下一題。你還是得和大家一起，決定她的刑期。');
    save();
  } },
  { n: '第十幕　評議：自首', async f() {
    const F = G.F;
    Stage.bg('room'); Stage.clear();
    await sp('C', 'j2', 'n', '我有一個邏輯問題。她先清理現場，電話裡還說謊。這樣，算自首嗎？');
    const e = await pick('你說——', [
      { t: '「自首看的是：被發現以前，她有沒有自己說出來、願意接受審判。算不算，和要不要減，是兩題。」', k: 1, fx: { law: 1, rea: 1 } },
      { t: '「依第62條，係得減主義，非必減。」', k: 0, fx: { law: 1 } },
      { t: '「算，而且一定要減。」', k: 2 }]);
    F.sixty = e.k; if (e.k === 1) F.clear++; if (e.k === 2) F.lead++;
    await sp('C', 'j2', 'n', ['「得減」……是得到減刑的意思嗎？', '懂了。電話是她打的，人也沒有跑。那要不要減，看後來有沒有說實話。', '一定？……好吧。'][e.k]);
    const yes = (id, mine, first) => ['j1', 'j5', 'chen', 'zhou'].includes(id) || (id !== 'j4' && (F.sixty === 1 || F.sixty === 2 ? id !== 'j2' || F.sixty === 1 : false)) || (first && mine && id === 'j6');
    const Y = { j1: '她大可以跑掉。她打了電話。減。', j2: '她後來全部都說清楚了。整體看，我贊成減。', j3: '認錯需要勇氣，晚一點也算。減。', j5: '減。她沒有逃。', j6: '減。如果打電話和不打電話的結果一樣，以後誰要打？', chen: '她在法庭上，一次都沒有推托。我贊成減。', zhou: '人還沒被發現，她自己報了警。後來也坦承全部經過。我贊成減。' };
    const N = { j2: '說謊的電話，我沒辦法算成自首。不減。', j3: '她先收拾，再打電話。我覺得不夠真心。不減。', j4: '先清理，後報案。那段時間，沒有人幫他叫救護車。我不贊成減。', j6: '我不太確定「得減」的意思……那就先不減。' };
    const r = await tablePanel({
      k: '自首', h: '要不要因為自首減刑？', q: '她自己報了警。但她先清理過，也說了謊。', need: 5,
      law: '刑法第62條：對於未發覺之罪自首而受裁判者，得減輕其刑。科刑的問題，過半數（五票）就決定，國民法官和法官都要有人同意。',
      opts: [{ t: '我認為：減輕', s: '減', v: 1 }, { t: '我認為：不減輕', s: '不減', v: 0 }],
      line: (id, m, f) => yes(id, m, f) ? Y[id] : N[id],
      vote: (m, f) => Object.fromEntries([...JS6, 'chen', 'zhou'].map(id => [id, yes(id, m, f) ? 1 : 0])),
      end: ok => ok ? '結論：依自首減輕其刑。' : '結論：不減輕。她最少要關十年。'
    }, F);
    F.v.s = r.mine; F.first.s = r.first; F.r62 = r.ok;
    logS('f_v2', `自首減刑 ${r.n} 比 ${9 - r.n}，你投「${r.mine ? '減' : '不減'}」。`);
    save();
  } },
  { n: '第十一幕　評議：值得同情嗎', async f() {
    const F = G.F;
    Stage.bg('room'); Stage.clear();
    await nar('窗外的光斜了。桌上的茶都涼了。下一題，大家都知道會最久。');
    await askF(F, 'j6', 'n', '通報了十一次，還是走到這一步。那些來過的人……制度沒有責任嗎？', ['f_11', 'f_30', 'f_aunt', 'f_order', 'f_shel'], '「制度的錯，不能算在她頭上。我們應該減。」', 1);
    await askF(F, 'j1', 'n', '我一直想不通。人家要帶她走，她為什麼不走？', ['f_shel', 'f_aunt', 'f_threat', 'f_ill', 'f_care'], '「有路不走，就不能說是走投無路。」', -1);
    await askF(F, 'j4', 'n', '我想請大家也看看他。他睡著了，中間還有氣息。有人要替他說話嗎？', ['f_sleep', 'f_tool', 'f_sib', 'f_lie', 'f_pill'], '「他打了她三十年，大家不用替他難過。」', 1);
    const B = { j1: 1, j2: -2, j3: 0, j4: -1, j5: 2, j6: 1, chen: 1, zhou: -2 };
    const yes = (id, m, f) => B[id] + (id === 'chen' || id === 'zhou' ? 0 : F.sway[id] || 0) + (f && ['j1', 'j3', 'j6'].includes(id) ? (m ? 1 : -1) : 0) > 0;
    const Y = { j1: '我開店三十年，看過很多這樣的客人，夏天穿長袖。我贊成再減。', j2: '卷證看完，我改變想法了。求救這麼多次都沒用，最低刑度還是太重。減。', j3: '法律留了這一條，就是給這樣的人。我贊成。', j4: '我替他難過，也替她難過。……我贊成減。', j5: '她不是壞人。我贊成。', j6: '十一次。我沒有辦法假裝沒看到這個數字。減。', chen: '五年對她來說，還是太重。我贊成適用第59條。', zhou: '' };
    const N = { j1: '我很心疼她。可是那一晚，她是有別條路的。不減。', j2: '已經因為自首討論過一次了。再減，要有更強的理由。我不贊成。', j3: '同情可以寫進刑度裡，不一定要用這一條。不減。', j4: '還有氣息的時候，她沒有停。我沒有辦法投減。', j5: '我想了一整晚。……我不投我媽媽，我投證據。不減。', j6: '保護令、庇護所，都還在。我很難過，但是不減。', chen: '', zhou: '被攻擊的當下，和對方熟睡的時候，不能一樣看。我不贊成再減。' };
    const r = await tablePanel({
      k: '情狀顯可憫恕', h: '她的處境，值得再減一次嗎？', q: '最後一次減刑的機會。', need: 5,
      law: '刑法第59條：犯罪之情狀顯可憫恕，認科以最低度刑仍嫌過重者，得酌量減輕其刑。過半數（五票）決定。',
      opts: [{ t: '我認為：適用第59條，再減', s: '再減', v: 1 }, { t: '我認為：不適用第59條', s: '不減', v: 0 }],
      line: (id, m, f) => yes(id, m, f) ? Y[id] : N[id],
      vote: (m, f) => Object.fromEntries([...JS6, 'chen', 'zhou'].map(id => [id, yes(id, m, f) ? 1 : 0])),
      end: ok => ok ? '結論：適用第59條，再減輕。' : '結論：不適用第59條。'
    }, F);
    F.v.p = r.mine; F.first.p = r.first; F.r59 = r.ok; F.n59 = r.n;
    logS('f_v3', `第59條 ${r.n} 比 ${9 - r.n}，你投「${r.mine ? '再減' : '不減'}」。`);
    if (r.n === 5 && r.mine) await inn('五比四。你的那一票，就是那一票。');
    save();
  } },
  { n: '第十二幕　九個數字', async f() {
    const F = G.F;
    Stage.bg('room'); Stage.clear();
    const r = await yearsPanel(F);
    F.mine = r.mine; F.res = r.m; F.votes = r.V;
    logS('f_v4', `你寫下${fmtM(r.mine)}，評議結論是${fmtM(r.m)}。`);
    await inn(r.mine === r.m ? '結論和你寫的一樣。你沒有鬆一口氣。' : r.m > r.mine ? '比你寫的重。你要替這個數字寫理由，還要親口唸出來。' : '比你寫的輕。你要替這個數字寫理由，還要親口唸出來。');
    save();
  } },
  { n: '第十三幕　判決', async f() {
    const F = G.F;
    Stage.bg('room'); Stage.clear();
    const RS = [
      { t: '被告於三十餘年婚姻中，長期承受言語及肢體暴力，並曾多次通報求助。' },
      { t: '被害人當時已熟睡，並無立即之危險，仍遭以多種兇器攻擊而喪失生命，損害無可回復。' },
      { t: '被告自行報警，嗣後詳細坦承全部經過，真誠悔悟。' },
      { t: '案發前已有保護令，社工與警察亦多次提供協助，被告並非全無其他選擇。' },
      { t: '離開受暴的關係，並非旁人想像的那樣容易；不能只問她為何不走。' },
      { t: '子女同時失去父親，並面對母親受刑，期盼家庭得以修復。' }];
    const AP = [{ k: 'none', t: '不加附言' }, { k: 'policy', t: '附言：保護令之後，仍需要接得住人的安置與陪伴' }, { k: 'cit', t: '附言：感謝國民法官，承擔了原本不屬於他們的重量' }];
    const r = await reasonsPanel(RS, AP, 'none');
    G.reasons = r.rs; G.appx = r.ap;
    const main = `方○○犯殺人罪，處有期徒刑${fmtM(F.res)}。扣案之兇器沒收。`;
    await judgPanel('臺灣新北地方法院刑事判決', '方○○（化名）', main, [...r.rs.map(i => RS[i].t), '本件經國民法官全體參與審判。',
      ...(r.ap === 'policy' ? ['保護令是開始，不是結束。盼相關機關使求助之人，有處可去，有人同行。'] : r.ap === 'cit' ? ['六位國民法官放下工作與家庭，認真思辨，謹此致謝。'] : [])], '臺灣新北<br>地方法院');
    Stage.bg('court');
    Stage.show('L', 'dau', 's'); Stage.show('C', 'defF', 'n'); Stage.show('R', 'def');
    await nar('全場起立。你的左右兩邊，站著八個人。');
    Stage.zoom('C');
    await UI.say('審判長（王法官）', `主文：被告犯殺人罪，處有期徒刑${fmtM(F.res)}。`, { who: null });
    Stage.flash(); UI.sfx('thud'); Stage.zoom(null);
    await sp('C', 'defF', 's', '……謝謝。對不起。');
    await sp('L', 'dau', 's', '媽，我等你。');
    await nar('旁聽席另一側，被害人的家人安靜地站起來，走了出去。');
    const w = await pick('宣判之後，你看著空了一半的旁聽席。', [
      { t: '「他也是有名字、有家人的人。判決裡，有寫到他。」', fx: { law: 1, emp: 1 } },
      { t: '「下一次有人求救，希望不用等到第十二次。」', fx: { emp: 1, rea: 1 } },
      { t: '（什麼都不說。法官只說判決。）', fx: { law: 1 } }], true);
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
      { t: '「投了幾票、誰說了什麼，不能說。但你們的感受，可以說。」', fx: { law: 1, emp: 1 } },
      { t: '「如果睡不著，請跟法院說，有人可以陪你們談。」', fx: { emp: 2 } },
      { t: '「謝謝。這幾天，我也學到很多。」', fx: { rea: 1 } }]);
    logS('f_bye', '送別六位國民法官：' + r.t);
    await sp('C', 'j1', 'n', '審判長，以後來我店裡，豆漿算我的。……啊，這樣算不算賄賂？');
    await nar('有人笑了。那是這幾天，這個房間裡第一次有笑聲。');
    await inn(F.lead >= 3 ? '門關上。你想著：那些票，真的是他們自己的嗎？' : '門關上。桌上有九個紙杯。你一個一個，慢慢收起來。');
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
  row(F.clear >= 3, '說得清楚嗎？', F.clear >= 3 ? '你把法律說成了大家聽得懂的話。聽得懂，才有辦法真的不同意你。' : `五次說明裡，有 ${F.clear} 次真正說到大家聽得懂。聽不懂的人，通常不會舉手，只會安靜地投票。`);
  row(F.lead < 2, '是誰的判決？', F.lead === 0 ? '你沒有替任何人決定。那九張票，是九個人的。' : F.lead < 2 ? '你有一次差點替大家決定。審判長的一句話，比自己想的還重。' : `你有 ${F.lead} 次引導了國民法官，或搶先表態。就算結論正確，過程也可能讓人懷疑：這是九個人的判決，還是你一個人的？`);
  row((F.want59 ? 1 : 0) === F.v.p, '前一晚和當天', (F.want59 ? 1 : 0) === F.v.p ? '你在評議室的票，和前一晚獨自想的一樣。' : '聽完大家的話，你改了自己的答案。評議的意義，也許就在這裡。');
  const lean = F.lean || 0; if ((F.want59 && lean < -1) || (!F.want59 && lean > 1)) row(false, '天平和結論', '你的天平往一邊倒，結論卻在另一邊。這個落差，要說得出理由。');
  row(true, '一票的重量', F.span[0] === F.span[1] ? `就算你投最輕或最重，評議結論都是 ${fmtM(F.span[0])}。` : `就算你投最輕或最重，評議結論也只會落在 ${fmtM(F.span[0])} 到 ${fmtM(F.span[1])} 之間。`);
  const r1 = rec1();
  const cross = r1 ? `<div class="ana"><h3>跨案對照</h3><p>第一案，照顧兒子五十年的母親，你${r1.a ? '適用' : '沒有適用'}第59條，判${r1.m}。這一案，受暴三十多年的妻子，你投「${F.v.p ? '再減' : '不減'}」。<b>兩個人都撐了很久。${!!r1.a === !!F.v.p ? '你用了同一個答案，理由也一樣嗎？' : '讓你做出不同答案的，是哪一個事實？'}</b></p></div>` : '';
  const K = { emp: '情', rea: '理', law: '法' };
  const U = 'https://judgment.judicial.gov.tw/FJUD/data.aspx?ty=JD&id=PCDM%2C112%2C%E5%9C%8B%E5%AF%A9%E9%87%8D%E8%A8%B4%2C2%2C';
  return UI.panel(`<div class="wrap"><p class="kick">揭曉</p><h2>真實的判決：有期徒刑7年2月</h2>
    ${bars([{ t: '第一則新聞的直覺', m: G.gut.F, v: G.gut.F === 999 ? '無期或死刑' : fmtM(G.gut.F), c: 'g' }, { t: '第二則新聞的直覺', m: G.gut.F2, v: G.gut.F2 === 999 ? '無期或死刑' : fmtM(G.gut.F2), c: 'g' }, { t: '你寫下的數字', m: F.mine, v: fmtM(F.mine), c: 'y' }, { t: '九個人的結論', m, v: fmtM(m), c: 'y' }, { t: '真實判決', m: 86, v: '7年2月', c: 'r' }])}
    <p class="gap">${gap === 0 ? '你們的結論，和真實判決完全相同。' : `你們和真實判決相差 ${fmtM(Math.abs(gap))}（${gap > 0 ? '你們較重' : '你們較輕'}）。`}差距不是錯，關鍵是理由站不站得住。</p>
    <div class="real"><h3>真實案件經過（依判決書與新聞）</h3><ul>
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
    <div class="ana"><h3>資料來源</h3><ul class="src">
      <li><a href="${U}20230721%2C2" target="_blank" rel="noopener">司法院裁判書系統：本案判決</a>、<a href="${U}20230816%2C1" target="_blank" rel="noopener">停止羈押裁定</a></li>
      <li><a href="https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=A0030320" target="_blank" rel="noopener">全國法規資料庫：國民法官法</a>（評議順序與計票，第81至83條）</li>
      <li><a href="https://www.cna.com.tw/news/asoc/202307210308.aspx" target="_blank" rel="noopener">中央社：宣判報導</a></li>
      <li><a href="https://www.twreporter.org/a/taiwan-citizen-judge-first-sentence" target="_blank" rel="noopener">報導者：首案審理全紀錄</a></li>
      <li><a href="https://tw.news.yahoo.com/%E9%A6%96%E8%B5%B7%E5%9C%8B%E6%B0%91%E6%B3%95%E5%AE%98%E5%88%A4%E6%B1%BA%E5%AE%9A%E8%AE%9E-%E6%96%B0%E5%8C%97%E6%AE%BA%E5%A4%AB%E6%A1%88%E5%88%A47%E5%B9%B42%E6%9C%88%E5%A4%96%E7%95%8C%E8%81%B2%E6%8F%B4-%E5%A5%B9%E6%94%BE%E6%A3%84%E4%B8%8A%E8%A8%B4%E5%9D%90%E7%89%A2%E5%8E%BB-104818577.html" target="_blank" rel="noopener">Yahoo新聞：首件國民法官判決定讞</a></li>
      <li><a href="https://news.pts.org.tw/article/647428" target="_blank" rel="noopener">公視新聞網</a>、<a href="https://www.thenewslens.com/article/184231" target="_blank" rel="noopener">關鍵評論網</a></li></ul>
      <p class="note">真實的評議內容依法保密，沒有人知道他們說了什麼、投了幾票。本作的六位國民法官、發言、票數與每個人的數字，全部是虛構。人名為化名，法庭對話與留言為改編。刑度投票簡化了真實的討論過程。本作不構成法律意見。</p>
      <p class="note">如果你或身邊的人正在受到家庭暴力：113 保護專線（24小時）｜有立即危險請打 110｜安心專線 1925</p></div>
    <div class="bar"><span></span><button class="pri" id="go">回到標題</button></div></div>`, (p, done) => p.querySelector('#go').onclick = () => done());
}
