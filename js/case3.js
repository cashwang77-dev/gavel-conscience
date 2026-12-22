// 第三案｜同一份卷宗：上半場是當年的王法官，下半場是十一年後另一位王法官。只放定義，比 story.js 先載入
const D0 = () => ({ opened: {}, marks: [], scale: {}, inv: [], v1: null, s1: null, delay: false, lifts: 0, signed: null, conf: {}, played: [], room: null, v2: null, dissent: false, R: { opened: {}, marks: [], scale: {} } });
const NAME3 = { defD: '被告　簡先生', defE: '被告　簡先生（十五年後）', famD: '殉職員警家屬', docF: '鑑定人　法醫' };
const CARDS3 = {
  d_conf: { t: '自白書與檢察官訊問筆錄：承認對員警開槍' }, d_recant: { t: '自白當天下午，帶回現場時就翻供，還要求驗槍' },
  d_hand: { t: '證人：看過石先生把槍交給被告' }, d_handtime: { t: '證人說的交槍時間，在石先生射酒瓶「之前」' },
  d_nomove: { t: '所有證人筆錄裡，沒有人看到被告離開座位' }, d_gsr: { t: '被告右手虎口驗出火藥殘跡' },
  d_gsr2: { t: '沒有開槍的友人，手上也驗出火藥殘跡' }, d_shell: { t: '彈殼散落在石先生的座位旁' },
  d_aut: { t: '解剖報告：員警身中三槍，槍槍致命部位' }, d_photo: { t: '胸口照片像有兩個洞，報告只寫一個' },
  d_fam: { t: '家屬：他出門前說，巡完這班就回來' }, d_video: { t: '自白錄影：寫自白書前，沒有告知權利' },
  d_injury: { t: '看守所入所檢查：左眼瘀血浮腫、左大腿瘀青' }, d_seq: { t: '鑑定證人：第一槍後就倒地，後兩槍是倒地後才中的' },
  d_seat: { t: '從被告的座位，後兩槍的角度對不起來' }, d_friend: { t: '同包廂友人：我趴下了，沒看到是誰開的槍' },
  e_hole: { t: '胸口有兩個創口：同一顆子彈擦過手肘再射入' }, e_same: { t: '三槍來自同一把槍、同一方向，接連打完' },
  e_blood: { t: '茶几上大量滴落血跡：員警中槍後沒有立刻倒地' }, e_gsr: { t: '光是警方就開了 19 槍，火藥殘跡可能互相沾染' },
  e_drag: { t: '兩個座位之間沒有拖曳血跡，被告左小腿已中彈貫穿' }, e_heart: { t: '石先生胸口中彈，但中彈後未必立刻失去行動能力' },
  e_injury: { t: '入所新傷出現在警方借提之後、自白之前' }, e_rights: { t: '勘驗錄影：寫自白書前，未依法告知權利' },
  e_conf: { t: '自白書：承認開槍，檢察官訊問時也承認' }, e_hand: { t: '證人：看過石先生把槍交給被告' }, e_who: { t: '無法確定是哪一位警察造成被告的傷' }
};
const THINK3 = {
  d_conf: '他自己都承認了。……還需要想嗎？', d_recant: '早上承認，下午就翻供。中間發生了什麼事？', d_handtime: '那之後呢？槍後來在誰手上，沒有人說。',
  d_gsr2: '沒開槍的人，手上也有。那這項證據還能證明什麼？', d_photo: '一個，還是兩個？你把照片拿近了一點。', d_fam: '這句話，和法律上的爭點無關。可是你忘不掉。',
  d_nomove: '沒有人看到，不等於沒有發生。……但也不等於發生了。', d_shell: '彈殼在另一個人的座位旁邊。', d_aut: '三槍。你把報告闔上，又打開。',
  e_hole: '照片一直都在卷裡。', e_same: '一、二、三。中間沒有停。', e_drag: '小腿被打穿的人，怎麼跨過兩個人？', e_who: '傷是真的，卻找不到是誰打的。', e_heart: '死去的人，不能替自己說話。'
};

// ── 卷宗（2005）──
const DOCS_D = [
  { id: 'd1', t: '起訴書', l: [['p', '某年一月五日晚間九時許，石先生（化名）與被告簡先生（化名）等人在臺中某 KTV 包廂飲酒。石先生因不滿而朝天花板開三槍、朝茶几上的酒瓶開一槍。'], ['p', '員警據報到場，進門後爆發槍戰，前後不過十幾秒。一名員警身中三槍，隔天早上不治；石先生中彈死亡；被告左小腿中彈貫穿。'], ['p', '檢察官認為：石先生先前把制式手槍交給被告保管，被告以該槍射殺員警。'], ['m', 'd_aut', '相驗及解剖報告：員警身中三槍，均在頭、胸等致命部位。']] },
  { id: 'd2', t: '被告的自白', l: [['p', '案發隔天早上八點左右，被告在分局寫下自白書，接著製作警詢筆錄。兩個多小時後，檢察官在醫院訊問，他起初沒有承認，看過警詢筆錄後才承認。'], ['m', 'd_conf', '「石先生把一枝改造手槍交給我。我用那枝槍，朝警察開了兩槍。」'], ['m', 'd_recant', '同日下午，警方把被告帶回現場。被告改口：「我沒有開槍，請你們去驗槍。」'], ['p', '被告在歷次開庭都主張：自白是被警察逼出來的。']] },
  { id: 'd3', t: '證人筆錄', l: [['m', 'd_hand', '友人甲：「我有看到他把槍拿給簡先生。」'], ['m', 'd_handtime', '（同一份筆錄，第七頁）問：「什麼時候？」答：「在他開槍打酒瓶之前。」'], ['m', 'd_nomove', '友人乙、丙：「一開槍大家就趴下了。」各份筆錄都沒有提到，有人看見被告離開座位。']] },
  { id: 'd4', t: '槍彈與火藥鑑驗', l: [['m', 'd_gsr', '被告右手虎口：檢出火藥殘跡。'], ['m', 'd_gsr2', '附表二（頁尾小字）：友人二人未持槍，左手或右手亦檢出火藥殘跡。'], ['m', 'd_shell', '現場圖：制式手槍彈殼，集中在石先生座位附近。']] },
  { id: 'd5', t: '解剖照片', l: [['p', '報告文字：右臉一處、頭部一處、右胸一處，合計三槍。'], ['m', 'd_photo', '照片編號十七：右胸。仔細看，創口似乎不只一個。報告沒有說明。']] },
  { id: 'd6', t: '家屬陳述', l: [['m', 'd_fam', '「他出門前說，巡完這一班就回來。那天小孩一直等到睡著。」'], ['p', '「三年多了，案子來來回回。拜託法官，給我們一個交代。」']] }
];
// ── 只夠做兩件事 ──
const INV = [
  { id: 'video', t: '勘驗自白的錄影帶', c: 'd_video', s: ['畫面沙沙作響。被告低著頭，一筆一筆地寫。', '你把帶子倒回去，看了三次。寫之前，沒有人問他姓名，也沒有人告訴他：你可以不說話，你可以請律師。'] },
  { id: 'injury', t: '調閱看守所的入所檢查表', c: 'd_injury', s: ['一張薄薄的表格：左眼瘀血浮腫，左大腿瘀青。', '前一晚的醫院病歷，沒有寫眼睛受傷。'] },
  { id: 'seq', t: '傳喚當年的鑑定人', c: 'd_seq', s: ['鑑定人說得很有把握：第一槍之後，被害人就側躺倒地；後面兩槍，是倒地之後才中的。', '這代表開槍的人，走近補了槍。……或者，這代表別的事？'] },
  { id: 'seat', t: '到現場重新量座位和角度', c: 'd_seat', s: ['包廂早就拆了。你只能照著舊圖，用膠帶在地上貼出沙發的位置。', '你坐在被告的位子上，伸出手指。後兩槍的角度，怎麼比都差了一大截。'] },
  { id: 'friend', t: '再傳一次同包廂的友人', c: 'd_friend', s: ['友人：「法官，問幾次都一樣。燈那麼暗，我一聽到槍聲就趴下去了。」', '友人：「我沒看到是誰。……以前筆錄上，不是這樣寫嗎？」'] }
];
// ── 卷宗（2016）──
const DOCS_E = [
  { id: 'e1', t: '檢察官聲請再審', l: [['p', '聲請人不是律師，是高等檢察署的檢察官。媒體稱這是檢方替定讞死囚聲請再審的首例。'], ['p', '前一年，刑事訴訟法第420條修正：新事實、新證據不必是判決後才出現的，也可以和舊證據放在一起綜合判斷。'], ['m', 'e_conf', '原確定判決的重要依據：被告的自白。'], ['m', 'e_hand', '原確定判決的另一項依據：證人看過石先生把槍交給被告。']] },
  { id: 'e2', t: '新的法醫鑑定', l: [['m', 'e_hole', '重看當年的照片：員警右胸有兩個創口，右手肘內側還有一處沒被記載的傷。應是同一顆子彈擦過手肘，再射進彎腰時皺起的胸口。'], ['m', 'e_same', '三槍出自同一把制式手槍，都由右往左、同一方向，接連射擊。同一把槍，不到兩秒就能打完十發。'], ['m', 'e_heart', '石先生胸口中彈。聲請再審的一方主張：中彈後，人未必立刻失去行動能力。']] },
  { id: 'e3', t: '現場血跡重建', l: [['m', 'e_blood', '茶几上有大量滴落的血跡：員警中槍後沒有馬上倒下。這和當年「第一槍後立即倒地」的說法不同。'], ['m', 'e_drag', '被告的座位到門口有血跡；到石先生的座位之間，沒有。'], ['m', 'e_gsr', '小小的包廂裡，光是警方就開了十九槍。未開槍的人手上，也驗出火藥殘跡。']] },
  { id: 'e4', t: '自白的錄影與傷勢', l: [['m', 'e_rights', '勘驗結果：寫自白書之前，沒有依法詢問姓名、告知權利。'], ['m', 'e_injury', '醫院病歷沒有眼傷；入所檢查卻有左眼瘀血浮腫、左大腿瘀青。傷，出現在警方借提之後。'], ['m', 'e_who', '卷內資料，無法確定是哪一位警察造成的。']] },
  { id: 'e5', t: '最後一頁', l: [['p', '主文的下面，有三個簽名。最上面那一個，和你同姓。'], ['p', '那是當年的王法官。你沒有見過他。'], ['p', '你注意到最後一筆有一點抖。']] }
];
const NEWS_D = [{
  k: 'D', h: 'KTV 槍戰　員警中三槍命危　警逮開槍男子', s: '社會快訊｜2002年1月6日',
  c: ['連警察都敢殺，不用審了吧', '他老婆小孩怎麼辦……', '聽說已經認罪了', '這種人還要浪費稅金養嗎？']
}];
const CONF = [
  { id: 'a', t: '「石先生把槍交給我保管。」', p: '友人也說看過他交槍。', d: '友人說的時間，是射酒瓶之前。射酒瓶的是石先生——所以那之後，槍又回到他手上了嗎？' },
  { id: 'b', t: '「我坐在沙發上，朝警察開槍。」', p: '他的右手虎口驗出火藥殘跡。', d: '同包廂沒有開槍的人，手上也驗出火藥殘跡。' },
  { id: 'c', t: '「我用石先生給我的改造手槍，開了兩槍。」', p: '石先生確實交過改造手槍給他。', d: '員警身上是三槍，不是兩槍；打中他的是另一枝制式手槍，不是改造手槍。' },
  { id: 'd', t: '「開完槍，我把槍丟進垃圾桶。」', p: '原確定判決採信了這個說法。', d: '打中員警的那枝槍，是在石先生右手邊下方的垃圾桶找到的，和被告隔著兩個人。' },
  { id: 'e', t: '「以上，都是我自己願意說的。」', p: '兩個多小時後，他在檢察官面前也承認了。', d: '寫自白書前沒有告知權利；入所時身上有新傷。' }
];

// ── 面板：情、理、法（三案共用）──
const TRIK = { emp: ['情', '咪法官'], rea: ['理', '你自己（王法官）'], law: ['法', '棒法官'] };
const TRI1 = {
  k: 'a1', q: '兩個人都說完了，都在等你。她八十多歲，殺了照顧五十年的兒子。這個判決，要往哪裡站？',
  law: '生命就是生命。躺在床上五十年的人，也有權利活下去。判太輕，等於說他的命比較不重要。',
  emp: '五十年，沒有一個褥瘡。她進了監獄，可能就走不出來了。',
  rea: '她很可憐，也真的殺了人。這兩件事都是真的，我要怎麼放進同一個數字？',
  opts: [
    { t: '讓她早點回家。能減多少，就減多少。', drop: 'law', cost: '棒法官：「那個兒子沒有辦法出庭。如果連我們都不替他說話，還有誰會說？」' },
    { t: '殺人就是殺人。照規矩來。', drop: 'emp', cost: '咪法官：「她每天幫他翻身，翻了五十年。你的判決裡，看得到這件事嗎？」' },
    { t: '選一個大家都能接受的刑度。', drop: 'rea', cost: '你提起筆，要寫理由。「大家比較能接受」——這句話，寫不進判決書。' }]
};
const TRI2 = {
  k: 'c1', q: '一邊是等不到孩子回家的媽媽，一邊是活在幻覺裡的被告。你先顧誰？',
  law: '沒有責任，就沒有刑罰。能力受損多少，就只能罰多少。憤怒不能拿來補。',
  emp: '那位媽媽每次開庭都來，坐在同一個位子。她要的不是法條，是一句人話。',
  rea: '他真的病了，也真的買了刀、停了藥。這兩件事，哪一件都不能假裝沒看到。',
  opts: [
    { t: '照鑑定和法條走。外面怎麼罵，都不管。', drop: 'emp', cost: '那位媽媽：「法官，我聽不懂那些條文。我只知道，我兒子回不來了。」' },
    { t: '盡量重判，給那位媽媽一個交代。', drop: 'law', cost: '棒法官：「如果憤怒可以加重刑度，那下一次，是誰的憤怒？」' },
    { t: '他病了，盡量從寬。', drop: 'rea', cost: '你翻回卷宗：買刀、藏刀、自己停藥。這三件事，你還沒有解釋。' }]
};
function triPanel(c) {
  return UI.panel(`<div class="wrap"><p class="kick">情・理・法</p><h2>${c.q}</h2>
    <div class="tri">${['emp', 'rea', 'law'].map((k, i) => `<div class="tc t-${k}" data-k="${k}" style="animation-delay:${i * .5}s"><b>${TRIK[k][0]}</b><small>${TRIK[k][1]}</small><p>${LAW.html(c[k])}</p></div>`).join('')}</div>
    <div class="fuse" aria-hidden="true"><i></i></div><p class="note" id="fm">他們在等你開口。你沒有辦法三個都顧到。</p>
    <div class="bar col" id="os">${c.opts.map((o, i) => `<button class="pri alt" data-i="${i}">${o.t}</button>`).join('')}</div>
    <div id="cost" hidden><p class="cst"></p><div class="bar"><span></span><button class="pri" id="go">我知道了</button></div></div></div>`, (p, done) => {
    const T = 30000, t0 = performance.now(), bar = p.querySelector('.fuse i'); let beat = 0;
    const t = setInterval(() => {
      const q = Math.min(1, (performance.now() - t0) / T); bar.style.width = (1 - q) * 100 + '%';
      if (q > .5 && performance.now() - beat > 1000 - q * 350) { beat = performance.now(); UI.sfx('beat'); }
      if (q === 1) { clearInterval(t); p.querySelector('#fm').textContent = '沒有人說話。牆上的時鐘很大聲。……還是得由你決定。'; UI.st({ tired: 1 }); }
    }, 80);
    p.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
      clearInterval(t); const o = c.opts[+b.dataset.i];
      G.tri[o.drop]++; const fx = { emp: 1, rea: 1, law: 1 }; delete fx[o.drop]; UI.st(fx);
      logS('tri_' + c.k, `你選了「${o.t.replace(/。$/, '')}」，放下了「${TRIK[o.drop][0]}」。`);
      p.querySelector(`[data-k=${o.drop}]`).classList.add('off'); UI.sfx('thud');
      p.querySelector('.fuse').remove(); p.querySelector('#fm').remove();
      p.querySelectorAll('[data-i]').forEach(x => { x.disabled = true; x.classList.toggle('on', x === b); });
      const k = p.querySelector('#cost'); k.hidden = false; k.querySelector('.cst').innerHTML = `<b>你放下的是「${TRIK[o.drop][0]}」</b>${o.cost}`;
      k.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' });
      p.querySelector('#go').onclick = () => done(o.v);
    });
  });
}

// ── 面板：長按簽名 ──
function signPanel({ h, main, lines, ms, alt }) {
  return UI.panel(`<div class="wrap sgn"><h2>${h}</h2><article class="judg"><p class="main">${main}</p>
    <div class="sgl"><span>審判長法官</span><svg viewBox="0 0 100 100" aria-label="簽名：王">${['M18 20 L82 17', 'M24 48 L77 46', 'M50 19 L50 81', 'M10 84 L91 80'].map(d => `<path d="${d}" pathLength="1"/>`).join('')}</svg></div></article>
    <p class="sgt" aria-live="polite">按住不放，簽下你的名字。</p>
    <div class="bar col"><button class="pri" id="pen">🖋 按住簽名</button><button class="pri alt" id="alt">${alt}</button><button class="lk" id="tap">不方便長按？改用點一下</button></div></div>`, (p, done) => {
    const pen = p.querySelector('#pen'), tx = p.querySelector('.sgt'), ps = [...p.querySelectorAll('path')], ar = p.querySelector('.judg');
    let v = 0, on = false, lifts = 0, last = performance.now(), beat = 0, auto = false, end = false, ln = -1;
    const down = e => { if (end) return; e?.preventDefault?.(); on = true; pen.classList.add('hold'); };
    const up = () => { if (!on || auto || end) return; on = false; pen.classList.remove('hold'); if (v > .04) { lifts++; tx.textContent = ['你的手停住了。墨水慢慢暈開。', '你又停下來了。', '筆尖懸在紙上。'][Math.min(2, lifts - 1)]; ln = -1; } };
    pen.onpointerdown = down; addEventListener('pointerup', up); addEventListener('pointercancel', up);
    pen.oncontextmenu = e => e.preventDefault();
    pen.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') down(e); }; pen.onkeyup = up; pen.onblur = up;
    p.querySelector('#tap').onclick = () => { auto = true; down(); };
    const fin = r => { if (end) return; end = true; clearInterval(t); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); setTimeout(() => done({ ok: r, lifts }), r ? 1100 : 0); };
    p.querySelector('#alt').onclick = () => fin(false);
    const t = setInterval(() => {
      const now = performance.now(), dt = Math.min(200, now - last); last = now;
      v = Math.max(0, Math.min(1, v + (on ? dt / ms : -dt / ms * .35)));
      ps.forEach((x, i) => x.style.strokeDashoffset = 1 - Math.max(0, Math.min(1, v * 4 - i)));
      if (on) {
        const k = Math.min(lines.length - 1, Math.floor(v * lines.length));
        if (k !== ln) { ln = k; tx.textContent = lines[k]; }
        if (now - beat > 950 - v * 520) { beat = now; UI.sfx('beat'); navigator.vibrate?.(25); if (!RM) ar.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.008)' }, { transform: 'scale(1)' }], 220); }
      }
      if (v >= 1) { UI.sfx('stamp'); pen.disabled = true; tx.textContent = '簽好了。'; fin(true); }
    }, 40);
  });
}

// ── 面板：包廂重建 ──
const HYP = [
  { id: 'sit', b: '假設一', t: '被告坐在自己的位子，開了三槍', f: [[1, '第一槍打中員警右臉：原確定判決就是這樣認定的。'], [-1, '後兩槍的彈道，指向石先生的座位，不是他的座位。'], [-1, '從這個角度，胸口那一槍會先被員警的右手臂擋住。']] },
  { id: 'move', b: '假設二', t: '被告開一槍，移動到石先生那邊，再開兩槍', f: [[1, '這樣，三槍的角度就勉強對得上。'], [-1, '三槍接連打完。他得在這短短的時間裡越過兩個人，走道只有三、四十公分寬。'], [-1, '左右兩位友人都說：他一直靠著我，沒有動過。'], [-1, '他的小腿中彈貫穿，兩個座位之間卻沒有拖曳血跡。']] },
  { id: 'other', b: '假設三', t: '三槍都來自石先生的座位', f: [[1, '三槍同一方向、連續，彈道對得上。'], [1, '彈殼就散落在石先生座位旁。'], [0, '石先生也中彈身亡。他中彈後還能不能開槍，各方看法不同。'], [0, '他已經死了，沒有辦法替自己辯解。']] }
];
function roomPanel(store) {
  const S = { d: [318, 78], x: [498, 150], o: [262, 292] };
  const dot = (x, y, c, t, id = '') => `<g ${id ? `id="${id}"` : ''} class="pp1"><circle cx="${x}" cy="${y}" r="17" fill="${c}"/><text x="${x}" y="${y + 5}" text-anchor="middle">${t}</text></g>`;
  return UI.panel(`<div class="wrap"><h2>包廂重建</h2><p class="lead">把三種可能，都在這個房間裡演一次。三種都看完，才能下判斷。</p>
    <svg id="room" viewBox="0 0 600 370" class="room"><rect x="6" y="6" width="588" height="358" rx="8" fill="#171b22" stroke="#39414d"/>
      <path d="M150 34 H560 V240 H520 V98 H150Z" fill="#3a2430" stroke="#5c3a4b"/><rect x="190" y="150" width="230" height="74" rx="6" fill="#26313d" stroke="#4a5c70"/>
      <rect x="452" y="206" width="22" height="26" fill="#444c57"/><text x="463" y="250" text-anchor="middle" class="sm">垃圾桶</text><text x="305" y="192" text-anchor="middle" class="sm">茶几</text>
      <path d="M60 364 h70" stroke="#e0b66a" stroke-width="5"/><text x="95" y="354" text-anchor="middle" class="sm">門</text>
      ${[1, 2, 3].map(i => `<line class="sh" id="s${i}" pathLength="1"/>`).join('')}
      ${dot(382, 72, '#4b5563', '友')}${dot(444, 78, '#4b5563', '友')}${dot(...S.x, '#8a5a2b', '石')}${dot(...S.d, '#3d6fd1', '被', 'mv')}${dot(...S.o, '#c8102e', '警')}
      <text id="sec" x="24" y="38" class="clk"></text></svg>
    <p class="note">示意圖，非現場比例。人物為化名。</p>
    <div class="hy">${HYP.map(h => `<button data-h="${h.id}"><b>${h.b}</b>${h.t}</button>`).join('')}</div><ul class="cks" id="fx"></ul>
    <h3 id="qq" hidden>看完三種可能，哪一種最說得通？</h3>
    <div class="bar col" id="an" hidden>${[...HYP.map(h => [h.id, h.b + '：' + h.t]), ['doubt', '我不能確定是誰。但「被告開槍」已經有合理的懷疑。']].map(([v, t]) => `<button class="pri alt" data-v="${v}">${t}</button>`).join('')}</div></div>`, (p, done) => {
    const mv = p.querySelector('#mv'), sec = p.querySelector('#sec'); let tm = [];
    const play = h => {
      tm.forEach(clearTimeout); tm = [];
      p.querySelectorAll('.sh').forEach(e => { e.classList.remove('on'); });
      mv.style.transition = 'none'; mv.style.transform = '';
      p.querySelectorAll('.hy button').forEach(b => b.classList.toggle('on', b.dataset.h === h.id));
      const at = h.id === 'move' ? [300, 1900, 2300] : [300, 700, 1100];
      at.forEach((ms, i) => tm.push(setTimeout(() => {
        const [a, b] = h.id === 'other' || (h.id === 'move' && i) ? (h.id === 'move' ? [S.x[0] - 34, S.x[1] - 6] : S.x) : S.d;
        const l = p.querySelector('#s' + (i + 1));
        [['x1', a], ['y1', b + i * 4], ['x2', S.o[0] + 10], ['y2', S.o[1] - 8 + i * 7]].forEach(([k, v]) => l.setAttribute(k, v));
        l.classList.add('on'); UI.sfx('shot'); sec.textContent = `第 ${i + 1} 槍`;
        if (h.id === 'move' && !i) { mv.style.transition = `transform ${RM ? 0 : 1.4}s linear`; mv.style.transform = `translate(${S.x[0] - 34 - S.d[0]}px,${S.x[1] - 6 - S.d[1]}px)`; sec.textContent = '第 1 槍……移動中'; }
      }, RM ? i * 10 : ms)));
      p.querySelector('#fx').innerHTML = '';
      tm.push(setTimeout(() => {
        p.querySelector('#fx').innerHTML = h.f.map(([v, t], i) => `<li class="ck ${v > 0 ? 'ok' : v < 0 ? 'ng' : ''}" style="animation-delay:${i * .25}s"><b>${v > 0 ? '說得通' : v < 0 ? '卡住了' : '要考慮'}</b>${t}</li>`).join('');
        if (!store.played.includes(h.id)) store.played.push(h.id);
        if (store.played.length === 3) { p.querySelector('#an').hidden = p.querySelector('#qq').hidden = false; }
        save();
      }, RM ? 50 : 2700));
    };
    p.querySelectorAll('[data-h]').forEach(b => b.onclick = () => play(HYP.find(h => h.id === b.dataset.h)));
    p.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { tm.forEach(clearTimeout); done(b.dataset.v); });
    if (store.played.length === 3) p.querySelector('#an').hidden = p.querySelector('#qq').hidden = false;
  });
}

// ── 面板：自白逐句 ──
function confPanel(store) {
  return UI.panel(`<div class="wrap"><h2>一句一句，讀他的自白</h2><p class="lead">先憑感覺判斷這句話能不能信，再看卷證怎麼說。看完可以改。</p>
    <ol class="day">${CONF.map(e => `<li data-id="${e.id}"><p>${e.t}</p><div class="seg"><button data-v="1">可信</button><button data-v="0">說不準</button><button data-v="-1">不可信</button></div>
      <div class="two" hidden><p class="pp"><b>支持</b>${e.p}</p><p class="dd"><b>懷疑</b>${e.d}</p></div></li>`).join('')}</ol>
    <p id="dl" class="leanT"></p><div class="bar"><span></span><button class="pri" id="go" disabled>放下這份自白</button></div></div>`, (p, done) => {
    const first = {};
    const draw = () => {
      const v = Object.values(store.conf);
      p.querySelectorAll('.day li').forEach(li => {
        const x = store.conf[li.dataset.id]; li.className = x == null ? '' : 'v' + x; li.querySelector('.two').hidden = x == null;
        li.querySelectorAll('button').forEach(b => b.classList.toggle('on', x != null && +b.dataset.v === x));
      });
      p.querySelector('#dl').textContent = `已判斷 ${v.length}/${CONF.length}` + (v.length === CONF.length ? `｜可信 ${v.filter(x => x > 0).length}、說不準 ${v.filter(x => !x).length}、不可信 ${v.filter(x => x < 0).length}` : '');
      p.querySelector('#go').disabled = v.length < CONF.length;
    };
    p.querySelectorAll('.day li').forEach(li => li.querySelectorAll('button').forEach(b => b.onclick = () => {
      const id = li.dataset.id, v = +b.dataset.v;
      if (id in first && first[id] !== v) store.confSw = true;
      if (!(id in first)) first[id] = v;
      store.conf[id] = v; UI.sfx('mark'); draw(); save();
    }));
    p.querySelector('#go').onclick = () => done(); draw();
  });
}

// ── 面板：五千多個日子 ──
function daysPanel() {
  const L = [[0, '第 1 天。小腿的傷口還沒癒合。'], [600, '有人結婚，有人搬家。他寫信回家。'], [1601, '死刑定讞。從這天起，他不知道哪一天會是最後一天。'], [2600, '每天傍晚，他聽走廊的腳步聲停在哪一間。'], [3700, '外面的人換了手機，換了總統。'], [4400, '監察院提出調查報告。有人開始重看那些照片。'], [5231, '門開了。']];
  return UI.panel(`<div class="wrap days"><p class="kick">2002 → 2016</p><p class="dn"><b id="n">0</b> 天</p><p class="lead" id="l"></p><div class="trk"><i id="b"></i></div>
    <p class="note">關押天數依媒體報導為 5,231 天。文字為改編。</p><div class="bar"><span></span><button class="pri" id="go">跳過</button></div></div>`, (p, done) => {
    const T = RM ? 1 : 15000, t0 = performance.now(); let k = -1, end = false;
    const t = setInterval(() => {
      const q = Math.min(1, (performance.now() - t0) / T), n = Math.round(q * 5231), i = L.findLastIndex(x => x[0] <= n);
      p.querySelector('#n').textContent = n.toLocaleString(); p.querySelector('#b').style.width = q * 100 + '%';
      if (i !== k) { k = i; const l = p.querySelector('#l'); l.textContent = L[i][1]; UI.sfx('beat'); if (!RM) l.animate([{ opacity: 0 }, { opacity: 1 }], 700); }
      if (q === 1) { clearInterval(t); end = true; UI.sfx('thud'); p.querySelector('#go').textContent = '走出去'; }
    }, 60);
    p.querySelector('#go').onclick = () => { clearInterval(t); done(); };
  });
}

const V1 = { death: '死刑', life: '無期徒刑', term: '有期徒刑15年', acquit: '無罪' };
const CLUE = ['d_recant', 'd_handtime', 'd_nomove', 'd_gsr2', 'd_shell', 'd_photo', 'd_video', 'd_injury', 'd_seat', 'd_friend'];
const invest = async D => {
  const r = await UI.choice('要先查哪一件？', INV.filter(x => !D.inv.includes(x.id)).map(x => ({ t: x.t, x })));
  D.inv.push(r.x.id); Stage.clear();
  await nar(r.x.s[0]); await inn(r.x.s[1]);
  if (!D.marks.includes(r.x.c)) D.marks.push(r.x.c);
  UI.toast('獲得證據卡：' + CARDS[r.x.c].t); save();
};

const ACTS3 = [
  { n: '序　那一夜的新聞', async f() {
    Stage.bg('ktv');
    await nar('2002年1月5日，晚上九點多。臺中，一間 KTV 的包廂。');
    Stage.shake(); Stage.flash(); UI.sfx('shot');
    await nar('槍戰只有十幾秒。');
    Stage.bg('street');
    await nar('隔天早上，你在早餐店的電視上看到這則新聞。');
    await newsPanel(NEWS_D, '2002年1月6日　早晨', '一則快訊。你還沒有看過任何證據。');
    await nar('老闆把電視轉大聲：「這種人，抓到就該槍斃。」店裡的人都點頭。');
    await inn('你也點了頭。那時候你還不知道，這個案子會走到你桌上。');
  } },
  { n: '第一幕　第三次的卷宗', async f() {
    Stage.bg('chambers');
    await nar('2005年。你是王法官，高等法院的審判長。桌上這份卷宗，已經被最高法院退回來兩次。');
    await sp('L', 'zhou', 'n', '王法官，殺警案又回來了。被告自白過，有證人，手上還有火藥。該有的都有。');
    await sp('R', 'chen', 's', '可是……退回來兩次，是不是代表有什麼地方不對勁？');
    await sp('L', 'zhou', 'a', '咪法官，我們看的是法律和證據，不是「不對勁」。');
    await sp('R', 'chen', 'n', '棒法官，那個「不對勁」，後面是一條人命。……不，是兩條。');
    const r = await pick('兩個人都看著你。你心裡想的是——', [
      { t: '「一個警察死了。總要有人負責。」', fx: { pub: 1 } },
      { t: '「如果退了兩次，問題到底在哪裡？」', fx: { rea: 1 } },
      { t: '「我手上還有四十三件案子。」', fx: { tired: 1 } }], true);
    logS('n0', '2005年接案時：' + r.t);
    save();
  } },
  { n: '第二幕　閱卷室', async f() {
    Stage.bg('chambers'); Stage.clear();
    await nar('卷宗有一公尺高。你從頭讀起。');
    await dossier('閱卷室｜殺人案（被告 簡先生，化名）', DOCS_D, G.D, 7);
    const n = G.D.marks.filter(x => CLUE.includes(x)).length;
    await inn(n >= 3 ? '每一項證據都指向他。可是每一項的旁邊，都有一行小字。' : n ? '大致上都對得起來。只有一個小地方，讓你多看了一眼。' : '自白、證人、火藥。一切都很清楚。……清楚得很順利。');
    save();
  } },
  { n: '第三幕　只夠做兩件事', async f() {
    Stage.bg('chambers');
    await nar('書記官敲門。宣判日期已經排好，中間的空檔，只夠再調查兩件事。');
    Stage.show('L', 'zhou', 'n'); Stage.show('R', 'chen', 'n');
    await sp('L', 'zhou', 'n', '老實說，不查也判得下去。');
    await sp('R', 'chen', 's', '要查的話，要挑對。沒查的那些，以後可能就沒有人查了。');
    while (G.D.inv.length < 2) await invest(G.D);
    await nar('時間用完了。還有三件事沒查。你把它們寫在便條紙上，夾進卷宗。');
    await inn('那張便條紙，不會有人看到。');
    save();
  } },
  { n: '第四幕　審理庭', async f() {
    Stage.bg('court');
    Stage.show('L', 'pros'); Stage.show('R', 'def'); Stage.show('C', 'defD', 'n');
    await nar('旁聽席坐滿了人。左邊是制服員警，右邊是家屬。');
    await sp('L', 'pros', 'a', '被告自己寫下自白書，在檢察官面前也承認。被害人是執行公務的員警，請求處以極刑。');
    await sp('R', 'def', 'a', '被告當天下午就翻供。自白有沒有被逼，請庭上查清楚。');
    const Q = [
      { t: '「你為什麼要寫自白書？」', a: [['s', '……我那時候很怕，腳又痛。他們叫我寫，我就寫了。']] },
      { t: '「你說被逼，那是誰逼你的？」', a: [['s', '我不知道名字。……我說了，也沒有人相信。']] },
      { t: '「石先生有沒有把槍交給你？」', a: [['n', '他有拿給我看過。後來他自己又拿回去打酒瓶了。']] },
      { t: '「在檢察官面前，你為什麼也承認？」', a: [['s', '才過了兩個多小時，警察就站在旁邊。我還在怕，什麼都不敢改口。']] },
      { t: '「對家屬，你有什麼話要說？」', a: [['s', '我很難過。可是，我沒有開槍。']] }];
    const D = G.D; let ap = 3; const asked = [];
    while (ap-- > 0) {
      const r = await UI.choice(`你要問被告什麼？（還能問 ${ap + 1} 題）`, Q.filter(q => !asked.includes(q)).map(q => ({ t: q.t, q })));
      asked.push(r.q); for (const [ex, t] of r.q.a) await sp('C', 'defD', ex, t);
    }
    Stage.hide('L'); await wait(250);
    await sp('L', 'famD', 's', '法官，我先生出門前說，巡完這班就回來。……我到現在，還會幫他留燈。');
    await sp('L', 'famD', 'a', '他承認過了。他自己承認過的啊。');
    const w = await pick('她在等你說話。', [
      { t: '「本院會給您一個交代。」', fx: { emp: 1, pub: 1 } }, { t: '「本院會把真相查清楚。」', fx: { rea: 1 } }, { t: '（點頭，不承諾任何事。）', fx: { law: 1 } }]);
    D.vow = w.t; logS('vow', '對家屬：' + w.t);
    await UI.say('審判長（王法官）', '被告，最後還有什麼話要說？', { who: null });
    Stage.focus('C');
    await sp('C', 'defD', 'a', '法官，拜託你，去驗槍、去量那個位子。我沒有開槍。');
    await nar('辯論終結。定期宣判。');
    save();
  } },
  { n: '第五幕　情、理、法', async f() {
    Stage.bg('chambers'); Stage.show('L', 'zhou', 'a'); Stage.show('R', 'chen', 's');
    const D = G.D;
    await nar('門一關上，兩個人同時開口。');
    const v = await triPanel({
      k: 'd1', q: '被告說自白是被逼的。宣判日就在後天。你怎麼辦？',
      law: '檢察官訊問的筆錄，形式上合法。查不出是誰逼的，就不能只聽他說。規則是給所有人用的。',
      emp: '她每天幫他留燈，等了三年多。再拖下去，對她太殘忍了。',
      rea: '早上承認，下午翻供。這兩個都是他說的，為什麼只相信早上那一個？',
      opts: [
        { t: '如期宣判，採用自白。', drop: 'rea', v: 'use', cost: '判決書上多了一句：「被告空言否認，不足採信。」你心裡的那個問號，沒有寫進去。' },
        { t: '延後宣判，再查一件事。', drop: 'emp', v: 'delay', cost: '家屬接到通知，在電話裡沉默很久：「又要延？……好。」那盞燈，又多亮了好幾個月。' },
        { t: '不再調查，直接認定自白不能用。', drop: 'law', v: 'out', cost: '棒法官把筆放下：「沒查清楚就排除，最高法院會第三次退回來。你不是在保護他，你只是把問題丟給下一個人。」' }]
    });
    D.useConf = v;
    if (v === 'delay') { await nar('你在審理單上寫下：延展。多了一次機會。'); await invest(D); }
    save();
  } },
  { n: '第六幕　宣判前夜', async f() {
    Stage.bg('night');
    await nar('晚上十一點。你把卷宗帶回家了。');
    await UI.panel(`<div class="wrap flood"><p class="kick">宣判前夜</p><h2>電話一直響</h2>${['記者：「王法官，明天會判死刑吧？」', '同事：「又是更審？拜託，大家都不想再看到這個案子。」', '匿名信：「敢放人，就等著上報。」', '警界友人：「他才三十幾歲，小孩還那麼小。你懂的。」', '人權團體傳真：「請勿讓刑求取得的自白，奪走另一條命。」', '書記官：「判決書明天早上十點前要送印。」'].map((t, i) => `<p style="animation-delay:${i * .6}s">${t}</p>`).join('')}
      <div class="bar"><span></span><button class="pri" id="go">把電話線拔掉</button></div></div>`, (p, done) => { const t = setInterval(() => UI.sfx('beat'), 600); setTimeout(() => clearInterval(t), 3600); p.querySelector('#go').onclick = () => { clearInterval(t); done(); }; });
    UI.st({ tired: 1, pub: 1 });
    await nar('你的孩子在旁邊寫作業，忽然抬頭。');
    await UI.say('孩子', '那個警察叔叔的小孩，過年怎麼辦？', { who: null });
    const a = await pick('你——', [
      { t: '「所以我要把壞人關起來。」', fx: { emp: 1, pub: 1 } },
      { t: '「所以我不能抓錯人。」', fx: { emp: 1, rea: 1 } },
      { t: '「……去睡覺吧，很晚了。」', fx: { tired: 1 } }]);
    logS('kid', '孩子問起警察的小孩：' + a.t);
    save();
  } },
  { n: '第七幕　心證', async f() {
    Stage.bg('night');
    const D = G.D;
    if (D.marks.length < 3) for (const c of ['d_conf', 'd_gsr', 'd_hand']) if (D.marks.length < 3 && !D.marks.includes(c)) D.marks.push(c);
    await nar('孩子睡了。你把證據卡，一張一張攤在桌上。');
    const v = await scalePanel(D.marks, D, '你有沒有把握，開槍的人就是他？不是「很可能」，而是「沒有合理的懷疑」。逐張決定每張卡的方向與份量。', {
      law: '刑事訴訟法第154條：被告未經審判證明有罪確定前，推定其為無罪；犯罪事實應依證據認定之，無證據不得認定犯罪事實。',
      l: '不是他／有疑', r: '就是他', L: '偏向有懷疑', R: '偏向就是他', a: '有疑', b: '是他',
      btn: [{ t: '我確信是他開的槍（有罪）', v: 'guilty' }, { t: '我沒有辦法排除懷疑（無罪）', v: 'acquit' }]
    });
    D.v1 = v; D.lean1 = D.lean; D.gut1 = v;
    await inn(v === 'guilty' ? '你確信。……你把「確信」兩個字，又唸了一次。' : '你要告訴等了三年多的家屬：我不知道是誰殺了他。');
    save();
  } },
  { n: '第八幕　合議庭', async f() {
    Stage.bg('chambers');
    const D = G.D, W = { marks: D.marks, concede: '「這一點，我也沒有把握。」' };
    await nar('評議室。三位法官，一張桌子。桌上沒有人碰那杯茶。');
    G.zhou = 0; Stage.show('L', 'zhou'); Stage.show('R', 'chen');
    if (D.v1 === 'guilty') {
      await argue('chen', '他當天下午就翻供，還主動要求驗槍。真的開過槍的人，會這樣要求嗎？', ['d_seq', 'd_hand'], ['d_conf', 'd_gsr', 'd_aut'], null, W);
      await argue('chen', '沒有一個人看到他開槍。一個都沒有。我們憑什麼說「確信」？', ['d_conf', 'd_gsr'], ['d_hand', 'd_seq'], [{ t: '「沒有人看到，也可以靠其他證據拼起來。」', c: '_g' }], W);
      await nar('表決有罪。棒法官同意，咪法官反對。2 比 1。');
      await sp('L', 'zhou', 'n', '那麼，刑度。奪走執勤員警的命，連開三槍。我認為是死刑。');
      await sp('R', 'chen', 's', '判錯十五年，還能把人放出來。判錯死刑呢？');
      D.s1 = await triPanel({
        k: 'd2', q: '有罪已經表決通過。剩下的，是他能不能活。',
        law: '同樣的罪，要有同樣的標準。不能因為你心裡不安，就偷偷打折。有疑問，剛剛就該說無罪。',
        emp: '死刑沒有「再想想」。他也有家人，在外面等。',
        rea: '如果我真的確信，為什麼還想留一條後路？如果我不確信，為什麼判他有罪？',
        opts: [
          { t: '死刑。', drop: 'emp', v: 'death', cost: '咪法官沒有說話，把那張他寫給家人的明信片，放回卷宗裡。' },
          { t: '無期徒刑，給他留一條命。', drop: 'law', v: 'life', cost: '棒法官：「你是因為有疑問才判輕的。可是有疑問，應該判無罪，不是判輕一點。」' },
          { t: '有期徒刑15年，不再解釋。', drop: 'rea', v: 'term', cost: '判決書寫到這裡，你發現自己寫不出理由。連開三槍，為什麼是15年？' }]
      });
    } else {
      await argue('zhou', '自白、證人、火藥，三樣都指向他。你要怎麼跟家屬說「不知道」？', ['d_recant', 'd_handtime', 'd_gsr2', 'd_video', 'd_injury'], ['d_photo', 'd_nomove', 'd_shell', 'd_friend', 'd_seat'], null, W);
      await argue('zhou', '不是他，那是誰？包廂裡就那幾個人。', ['d_shell', 'd_seat', 'd_photo'], ['d_nomove', 'd_handtime', 'd_friend'], [{ t: '「找出是誰，不是被告的責任。」', c: '_g' }], W);
      const n = G.zhou >= 3;
      await nar(`表決無罪。咪法官同意，棒法官${n ? '沉默很久，也舉了手。3 比 0。' : '反對。2 比 1。'}`);
      if (!n) await sp('L', 'zhou', 'a', '希望我們是對的。如果錯了，就是放走一個殺警的人。');
      D.s1 = 'acquit';
    }
    save();
  } },
  { n: '第九幕　簽名', async f() {
    Stage.bg('night'); Stage.clear();
    const D = G.D;
    await nar('判決書印好了。只差一個簽名。');
    for (;;) {
      const s = D.s1, g = s !== 'acquit', mk = x => D.marks.includes(x);
      const r = await signPanel({
        h: s === 'death' ? '簽下去，一個人就會死' : '簽下你的名字', ms: s === 'death' ? 9000 : 6000,
        main: g ? `簡○○殺人，處${V1[s]}${s === 'death' ? '，褫奪公權終身' : ''}。` : '簡○○無罪。',
        lines: g ? ['你想起自白書上，歪歪斜斜的字。', '「法官，拜託你，去量那個位子。」', mk('d_photo') ? '照片編號十七。一個洞，還是兩個？' : mk('d_injury') ? '左眼，瘀血浮腫。' : '還有三件事，你沒有查。', '「他承認過了。他自己承認過的啊。」', '你確定嗎？']
          : ['「我到現在，還會幫他留燈。」', '如果真的是他呢？', '如果他出去以後，又——', '明天的報紙，會把你的名字印得很大。', '你確定嗎？'],
        alt: '放下筆，我想改'
      });
      D.lifts += r.lifts;
      if (r.ok) break;
      D.repen = true;
      const c = await pick('你放下筆。窗外有一輛車開過去。你要改成——', [...Object.entries(V1).filter(([k]) => k !== s).map(([k, t]) => ({ t, k })), { t: '不改。我只是需要一分鐘。', k: s }], true);
      D.s1 = c.k; D.v1 = c.k === 'acquit' ? 'acquit' : 'guilty';
      if (c.k !== s) await nar('你打電話給另外兩位法官。這一夜，評議重開。天快亮時，他們點了頭。');
    }
    UI.st({ tired: 1 }); logS('sign', `簽名時，你停下來 ${D.lifts} 次` + (D.repen ? '，還曾放下筆。' : '。'));
    Stage.bg('court'); Stage.show('L', 'famD', 's'); Stage.show('C', 'defD', 'n'); Stage.show('R', 'def');
    await nar('宣判庭。全場起立。'); Stage.zoom('C');
    await UI.say('審判長（王法官）', D.s1 === 'acquit' ? '主文：被告無罪。' : `主文：被告殺人，處${V1[D.s1]}。`, { who: null });
    Stage.flash(); UI.sfx('thud'); Stage.zoom(null);
    if (D.s1 === 'acquit') { Stage.shake(); await sp('L', 'famD', 'a', '無罪？他都承認了……那我們等了三年多，是在等什麼？'); }
    else { await sp('C', 'defD', 'a', '法官，我沒有開槍！'); await sp('L', 'famD', 's', '……謝謝法官。'); await inn('她向你鞠躬。你點了點頭，不敢看另一邊。'); }
    await nar(D.s1 === 'death' ? '2006年5月，最高法院駁回上訴。死刑，定讞。' : '檢察官、被告，總有一方上訴。你的判決被撤銷，換了另一個合議庭。2006年5月，死刑，定讞。');
    if (D.s1 !== 'death') await nar('（真實案件中，當年的更審判決是死刑。你做了不同的選擇，但一個法官，擋不住整條路。）');
    save();
  } },
  { n: '第十幕　五千多個日子', async f() {
    Stage.bg('night'); await daysPanel();
  } },
  { n: '第十一幕　另一位王法官', async f() {
    Stage.bg('chambers');
    await nar('2016年。同一個法院，同一間辦公室。');
    await nar('你還是「王法官」。但不是當年那一位。（這一次，換一位沒有判過這件案子的法官來看。遊戲讓你坐上兩張椅子。）');
    await sp('L', 'zhou', 'n', '再審案。死刑定讞十年了。聲請人……是檢察官。');
    await sp('R', 'chen', 'a', '檢察官自己來說，可能判錯了？');
    await nar('他們也不是當年那兩位。但每一個合議庭裡，好像總有一個棒法官，和一個咪法官。');
    await sp('L', 'zhou', 'a', '定讞就是定讞。如果每件案子都能翻，家屬永遠等不到結束的那一天。這也是法律要保護的。');
    await sp('R', 'chen', 's', '他每天等的，也是「結束的那一天」。');
    const r = await pick('你翻開卷宗之前，心裡想的是——', [
      { t: '「當年的法官，一定也很認真。」', fx: { emp: 1 } }, { t: '「不管是誰簽的名，重新看一次。」', fx: { rea: 1 } }, { t: '「推翻前輩的判決，要有很硬的證據。」', fx: { law: 1 } }], true);
    logS('n16', '2016年接到再審案時：' + r.t);
    save();
  } },
  { n: '第十二幕　同一份卷宗', async f() {
    Stage.bg('chambers'); Stage.clear();
    await dossier('閱卷室｜再審案（被告 簡先生，化名）', DOCS_E, G.D.R, 8);
    const D = G.D;
    if (D.R.marks.includes('e_hole')) await inn(D.marks.includes('d_photo') ? '照片編號十七。……當年，也有人盯著這張照片看過。' : '照片編號十七。它在卷宗裡，躺了十四年。');
    if (D.inv.length) await nar('一張泛黃的便條紙從卷宗裡掉出來。上面寫著：「沒查：' + INV.filter(x => !D.inv.includes(x.id)).map(x => x.t).join('、') + '」。');
    await inn('原來，他也知道。');
    save();
  } },
  { n: '第十三幕　一瞬間', async f() {
    Stage.bg('ktv');
    await nar('你請人照著舊圖，把那個包廂重新搭了起來。');
    G.D.room = await roomPanel(G.D);
    await inn({ sit: '你還是認為是他。但有兩個地方卡住了，你得在判決書裡解釋。', move: '一瞬間，一條被打穿的腿，越過兩個人。你得說服自己，這是可能的。', other: '最說得通的那個人，已經不能說話了。', doubt: '你不知道是誰。但你知道，你不能說「確定是他」。' }[G.D.room]);
    save();
  } },
  { n: '第十四幕　一張自白', async f() {
    Stage.bg('night');
    await nar('你把自白書影印了一份，放大，貼在牆上。');
    await confPanel(G.D);
    const n = Object.values(G.D.conf).filter(x => x < 0).length;
    await inn(n >= 3 ? '每一句，單獨看都像真的。合起來，卻不是那一夜。' : '你還是相信其中幾句。那麼，是哪一句讓你相信的？');
    const m = await pick('你想起一個很親的人。記憶開始變差以後，他也會很肯定地說起沒有發生過的事。那不是說謊。那麼，人為什麼會承認自己沒做過的事？', [
      { t: '「因為怕。」', fx: { emp: 1 } }, { t: '「因為累了，想要一切停下來。」', fx: { emp: 1, tired: 1 } }, { t: '「一般人不會。除非真的做了。」', fx: { law: 1 } }], true);
    logS('why', '人為什麼會承認沒做過的事：' + m.t);
    save();
  } },
  { n: '第十五幕　再審庭', async f() {
    Stage.bg('court'); Stage.show('L', 'pros'); Stage.show('R', 'def'); Stage.show('C', 'defE', 'n');
    await nar('2017年。被告走進法庭。他的頭髮白了一半。');
    await sp('L', 'pros', 's', '公訴人也有義務，替被告注意有利的證據。……請庭上依法判決。');
    Stage.hide('R'); await wait(250);
    await sp('R', 'docF', 'n', '三槍同一個方向，連續射出。原本說的「開一槍、再移動、補兩槍」，我認為不成立。');
    const q = await pick('你想問鑑定人——', [
      { t: '「那麼，開槍的是石先生嗎？」', k: 'who', fx: { rea: 1 } }, { t: '「當年的鑑定，為什麼會不一樣？」', k: 'why', fx: { rea: 1 } }, { t: '「您有幾成把握？」', k: 'sure', fx: { law: 1 } }]);
    await sp('R', 'docF', 'n', { who: '我只能說，子彈來自員警右前方那個範圍。範圍裡是誰，科學沒辦法告訴您名字。', why: '當年只看了報告的文字。照片上的第二個洞，沒有人寫下來。', sure: '方向和連續射擊，我很有把握。是誰扣的扳機，我沒有辦法說。' }[q.k]);
    Stage.hide('R'); await wait(250);
    await sp('R', 'famD', 's', '十五年了。我們只想知道，是誰。……如果不是他，為什麼當年你們跟我們說是他？');
    const w = await pick('整個法庭很安靜。', [
      { t: '「對不起。這個問題，我們應該更早回答您。」', fx: { emp: 2 } }, { t: '「判決會寫清楚我們知道什麼，也寫清楚不知道什麼。」', fx: { rea: 1, law: 1 } }, { t: '（沒有回答。）', fx: { tired: 1 } }]);
    logS('fam2', '對等了十五年的家屬：' + w.t);
    await UI.say('審判長（王法官）', '被告，最後還有什麼話要說？', { who: null });
    await sp('C', 'defE', 's', '我當年說的，和今天說的一樣。我沒有開槍。');
    save();
  } },
  { n: '第十六幕　再一次，心證', async f() {
    Stage.bg('night'); const D = G.D, R = D.R;
    if (R.marks.length < 3) for (const c of ['e_same', 'e_conf', 'e_injury']) if (!R.marks.includes(c)) R.marks.push(c);
    D.v2 = await scalePanel(R.marks, R, '同樣的問題，再問一次：你有沒有把握，開槍的人就是他？', {
      law: '罪證有疑，利歸被告：證據還有合理的懷疑時，應作有利被告的認定。被告不必證明自己清白。',
      l: '不是他／有疑', r: '就是他', L: '偏向有懷疑', R: '偏向就是他', a: '有疑', b: '是他',
      btn: [{ t: '維持有罪', v: 'guilty' }, { t: '改判無罪', v: 'acquit' }]
    });
    D.want2 = D.v2;
    Stage.bg('chambers'); G.zhou = 0;
    const W = { marks: R.marks, concede: '「這一點，我說服不了你。」' };
    if (D.v2 === 'guilty') {
      await argue('chen', '三槍、一瞬間、同一個方向。請你告訴我，他是怎麼做到的？', [], ['e_conf', 'e_hand'], null, W);
      await sp('L', 'zhou', 's', '王法官，我一向站在「定讞」這一邊。但這一次，法條也不讓我們判他有罪。');
      await nar('表決：1 比 2。你是少數。合議結論：無罪。');
      D.v2 = 'acquit'; D.dissent = true;
      await inn('你要簽下一份自己不同意的判決。原來少數意見，是這種滋味。');
    } else {
      await argue('zhou', '他在檢察官面前也承認過。推翻定讞判決，不能只靠「覺得可憐」。', ['e_rights', 'e_injury'], ['e_blood', 'e_same', 'e_who'], null, W);
      await argue('zhou', '證人看過槍交到他手上。這一點，新鑑定推翻不了。', ['e_same', 'e_hole', 'e_drag'], ['e_blood', 'e_gsr', 'e_heart'], [{ t: '「交槍的時間在射酒瓶之前，不能證明槍戰時槍在他手上。」', c: '_g' }], W);
      await nar(`表決無罪。${G.zhou >= 3 ? '3 比 0。' : '2 比 1。棒法官保留意見。'}`);
      if (G.zhou >= 3) await sp('L', 'zhou', 's', '守住法律，不等於守住錯誤的判決。……這句話，我想了一整晚。');
    }
    save();
  } },
  { n: '第十七幕　無罪，要怎麼寫', async f() {
    Stage.bg('chambers'); Stage.show('L', 'zhou', 'n'); Stage.show('R', 'chen', 's');
    const D = G.D;
    D.write = await triPanel({
      k: 'd3', q: '主文只有兩個字。但理由要怎麼寫？',
      law: '只能寫「不能證明被告犯罪」。法院不能替沒有被審判的人定罪，就算他已經死了。',
      emp: '他被關了十幾年，等的不是「不能證明」。他想聽到的是：不是你做的。',
      rea: '最說得通的解釋，是石先生開的槍。明明看到了，為什麼不寫？',
      opts: [
        { t: '只寫「不能證明被告犯罪」，其他不多說。', drop: 'emp', v: 'min', cost: '他讀完判決書，問律師：「所以……法官覺得是我，只是沒有證據嗎？」' },
        { t: '寫明：開槍的就是石先生。', drop: 'law', v: 'name', cost: '石先生的家人打電話來：「他死了，沒有律師，沒有開過庭。你們就這樣判他殺人？」' },
        { t: '寫「不是你」，並向被告致歉，但不交代是誰。', drop: 'rea', v: 'sorry', cost: '員警家屬把判決書翻到最後一頁：「那是誰？為什麼你們不說，還有一個問題沒解開？」' }]
    });
    const RS = [
      { t: '被告之自白欠缺任意性，且與客觀事證不符，不得作為論罪之依據。' }, { t: '三槍方向相同且連續擊發，原認定被告移動位置後補槍，與鑑定結果不符。' },
      { t: '證人所述交槍時點在槍戰之前，不足以證明槍戰時槍枝在被告持有中。' }, { t: '包廂內射擊多發，火藥殘跡有交互沾染之可能，不能據此認定被告開槍。' },
      { t: '罪證有疑，利歸被告，此為刑事審判之基本原則。' }, { t: '被害人依法執行職務而殉職，其犧牲不因本判決而稍減。' }];
    const AP = [{ k: 'none', t: '不加附言' }, { k: 'fam', t: '附言：請相關機關持續查明真相，並協助被害人家屬' }, { k: 'sys', t: '附言：請檢討偵訊錄影、告知權利與鑑識程序' }];
    const r = await reasonsPanel(RS, AP, 'none'); G.reasons = r.rs; G.appx = r.ap;
    const main = '原確定判決關於殺人部分撤銷。簡○○被訴殺人部分無罪。';
    await judgPanel('臺灣高等法院臺中分院刑事判決', '簡○○（化名）', main, [...r.rs.map(i => RS[i].t), { min: '綜上，不能證明被告犯罪，應為無罪之諭知。', name: '本院認開槍者應為石○○，被告並未開槍。', sorry: '本院對被告長年所受之羈押與煎熬，深表歉意。' }[D.write],
      ...(r.ap === 'fam' ? ['本院亦盼相關機關持續查明真相，並協助被害人家屬。'] : r.ap === 'sys' ? ['本院亦盼相關機關檢討偵訊與鑑識程序，避免憾事重演。'] : [])], '臺中<br>高分院', '理　由（節錄）');
    await signPanel({ h: '十一年後，同一個姓', main: '無罪。', ms: 5000, alt: '先停一下', lines: ['同一個位置，同一個姓。', '上一個名字的最後一筆，有一點抖。', '你簽得很慢。'] });
    Stage.bg('court'); Stage.show('L', 'famD', 's'); Stage.show('C', 'defE', 'n'); Stage.show('R', 'def');
    await nar('2017年10月26日。宣判庭。'); Stage.zoom('C');
    await UI.say('審判長（王法官）', '主文：被告被訴殺人部分，無罪。', { who: null });
    Stage.flash(); UI.sfx('thud');
    await sp('C', 'defE', 's', '……'); await nar('他沒有歡呼。他低下頭，站了很久。'); Stage.zoom(null);
    await sp('L', 'famD', 's', '我們尊重判決。……可是，我們又回到第一天了。');
    await inn('一個無罪，同時讓一個人自由，也讓一個家重新失去答案。');
    save();
  } },
  { n: '終章　電視機前', async f() {
    Stage.bg('night'); Stage.clear();
    await nar('同一天晚上。一位退休很久的老先生，坐在電視機前面。');
    await nar('他也姓王。');
    await inn(G.D.s1 === 'death' ? '你認得那個名字。你記得那支筆的重量。' : '你記得那個名字。你沒有判他死刑。可是，你也沒有把他救出來。');
    const r = await pick('電視上，他正走下法院的階梯。你——', [
      { t: '寫一封信給他。寫了三次，還是不知道怎麼開頭。', fx: { emp: 2 }, k: 'letter' }, { t: '把當年的判決書找出來，從第一頁重新讀。', fx: { rea: 2 }, k: 'read' },
      { t: '「我當年是依法判的。」你這樣告訴自己。', fx: { law: 1, tired: 1 }, k: 'law' }, { t: '關掉電視。', fx: { tired: 2 }, k: 'off' }]);
    G.D.end = r.k; logS('end', '退休後的你：' + r.t);
    await nar('窗外下著雨。你想起那盞，每天晚上都亮著的燈。');
    await revealD();
  } }
];

// ── 揭曉 ──
function revealD() {
  const D = G.D, clue = D.marks.filter(x => CLUE.includes(x)), g = G.gut.D, n = [];
  const row = (ok, h, t) => `<li class="ck ${ok ? 'ok' : 'ng'}"><b>${h}</b>${t}</li>`;
  n.push(row(clue.length >= 3, '當年的你，看到了多少疑點？', `你在 2005 年收下了 ${clue.length} 張有疑點的證據卡` + (clue.length ? '：' + clue.map(x => CARDS[x].t).join('；') + '。' : '。卷裡的小字，很容易被一份自白蓋過去。') + (clue.length >= 3 && D.s1 !== 'acquit' ? '你看到了，還是判了有罪。知道有疑問，和敢寫出來，是兩件事。' : '')));
  n.push(row(!(D.lean1 > 1 && D.gut1 === 'guilty') && !(D.lean1 < -1 && D.gut1 === 'acquit'), '天平和結論一致嗎？', D.lean1 > 1 && D.gut1 === 'guilty' ? '你的天平偏向「有疑」，結論卻是有罪。讓你跨過去的，是證據，還是那盞燈？' : D.lean1 < -1 && D.gut1 === 'acquit' ? '你的天平偏向「就是他」，卻判了無罪。理由要能說服別人，不能只靠不安。' : '你的天平和 2005 年的結論一致。'));
  if (D.s1 === 'life' || D.s1 === 'term') n.push(row(false, '「有疑問，所以判輕一點」', '這是很多人的直覺，也很像慈悲。但有合理懷疑時，法律要的答案是無罪，不是打折。'));
  if (D.dissent) n.push(row(false, '2017 年，你是少數', '你維持有罪，但必須解釋：接連的三槍、同一個方向，他怎麼做到？'));
  const nc = Object.values(D.conf).filter(x => x < 0).length;
  n.push(row(!(D.want2 === 'acquit' && nc === 0), '自白', `五句自白裡，你認為 ${nc} 句不可信` + (D.confSw ? '，而且看過卷證後改變過判斷。願意改，是好事。' : '。') + ({ use: '2005 年你採用了它。', delay: '2005 年你選擇延後再查。', out: '2005 年你沒查清楚就排除了它。' }[D.useConf] || '')));
  let cross = ''; const r1 = rec1();
  if (r1) cross = `<div class="ana"><h3>跨案對照</h3><p>第一案，你${r1.a ? '相信' : '沒有採信'}被告的處境足以減刑，判${r1.m}。第一案的被告承認了，她真的做了；這一案的被告也承認過，法院最後認定那份自白不能用。<b>「他自己都承認了」，從來不是答案，只是問題的開始。</b></p></div>`;
  const P = persona(), T = G.tri, K = { emp: '情', rea: '理', law: '法' }, top = Object.entries(T).sort((a, b) => b[1] - a[1])[0];
  return UI.panel(`<div class="wrap"><p class="kick">揭曉</p><h2>真實的結局：再審無罪</h2>
    <div class="vs"><div><small>新聞當天的直覺</small><b>${g === 999 ? '無期或死刑' : fmtM(g)}</b></div><div><small>2005 年的你</small><b>${V1[D.s1]}</b></div><div class="r"><small>當年真實判決</small><b>死刑</b></div><div class="g"><small>2017 年再審</small><b>無罪</b></div></div>
    <div class="real"><h3>真實案件經過（依再審判決書、公開資料與新聞）</h3><ul>
      <li>2002年1月，臺中一間 KTV 發生槍戰，一名員警殉職，開槍鬧事的男子也中彈死亡。同包廂的友人被控殺警，2006年5月死刑定讞。</li>
      <li>原確定判決認定：他先在座位上開一槍，員警倒地後再補兩槍。依據包括他在檢察官面前的自白、證人說詞、火藥殘跡與鑑定。</li>
      <li>2014年3月，監察院通過調查報告，質疑原判決：自白的任意性與真實性都有問題；開槍的位置與彈道沒有查明；槍枝在現場先被撿起、集中，沒有照標準程序保存。報告還指出，有一份2002年的鑑驗通知書沒有附在卷宗裡，法官當年看不到它。包廂裡另外兩位證人，也說自己被警察蒙眼毆打。監察院不是法院，這些是調查意見，最後仍要由再審法院認定。</li>
      <li>2016年3月，臺中高分檢檢察官依修正後的刑事訴訟法第420條聲請再審，媒體稱為檢方替定讞死囚聲請再審的首例。同年5月裁定再審、停止執行並釋放。</li>
      <li>2017年10月26日，臺中高分院改判無罪。<b>法院認定，那份自白是刑求取來的</b>：病歷沒有眼傷，寫自白書的錄影裡左眼已經紅腫，當晚入所檢查又發現大腿瘀傷；檢察官面前的自白，是同一股壓力的延續。內容也對不上：他說用改造手槍開兩槍，員警卻是被制式手槍打中三槍。</li>
      <li>兩份鑑定都認為三槍同方向、連續射擊，「移動後補槍」不成立。其中一份認為子彈來自被告的方向，另一份認為來自死亡男子的座位；法院綜合證詞與槍枝的使用情形，採後者。檢方未上訴，判決確定。</li>
      <li>有一位友人曾說「後兩槍應該是被告開的」，後來說明：那是警察分析給他聽、要他這樣說的。</li>
      <li>判決也寫了對他不利的事：他把天花板那三槍的彈殼沖進馬桶；持有改造手槍的罪，另案判刑確定。無罪，不等於他什麼都沒做。</li>
      <li>法官能不能審自己判過的案子？2023年憲法法庭112年憲判字第14號判決指出：參與過原確定判決的法官，在刑事再審時應自行迴避。這條規則在2016年還沒有寫進刑事訴訟法。</li>
      <li>他被關押的時間，媒體報導為 5,231 天。2018年法院裁定刑事補償 1,728萬8,000元（扣除另案槍枝罪的刑期後，以 4,322 日計算）。</li>
      <li>殉職員警的家屬表示尊重判決、希望查明真相，也指出：國家對冤案受害人有補償，被害人家屬的權益卻缺乏保障。</li></ul></div>
    <div class="ana"><h3>你的判斷分析</h3><ul class="cks">${n.join('')}</ul></div>
    <div class="ana"><h3>情、理、法，你放下了誰？</h3><div class="tri mini">${['emp', 'rea', 'law'].map(k => `<div class="tc t-${k}"><b>${K[k]}</b><p>放下 ${T[k]} 次</p></div>`).join('')}</div>
      <p>${top[1] ? `你最常放下的是「${K[top[0]]}」。` : ''}沒有一個選項能三個都抱住。法官的壓力，不是不知道答案，而是知道每個答案都有代價，還是得簽名。</p></div>${cross}
    <div class="ana pers"><div>${radar()}</div><div><h3>你是：${P[0]}</h3><p>${P[1]}</p></div></div>
    <div class="ana"><h3>這些，不會寫進判決書</h3><ul>${G.log.map(x => `<li>${x.t}</li>`).join('')}</ul></div>
    <div class="ana"><h3>資料來源</h3><ul class="src">
      <li><a href="https://judgment.judicial.gov.tw/FJUD/data.aspx?ty=JD&id=TCHM%2C105%2C%E5%86%8D%2C3%2C20171026%2C1" target="_blank" rel="noopener">司法院裁判書系統：再審無罪判決（臺中高分院105年度再字第3號）</a></li>
      <li><a href="https://www.cna.com.tw/news/firstnews/201710265004.aspx" target="_blank" rel="noopener">中央社：再審改判無罪</a></li>
      <li><a href="https://www.twreporter.org/a/cheng-hsing-tse-free-at-last" target="_blank" rel="noopener">報導者：再審無罪報導</a></li>
      <li><a href="https://news.pts.org.tw/article/374979" target="_blank" rel="noopener">公視新聞網：再審判決</a>、<a href="https://news.pts.org.tw/article/404847" target="_blank" rel="noopener">刑事補償</a></li>
      <li><a href="https://www.tch.moj.gov.tw/290373/290437/290439/302674" target="_blank" rel="noopener">臺中高分檢：聲請再審書</a></li>
      <li><a href="https://www.slideshare.net/PNNPTS/2014-control-yuan-leefutian001" target="_blank" rel="noopener">監察院調查報告（2014年，公視新聞上傳的公布版）</a></li>
      <li><a href="https://www.president.gov.tw/PORTALS/0/BULLETINS/PAPER/PDF/7179-46.PDF" target="_blank" rel="noopener">總統府公報：刑事訴訟法第420條修正</a></li>
      <li><a href="https://www.judicial.gov.tw/tw/cp-1454-924642-0c111-1.html" target="_blank" rel="noopener">司法院：112年憲判字第14號（法官迴避）</a></li></ul>
      <p class="note">人名皆為化名；對話、證詞、電話、留言、三位法官與調查經過皆為改編，不代表當年承辦法官的想法或作為。再審判決依判決書關鍵段落整理；法院認定被告遭刑求，但無法查證是哪一位警察所為。監察院部分依調查報告公布版整理；刑事補償依新聞報導，未讀裁定全文。本作不構成法律意見。</p></div>
    <div class="bar"><span></span><button class="pri" id="go">回到標題</button></div></div>`, (p, done) => p.querySelector('#go').onclick = () => done());
}
