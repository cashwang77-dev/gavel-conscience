// 第三案｜同一份卷宗：上半場是當年的王法官，下半場是十一年後另一位王法官。只放定義，比 story.js 先載入
const D0 = () => ({ opened: {}, marks: [], scale: {}, inv: [], v1: null, s1: null, delay: false, lifts: 0, signed: null, conf: {}, played: [], room: null, v2: null, dissent: false, R: { opened: {}, marks: [], scale: {} } });
const NAME3 = { cop: '證人　警員', defD: '被告　簡先生', defE: '被告　簡先生（十五年後）', famD: '殉職員警家屬', docF: '鑑定人　法醫' };
const CARDS3 = {
  d_conf: { t: '他寫了自白書，在檢察官面前也承認開槍' }, d_recant: { t: '當天下午他就改口：我沒開槍，請你們去驗槍' },
  d_hand: { t: '證人：看過石先生把槍交給被告' }, d_handtime: { t: '交槍的時間，是在石先生開槍打酒瓶「之前」' },
  d_nomove: { t: '沒有一個人看到他離開座位' }, d_gsr: { t: '他的右手驗出火藥' },
  d_gsr2: { t: '沒開槍的朋友，手上也驗出火藥' }, d_shell: { t: '彈殼散落在石先生的座位旁' },
  d_aut: { t: '警察身上中了三槍，槍槍要害' }, d_photo: { t: '胸口照片像有兩個洞，報告只寫一個' },
  d_fam: { t: '家屬：他出門前說，巡完這班就回來' }, d_video: { t: '錄影帶：寫自白書前，沒人告訴他可以不說話' },
  d_injury: { t: '他進看守所那天：左眼腫了，大腿有瘀青' }, d_seq: { t: '專家：第一槍就倒地，後兩槍是倒地後才中的' },
  d_seat: { t: '從他的座位開槍，後兩槍的角度對不起來' }, d_friend: { t: '同包廂的朋友：我趴下了，沒看到是誰' },
  e_hole: { t: '照片裡真的有兩個洞：子彈先擦過手肘，再射進胸口' }, e_same: { t: '三槍來自同一把槍、同一方向，接連打完' },
  e_blood: { t: '茶几上很多血：警察中槍後，沒有馬上倒下' }, e_gsr: { t: '那晚光警方就開了19槍，火藥可能沾到每個人手上' },
  e_drag: { t: '他的小腿被打穿了，兩個座位之間卻沒有血跡' }, e_heart: { t: '石先生胸口中彈，但中彈後可能還能動' },
  e_injury: { t: '他身上的新傷，是被警察帶走之後才有的' }, e_rights: { t: '錄影帶：寫自白書前，沒人告訴他可以不說話' },
  e_conf: { t: '他寫了自白書，在檢察官面前也承認' }, e_hand: { t: '證人：看過石先生把槍交給被告' }, e_who: { t: '查不出是哪一個警察弄傷他的' }
};
const THINK3 = {
  d_conf: '他自己都承認了。……還需要想嗎？', d_recant: '早上承認，下午就翻供。中間發生了什麼事？', d_handtime: '那之後呢？槍後來在誰手上，沒有人說。',
  d_gsr2: '沒開槍的人，手上也有。那這項證據還能證明什麼？', d_photo: '一個，還是兩個？你把照片拿近了一點。', d_fam: '這句話，和法律上的爭點無關。可是你忘不掉。',
  d_nomove: '沒有人看到，不等於沒有發生。……但也不等於發生了。', d_shell: '彈殼在另一個人的座位旁邊。', d_aut: '三槍。你把報告闔上，又打開。',
  e_hole: '照片一直都在卷裡。', e_same: '一、二、三。中間沒有停。', e_drag: '小腿被打穿的人，怎麼跨過兩個人？', e_who: '傷是真的，卻找不到是誰打的。', e_heart: '死去的人，不能替自己說話。'
};

// ── 卷宗（2005）──
const DOCS_D = [
  { id: 'd1', t: '起訴書', l: [['p', '那一晚，石先生和簡先生幾個人在包廂喝酒。石先生開槍打天花板、打酒瓶。警察趕到，門一開，槍戰十幾秒就結束。'], ['p', '一名警察、石先生，都沒有活下來。簡先生小腿中彈。檢察官說：槍在簡先生手上，警察是他殺的。'], ['m', 'd_aut', '警察身上中了三槍，都在要害。']] },
  { id: 'd2', t: '被告的自白', l: [['p', '隔天早上八點，他在警察局寫下自白書。兩個多小時後，檢察官問他，他起初不認，看過筆錄才認。'], ['m', 'd_conf', '「石先生把一枝改造手槍交給我。我用那枝槍，朝警察開了兩槍。」'], ['m', 'd_recant', '同一天下午，回到現場，他改口：「我沒有開槍，請你們去驗槍。」之後每一次開庭，他都說自白是被逼的。']] },
  { id: 'd3', t: '證人筆錄', l: [['m', 'd_hand', '朋友甲：「我有看到石先生把槍拿給他。」'], ['m', 'd_handtime', '（第七頁，小字）「什麼時候？」「在石先生開槍打酒瓶之前。」'], ['m', 'd_nomove', '朋友乙、丙：「一開槍大家就趴下了。」沒有人看見他離開座位。']] },
  { id: 'd4', t: '槍彈與火藥鑑驗', l: [['m', 'd_gsr', '他的右手：驗出火藥。'], ['m', 'd_gsr2', '（頁尾，小字）兩個沒拿槍的朋友，手上也驗出火藥。'], ['m', 'd_shell', '現場圖：彈殼，集中在石先生的座位旁。']] },
  { id: 'd5', t: '解剖照片', l: [['m', 'd_photo', '報告寫：三槍，三個傷口。可是照片編號十七，右胸上，好像不只一個洞。報告沒有說明。']] },
  { id: 'd6', t: '家屬陳述', l: [['m', 'd_fam', '「他出門前說，巡完這一班就回來。那天家裡的燈，一直亮著。」'], ['p', '「三年多了。拜託法官，給我們一個交代。」']] }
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
  { id: 'e1', t: '檢察官聲請再審', l: [['p', '這一次，說「可能判錯了」的不是律師，是檢察官。他替一個死刑犯，請法院重新審一次。'], ['m', 'e_conf', '當年判死刑，靠的是他的自白。'], ['m', 'e_hand', '還有一個朋友的話：看過石先生把槍交給他。']] },
  { id: 'e2', t: '新的法醫鑑定', l: [['m', 'e_hole', '重看當年的照片：右胸真的有兩個洞，手肘也有一處沒人寫下的傷。是同一顆子彈，擦過手肘，再射進胸口。'], ['m', 'e_same', '三槍，同一把槍，同一個方向，接連打完。這把槍，不到兩秒就能打完十發。'], ['m', 'e_heart', '石先生胸口也中了彈。可是中彈的人，不一定馬上就不能動。']] },
  { id: 'e3', t: '現場血跡重建', l: [['m', 'e_blood', '茶几上有很多血：警察中槍後，沒有馬上倒下。和當年說的不一樣。'], ['m', 'e_drag', '簡先生的小腿被打穿。他的座位到石先生的座位之間，沒有血跡。'], ['m', 'e_gsr', '小小的包廂裡，光是警方就開了十九槍。沒開槍的人，手上也有火藥。']] },
  { id: 'e4', t: '自白的錄影與傷勢', l: [['m', 'e_rights', '寫自白書之前，沒有人告訴他：你可以不說話，你可以請律師。'], ['m', 'e_injury', '送醫時，眼睛沒有傷。進看守所時，左眼腫了，大腿瘀青。中間，他在警察手上。'], ['m', 'e_who', '查不出，是哪一個警察。']] },
  { id: 'e5', t: '最後一頁', get l() { return [['p', '主文的下面，有三個簽名。最上面那一個，和你同姓。'], ['p', '那是當年的王法官。你沒有見過他。'], ['p', '你注意到最後一筆有一點抖。']].map(([a, b]) => [a, ME.t(b)]); } }
];
const NEWS_D = [{
  k: 'D', h: 'KTV 槍戰　員警中三槍命危　警逮開槍男子', s: '社會快訊｜2002年1月',
  c: ['都抓到人了，還要查什麼？', '那位員警今晚本來可以回家的', '聽說已經認罪了', '包廂裡不是還有別人嗎？']
}];
const CONF = [
  { id: 'a', t: '「石先生把槍交給我保管。」', p: '朋友也說，看過石先生交槍給他。', d: '那之後，石先生又拿槍打了酒瓶。槍，早就回到石先生手上。' },
  { id: 'c', t: '「我用石先生給我的改造手槍，開了兩槍。」', p: '石先生真的有一枝改造手槍。', d: '警察身上是三槍，不是兩槍。而且，打中他的是另一枝槍。' },
  { id: 'd', t: '「開完槍，我把槍丟進垃圾桶。」', p: '槍，真的在垃圾桶裡找到。', d: '那個垃圾桶在石先生手邊。和他，隔著兩個人。' },
  { id: 'e', t: '「以上，都是我自己願意說的。」', p: '兩個多小時後，他在檢察官面前也承認了。', d: '那一天，他身上多了新的傷。' }
];

// ── 面板：情、理、法（三案共用）──
const TRIK = { emp: ['情', '咪法官'], get rea() { return ['理', `你自己（${ME.j}）`]; }, law: ['法', '棒法官'] };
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
      const o = c.opts[+b.dataset.i];
      if (o.no) { b.disabled = true; b.classList.add('cut'); b.insertAdjacentHTML('afterend', `<p class="cutn" role="status">${o.no}</p>`); return UI.sfx('mark'); } // 少數意見，不能寫進判決書
      clearInterval(t);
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

// ── 面板：評議簿。評議輸了的人，把話留在這裡（法院組織法第106條）──
// S：這一案的狀態，選的那句存在 S.dn（空字串＝留白）
async function dissentPanel(S, rows, L) {
  S.dn = await UI.panel(`<div class="wrap evk"><p class="kick">評議簿</p><h2>你的名字後面，還空著一格</h2>
    <article class="judg"><h3>評議簿</h3>${rows.map(r => `<p class="evr"><b>${r[0]}</b><span>${r[1]}</span></p>`).join('')}<p class="evr me"><b>王法官</b><span id="dw">　</span></p></article>
    <div class="bar col" id="os">${L.map((t, i) => `<button class="pri alt" data-i="${i}">「${t}」</button>`).join('')}<button class="pri alt" data-i="-1">（留白。）</button></div>
    <div id="cost" hidden><p class="cst"></p><div class="bar"><span></span><button class="pri" id="go">闔上評議簿</button></div></div></div>`, (p, done) => {
    p.querySelectorAll('#os > [data-i]').forEach(b => b.onclick = () => {
      const t = L[+b.dataset.i] || ''; UI.sfx('mark');
      p.querySelector('#os').hidden = true; const w = p.querySelector('#dw'); w.textContent = t || '（空白）'; w.classList.add('on');
      const k = p.querySelector('#cost'); k.hidden = false;
      k.querySelector('.cst').innerHTML = `<b>${t ? '這一句，不會印在判決書上' : '那一格，就這樣空著'}</b>${t ? '判決書上只有結論，和三個名字。要等全案確定，當事人、被害人或家屬才能申請來看這本簿子。' : '以後翻開這本簿子的人，會知道你不同意，但不會知道為什麼。'}`;
      k.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' });
      p.querySelector('#go').onclick = () => done(t);
    });
  });
  logS('dn', S.dn ? `評議簿裡，你留下一句：「${S.dn}」` : '評議簿上，你的那一格是空白的。');
}
const DNOTE = S => S.dissent && S.dn != null ? (S.dn ? '你寫在評議簿裡的那一句，沒有印在這裡。' : '你不同意這件事，沒有印在這裡。') : '';

// ── 面板：長按簽名 ──
function signPanel({ h, main, lines, ms, alt }) {
  return UI.panel(`<div class="wrap sgn"><h2>${h}</h2><article class="judg"><p class="main">${main}</p>
    <div class="sgl"><span>審判長法官</span>${ME.full !== '王' ? `<b class="sgf" style="font-size:${[84, 84, 68, 54, 44, 36][[...ME.full].length]}px" aria-label="簽名：${ME.full}">${ME.full}</b>` : `<svg viewBox="0 0 100 100" aria-label="簽名：王">${['M18 20 L82 17', 'M24 48 L77 46', 'M50 19 L50 81', 'M10 84 L91 80'].map(d => `<path d="${d}" pathLength="1"/>`).join('')}</svg>`}</div></article>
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
      ar.style.setProperty('--v', v); ps.forEach((x, i) => x.style.strokeDashoffset = 1 - Math.max(0, Math.min(1, v * 4 - i)));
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
  { id: 'sit', b: '假設一', t: '被告坐在自己的位子，開了三槍', f: [[1, '第一槍的角度，對得上。'], [-1, '後兩槍的方向，指向石先生的座位，不是他的。']] },
  { id: 'move', b: '假設二', t: '被告開一槍，移動到石先生那邊，再開兩槍', f: [[1, '三槍的角度，勉強對得上。'], [-1, '一瞬間，他得越過兩個人。旁邊的朋友卻說：他一直靠著我，沒有動。'], [-1, '他的小腿被打穿了，地上卻沒有血跡。']] },
  { id: 'other', b: '假設三', t: '三槍都來自石先生的座位', f: [[1, '方向對得上，彈殼也在他的座位旁。'], [0, '可是他已經死了，不能替自己辯解。']] }
];
function roomPanel(store) {
  const S = { d: [318, 78], x: [498, 150], o: [262, 292] };
  const dot = (x, y, c, t, id = '') => `<g ${id ? `id="${id}"` : ''} class="pp1"><circle cx="${x}" cy="${y}" r="17" fill="${c}"/><text x="${x}" y="${y + 5}" text-anchor="middle">${t}</text></g>`;
  return UI.panel(`<div class="wrap"><h2>包廂重建</h2><p class="lead">三種可能，都在這個房間裡演一次。</p>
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
    <div class="bar col" id="an" hidden>${[...HYP.map(h => [h.id, h.b + '：' + h.t]), ['doubt', '我不知道是誰。但我不敢說，一定是他。']].map(([v, t]) => `<button class="pri alt" data-v="${v}">${t}</button>`).join('')}</div></div>`, (p, done) => {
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
      }, RM ? 50 : h.id === 'move' ? 2500 : 1300));
    };
    p.querySelectorAll('[data-h]').forEach(b => b.onclick = () => play(HYP.find(h => h.id === b.dataset.h)));
    p.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { tm.forEach(clearTimeout); done(b.dataset.v); });
    if (store.played.length === 3) p.querySelector('#an').hidden = p.querySelector('#qq').hidden = false;
  });
}

// ── 面板：自白逐句 ──
const confPanel = store => { store.conf = {}; return pairPanel('他的自白，一句一句讀', CONF, store.conf, '這一句，你信嗎？', '我信', 1, '我不信', '說不準'); };

// ── 面板：五千多個日子 ──
function daysPanel() {
  const L = [[0, '第 1 天。小腿的傷口還沒癒合。'], [600, '有人結婚，有人搬家。他寫信回家。'], [1601, '死刑定讞。從這天起，他不知道哪一天會是最後一天。'], [2600, '每天傍晚，他聽走廊的腳步聲停在哪一間。'], [3700, '外面的人換了手機，換了總統。'], [4400, '監察院提出調查報告。有人開始重看那些照片。'], [5231, '門開了。']];
  return UI.panel(`<div class="wrap days"><p class="kick">2002 → 2016</p><p class="dn"><b id="n">0</b> 天</p><p class="lead" id="l"></p><div class="trk"><i id="b"></i></div>
    <p class="note">關押天數依媒體報導為 5,231 天。文字為改編。</p><div class="bar"><span></span><button class="pri" id="go">跳過</button></div></div>`, (p, done) => {
    const T = RM ? 1 : 11000, t0 = performance.now(); let k = -1, end = false;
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
    await nar('2002年1月，晚上九點多。一間 KTV 的包廂。');
    Stage.shake(); Stage.flash(); UI.sfx('shot');
    await nar('十幾秒，就結束了。');
    Stage.bg('street');
    await newsPanel(NEWS_D, '2002年1月　早晨', '早餐店的電視，正在播。');
    await nar('老闆把電視轉大聲：「這種人，抓到就該槍斃。」店裡的人都點頭。');
    await inn('我也點了頭。那時候我還不知道，這個案子會走到我桌上。');
  } },
  { n: '第一幕　第三次的卷宗', async f() {
    Stage.bg('chambers');
    await nar('2005年。你是高等法院的王法官。桌上這份卷宗，已經被退回來兩次。');
    await sp('L', 'zhou', 'n', '王法官，那件警察殉職的案子又回來了。他自己承認過，有證人，手上還有火藥。該有的都有。');
    await sp('R', 'chen', 's', '可是……退回來兩次，是不是代表有什麼地方不對勁？');
    const r = await pick('兩個人都看著你。你心裡想的是——', [
      { t: '「一個警察死了。總要有人負責。」', fx: { pub: 1 } },
      { t: '「如果退了兩次，問題到底在哪裡？」', fx: { rea: 1 } },
      { t: '「我手上還有四十三件案子。」', fx: { tired: 1 } }], true);
    logS('n0', '2005年接案時：' + r.t);
    save();
  } },
  { n: '第二幕　閱卷室', async f() {
    Stage.bg('chambers'); Stage.clear();
    await dossier('閱卷室｜殺人案（被告 簡先生，化名）', DOCS_D, G.D, 5);
    const n = G.D.marks.filter(x => CLUE.includes(x)).length;
    await inn(n >= 3 ? '每一項證據都指向他。可是每一項的旁邊，都有一行小字。' : n ? '大致上都對得起來。只有一個小地方，讓你多看了一眼。' : '自白、證人、火藥。一切都很清楚。……清楚得很順利。');
    save();
  } },
  { n: '第三幕　只夠做兩件事', async f() {
    Stage.bg('chambers');
    await nar('宣判的日子已經排好。剩下的時間，只夠再查兩件事。');
    Stage.show('L', 'zhou', 'n'); Stage.show('R', 'chen', 'n');
    await sp('L', 'zhou', 'n', '老實說，不查也判得下去。');
    await sp('R', 'chen', 's', '沒查的那些，以後可能就沒有人查了。');
    while (G.D.inv.length < 2) await invest(G.D);
    await nar('時間用完了。還有三件事沒查。你把它們寫在便條紙上，夾進卷宗。不會有人看到。');
    save();
  } },
  { n: '第四幕　審理庭', async f() {
    Stage.bg('court');
    Stage.show('L', 'pros'); Stage.show('R', 'def'); Stage.show('C', 'defD', 'n');
    await TRIAL.open({ name: '簡先生，涉嫌殺害員警一案', rise: ['旁聽席坐滿了人。左邊是穿制服的警察，右邊是家屬。站起來的時候，左邊的聲音特別整齊。'] });
    await sp('L', 'pros', 'a', '他自己寫下自白，也自己承認。死的是值勤中的警察。請判他死刑。');
    await sp('R', 'def', 'a', '他當天下午就改口了。他是不是被逼的，請法院查清楚。');
    const D = G.D;
    await TRIAL.order(['左邊有人站起來：「他自己都承認了，還有什麼好審的？」整排制服都看著你。'], [
      { t: '敲槌：「這裡是法庭。請坐下。」', bang: 1, fx: { law: 1 }, a: ['他坐下了，眼睛沒有離開你。'] },
      { t: '「你們失去了同事，我知道。請讓我把它審完。」', fx: { emp: 1 }, a: ['他站了很久，才坐下。'] },
      { t: '裝作沒聽見，翻到下一頁。', fx: { pub: 1, tired: 1 }, a: ['被告抬頭看了你一眼，又把頭低下去。'] }]);
    await TRIAL.judge('傳證人。當天在場的警員。');
    Stage.show('C', 'cop', 'n');
    await TRIAL.objection({
      q: [['L', 'pros', 'n', '證人，自白書是他自己願意寫的，沒有錯吧？']],
      by: ['R', 'def', '他把答案放進問題裡了。'], yt: '請問他看到什麼。', nt: '證人，請回答。',
      y: [['L', 'pros', 'n', '……你看到他寫的時候，是什麼樣子？'], ['C', 'cop', 'n', '坐著寫。寫一寫，停一停。寫了很久。']],
      n: [['C', 'cop', 'n', '是。沒有錯。'], { i: '他回答的，是檢察官的句子。' }] });
    await TRIAL.objection({
      q: [['R', 'def', 'a', '他身上的傷，就是你們打的吧？']],
      by: ['L', 'pros', '這件事還沒有證據，他已經先下結論。'], yt: '請換個問法。', nt: '證人，請回答。',
      y: [['R', 'def', 'n', '他離開現場的時候，身上有哪些傷？'], ['C', 'cop', 's', '腳有受傷。……其他的，我沒有注意。']],
      n: [['C', 'cop', 'a', '沒有。沒有這種事。'], { i: '他答得很快。是因為真的沒有，還是因為早就想好了？' }] });
    await TRIAL.ask([
      { nm: '證人　警員', a: ['C', 'cop', 'n'], q: [
        { id: 'k1', t: '「寫自白書之前，有人告訴他可以不說話嗎？」', fx: { law: 1 }, a: [['C', 'cop', 'n', '照規定，都會講。']],
          fu: [{ t: '「錄影帶裡，沒有人講過這句話。」', need: 'd_video', fx: { rea: 1 }, a: [['C', 'cop', 's', '……'], ['C', 'cop', 's', '那，可能是漏掉了。']], i: '他說得很輕。好像漏掉的，只是一個章。' },
            { t: '「我問的不是規定。我問的是那一天。」', fx: { law: 1 }, a: [['C', 'cop', 'a', '……時間久了。我不敢確定。']] }] },
        { id: 'k2', t: '「他被帶走之後，有誰跟他在一起？」', a: [['C', 'cop', 'n', '很多人進進出出。那天晚上，大家都很亂。']],
          fu: [{ t: '「他進看守所的時候，左眼腫了，大腿有瘀青。」', need: 'd_injury', fx: { emp: 1 }, a: [['C', 'cop', 's', '我沒有看到。'], ['C', 'cop', 'a', '法官，那天晚上，我們死了一個人。']], i: '他說的是真的。可是，我問的也是真的。' },
            { t: '（不說話，等他。）', mute: '他看了一眼旁聽席的左邊，又轉回來。', a: [['C', 'cop', 's', '……我沒有別的要說了。']] }] }] },
      { nm: '被告', a: ['C', 'defD', 'n'], q: [
        { id: 'q1', t: '「你為什麼要寫自白書？」', a: [['C', 'defD', 's', '……我那時候很怕，腳又痛。他們叫我寫，我就寫了。']],
          fu: [{ t: '「當天下午，你就改口了。為什麼是下午？」', need: 'd_recant', a: [['C', 'defD', 's', '那時候，我比較不怕了。……我想，總會有人去驗那把槍吧。']] }] },
        { id: 'q2', t: '「你說被逼，那是誰逼你的？」', a: [['C', 'defD', 's', '我不知道名字。……我說了，也沒有人相信。']],
          fu: [{ t: '「你說不出名字，我要怎麼相信你？」', fx: { law: 1 }, a: [['C', 'defD', 'a', '……法官，我也想知道，你要怎樣才會相信我。']] }] },
        { id: 'q3', t: '「石先生有沒有把槍交給你？」', a: [['C', 'defD', 'n', '他有拿給我看過。後來他自己又拿回去打酒瓶了。']] },
        { id: 'q4', t: '「在檢察官面前，你為什麼也承認？」', a: [['C', 'defD', 's', '才過了兩個多小時，警察就站在旁邊。我還在怕，什麼都不敢改口。']] }] },
      { nm: '檢察官', a: ['L', 'pros'], q: [
        { id: 'p1', t: '「如果沒有自白，你還剩下什麼？」', fx: { rea: 1 }, a: [['L', 'pros', 'a', '有人看到槍交到他手上，他的手上也有火藥。']],
          fu: [{ t: '「沒開槍的朋友，手上也驗出火藥。」', need: 'd_gsr2', fx: { rea: 1 }, a: [['L', 'pros', 's', '……那個，我回去再補。']], i: '一條人命，他說，回去再補。' },
            { t: '「交槍的時間，是在石先生打酒瓶之前。」', need: 'd_handtime', fx: { rea: 1 }, a: [['L', 'pros', 'n', '那不代表後來沒有再交一次。']], i: '不代表沒有。可是，也沒有人看到有。' }] }] },
      { nm: '辯護人', a: ['R', 'def'], q: [
        { id: 'd1', t: '「還有什麼，是到現在都沒有查的？」', a: [['R', 'def', 'a', '槍在誰手上、從哪個位子開的，沒有人重新驗過、量過。']],
          fu: [{ t: '「為什麼到今天才說？」', a: [['R', 'def', 's', '每一次開庭，我都說了。']] }] }] }
    ], { st: D, n: 6, back: ['defD', 'n'] });
    Stage.hide('L'); await wait(250);
    await sp('L', 'famD', 's', '法官，他出門前說，巡完這班就回來。……我到現在，還會幫他留燈。');
    await sp('L', 'famD', 'a', '他承認過了。他自己承認過的啊。');
    const w = await pick('她在等你說話。', [
      { t: '「我會給您一個交代。」', fx: { emp: 1, pub: 1 } }, { t: '「我會把真相查清楚。」', fx: { rea: 1 } }, { t: '（點頭，不承諾任何事。）', fx: { law: 1 } }]);
    D.vow = w.t; logS('vow', '對家屬：' + w.t);
    await UI.say('審判長（王法官）', '被告，最後還有什麼話要說？', { who: null });
    Stage.focus('C');
    await sp('C', 'defD', 'a', '法官，拜託你，去驗槍、去量那個位子。我沒有開槍。');
    await TRIAL.close(['左邊的人先走。右邊的人，坐了很久才站起來。']);
    save();
  } },
  { n: '第五幕　情、理、法', async f() {
    Stage.bg('chambers'); Stage.show('L', 'zhou', 'a'); Stage.show('R', 'chen', 's');
    const D = G.D;
    await nar('門一關上，兩個人同時開口。');
    const v = await triPanel({
      k: 'd1', q: '被告說自白是被逼的。宣判日就在後天。你怎麼辦？',
      law: '他說被逼，卻說不出是誰。規則是給所有人用的，不能只聽他說。',
      emp: '她每天幫他留燈，等了三年多。再拖下去，對她太殘忍了。',
      rea: '早上承認，下午翻供。這兩個都是他說的，為什麼只相信早上那一個？',
      opts: [
        { t: '後天照樣宣判。相信那份自白。', drop: 'rea', v: 'use', cost: '判決書上多了一句：「他空口否認，不可信。」你心裡的那個問號，沒有寫進去。' },
        { t: '延後宣判，再查一件事。', drop: 'emp', v: 'delay', cost: '家屬接到通知，在電話裡沉默很久：「又要延？……好。」那盞燈，又多亮了好幾個月。' },
        { t: '不查了。這份自白，我不用。', drop: 'law', v: 'out', cost: '棒法官把筆放下：「沒查清楚就排除，最高法院會第三次退回來。你不是在保護他，你只是把問題丟給下一個人。」' }]
    });
    D.useConf = v;
    if (v === 'delay') { await nar('多了一次機會。'); await invest(D); }
    save();
  } },
  { n: '第六幕　宣判前夜', async f() {
    Stage.bg('night');
    await UI.panel(`<div class="wrap flood"><p class="kick">宣判前夜</p><h2>電話一直響</h2>${['記者：「王法官，明天會判死刑吧？」', '匿名信：「敢放人，就等著上報。」', '警界友人：「他才三十幾歲，小孩還那麼小。你懂的。」', '人權團體傳真：「請勿讓刑求取得的自白，奪走另一條命。」'].map((t, i) => `<p style="animation-delay:${i * .4}s">${t}</p>`).join('')}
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
    await nar('孩子睡了。');
    const v = await scalePanel(D.marks, D, '開槍的人，<b>確定是他嗎</b>？「很可能」還不夠。', {
      law: '刑事訴訟法第154條：被告未經審判證明有罪確定前，推定其為無罪；犯罪事實應依證據認定之，無證據不得認定犯罪事實。<span class="ez">白話：要拿出證據的是檢察官，不是他。證據不夠，就是無罪。</span>',
      l: '不是他／有疑', r: '就是他', L: '偏向有懷疑', R: '偏向就是他', a: '有疑', b: '是他',
      btn: [{ t: '我確定是他。有罪', v: 'guilty' }, { t: '我不敢確定。無罪', v: 'acquit' }]
    });
    D.v1 = v; D.lean1 = D.lean; D.gut1 = v;
    await inn(v === 'guilty' ? '我確定。……我把「確定」兩個字，又唸了一次。' : '明天，我要告訴等了三年多的家屬：我不知道是誰。');
    save();
  } },
  { n: '第八幕　合議庭', async f() {
    Stage.bg('chambers');
    const D = G.D, W = { marks: D.marks, concede: '「這一點，我也沒有把握。」' };
    await nar('門關上了。桌上那杯茶，沒有人碰。');
    G.zhou = 0; Stage.show('L', 'zhou'); Stage.show('R', 'chen');
    if (D.v1 === 'guilty') {
      await argue('chen', '他當天下午就改口，還要我們去驗槍。真的開過槍的人，會這樣要求嗎？', ['d_seq', 'd_hand'], ['d_conf', 'd_gsr', 'd_aut'], null, W);
      await nar('表決。有罪，2 比 1。咪法官反對。');
      await sp('L', 'zhou', 'n', '值勤中的警察，連開三槍。我認為是死刑。');
      await sp('R', 'chen', 's', '判錯十五年，還能把人放出來。判錯死刑呢？');
      D.s1 = await triPanel({
        k: 'd2', q: '有罪已經表決通過。剩下的，是他能不能活。',
        law: '不能因為心裡不安，就偷偷打折。有疑問，剛剛就該說無罪。',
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
      await nar(`表決。無罪，${n ? '3 比 0。棒法官沉默很久，也舉了手。' : '2 比 1。棒法官反對。'}`);
      if (!n) await sp('L', 'zhou', 'a', '希望我們是對的。如果錯了，我們就是放走了凶手。');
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
    Stage.bg('court'); Stage.show('C', 'defD', 'n');
    await nar('全場起立。'); Stage.zoom('C');
    await MOOD.verdict(D.s1 === 'acquit' ? '被告無罪。' : `被告殺人，處${V1[D.s1]}。`, { seal: '高等<br>法　院' }); Stage.zoom(null);
    if (D.s1 === 'acquit') { await nar('旁聽席很安靜。安靜了很久。'); await inn('他們等了三年多。我剛剛告訴他們，還要再等。'); }
    else { await sp('C', 'defD', 'a', '法官，我沒有開槍！'); await nar('你低頭收拾卷宗，不敢看任何一邊。'); }
    await nar(D.s1 === 'death' ? '2006年5月，最後一次上訴也失敗了。死刑，確定。' : '你的判決被推翻，換了另外三位法官。2006年5月，他還是被判死刑，再也不能上訴。');
    save();
  } },
  { n: '第十幕　五千多個日子', async f() {
    Stage.bg('night'); await daysPanel();
  } },
  { n: '第十一幕　另一位王法官', async f() {
    Stage.bg('chambers');
    await nar('2016年。同一個法院，同一間辦公室。你也姓王。但不是當年那一位。');
    await sp('L', 'zhou', 'n', '死刑確定十年了，現在有人要求重新審。提出來的……是檢察官。');
    await sp('R', 'chen', 'a', '檢察官自己來說，可能判錯了？');
    await sp('L', 'zhou', 'a', '判了就是判了。如果每件都能翻，家屬永遠等不到結束的那一天。');
    await sp('R', 'chen', 's', '他每天等的，也是「結束的那一天」。');
    const r = await pick('你翻開卷宗之前，心裡想的是——', [
      { t: '「當年的法官，一定也很認真。」', fx: { emp: 1 } }, { t: '「不管是誰簽的名，重新看一次。」', fx: { rea: 1 } }, { t: '「推翻前輩的判決，要有很硬的證據。」', fx: { law: 1 } }], true);
    logS('n16', '2016年重新接到這件案子時：' + r.t);
    save();
  } },
  { n: '第十二幕　同一份卷宗', async f() {
    Stage.bg('chambers'); Stage.clear();
    await dossier('閱卷室｜再審案（被告 簡先生，化名）', DOCS_E, G.D.R, 5);
    const D = G.D;
    if (D.R.marks.includes('e_hole')) await inn(D.marks.includes('d_photo') ? '照片編號十七。……當年，也有人盯著這張照片看過。' : '照片編號十七。它在卷宗裡，躺了十四年。');
    if (D.inv.length) await nar('一張泛黃的便條紙從卷宗裡掉出來。上面寫著：「沒查：' + INV.filter(x => !D.inv.includes(x.id)).map(x => x.t).join('、') + '」。');
    if (D.inv.length) await inn('原來，他也知道。');
    save();
  } },
  { n: '第十三幕　一瞬間', async f() {
    Stage.bg('ktv');
    await nar('你請人照著舊圖，把那個包廂重新搭起來。');
    G.D.room = await roomPanel(G.D);
    await inn({ sit: '我還是覺得是他。可是，有個地方卡住了。', move: '一瞬間，一條被打穿的腿，越過兩個人。……可能嗎？', other: '最說得通的那個人，已經不能說話了。', doubt: '我不知道是誰。但我不能說「確定是他」。' }[G.D.room]);
    save();
  } },
  { n: '第十四幕　一張自白', async f() {
    Stage.bg('night');
    await confPanel(G.D);
    const n = Object.values(G.D.conf).filter(x => x < 0).length;
    if (n >= 3) await inn('每一句，單獨看都像真的。合起來，卻不是那一夜。');
    const m = await pick('人，為什麼會承認自己沒做過的事？', [
      { t: '「因為怕。」', fx: { emp: 1 } }, { t: '「因為累了，想要一切停下來。」', fx: { emp: 1, tired: 1 } }, { t: '「一般人不會。除非真的做了。」', fx: { law: 1 } }], true);
    logS('why', '人為什麼會承認沒做過的事：' + m.t);
    save();
  } },
  { n: '第十五幕　再審庭', async f() {
    Stage.bg('court'); Stage.show('L', 'pros'); Stage.show('R', 'def'); Stage.show('C', 'defE', 'n');
    await TRIAL.open({ name: '簡先生，再審一案', rise: ['2017年。同一間法庭，同一個人。他的頭髮白了一半。'], say: '請坐。……被告，你可以回答，也可以不說話。',
      re: [['C', 'defE', 's', '這句話，當年沒有人跟我說過。']] });
    await sp('L', 'pros', 's', '檢察官的工作，不只是定人的罪。……請法院依法判決。');
    Stage.hide('R'); await wait(250);
    await sp('R', 'docF', 'n', '三槍同一個方向，連續射出。當年說的「開一槍、走過去、再補兩槍」，我認為不可能。');
    await TRIAL.objection({
      q: [['L', 'pros', 'n', '法醫，那麼依您推測，開槍的人是誰？']],
      soft: 1, by: ['C', 'defE', '……法官，這一題，我可以異議嗎？請不要再用猜的了。'], yt: '這一次，我們只問看得到的。', nt: '法醫，請回答。',
      y: [['L', 'pros', 's', '……我撤回。抱歉。']], n: [['R', 'docF', 'n', '我不推測人。我只看子彈。']] });
    await TRIAL.ask([
      { nm: '鑑定人　法醫', a: ['R', 'docF'], q: [
        { id: 'who', t: '「那麼，開槍的是石先生嗎？」', fx: { rea: 1 }, a: [['R', 'docF', 'n', '我只能說，子彈來自警察的右前方。那裡坐的是誰，科學沒辦法告訴您名字。']],
          fu: [{ t: '「石先生自己也中彈了。他還能開槍嗎？」', need: 'e_heart', fx: { rea: 1 }, a: [['R', 'docF', 'n', '中彈之後，人可能還能動。我只能說「可能」。']] }] },
        { id: 'why', t: '「當年的報告，為什麼會不一樣？」', fx: { rea: 1 }, a: [['R', 'docF', 'n', '當年只看了報告的文字。照片上的第二個洞，沒有人寫下來。']],
          fu: [{ t: '「有人看到，卻沒有寫？」', a: [['R', 'docF', 's', '也可能是，沒有人問。']] }] },
        { id: 'sure', t: '「您有幾成把握？」', fx: { law: 1 }, a: [['R', 'docF', 'n', '方向和連續射擊，我很有把握。是誰扣的扳機，我沒有辦法說。']] },
        { id: 'gsr', t: '「他手上的火藥，又怎麼說？」', fx: { rea: 1 }, a: [['R', 'docF', 'n', '那一晚，光警方就開了十九槍。火藥，可能沾到每個人手上。']] }] },
      { nm: '被告', a: ['C', 'defE', 'n'], q: [
        { id: 'e1', t: '「這些年，你是怎麼過的？」', fx: { emp: 1 }, a: [['C', 'defE', 's', '每天晚上，聽走廊的腳步聲。停在我門口，或是沒有停。']],
          fu: [{ t: '（不說話，等他。）', fx: { emp: 1 }, mute: '他把手放在桌上。那雙手，當年寫過一張自白書。', a: [['C', 'defE', 'n', '……法官，我現在聽到有人走路，還是會數。']] }] }] }
    ], { st: G.D.R, n: 3, back: ['defE', 'n'] });
    Stage.hide('R'); await wait(250);
    await sp('R', 'famD', 's', '十五年了。我們只想知道，是誰。……如果不是他，為什麼當年你們跟我們說是他？');
    const w = await pick('整個法庭很安靜。', [
      { t: '「對不起。這個問題，我們應該更早回答您。」', fx: { emp: 2 } }, { t: '「判決會寫清楚我們知道什麼，也寫清楚不知道什麼。」', fx: { rea: 1, law: 1 } }, { t: '（沒有回答。）', fx: { tired: 1 } }]);
    logS('fam2', '對等了十五年的家屬：' + w.t);
    await UI.say('審判長（王法官）', '被告，最後還有什麼話要說？', { who: null });
    await sp('C', 'defE', 's', '我當年說的，和今天說的一樣。我沒有開槍。');
    await TRIAL.close(['這一次，他也站著。沒有人扶他，也沒有人押著他。']);
    save();
  } },
  { n: '第十六幕　再一次，心證', async f() {
    Stage.bg('night'); const D = G.D, R = D.R;
    if (R.marks.length < 3) for (const c of ['e_same', 'e_conf', 'e_injury']) if (!R.marks.includes(c)) R.marks.push(c);
    D.v2 = await scalePanel(R.marks, R, '同樣的問題，再問一次：開槍的人，<b>確定是他嗎</b>？', {
      law: '罪證有疑，利歸被告：證據還有合理的懷疑時，應作有利被告的認定。被告不必證明自己清白。',
      l: '不是他／有疑', r: '就是他', L: '偏向有懷疑', R: '偏向就是他', a: '有疑', b: '是他',
      btn: [{ t: '我確定是他。維持有罪', v: 'guilty' }, { t: '我不敢確定。改判無罪', v: 'acquit' }]
    });
    D.want2 = D.v2;
    Stage.bg('chambers'); G.zhou = 0;
    const W = { marks: R.marks, concede: '「這一點，我說服不了你。」' };
    if (D.v2 === 'guilty') {
      await argue('chen', '三槍、一瞬間、同一個方向。請你告訴我，他是怎麼做到的？', [], ['e_conf', 'e_hand'], null, W);
      await sp('L', 'zhou', 's', '王法官，我一向不喜歡翻案。但這一次，我也沒辦法說是他。');
      await nar('表決。1 比 2。你輸了。無罪。');
      D.v2 = 'acquit'; D.dissent = true;
      await dissentPanel(D, [['棒法官', '無罪。'], ['咪法官', '無罪。']], ['疑點我都看到了。只是對我來說，還不夠推翻當年的結論。', '那三槍是怎麼開的，我說不出來。可是那份自白，我也還放不下。', '當年也有人看完整本卷宗，簽了名。要推翻他們，我需要更多。']);
      await inn('我要簽下一份自己不同意的判決。原來，是這種滋味。');
    } else {
      G.zhou = 1;
      await argue('zhou', '他自己承認過，還有人看過槍在他手上。這些，你要怎麼解釋？', ['e_rights', 'e_injury', 'e_same', 'e_drag'], ['e_blood', 'e_gsr', 'e_heart', 'e_hole', 'e_who'], [{ t: '「那是打酒瓶之前的事。之後，槍早就不在他手上了。」', c: '_g' }], W);
      await nar(`表決。無罪，${G.zhou >= 3 ? '3 比 0。' : '2 比 1。棒法官反對。'}`);
      if (G.zhou >= 3) await sp('L', 'zhou', 's', '守住法律，不等於守住錯的判決。……這句話，我想了一整晚。');
    }
    save();
  } },
  { n: '第十七幕　無罪，要怎麼寫', async f() {
    Stage.bg('chambers'); Stage.show('L', 'zhou', 'n'); Stage.show('R', 'chen', 's');
    const D = G.D;
    if (D.dissent) {
      await sp('R', 'chen', 'n', '王法官，這是我和棒法官的結論。要你替我們寫理由，不公平。我來寫吧。');
      D.by = (await pick('無罪的理由，誰來寫？', [{ t: '「麻煩你了。我只簽名。」', k: 'chen', fx: { tired: -1 } }, { t: '「我來寫。寫一次，也許我會懂。」', k: 'me', fx: { rea: 1 } }])).k;
      logS('by', D.by === 'chen' ? '自己不同意的那份判決，你請咪法官執筆。' : '自己不同意的那份判決，你還是親手寫了理由。');
    }
    if (D.by === 'chen') { D.write = 'sorry'; await nar('咪法官寫到很晚。最後一段，是向他道歉。你讀了兩遍，沒有改任何一個字。'); }
    else D.write = await triPanel({
      k: 'd3', q: '無罪，兩個字。可是，理由要怎麼寫？',
      law: '只能寫「不能證明是他」。沒有被審判過的人，我們不能說他有罪，就算他已經死了。',
      emp: '他被關了十幾年，等的不是「不能證明」。他想聽到的是：不是你做的。',
      rea: '最說得通的解釋，是石先生開的槍。明明看到了，為什麼不寫？',
      opts: [
        ...(D.dissent ? [{ t: '寫明：那份自白，我還是放不下。', no: '咪法官劃掉了：「這是你的意見，不是我們的結論。」' }] : []),
        { t: '只寫「不能證明是他」，其他不多說。', drop: 'emp', v: 'min', cost: '他讀完判決書，問律師：「所以……法官覺得是我，只是沒有證據嗎？」' },
        { t: '寫明：開槍的就是石先生。', drop: 'law', v: 'name', cost: '石先生的家人打電話來：「他死了，沒有律師，沒有開過庭。你們就這樣判他殺人？」' },
        { t: '寫「不是你」，並向被告致歉，但不交代是誰。', drop: 'rea', v: 'sorry', cost: '員警家屬把判決書翻到最後一頁：「那是誰？為什麼你們不說，還有一個問題沒解開？」' }]
    });
    const RS = [
      { t: '他的自白，不是自願說的，也和現場對不起來，不能拿來定罪。' }, { t: '三槍方向相同，而且是連著開的。原來的判決說他走過去補槍，和鑑定不合。' },
      { t: '證人所述交槍時點在槍戰之前，不足以證明槍戰時槍枝在被告持有中。' }, { t: '包廂內射擊多發，火藥殘跡有交互沾染之可能，不能據此認定被告開槍。' },
      { t: '只要還有合理的懷疑，就不能判一個人有罪。' }, { t: '被害人依法執行職務而殉職，其犧牲不因本判決而稍減。' }];
    const r = { rs: [0, 1, 4], ap: 'none' }; G.reasons = r.rs; G.rt = r.rs.map(i => RS[i].t); G.appx = r.ap; if (D.by === 'chen') G.reasons = G.rt = []; // 不是玩家寫的，上級審就不問。這一案的理由，剛才那個決定就是；不再請玩家挑一次
    const main = '原確定判決關於殺人部分撤銷。簡○○被訴殺人部分無罪。';
    await judgPanel('高等法院○○分院刑事判決', '簡○○（化名）', main, [...r.rs.map(i => RS[i].t), { min: '沒有辦法證明是他，所以，無罪。', name: '開槍的應該是石○○，不是他。', sorry: '對他失去的這些年，本院深感抱歉。' }[D.write],
      ...(r.ap === 'fam' ? ['本院亦盼相關機關持續查明真相，並協助被害人家屬。'] : r.ap === 'sys' ? ['本院亦盼相關機關檢討偵訊與鑑識程序，避免憾事重演。'] : [])], '高等<br>法　院', '理　由（節錄）', DNOTE(D));
    await signPanel({ h: '十一年後，同一個姓', main: '無罪。', ms: 3500, alt: '先停一下', lines: ['同一個位置，同一個姓。', '上一個名字的最後一筆，有一點抖。', '你簽得很慢。'] });
    Stage.bg('court'); Stage.show('C', 'defE', 'n');
    await nar('2017年10月26日。宣判庭。'); Stage.zoom('C');
    await MOOD.verdict('被告被訴殺人部分，無罪。', { seal: '高等<br>法　院' });
    await PLAY.safe(() => PLAY.tell());
    await sp('C', 'defE', 's', '……'); await nar('他沒有歡呼。他低下頭，站了很久。'); Stage.zoom(null);
    await inn('一個無罪，讓一個人自由，也讓一個家重新失去答案。');
    save();
  } },
  { n: '終章　電視機前', async f() {
    Stage.bg('night'); Stage.clear();
    await nar(`同一天晚上。一位退休很久的老先生，坐在電視機前面。他也姓${ME.s}。`);
    await inn(G.D.s1 === 'death' ? '你認得那個名字。你記得那支筆的重量。' : '你記得那個名字。你沒有判他死刑。可是，你也沒有把他救出來。');
    const r = await pick('電視上，他正走下法院的階梯。你——', [
      { t: '寫一封信給他。寫了三次，還是不知道怎麼開頭。', fx: { emp: 2 }, k: 'letter' }, { t: '把當年的判決書找出來，從第一頁重新讀。', fx: { rea: 2 }, k: 'read' },
      { t: '「我當年是依法判的。」你這樣告訴自己。', fx: { law: 1, tired: 1 }, k: 'law' }, { t: '關掉電視。', fx: { tired: 2 }, k: 'off' }]);
    G.D.end = r.k; logS('end', '退休後的你：' + r.t);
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
  if (D.dissent) n.push(row(false, '2017 年，你是少數', '你維持有罪，但必須解釋：接連的三槍、同一個方向，他怎麼做到？' + (D.dn ? `你在評議簿裡寫的是：「${D.dn}」` : '')));
  const nc = Object.values(D.conf).filter(x => x < 0).length;
  n.push(row(!(D.want2 === 'acquit' && nc === 0), '自白', `他的 ${CONF.length} 句自白，你有 ${nc} 句不信` + '。' + ({ use: '2005 年你採用了它。', delay: '2005 年你選擇延後再查。', out: '2005 年你沒查清楚就排除了它。' }[D.useConf] || '')));
  let cross = ''; const r1 = rec1();
  if (r1) cross = `<div class="ana"><h3>跨案對照</h3><p>第一案，你${r1.a ? '相信' : '沒有採信'}被告的處境足以減刑，判${r1.m}。第一案的被告承認了，她真的做了；這一案的被告也承認過，法院最後認定那份自白不能用。<b>「他自己都承認了」，從來不是答案，只是問題的開始。</b></p></div>`;
  const P = persona(), T = G.tri, K = { emp: '情', rea: '理', law: '法' }, top = Object.entries(T).sort((a, b) => b[1] - a[1])[0];
  return UI.panel(`<div class="wrap"><p class="kick">揭曉</p><h2>真實的結局：再審無罪</h2>
    <div class="vs"><div><small>新聞當天的直覺</small><b>${g === 999 ? '無期或死刑' : fmtM(g)}</b></div><div><small>2005 年的你</small><b>${V1[D.s1]}</b></div><div class="r"><small>當年真實判決</small><b>死刑</b></div><div class="g"><small>2017 年再審</small><b>無罪</b></div></div>
    <div class="real" data-top="0,4,8,9"><h3>真實案件經過（依再審判決書、公開資料與新聞）</h3><ul>
      <li>2002年1月，臺中一間 KTV 發生槍戰，一名員警殉職，開槍鬧事的男子也中彈死亡。同包廂的友人被控殺害員警，2006年5月死刑定讞。</li>
      <li>原確定判決認定：他先在座位上開一槍，員警倒地後再補兩槍。依據包括他在檢察官面前的自白、證人說詞、火藥殘跡與鑑定。</li>
      <li>2014年3月，監察院通過調查報告，質疑原判決：自白的任意性與真實性都有問題；開槍的位置與彈道沒有查明；槍枝在現場先被撿起、集中，沒有照標準程序保存。報告還指出，有一份2002年的鑑驗通知書沒有附在卷宗裡，法官當年看不到它。包廂裡另外兩位證人，也說自己被警察蒙眼毆打。監察院不是法院，這些是調查意見，最後仍要由再審法院認定。</li>
      <li>2016年3月，臺中高分檢檢察官依修正後的刑事訴訟法第420條聲請再審，媒體稱為檢方替定讞死囚聲請再審的首例。同年5月裁定再審、停止執行並釋放。</li>
      <li>2017年10月26日，臺中高分院改判無罪。<b>法院認定，那份自白是刑求取來的</b>：病歷沒有眼傷，寫自白書的錄影裡左眼已經紅腫，當晚入所檢查又發現大腿瘀傷；檢察官面前的自白，是同一股壓力的延續。內容也對不上：他說用改造手槍開兩槍，員警卻是被制式手槍打中三槍。</li>
      <li>兩份鑑定都認為三槍同方向、連續射擊，「移動後補槍」不成立。其中一份認為子彈來自被告的方向，另一份認為來自死亡男子的座位；法院綜合證詞與槍枝的使用情形，採後者。檢方未上訴，判決確定。</li>
      <li>有一位友人曾說「後兩槍應該是被告開的」，後來說明：那是警察分析給他聽、要他這樣說的。</li>
      <li>法官能不能審自己判過的案子？2023年憲法法庭112年憲判字第14號判決指出：參與過原確定判決的法官，在刑事再審時應自行迴避。這條規則在2016年還沒有寫進刑事訴訟法。</li>
      <li>他被關押的時間，媒體報導為 5,231 天。2018年，法院裁定給予刑事補償。</li>
      <li>殉職員警的家屬表示尊重判決、希望查明真相，也指出：國家對冤案受害人有補償，被害人家屬的權益卻缺乏保障。</li></ul></div>
    <div class="ana"><h3>回頭看你自己</h3><ul class="cks">${n.join('')}</ul></div>
    <div class="ana"><h3>情、理、法，你放下了誰？</h3><div class="tri mini">${['emp', 'rea', 'law'].map(k => `<div class="tc t-${k}"><b>${K[k]}</b><p>放下 ${T[k]} 次</p></div>`).join('')}</div>
      <p>${top[1] ? `你最常放下的是「${K[top[0]]}」。` : ''}沒有一個選項能三個都抱住。法官的壓力，不是不知道答案，而是知道每個答案都有代價，還是得簽名。</p></div>${cross}
    <div class="ana pers"><div>${radar()}</div><div><h3>你是：${P[0]}</h3><p>${P[1]}</p></div></div>
    <div class="ana"><h3>這些，不會寫進判決書</h3><ul>${G.log.map(x => `<li>${x.t}</li>`).join('')}</ul></div>
    <div class="ana"><h3>資料來源</h3><p class="note">為了不打擾當事人與家屬，判決與新聞只列出名稱，不附連結。</p><ul class="src">
      <li>司法院裁判書系統：再審無罪判決（臺中高分院105年度再字第3號）</li>
      <li>中央社：再審改判無罪</li>
      <li>報導者：再審無罪報導</li>
      <li>公視新聞網：再審判決、刑事補償</li>
      <li>臺中高分檢：聲請再審書</li>
      <li>監察院調查報告（2014年，公視新聞上傳的公布版）</li>
      <li><a href="https://www.president.gov.tw/PORTALS/0/BULLETINS/PAPER/PDF/7179-46.PDF" target="_blank" rel="noopener">總統府公報：刑事訴訟法第420條修正</a></li>
      <li><a href="https://www.judicial.gov.tw/tw/cp-1454-924642-0c111-1.html" target="_blank" rel="noopener">司法院：112年憲判字第14號（法官迴避）</a></li></ul>
      <p class="note">人名皆為化名；對話、證詞、電話、留言、三位法官與調查經過皆為改編，不代表當年承辦法官的想法或作為。再審判決依判決書關鍵段落整理；法院認定被告遭刑求，但無法查證是哪一位警察所為。監察院部分依調查報告公布版整理；刑事補償依新聞報導，未讀裁定全文。本作不構成法律意見。</p></div>
    <div class="bar"><span></span><button class="pri" id="go">繼續</button></div></div>`, staged);
}
