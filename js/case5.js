// 第五案｜五年（夏夜派對火災，近五百人死傷；法律的上限只有五年）。只放定義，由 story.js 載入。
// 人物、對話、留言皆為虛構改編；判決結果依公開報導。
const H0 = () => ({ opened: {}, marks: [], scale: {}, asked: [], chain: null, own: null, ear: [], wish: null, max: null, mens: null, m: null, fine: null, why: null, vote: null });
const NAME5 = { defG: '被告　紀先生', vic: '傷者　小語', dad: '家屬　羅爸爸' };
const CARDS5 = {
  h_know: { t: '他早就知道，色粉可能會燒起來' }, h_train: { t: '他沒有告訴現場的工作人員' },
  h_light: { t: '色粉和發燙的燈，沒有隔開' }, h_crowd: { t: '沒有人提醒買票進場的人' },
  h_toll: { t: '一個行為，十五人死亡、四百多人受傷' }, h_visit: { t: '出事之後，他一次也沒有去看過他們' },
  h_pay: { t: '到現在，沒有賠償' }, h_sorry: { t: '他道歉了，但很多人感受不到誠意' },
  h_friend: { t: '他說：我下台之後，是朋友自己決定要噴的' }, h_closed: { t: '他說：以為只有在密閉空間才危險' },
  h_admit: { t: '他在法庭上認錯了' }, h_clean: { t: '他以前沒有犯過罪' }, h_alone: { t: '朋友、噴粉的工讀生都沒有被起訴，只有他' }
};
const THINK5 = {
  h_know: '知道。這兩個字，比不知道重得多。', h_train: '站在最前面的人，是最不知道危險的人。', h_light: '兩樣東西，差了幾步路。',
  h_crowd: '買票進場的人，以為有人替他們想過了。', h_toll: '你把這個數字唸出聲音。唸完，才發現自己停了很久。', h_visit: '也許是不敢。可是等的人，不會知道是哪一種。',
  h_pay: '復健是用月算的，帳單也是。', h_sorry: '道歉有沒有誠意，法官要怎麼量？', h_friend: '他離開舞台了。責任也跟著離開了嗎？',
  h_closed: '你查了一下自己的常識。在讀這份卷宗之前，你也不知道。', h_admit: '認了罪，和認了錯，是同一件事嗎？', h_clean: '一個沒犯過罪的人，和一場這麼大的傷害。', h_alone: '一張被告席，坐不下那天晚上所有的疏忽。'
};
const DOCS_H = [
  { id: 'h1', t: '起訴書', l: [['p', '夏天的晚上，一場戶外色粉派對，快結束時起火。紀先生（化名）是主辦人，也是現場總指揮。'], ['m', 'h_toll', '十五人死亡，四百多人受傷。多半是二十歲上下的年輕人。']] },
  { id: 'h2', t: '起火經過', l: [['p', '色粉噴向舞台，飄進燈具，起火。火順著粉，很快燒開。'], ['m', 'h_light', '噴粉的地方，和發燙的燈，中間沒有隔開。'], ['m', 'h_friend', '他說：我下台之後，流程上沒有要噴粉。是朋友自己決定的。'], ['m', 'h_alone', '那位朋友、噴粉的工讀生，都沒有被起訴。']] },
  { id: 'h3', t: '籌備過程', l: [['m', 'h_know', '開會紀錄和訊息：活動之前，他就知道粉遇到高溫可能起火。'], ['m', 'h_closed', '他說：我以為在密閉的地方才危險。'], ['m', 'h_train', '他沒有把這件事，告訴現場的任何人。'], ['m', 'h_crowd', '買票進場的人，也沒有人提醒。']] },
  { id: 'h4', t: '案發之後', l: [['m', 'h_visit', '受傷的人出院、轉院、復健。他一次也沒有去看過他們。'], ['m', 'h_pay', '沒有賠償。'], ['m', 'h_sorry', '他在法庭上道歉，但很多人說，感受不到誠意。']] },
  { id: 'h5', t: '他這個人', l: [['m', 'h_admit', '他在法庭上認錯。'], ['m', 'h_clean', '他以前沒有犯過罪。']] },
  { id: 'h6', t: '咪法官的便條', l: [['p', '「最重五年。我查了三次。真的是五年。」下面還有一行，擦掉了，但看得出來：「五年要怎麼跟他們說？」']] }
];
const NEWS_H = [
  { k: 'H', h: '夏夜派對傳火警　大批年輕人送醫', s: '快訊｜某年六月，晚上九點', c: ['我妹妹在那裡，電話打不通', '附近醫院都在找人手，拜託讓路', '有誰認得穿白色上衣的女生，請聯絡我', '先不要罵，先救人'] },
  { k: 'H2', h: '主辦人遭起訴　業務過失致死最重判五年', s: '數月後｜司法新聞', c: ['五年？我看錯了嗎', '十五個家庭，換五年', '法官敢這樣判，就是跟大家作對', '有人知道為什麼是五年嗎？'] }
];

// ── 面板：骨牌（抽掉哪一環，火就不會燒起來） ──
const LINK = [
  { t: '決定使用色粉', r: '換一種表演，後面的骨牌就都不會倒。', own: 1, y: '活動用什麼、怎麼用，由他拍板。' },
  { t: '沒有告訴現場人員', r: '站在台上的人如果知道，也許就不會按下去。', own: 1, y: '知道風險的人，有義務讓別人也知道。' },
  { t: '粉和燈離得太近', r: '隔開幾公尺，粉就碰不到高溫。', own: 1, y: '舞台怎麼擺，是總指揮的事。' },
  { t: '沒有提醒買票的人', r: '有人會站遠一點，有人會早一點離開。', own: 1, y: '買票進場的人，只能相信主辦的人。' },
  { t: '離台前沒有交代', r: '一句「我下台後，不要再噴」，幾秒鐘就說完了。', own: 1, y: '他人離開了，但他仍是現場負責的人。' },
  { t: '有人朝舞台噴粉', r: '那個人停手，火就不會在這一刻燒起來。', own: 0, y: '噴粉的人不是他。那個人，也從來沒有被告知過危險。' }
];
function chainPanel(H) {
  return UI.panel(`<div class="wrap scw dayw"><h2>六張骨牌</h2><div class="dmn" aria-hidden="true">${LINK.map((x, i) => `<i><b>${i + 1}</b></i>`).join('')}<em></em></div><div id="put"></div></div>`, (p, done) => {
    const dm = [...p.querySelectorAll('.dmn i')], box = p.querySelector('.dmn'), put = p.querySelector('#put'), own = []; let tm = [];
    const run = cut => {
      tm.forEach(clearTimeout); tm = []; box.classList.remove('lit'); dm.forEach(d => d.className = '');
      if (cut >= 0) dm[cut].classList.add('gone');
      for (let i = 0; i < (cut < 0 ? 6 : cut); i++) tm.push(setTimeout(() => { dm[i].classList.add('fall'); UI.sfx('tick'); }, RM ? 0 : 200 + i * 130));
      if (cut < 0) tm.push(setTimeout(() => box.classList.add('lit'), RM ? 0 : 1100));
    };
    const show = () => {
      const i = own.length, x = LINK[i]; run(i);
      put.innerHTML = `<div class="d1"><p class="kick">抽掉這一張：${x.t}</p><p class="big3">${x.r}</p><p class="q">這一張，該由他擋住嗎？</p>
        <button class="opt" data-v="1">該</button><button class="opt" data-v="0">不能算他的</button><p class="note">${i + 1}／6</p></div>`;
      put.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
        own.push(+b.dataset.v); UI.sfx('mark'); if (own.length < 6) return show();
        tm.forEach(clearTimeout); H.own = own; H.chain = own.filter((v, k) => v === LINK[k].own).length; save(); done();
      });
    };
    run(-1);
    put.innerHTML = '<div class="d1"><p class="big3">那天晚上，它們一張推倒一張。</p><button class="pri" id="go">抽掉一張看看</button></div>';
    put.querySelector('#go').onclick = show;
  });
}

// ── 面板：聽一場道歉 ──
const SORRY = [
  { t: '「造成這麼大的傷害，我很抱歉。」', a: '是道歉', b: '是場面話', r: '旁聽席有人閉上眼睛，有人把頭轉開。' },
  { t: '「這件事不是我一個人造成的。」', a: '是事實', b: '是推託', r: '這句話也許是真的。但聽的人，等的不是這一句。' },
  { t: '「我以為在戶外不會有事。」', a: '是解釋', b: '是藉口', r: '解釋和藉口，常常用的是同一句話。' },
  { t: '「我目前沒有能力賠償。」', a: '是困境', b: '是逃避', r: '書記官打字的聲音停了一下，又繼續。' }
];
function sorryPanel(H) {
  const out = {};
  return pairPanel('他站起來，說了四句話', SORRY.map((x, i) => ({ id: i, t: x.t, p: x.a, d: x.b })), out, '你聽見的是——', '', 1, '', '說不上來').then(() => { H.ear = SORRY.map((_, i) => out[i] || 0); save(); });
}

// ── 面板：一個行為，許多個名字 ──
function namesPanel(H) {
  return UI.panel(`<div class="wrap"><h2>每一盞燈，是一個人</h2><p class="lead">先別管法律。你想寫下幾年？</p>
    <canvas id="lamps" width="960" height="250" role="img" aria-label="許多盞小燈，每一盞代表一個人"></canvas>
    <p class="leanT" id="yr"></p><input type="range" id="sl" min="1" max="480" value="40" aria-label="你想寫下的年數"><div class="lim"><i></i><span>法律的上限在這裡</span></div>
    <div id="why" hidden><p class="cst"><b>筆停在五年</b>一場火，法律只算一次。不管名冊上有一個人，還是幾百個人，上限都是同一個數字。</p></div>
    <div class="bar"><span></span><button class="pri" id="go">寫進主文</button></div></div>`, (p, done) => {
    const c = p.querySelector('#lamps'), g = c.getContext('2d'), sl = p.querySelector('#sl'), yr = p.querySelector('#yr'), go = p.querySelector('#go');
    const N = 480, W = 40; let n = 0, thread = 0, at = false, end = false;
    const draw = t => {
      if (!c.isConnected) return;
      g.clearRect(0, 0, 960, 250);
      const k = RM ? N : Math.min(N, n += 5);
      if (at) thread = Math.min(1, thread + (RM ? 1 : .02));
      for (let i = 0; i < k; i++) {
        const x = 24 + (i % W) * 23.4, y = 24 + Math.floor(i / W) * 18.5, a = RM ? .8 : .62 + .28 * Math.sin(t / 900 + i * 1.7);
        if (thread && i % 6 === 0) { g.strokeStyle = `rgba(224,182,106,${.16 * thread})`; g.beginPath(); g.moveTo(480, 246); g.lineTo(480 + (x - 480) * thread, 246 + (y - 246) * thread); g.stroke(); }
        g.fillStyle = `rgba(255,217,138,${a * .22})`; g.beginPath(); g.arc(x, y, 6.5, 0, 7); g.fill();
        g.fillStyle = `rgba(255,232,184,${a})`; g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill();
      }
      if (!RM || at) requestAnimationFrame(draw);
    };
    draw(0);
    const upd = () => yr.textContent = `你想寫：${sl.value} 年`; sl.oninput = () => { upd(); UI.sfx('tick'); }; upd();
    go.onclick = () => {
      if (end) return done();
      H.wish = +sl.value; sl.disabled = true; go.disabled = true; at = true; if (RM) draw(0);
      const from = H.wish, t0 = performance.now(), T = RM ? 1 : 1100;
      const back = () => {
        const q = Math.min(1, (performance.now() - t0) / T), v = from <= 5 ? from : Math.round(from + (5 - from) * q * q);
        sl.value = v; yr.textContent = `主文：${v} 年`;
        if (q < 1) return setTimeout(back, 30);
        UI.sfx('thud'); p.querySelector('.lim').classList.add('hit'); if (!RM) p.querySelector('.wrap').animate([{ transform: 'none' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], 260);
        const w = p.querySelector('#why'); if (from <= 5) w.querySelector('b').textContent = '你沒有碰到上限'; w.hidden = false;
        end = true; go.disabled = false; go.textContent = '闔上名冊'; save(); w.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' });
      };
      back();
    };
  });
}

// ── 面板：五年之內 ──
const FULL = [{ k: 'toll', t: '傷亡這麼重，已經沒有更重的情形可以留給上限' }, { k: 'att', t: '沒有探視、沒有賠償，看不到真正的悔悟' }, { k: 'duty', t: '明知有風險，卻沒有做任何防範' }];
const ROOM = [{ k: 'adm', t: '他在法庭上坦承犯行，也沒有前科' }, { k: 'many', t: '釀成這場火的，不只他一個人的疏忽' }, { k: 'last', t: '上限要留給情節更惡劣的人' }];
function capPanel(H) {
  return UI.panel(`<div class="wrap scw dayw"><h2>五年之內</h2><div class="capt"><i id="fill"></i><b>5年</b></div><p class="leanT" id="yt" aria-live="polite"></p>
    <div id="put"><input type="range" id="sl" min="2" max="60" step="1" value="48" aria-label="你的刑期（月）"><button class="pri" id="go">就是這個數字</button></div></div>`, (p, done) => {
    const sl = p.querySelector('#sl'), put = p.querySelector('#put'); let was = 0;
    const upd = () => {
      const m = +sl.value; if (m === 60 && was !== 60) UI.sfx('thud'); was = m;
      p.querySelector('#yt').textContent = `${fmtM(m)}${m === 60 ? '（到頂了）' : m >= 54 ? `（離上限 ${60 - m} 個月）` : ''}`; p.querySelector('#fill').style.width = m / 60 * 100 + '%'; p.querySelector('.capt').classList.toggle('full', m === 60);
    };
    const ask = (q, note, L, f) => {
      put.innerHTML = `<div class="d1"><p class="big3">${q}</p>${L.map((x, i) => `<button class="opt" data-w="${i}">${x.t}</button>`).join('')}${note ? `<p class="note">${note}</p>` : ''}</div>`;
      put.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { UI.sfx('mark'); f(L[+b.dataset.w].k); });
    };
    sl.oninput = upd; upd();
    p.querySelector('#go').onclick = () => {
      const m = +sl.value; UI.sfx('mark');
      ask(m === 60 ? '判到頂。最主要是因為——' : `留下的這 ${fmtM(60 - m)}，是為了什麼？`, '', m === 60 ? FULL : ROOM, why =>
        ask('要再加罰金嗎？', '罰金是繳給國家的，不會到他們手上。', [{ k: 0, t: '不加' }, { k: 3, t: '3萬元' }, { k: 6, t: '6萬元' }, { k: 9, t: '9萬元，最高了' }], fine => done({ m, fine, why })));
    };
  });
}

const TRI5 = {
  k: 'h1', q: '近五百人死傷。上限五年。明天就要合議了，你先聽誰的？',
  law: '沒有法律規定的刑，一天都不能多判。今天為了他們破例，明天就能為了別人破例。',
  emp: '你要我看著那些孩子的爸媽，說「法律就是這樣」嗎？',
  rea: '判到頂，也補不回來。不判到頂，要說得出留給誰。難的不是數字，是那個理由。',
  opts: [
    { t: '法律給我多少，我就用到滿。這是我唯一能給他們的。', drop: 'rea', cost: '你想起自己說過：刑度是算出來的，不是喊出來的。今晚，你沒有算。' },
    { t: '照一般的案子來判，不能因為大家生氣就加重。', drop: 'emp', cost: '咪法官：「這不是輿論。輿論沒有名字，名冊上有。」' },
    { t: '五年根本不合理。我想在判決裡寫：這條法律錯了。', drop: 'law', cost: '棒法官：「你可以寫法律不夠。但主文那一行，你還是只能寫法律。」' }]
};
const fineH = H => H.fine ? `，併科罰金新臺幣${{ 3: '參', 6: '陸', 9: '玖' }[H.fine]}萬元` : '';

const ACTS5 = [
  { n: '序　民眾之眼', async f() {
    Stage.bg('metro');
    await nar('六月的星期六，晚上九點。你在回家的捷運上，手機開始震動，停不下來。');
    await newsPanel(NEWS_H, '某年夏天', '第一則，是那天晚上。第二則，是幾個月後。');
        await nar('那一整夜，城市裡都是救護車的聲音。');
  } },
  { n: '第一幕　抽到這個案子', async f() {
    Stage.bg('chambers');
        await sp('L', 'zhou', 'n', '卷宗用推車送來的，推了三趟。光是診斷證明，就裝滿一個書櫃。');
    await sp('R', 'chen', 's', '我把被害人名冊影印了一份。影印機跑了很久，我站在旁邊，沒有辦法走開。');
    const r = await pick('三車卷宗停在門口。你先伸手拿的是——', [
      { t: '起火的報告。「先弄清楚，發生了什麼。」', fx: { rea: 1 } },
      { t: '那份影印的名冊。「先知道，他們是誰。」', fx: { emp: 1 } },
      { t: '起訴書。「先看清楚，他被告的是什麼。」', fx: { law: 1 } }], true);
    logS('h0', '三車卷宗，你先拿了' + r.t); save();
  } },
  { n: '第二幕　三車卷宗', async f() {
    const H = G.H;
    Stage.bg('chambers'); Stage.clear();
    await dossier('刑事卷宗｜業務過失致死案（被告 紀先生，化名）', DOCS_H, H, 5);
    if (H.marks.length < 3) for (const c of ['h_know', 'h_toll', 'h_admit']) if (H.marks.length < 3 && !H.marks.includes(c)) H.marks.push(c);
    await inn(H.marks.includes('h_alone') ? '被告席上只有一個人。這件事，你畫了線。' : H.marks.includes('h_toll') ? '那個數字，你圈了兩次。' : '你翻到最後一頁，又翻回第一頁。');
    save();
  } },
  { n: '第三幕　六張骨牌', async f() {
    const H = G.H;
    Stage.bg('stage'); Stage.clear();
    await nar('你們到了現場。舞台還在，燈已經關了。');
    await sp('R', 'chen', 'n', '我一直在想：如果那天有一個人，多說一句話。');
    Stage.clear();
    await chainPanel(H);
    await inn('抽掉哪一張，都不會有這場火。所以每一個人都可以說：「又不是只有我。」');
    logS('h_chain', `六張骨牌裡，你認為他該擋住 ${H.own.reduce((a, b) => a + b, 0)} 張。`); save();
  } },
  { n: '第四幕　法庭', async f() {
    const H = G.H;
    Stage.bg('court'); Stage.clear();
    Stage.show('L', 'pros'); Stage.show('R', 'def'); Stage.show('C', 'defG', 'n');
    await TRIAL.open({ name: '紀先生，涉嫌業務過失致死一案', rise: ['旁聽席坐不下。有人坐著輪椅來，有人抱著相片來。', '有些人站不起來。你對他們點點頭，示意不用站。'] });
    await sp('L', 'pros', 'a', '他知道會有危險，卻沒有告訴任何人。買票的人不知道，噴粉的人也不知道。');
    await sp('R', 'def', 'n', '他有疏失，他認。但噴粉的不是他，按下去的那一刻，他也不在台上。');
    await sp('C', 'defG', 's', '……我承認有過失。');
    await TRIAL.order(['旁聽席有人說：「十五條命，就換這三個字？」沒有人制止他。'], [
      { t: '敲槌：「我知道。但請先讓我問完。」', bang: 1, fx: { law: 1 }, a: ['那個人沒有再說話，只是把相片轉過來，朝著你。'] },
      { t: '不敲槌，等他說完。', fx: { emp: 1 }, a: ['他沒有再說下去。整個法庭，都在等他坐下。'] },
      { t: '「被告，你聽到了嗎？」', fx: { rea: 1 }, a: [['C', 'defG', 's', '……聽到了。']] }]);
    await TRIAL.objection({
      q: [['L', 'pros', 'a', '你是不是為了省錢，才沒有做安全措施？']],
      by: ['R', 'def', '卷裡沒有這種證據，他自己加上去的。'], yt: '請問有證據的事。', nt: '被告，請回答。',
      y: [['L', 'pros', 'n', '……那天，現場的安全，是誰在管？'], ['C', 'defG', 's', '……是我。']],
      n: [['C', 'defG', 'a', '不是！我只是……沒有想到。'], { i: '沒有證據的問題，也會留在大家心裡。明天的標題，大概就是「省錢」。' }] });
    await TRIAL.objection({
      q: [['R', 'def', 'n', '這段時間，你自己也很不好受，對吧？']],
      by: ['L', 'pros', '他把答案都幫他準備好了。'], yt: '請讓他自己說。', nt: '被告，請回答。',
      y: [['R', 'def', 'n', '這段時間，你都在想什麼？'], ['C', 'defG', 's', '……想那天，如果我多講一句話。']],
      n: [['C', 'defG', 's', '……我沒有資格說這個。']] });
    await TRIAL.ask([
      { nm: '被告', a: ['C', 'defG', 'n'], q: [
        { id: 'tell', t: '「你知道有風險，為什麼沒有告訴工作人員？」', a: [['C', 'defG', 'a', '我以為……那是在室內才要注意的事。我沒有想到要特別講。']],
          fu: [{ t: '「『只有室內才危險』，是誰告訴你的？」', need: 'h_closed', fx: { rea: 1 }, a: [['C', 'defG', 's', '……沒有人。是我自己這樣想的。']], i: '他沒有去問，也沒有人提醒他要問。' },
            { t: '「你有懷疑過嗎？哪怕一秒鐘。」', fx: { law: 1 }, a: [['C', 'defG', 's', '……'], ['C', 'defG', 'a', '有。我想說，應該不會那麼剛好。']] }] },
        { id: 'leave', t: '「你下台的時候，有沒有交代不要再噴？」', a: [['C', 'defG', 's', '……沒有。我以為大家都知道流程。']],
          fu: [{ t: '「你說是朋友決定要噴的。那誰可以叫他停？」', need: 'h_friend', fx: { law: 1 }, a: [['C', 'defG', 's', '……我。']] }] },
        { id: 'visit', t: '「這段時間，你有沒有去看過他們？」', a: [['C', 'defG', 's', '沒有。我不知道去了要說什麼。我怕他們看到我，會更難過。']],
          fu: [{ t: '「到現在，也沒有賠償。」', need: 'h_pay', fx: { emp: 1 }, a: [['C', 'defG', 'a', '那個數字，我一輩子都賠不起。'], ['C', 'defG', 's', '……我知道。賠不起，和沒去看他們，是兩件事。']] }] },
        { id: 'who', t: '「你覺得，這場火是誰的責任？」', a: [['C', 'defG', 'a', '我有責任。可是……不應該只有我站在這裡。']],
          fu: [{ t: '「其他人都沒有被起訴。你覺得不公平？」', need: 'h_alone', fx: { rea: 1 }, a: [['C', 'defG', 's', '……有一點。'], ['C', 'defG', 's', '可是在這裡講公平，我講不出口。']] }] }] },
      { nm: '檢察官', a: ['L', 'pros'], q: [
        { id: 'pros', t: '「出事的時候他不在台上，為什麼還要負責？」', a: [['L', 'pros', 'a', '他是現場的總指揮。人離開了，責任沒有跟著離開。']],
          fu: [{ t: '「那為什麼，只有他一個人坐在這裡？」', need: 'h_alone', fx: { pub: 1 }, a: [['L', 'pros', 'n', '證據到哪裡，我們就起訴到哪裡。'], ['L', 'pros', 's', '……我知道，很多人不滿意這個答案。']] }] }] },
      { nm: '辯護人', a: ['R', 'def'], q: [
        { id: 'def', t: '「你希望我們在五年以內，看見什麼？」', a: [['R', 'def', 'n', '他是疏忽，不是故意。請把這兩件事分開看。']],
          fu: [{ t: '「十五個人。五年，你覺得夠嗎？」', fx: { emp: 1 }, a: [['R', 'def', 's', '不夠。'], ['R', 'def', 's', '可是法官，多少才夠？']] }] }] }
    ], { st: H, n: 6 });
    Stage.clear();
    await sp('C', 'vic', 'n', '法官好。我本來想請媽媽代替我來，後來想，還是自己說。');
    await sp('C', 'vic', 's', '那天我朋友生日，票是我買的。我每天都會想到這件事。');
    await sp('C', 'vic', 'a', '大家都叫我加油。我有在加油。但是，我也想要有人告訴我，這件事不是我們的錯。');
    const a = await pick('她說完，沒有馬上坐下。她在等你說話。', [
      { t: '「你們買票去參加一場活動，沒有做錯任何事。」', fx: { emp: 2 }, k: 'say' },
      { t: '「謝謝你親自來。你說的話，都會記在筆錄裡。」', fx: { rea: 1, law: 1 }, k: 'rec' },
      { t: '（點點頭，請她慢慢坐下。）', fx: { tired: 1 }, k: 'nod' }]);
    logS('h_vic', '小語等你說話，你' + (a.k === 'nod' ? '點了點頭。' : '說：' + a.t));
    await sp('C', 'vic', a.k === 'nod' ? 's' : 'n', a.k === 'say' ? '……謝謝。我會跟他們說，是法官說的。' : a.k === 'rec' ? '好。那請幫我寫清楚一點。' : '……好。');
    await sp('C', 'dad', 'n', '我沒有要說很久。我女兒那天出門，我跟她說，早點回來。');
    await sp('C', 'dad', 's', '我去查了，最重五年。法官，我不懂法律。我只是想問，五年是怎麼算出來的？');
    await inn('我知道法條怎麼寫。可是他問的，不是那個。');
    logS('h_dad', '羅爸爸問：「五年是怎麼算出來的？」你沒有回答。'); save();
  } },
  { n: '第五幕　最後陳述', async f() {
    const H = G.H;
    Stage.bg('court'); Stage.clear();
    await sp('C', 'defG', 's', '我想對大家說幾句話。');
    Stage.clear();
    await sorryPanel(H);
    const n = H.ear.filter(x => x > 0).length;
    await inn(n >= 3 ? '我大多相信了他。希望不是因為我累了。' : n >= 2 ? '同一個人，可以一邊道歉，一邊保護自己。' : '我不太相信他。可是，不相信也要說得出理由。');
    Stage.show('C', 'defG', 's');
    await TRIAL.close(['輪椅先出去。每一台經過你面前的時候，你都沒有坐下。']);
    logS('h_ear', `四句最後陳述，你往好的方向聽了 ${n} 句。`); save();
  } },
  { n: '第六幕　第一夜', async f() {
    Stage.bg('care'); Stage.clear();
    await nar('安養院。電視重播著那天的畫面。母親問：「那些孩子，後來有沒有回家？」');
    const a = await pick('你——', [
      { t: '「大部分都回家了，媽。有幾個，沒有。」', fx: { emp: 1, rea: 1 }, k: 1 },
      { t: '「都回家了。」', fx: { emp: 1, tired: 1 }, k: 2 },
      { t: '「我正在處理這件事。」', fx: { law: 1 }, k: 3 }]);
    await nar(a.k === 1 ? '母親點點頭，把自己的毯子推過來一點：「那他們的媽媽，會冷。」' : a.k === 2 ? '母親笑了：「那就好。燈不要關，還有人在路上。」' : '母親看著你，像看著一個陌生的公務員：「那麻煩你了。」');
    logS('h_mom', '母親問那些孩子有沒有回家，你說：' + a.t);
    await nar('回家的路上，經過一間還亮著燈的醫院。你把車停在路邊，坐了十分鐘。'); save();
  } },
  { n: '第七幕　情・理・法', async f() {
    Stage.bg('night'); Stage.clear();
    await triPanel(TRI5); save();
  } },
  { n: '第八幕　名冊', async f() {
    const H = G.H;
    Stage.bg('night'); Stage.clear();
    await namesPanel(H);
    await inn(H.wish > 5 ? `我想寫${H.wish}年。我能寫的，是五年。` : '我想寫的，本來就在五年裡面。可是，他們會懂嗎？');
    logS('h_wish', `看著名冊，你想寫的是 ${H.wish} 年。`); save();
  } },
  { n: '第九幕　心證', async f() {
    const H = G.H;
    Stage.bg('night'); Stage.clear();
    H.max = await scalePanel(H.marks, H, '五年。<b>要判到頂嗎</b>？', {
      law: '刑法第57條：量刑要看疏忽有多嚴重、傷害有多大、事後的態度，也要看他這個人。', l: '留一點', r: '判到頂', L: '偏向留一點', R: '偏向判到頂', a: '從輕', b: '從重',
      btn: [{ t: '判到頂', v: true }, { t: '留一點', v: false }]
    });
    save();
  } },
  { n: '第十幕　合議', async f() {
    const H = G.H, W = { marks: H.marks, concede: '「這一點，我還沒有想清楚。」' };
    Stage.bg('chambers'); Stage.clear();
    await nar('三個人，一壺已經涼掉的茶。');
    await sp('R', 'chen', 'a', '外面每個人都在問：死了這麼多人，為什麼不是殺人罪？');
    const e = await pick('審判長怎麼說？', [
      { t: '「他想過會有危險，但他相信不會發生。」', k: 2, fx: { law: 1, rea: 1 } },
      { t: '「他根本沒有想到。」', k: 1, fx: { law: 1 } },
      { t: '「明知危險還去做，跟故意沒有兩樣。」', k: 0, fx: { emp: 1 } }]);
    H.mens = e.k;
    await sp('L', 'zhou', e.k === 2 ? 'n' : 'a', ['要說他故意，得證明他覺得燒起來也無所謂。卷宗裡，沒有。', '不對。他知道。他只是相信不會發生。', '所以是過失，不是故意。……外面的人，聽得進去嗎？'][e.k]);
    await argue('zhou', '噴粉的是別人，他那時候不在台上。這樣，還能怪他嗎？', ['h_know', 'h_train', 'h_light'], ['h_crowd'], [{ t: '「他離開的是舞台，不是責任。」', c: '_g', fx: { rea: 1 } }], W);
    if (H.max) await argue('zhou', '判到頂？那他認錯，就一點意義都沒有了？以後誰還要認？', ['h_visit', 'h_pay', 'h_sorry', 'h_toll'], ['h_know'], [{ t: '「有意義。只是和這本名冊放在一起，它太輕了。」', c: '_g', fx: { law: 1 } }], W);
    else await argue('chen', '十五個家庭。你要留的那幾個月，是留給誰的？', ['h_admit', 'h_clean'], ['h_alone', 'h_closed', 'h_friend'], [{ t: '「留給下一個肯認錯的人。不然，以後的家屬連一句實話都聽不到。」', c: '_g', fx: { rea: 1 } }], W);
    H.vote = G.zhou >= 3 ? 3 : 2;
    await sp('L', 'zhou', 'n', H.vote === 3 ? '好。我跟你。' : '我不同意。二比一，照你的走。');
    await sp('R', 'chen', 's', H.max ? '……就算判到頂，他們還是會問，為什麼只有這樣。' : '……好。可是宣判那天，你要看著他們說。');
    logS('h_vote', H.vote === 3 ? '三位法官意見一致。' : '二比一。評議簿上，留下了不同意見。'); save();
  } },
  { n: '第十一幕　五年之內', async f() {
    const H = G.H;
    Stage.bg('chambers'); Stage.clear();
    const r = await capPanel(H); Object.assign(H, r);
    await inn(r.m === 60 ? '推到底了。後面，什麼都沒有。' : `${fmtM(60 - r.m)}。我留下來的這一段，明天每一家報紙都會拿出來算。`);
    logS('h_m', `你判了${fmtM(r.m)}${r.fine ? `，再加罰金${r.fine}萬元` : ''}。`); save();
  } },
  { n: '第十二幕　判決', async f() {
    const H = G.H;
    Stage.bg('chambers'); Stage.clear();
    const RS = [
      { t: '他知道色粉可能會燒起來，卻沒有告訴任何人，也沒有把粉和燈隔開。' },
      { t: '他雖然離開舞台，仍是現場的總指揮。責任沒有跟著離開。' },
      { t: '他們大多很年輕。這些苦，不是刑期能衡量的。' },
      { t: '他認了錯，以前也沒有犯過罪。' },
      { t: '出事之後，他沒有去看過他們，也沒有賠償。' },
      { t: '買票去參加活動的人，沒有做錯任何事。' }];
    const r = await reasonsPanel(RS, [{ k: 'none', t: '不多寫' }, { k: 'cap', t: '多寫一句：五年夠不夠，請立法的人想一想' }, { k: 'safe', t: '多寫一句：安全，不能只靠一個人' }], 'none');
    G.reasons = r.rs; G.appx = r.ap;
    const main = `紀○○犯業務過失致死罪，處有期徒刑${fmtM(H.m)}${fineH(H)}。`;
    await judgPanel('○○地方法院刑事判決', '紀○○（化名）', main, [...r.rs.map(i => RS[i].t),
      ...(r.ap === 'cap' ? ['法律給我們的上限，只有五年。夠不夠，請立法的人想一想。'] : r.ap === 'safe' ? ['只要有一個人多問一句，這場火就可能不會發生。'] : [])], '○○<br>地方法院');
    Stage.bg('court'); Stage.show('C', 'defG', 'n');
    await nar('全場起立。站不起來的人，坐著。');
    Stage.zoom('C');
    await MOOD.verdict(`被告犯業務過失致死罪，處有期徒刑${fmtM(H.m)}${fineH(H)}。`, { sit: [1, 3, 4] }); Stage.zoom(null);
    await PLAY.safe(() => PLAY.tell());
    await nar('沒有人喊叫。整個法庭，安靜了很久。');
    await inn('我準備好被罵。我沒有準備好，這麼安靜。');
    const w = await pick('人慢慢散了。最後一排，羅爸爸還站在那裡。', [
      { t: '「這個數字，不是您女兒的價值。它只是法律能寫的最大的字。」', no: '「這個數字，不是您女兒的價值。法律沒有一個字，寫得出那個。」', fx: { emp: 2 } },
      { t: '「每一頁，我們都想過。請您慢慢看。」', fx: { rea: 1, law: 1 } },
      { t: '（向旁聽席鞠了一個躬。法官通常不這麼做。）', fx: { emp: 1, tired: 1 } }].map(o => o.no && H.m < 60 ? { ...o, t: o.no } : o));
    logS('words', '宣判後：' + w.t); save();
  } },
  { n: '第十三幕　幾年以後', async f() {
    const H = G.H;
    Stage.bg('chambers'); Stage.clear();
    await nar('過了幾年。法律改了。');
    await sp('L', 'zhou', 'n', '新的條文出來了。最重，還是五年。');
    await sp('R', 'chen', 's', '所以如果再發生一次……我們還是會坐在這裡，看著同一個數字。');
    const r = await pick('你把新的條文夾進舊卷宗裡。你想——', [
      { t: '「刑度會不會改，是立法的事。把理由寫清楚，是我的事。」', fx: { law: 1 } },
      { t: '「比起多判幾年，我更希望下一次有人先喊停。」', fx: { rea: 1 } },
      { t: '「羅爸爸的那一題，我到現在還是不會。」', fx: { emp: 1 } }], true);
    logS('h_end', r.t);
    await nar('抽屜裡有一張卡片，沒有署名，只寫了一行字：「我今天自己走到公車站了。」');
    await revealH();
  } }
];

function revealH() {
  const H = G.H, m = H.m, gap = m - 60, n = [], P = persona(), T = G.tri, K = { emp: '情', rea: '理', law: '法' };
  const row = (ok, h, t) => n.push(`<li class="ck ${ok ? 'ok' : 'ng'}"><b>${h}</b>${t}</li>`);
  row(H.chain >= 5, '責任的邊界', H.chain >= 5 ? '你和法院的看法差不多：他沒有噴粉，但前面那幾張，該由他擋住。' : `六張骨牌，你和法院的看法有 ${6 - H.chain} 張不同。外面的人問「是誰害的」，法院問「誰該擋住」。`);
  row(H.mens === 2, '為什麼不是殺人罪？', H.mens === 2 ? '你說的，和法律用的字一樣。外面的人聽完，很多還是不能接受。' : '法律看的是：他想過可能會發生，但相信不會。那叫過失。外面很多人聽到這裡，還是不能接受。你也是嗎？');
  row(!H.max === (m < 60), '前一晚和主文', !H.max === (m < 60) ? '你前一晚的想法，和最後寫下的刑度一致。' : H.max ? '你本來決定判到頂，最後卻留了一段。是合議改變了你，還是那支筆？' : '你本來想留有餘地，最後還是判到了頂。要說得出，是什麼讓你改變。');
  const lean = H.lean || 0; if ((H.max && lean > 1) || (!H.max && lean < -1)) row(false, '天平與決定', '你的證據卡往一邊倒，你的決定卻在另一邊。拉住你的，是什麼？');
  const pos = H.ear.filter(x => x > 0).length, w = H.why;
  if ((w === 'att' && pos >= 3) || (w === 'adm' && pos <= 1)) row(false, '你聽見的道歉', w === 'att' ? '最後陳述時你大多相信他，量刑時卻說看不到悔悟。' : '最後陳述時你大多不相信他，量刑時卻以坦承作為留有餘地的理由。');
  row(true, '想寫的，和能寫的', H.wish > 5 ? `你看著名冊，想寫${H.wish}年；主文上，是${fmtM(m)}。這個差距不是你的錯，也不是假的。` : `你看著名冊，想寫${H.wish}年；主文上，是${fmtM(m)}。`);
  const r1 = rec1();
  const cross = r1 ? `<div class="ana"><h3>跨案對照</h3><p>第一案，一個人過世，法律的起點是十年，你一直在找減輕的理由，最後判${r1.m}。這一案，十五個人過世，法律的終點是五年，你判${fmtM(m)}。<b>故意和過失，讓兩把尺的刻度完全不同。你覺得這樣合理嗎？</b></p></div>` : '';
  return UI.panel(`<div class="wrap"><p class="kick">揭曉</p><h2>真實的判決：有期徒刑5年，併科罰金9萬元</h2>
    ${bars([{ t: '第一則新聞的直覺', m: G.gut.H, v: fmtM(G.gut.H), c: 'g' }, { t: '第二則新聞的直覺', m: G.gut.H2, v: fmtM(G.gut.H2), c: 'g' }, { t: '你的判決', m, v: fmtM(m), c: 'y' }, { t: '真實一審', m: 58, v: '4年10月', c: 'r' }, { t: '真實定讞', m: 60, v: '5年', c: 'r' }])}
    <p class="gap">${gap === 0 ? '你的刑期，和真實定讞的刑期相同。' : `你比定讞的刑期輕 ${fmtM(-gap)}。`}${H.m === 58 ? '也和真實的一審完全一樣。' : ''}法律的上限就是五年，沒有人能判得更重。</p>
    <div class="real" data-top="0,1,2"><h3>真實案件經過（依新聞與公開資料）</h3><ul>
      <li>2016年4月，士林地方法院一審判處4年10月。法院認為他明知色粉有風險，卻疏於防範，也沒有對員工做教育訓練；雖然坦承犯行，但沒有探視被害人，也沒有實際賠償。</li>
      <li>2018年5月，高等法院改判5年，併科罰金9萬元，也就是當時法律的最高刑度。報導提到的理由之一，是他否認犯行；這和一審「坦承」的說法不同，本作照各自的來源寫，沒有替它們下結論。</li>
      <li>2018年12月，最高法院駁回上訴，全案定讞。他在2019年1月入監，2023年7月服刑期滿。</li>
      <li>傷亡人數，各審判決與報導的數字略有不同：死亡都是15人，受傷則有471人、499人等說法。遊戲中用「四百多人」或「近五百人死傷」。</li>
      <li>2019年刑法修正，刪除了「業務過失」的加重規定，把一般過失致死的上限提高為5年。</li>
      <li>其他相關人員，檢察官不起訴。民事賠償的部分，到2026年仍有案件在審理，本作不對他們的責任下結論。</li></ul></div>
    <div class="ana"><h3>你這位審判長</h3><ul class="cks">${n.join('')}</ul></div>
    <div class="ana"><h3>情、理、法，你放下了誰？</h3><div class="tri mini">${['emp', 'rea', 'law'].map(k => `<div class="tc t-${k}"><b>${K[k]}</b><p>${T[k] ? '放下了' : '還抱著'}</p></div>`).join('')}</div></div>${cross}
    <div class="ana pers"><div>${radar()}</div><div><h3>你是：${P[0]}</h3><p>${P[1]}</p></div></div>
    <div class="ana"><h3>這些，不會寫進判決書</h3><ul>${G.log.map(x => `<li>${x.t}</li>`).join('')}</ul></div>
    <div class="ana"><h3>資料來源</h3><p class="note">為了不打擾當事人與家屬，新聞只列出名稱，不附連結。</p><ul class="src">
      <li>中時新聞網：一審判決報導（2016年4月）、定讞報導（2018年12月）</li>
      <li>中央社：定讞報導（2018年12月）、服刑期滿報導（2023年7月）、民事訴訟報導（2026年7月）</li>
      <li><a href="https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno=276" target="_blank" rel="noopener">全國法規資料庫：刑法第276條（現行條文）</a></li>
      <li>司法院：刑法過失犯罪修法說明（2019年）</li></ul>
      <p class="note">本作依新聞與公開資料改編，沒有讀到判決書全文；修法前的條文，是依新聞所載的刑度整理。人物、對話、留言、骨牌與名冊的呈現都是虛構或簡化，不是真實當事人的發言。本作不構成法律意見。</p>
      <p class="note">如果這個故事讓你想起不好的經驗：安心專線 1925（24小時）｜犯罪被害人保護協會 0800-005-850</p></div>
    <div class="bar"><span></span><button class="pri" id="go">繼續</button></div></div>`, staged);
}
