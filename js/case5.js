// 第五案｜五年（夏夜派對火災，近五百人死傷；法律的上限只有五年）。只放定義，由 story.js 載入。
// 人物、對話、留言皆為虛構改編；判決結果依公開報導。
const H0 = () => ({ opened: {}, marks: [], scale: {}, asked: [], chain: null, own: null, ear: [], wish: null, max: null, mens: null, m: null, fine: null, why: null, vote: null });
const NAME5 = { defG: '被告　紀先生', vic: '傷者　小語', dad: '家屬　羅爸爸' };
const CARDS5 = {
  h_know: { t: '他知道色粉有引發粉塵燃燒的風險' }, h_train: { t: '沒有對現場工作人員做教育訓練' },
  h_light: { t: '色粉和會發熱的電腦燈，沒有隔開' }, h_crowd: { t: '對民眾的提醒、對工作區人員的控管，都有疏失' },
  h_toll: { t: '一個行為，十五人死亡、四百多人受傷' }, h_visit: { t: '案發之後，沒有去探視過被害人' },
  h_pay: { t: '到判決時，沒有實際賠償' }, h_sorry: { t: '法庭上的道歉，被害人感受不到誠意' },
  h_friend: { t: '他說：離台後那次噴粉，是友人自己決定的' }, h_closed: { t: '他說：以為只有在密閉空間才危險' },
  h_admit: { t: '在法庭上坦承犯行' }, h_clean: { t: '過去沒有前科' }, h_alone: { t: '友人和噴粉的工讀生都不起訴，被告席上只有他' }
};
const THINK5 = {
  h_know: '知道。這兩個字，比不知道重得多。', h_train: '站在最前面的人，是最不知道危險的人。', h_light: '兩樣東西，差了幾步路。',
  h_crowd: '買票進場的人，以為有人替他們想過了。', h_toll: '你把這個數字唸出聲音。唸完，才發現自己停了很久。', h_visit: '也許是不敢。可是等的人，不會知道是哪一種。',
  h_pay: '復健是用月算的，帳單也是。', h_sorry: '道歉有沒有誠意，法官要怎麼量？', h_friend: '他離開舞台了。責任也跟著離開了嗎？',
  h_closed: '你查了一下自己的常識。在讀這份卷宗之前，你也不知道。', h_admit: '認了罪，和認了錯，是同一件事嗎？', h_clean: '一個沒犯過罪的人，和一場這麼大的傷害。', h_alone: '一張被告席，坐不下那天晚上所有的疏忽。'
};
const DOCS_H = [
  { id: 'h1', t: '起訴書', l: [['p', '某年夏天的晚上，一場戶外色粉派對在尾聲起火。被告紀先生（化名）是主辦公司的實際負責人，也是現場總指揮。檢察官以業務過失致死等罪起訴。'], ['m', 'h_toll', '這場火造成十五人死亡、四百多人受傷，多半是二十歲上下的年輕人。'], ['p', '（傷亡人數，不同時間的文書與報導略有出入。）']] },
  { id: 'h2', t: '起火經過', l: [['p', '工作人員把色粉噴向舞台，粉末飄進舞台燈具，起火。火順著地面和空氣中的粉，很快燒開。'], ['m', 'h_light', '色粉的使用位置，和高溫的電腦燈之間，沒有隔離。'], ['m', 'h_friend', '被告說：依流程表，他離台之後沒有安排噴粉，是友人自作主張。'], ['m', 'h_alone', '友人與實際噴粉的工讀生，檢察官都不起訴。']] },
  { id: 'h3', t: '籌備過程', l: [['m', 'h_know', '開會紀錄與訊息顯示：活動之前，被告就已經知道粉末遇到高溫可能起火。'], ['m', 'h_closed', '被告說：他知道的是，粉末在密閉空間裡才會有危險。'], ['m', 'h_train', '他沒有把風險告訴現場人員，也沒有安排教育訓練。'], ['m', 'h_crowd', '對民眾的安全宣導、舞台前工作區的人員控管，都有可以檢討的地方。']] },
  { id: 'h4', t: '案發之後', l: [['m', 'h_visit', '受傷的人陸續出院、轉院、復健。這段期間，被告一次也沒有去看過他們。'], ['m', 'h_pay', '沒有實際的賠償。'], ['m', 'h_sorry', '他在法庭上道歉，但許多被害人與家屬表示感受不到誠意。']] },
  { id: 'h5', t: '被告的資料', l: [['m', 'h_admit', '他在法庭上坦承犯行。'], ['m', 'h_clean', '他過去沒有前科。'], ['p', '辯護人主張：他願意承擔，但這場火不是他一個人造成的。']] },
  { id: 'h6', t: '受命法官的便條', l: [['p', '咪法官用鉛筆寫著：「業務過失致死，最重五年有期徒刑，可以再加罰金，最高九萬元。我查了三次。真的是五年。」'], ['p', '下面還有一行，擦掉了，但看得出來：「五年要怎麼跟他們說？」']] }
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
  return UI.panel(`<div class="wrap"><p class="kick">如果那一刻</p><h2>六張骨牌</h2><p class="lead">一張一張抽掉，看看後面會怎麼樣。六張都要試過。</p>
    <div class="dmn" aria-hidden="true">${LINK.map((x, i) => `<i data-m="${i}"><b>${i + 1}</b></i>`).join('')}<em></em></div>
    <p class="leanT" id="dr" aria-live="polite">現在，每一張都會推倒下一張。</p>
    <div class="hunt lnk">${LINK.map((x, i) => `<button class="opt it" data-i="${i}"><b>${i + 1}</b> ${x.t}</button>`).join('')}</div>
    <div id="s2" hidden><h3>這六張裡，哪幾張是被告有責任擋住的？</h3><div class="rs">${LINK.map((x, i) => `<label class="rd"><input type="checkbox" data-o="${i}"><span>${x.t}</span></label>`).join('')}</div></div>
    <ul class="cks" id="ck"></ul><div class="bar"><span id="n">0／6</span><button class="pri" id="go" hidden>這是我的認定</button></div></div>`, (p, done) => {
    const dm = [...p.querySelectorAll('.dmn i')], box = p.querySelector('.dmn'), seen = new Set(); let tm = [], stage = 0;
    const run = cut => {
      tm.forEach(clearTimeout); tm = []; box.classList.remove('lit'); dm.forEach(d => d.className = '');
      if (cut >= 0) dm[cut].classList.add('gone');
      const end = cut < 0 ? 6 : cut;
      for (let i = 0; i < end; i++) tm.push(setTimeout(() => { dm[i].classList.add('fall'); UI.sfx('tick'); }, RM ? 0 : 250 + i * 170));
      if (cut < 0) tm.push(setTimeout(() => box.classList.add('lit'), RM ? 0 : 1400));
    };
    run(-1);
    p.querySelectorAll('.it').forEach(b => b.onclick = () => {
      const i = +b.dataset.i; b.classList.add('on'); seen.add(i); run(i);
      p.querySelector('#dr').textContent = LINK[i].r; p.querySelector('#n').textContent = `${seen.size}／6`;
      if (seen.size === 6 && !stage) { stage = 1; p.querySelector('#s2').hidden = false; p.querySelector('#go').hidden = false; p.querySelector('#n').textContent = '每一張抽掉，火都不會燒起來。'; }
    });
    p.querySelector('#go').onclick = () => {
      if (stage === 2) { tm.forEach(clearTimeout); return done(); }
      const on = [...p.querySelectorAll('[data-o]')].map(x => x.checked ? 1 : 0); stage = 2;
      H.own = on; H.chain = on.filter((v, i) => v === LINK[i].own).length; save(); UI.sfx('mark');
      p.querySelectorAll('[data-o]').forEach(x => x.disabled = true);
      p.querySelector('#ck').innerHTML = LINK.map((x, i) => `<li class="ck ${on[i] === x.own ? 'ok' : 'ng'}"><b>${x.t}${on[i] === x.own ? '' : '（卷宗的看法和你不同）'}</b>${x.y}</li>`).join('');
      p.querySelector('#n').textContent = ''; p.querySelector('#go').textContent = '闔上筆記';
      p.querySelector('#ck').scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' });
    };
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
  return UI.panel(`<div class="wrap"><p class="kick">最後陳述</p><h2>聽一場道歉</h2><p class="lead">犯後態度會影響刑度。可是法律沒有告訴你，誠意要怎麼量。你只能一句一句聽。</p>
    <ul class="day">${SORRY.map((x, i) => `<li data-l="${i}" style="animation-delay:${i * .35}s"><p>${x.t}</p><div class="seg"><button data-v="1">${x.a}</button><button data-v="-1">${x.b}</button></div><p class="cst" hidden>${x.r}</p></li>`).join('')}</ul>
    <div class="bar"><span></span><button class="pri" id="go" disabled>請被告坐下</button></div></div>`, (p, done) => {
    p.querySelectorAll('.day li').forEach(li => li.querySelectorAll('button').forEach(b => b.onclick = () => {
      const v = +b.dataset.v; H.ear[+li.dataset.l] = v; li.className = 'v' + v; li.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      li.querySelector('.cst').hidden = false; UI.sfx('tick'); p.querySelector('#go').disabled = SORRY.some((_, i) => !H.ear[i]); save();
    }));
    p.querySelector('#go').onclick = () => done();
  });
}

// ── 面板：一個行為，許多個名字 ──
function namesPanel(H) {
  return UI.panel(`<div class="wrap"><p class="kick">名冊</p><h2>一個行為，許多個名字</h2><p class="lead">附件是一本名冊。每一盞燈，是一個人。先別管法律，你想寫下幾年？</p>
    <canvas id="lamps" width="960" height="250" role="img" aria-label="許多盞小燈，每一盞代表一個人"></canvas>
    <p class="leanT" id="yr"></p><input type="range" id="sl" min="1" max="480" value="40" aria-label="你想寫下的年數"><div class="lim"><i></i><span>法律的上限在這裡</span></div>
    <div id="why" hidden><p class="cst"><b>筆停在五年</b>同一個行為，同時傷害了很多人。刑法第55條說，這叫「想像競合」：不是每個人各算一次再加起來，而是從最重的那一條罪，判一次。那一條罪，最重五年。</p>
      <p class="note">換句話說：一個人，和一整本名冊，法律給你的上限是同一個數字。</p></div>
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
  return UI.panel(`<div class="wrap"><p class="kick">量刑工作台</p><h2>五年之內</h2><p class="law">業務過失致死罪（行為時的法律），想像競合從一重處斷：最重五年有期徒刑，可以再加罰金，最高九萬元。</p>
    <div class="capt"><i id="fill"></i><b>5年</b></div><p class="leanT" id="yt" aria-live="polite"></p>
    <input type="range" id="sl" min="2" max="60" step="1" value="48" aria-label="你的刑期（月）">
    <h3>要不要再加罰金？</h3><div class="seg big" id="fn">${[0, 3, 6, 9].map(x => `<button data-f="${x}">${x ? x + '萬元' : '不加'}</button>`).join('')}</div><p class="note" id="ft"></p>
    <h3 id="wh"></h3><div class="rs" id="wy"></div>
    <div class="bar"><span></span><button class="pri" id="go" disabled>確定刑度</button></div></div>`, (p, done) => {
    const sl = p.querySelector('#sl'), wy = p.querySelector('#wy'), go = p.querySelector('#go'); let fine = 0, why = null, set = '';
    const money = () => {
      p.querySelectorAll('[data-f]').forEach(b => b.classList.toggle('on', +b.dataset.f === fine));
      p.querySelector('#ft').textContent = fine ? `${fine}萬元，除以名冊上的人數，一個人不到${{ 3: 70, 6: 130, 9: 200 }[fine]}元。而且罰金是繳給國家，不是賠給他們。` : '罰金繳給國家，不會到被害人手上。賠償，要走民事程序。';
    };
    const upd = () => {
      const m = +sl.value, s = m === 60 ? 'F' : 'R';
      p.querySelector('#yt').textContent = `有期徒刑${fmtM(m)}${m === 60 ? '（已經到頂）' : m >= 54 ? `（離上限 ${60 - m} 個月）` : ''}`; p.querySelector('#fill').style.width = m / 60 * 100 + '%'; p.querySelector('.capt').classList.toggle('full', m === 60);
      if (s !== set) {
        set = s; why = null; go.disabled = true; if (s === 'F') UI.sfx('thud');
        p.querySelector('#wh').textContent = s === 'F' ? '判到頂，最主要的理由是？' : '留下的這一段，是為了什麼？';
        wy.innerHTML = (s === 'F' ? FULL : ROOM).map(x => `<button class="opt" data-w="${x.k}">${x.t}</button>`).join('');
        wy.querySelectorAll('button').forEach(b => b.onclick = () => { why = b.dataset.w; wy.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); go.disabled = false; UI.sfx('mark'); });
      }
    };
    sl.oninput = upd; p.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { fine = +b.dataset.f; UI.sfx('tick'); money(); });
    go.onclick = () => done({ m: +sl.value, fine, why }); money(); upd();
  });
}

const TRI5 = {
  k: 'h1', q: '近五百人死傷。上限五年。明天就要合議了，你先聽誰的？',
  law: '沒有法律規定的刑，一天都不能多判。今天為了他們破例，明天就能為了別人破例。',
  emp: '你要我看著那些孩子的爸媽，說「法律就是這樣」嗎？',
  rea: '判到頂，也補不回來。不判到頂，要說得出留給誰。難的不是數字，是那個理由。',
  opts: [
    { t: '法律給我多少，我就用到滿。這是我唯一能給他們的。', drop: 'rea', cost: '你想起自己說過：刑度是算出來的，不是喊出來的。今晚，你沒有算。' },
    { t: '照一般的過失案件來衡量，不能因為輿論就加重。', drop: 'emp', cost: '咪法官：「這不是輿論。輿論沒有名字，名冊上有。」' },
    { t: '五年根本不合理。我想在判決裡寫：這條法律錯了。', drop: 'law', cost: '棒法官：「你可以寫法律不夠。但主文那一行，你還是只能寫法律。」' }]
};
const fineH = H => H.fine ? `，併科罰金新臺幣${{ 3: '參', 6: '陸', 9: '玖' }[H.fine]}萬元` : '';

const ACTS5 = [
  { n: '序　民眾之眼', async f() {
    Stage.bg('street');
    await nar('六月的星期六，晚上九點。你在家裡切水果，手機開始震動，停不下來。');
    await newsPanel(NEWS_H, '某年夏天', '第一則，是那天晚上。第二則，是幾個月後。你覺得主辦的人該判多久？');
    await inn(G.gut.H2 > 60 ? '你按下的數字，比五年多。大部分的人都是。' : '你按下的數字，在五年以內。你不確定樓下的人會不會同意。');
    await nar('那一整夜，城市裡都是救護車的聲音。');
  } },
  { n: '第一幕　抽到這個案子', async f() {
    Stage.bg('chambers');
    await nar('分案的結果貼出來。走廊忽然安靜了。');
    await sp('L', 'zhou', 'n', '卷宗用推車送來的，推了三趟。光是診斷證明，就裝滿一個書櫃。');
    await sp('R', 'chen', 's', '我把被害人名冊影印了一份。影印機跑了很久，我站在旁邊，沒有辦法走開。');
    await sp('L', 'zhou', 'a', '先說好。這件不管怎麼判，明天的頭條都不會是好聽的。');
    const r = await pick('三車卷宗停在門口。你先伸手拿的是——', [
      { t: '起火原因的鑑定報告。「先弄清楚，發生了什麼。」', fx: { rea: 1 } },
      { t: '那份影印的名冊。「先知道，他們是誰。」', fx: { emp: 1 } },
      { t: '起訴書。「先確定，起訴的是哪一條罪。」', fx: { law: 1 } }], true);
    logS('h0', '三車卷宗，你先拿了' + r.t); save();
  } },
  { n: '第二幕　三車卷宗', async f() {
    const H = G.H;
    Stage.bg('chambers'); Stage.clear();
    await dossier('刑事卷宗｜業務過失致死案（被告 紀先生，化名）', DOCS_H, H, 8);
    if (H.marks.length < 3) for (const c of ['h_know', 'h_toll', 'h_admit']) if (H.marks.length < 3 && !H.marks.includes(c)) H.marks.push(c);
    await inn(H.marks.includes('h_alone') ? '被告席上只有一個人。這件事，你畫了線。' : H.marks.includes('h_toll') ? '那個數字，你圈了兩次。' : '你翻到最後一頁，又翻回第一頁。');
    save();
  } },
  { n: '第三幕　六張骨牌', async f() {
    const H = G.H;
    Stage.bg('stage'); Stage.clear();
    await nar('你和兩位陪席到現場履勘。舞台還在，燈已經關了。風吹過來，什麼味道都沒有。');
    await sp('R', 'chen', 'n', '我一直在想：如果那天有一個人，多說一句話。');
    Stage.clear();
    await chainPanel(H);
    await inn('每一張抽掉，都不會有這場火。所以每一個人都可以說：「又不是只有我。」');
    await nar('（骨牌是把起火經過簡化的比喻。場地與其他人的責任另有程序，不在這個案子的審理範圍，這裡不下結論。）');
    logS('h_chain', `六張骨牌裡，你認為他該擋住 ${H.own.reduce((a, b) => a + b, 0)} 張。`); save();
  } },
  { n: '第四幕　法庭', async f() {
    const H = G.H;
    Stage.bg('court'); Stage.clear();
    await nar('旁聽席不夠坐，法院另外開了兩間延伸法庭。有人坐著輪椅來，有人抱著相片來。');
    Stage.show('L', 'pros'); Stage.show('R', 'def'); Stage.show('C', 'defG', 'n');
    await sp('L', 'pros', 'a', '他知道會有危險，卻沒有告訴任何人。買票的人不知道，噴粉的人也不知道。');
    await sp('R', 'def', 'n', '他有疏失，他認。但噴粉的不是他，按下去的那一刻，他也不在台上。');
    await sp('C', 'defG', 's', '……我承認有過失。');
    const Q = [
      { id: 'tell', t: '「你知道有風險，為什麼沒有告訴工作人員？」', a: ['a', '我以為……那是在室內才要注意的事。我沒有想到要特別講。'] },
      { id: 'leave', t: '「你下台的時候，有沒有交代不要再噴？」', a: ['s', '……沒有。我以為大家都知道流程。'] },
      { id: 'visit', t: '「這段時間，你有沒有去看過他們？」', a: ['s', '沒有。我不知道去了要說什麼。我怕他們看到我，會更難過。'] },
      { id: 'who', t: '「你覺得，這場火是誰的責任？」', a: ['a', '我有責任。可是……不應該只有我站在這裡。'] },
      { id: 'pros', t: '問檢察官：「出事的時候他不在台上，為什麼還要負責？」', w: ['L', 'pros'], a: ['a', '他是現場的總指揮。人離開了，責任沒有跟著離開。'] },
      { id: 'def', t: '問辯護人：「你希望我們在五年以內，看見什麼？」', w: ['R', 'def'], a: ['n', '他沒有前科，也承認過失。法律在這裡處罰的是疏忽，不是故意。請把這兩件事分開看。'] }];
    await PLAY.three([[Q[0], Q[1]], [Q[2], Q[3]], [Q[4], Q[5]]], async q => {
      H.asked.push(q.id); const w = q.w || ['C', 'defG']; Stage.zoom(w[0]); await sp(...w, q.a[0], q.a[1]); Stage.zoom(null);
    });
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
    await inn('你知道條文，知道立法理由。可是他問的，不是那個。');
    await nar('（這一幕的每一句話都是寫出來的，沒有引用任何真實當事人。）');
    logS('h_dad', '羅爸爸問：「五年是怎麼算出來的？」你沒有回答。'); save();
  } },
  { n: '第五幕　最後陳述', async f() {
    const H = G.H;
    Stage.bg('court'); Stage.clear();
    await sp('C', 'defG', 's', '我想對大家說幾句話。');
    Stage.clear();
    await sorryPanel(H);
    const n = H.ear.filter(x => x > 0).length;
    await inn(n >= 3 ? '你大多相信了他。你希望自己不是因為累了。' : n >= 2 ? '一半一半。你發現，同一個人可以同時在道歉，也在保護自己。' : '你大多沒有相信。但法官的不相信，也要寫得出理由。');
    logS('h_ear', `四句最後陳述，你往好的方向聽了 ${n} 句。`); save();
  } },
  { n: '第六幕　第一夜', async f() {
    Stage.bg('care'); Stage.clear();
    await nar('安養院的交誼廳，電視重播著那一年的畫面。你伸手去拿遙控器。');
    await nar('母親先開口了：「那些孩子，後來有沒有回家？」');
    const a = await pick('你——', [
      { t: '「大部分都回家了，媽。有幾個，沒有。」', fx: { emp: 1, rea: 1 }, k: 1 },
      { t: '「都回家了。」', fx: { emp: 1, tired: 1 }, k: 2 },
      { t: '「我正在處理這件事。」', fx: { law: 1 }, k: 3 }]);
    await nar(a.k === 1 ? '母親點點頭，把自己的毯子推過來一點：「那他們的媽媽，會冷。」' : a.k === 2 ? '母親笑了：「那就好。燈不要關，還有人在路上。」' : '母親看著你，像看著一個陌生的公務員：「那麻煩你了。」');
    logS('h_mom', '母親問那些孩子有沒有回家，你說：' + a.t);
    await inn('回家的路上，經過一間還亮著燈的醫院。你把車停在路邊，坐了十分鐘。'); save();
  } },
  { n: '第七幕　情・理・法', async f() {
    Stage.bg('night'); Stage.clear();
    await triPanel(TRI5); save();
  } },
  { n: '第八幕　名冊', async f() {
    const H = G.H;
    Stage.bg('night'); Stage.clear();
    await namesPanel(H);
    await inn(H.wish > 5 ? `你想寫的是${H.wish}年。法律讓你寫的，是五年。中間那一段，沒有人會替你解釋。` : '你想寫的，本來就在五年裡面。你要解釋的，是另一件事。');
    logS('h_wish', `看著名冊，你想寫的是 ${H.wish} 年。`); save();
  } },
  { n: '第九幕　心證', async f() {
    const H = G.H;
    Stage.bg('night'); Stage.clear();
    await nar('法定最高刑，是留給最嚴重的情形。這一件，是不是就是那個情形？');
    H.max = await scalePanel(H.marks, H, '該不該把刑度判到法律的最上限？逐張決定每張卡的方向與份量。沒有標準答案。', {
      law: '刑法第57條：量刑要考慮違反義務的程度、造成的損害、犯後的態度，也要考慮被告的品行與生活狀況。', l: '留有餘地', r: '判到上限', L: '傾向不判到頂', R: '傾向判到頂', a: '從輕', b: '從重',
      btn: [{ t: '判到上限', v: true }, { t: '不判到上限', v: false }]
    });
    save();
  } },
  { n: '第十幕　合議', async f() {
    const H = G.H, W = { marks: H.marks, concede: '「這一點，我還沒有想清楚。」' };
    Stage.bg('chambers'); Stage.clear();
    await nar('三個人，一壺已經涼掉的茶。');
    await sp('R', 'chen', 'a', '外面每個人都在問：死了這麼多人，為什麼不是殺人罪？');
    const e = await pick('審判長怎麼說？', [
      { t: '「他想到會有危險，卻相信不會發生。這是過失，不是故意。」', k: 2, fx: { law: 1, rea: 1 } },
      { t: '「他根本沒有想到，所以是過失。」', k: 1, fx: { law: 1 } },
      { t: '「他明知危險還去做，跟故意沒有兩樣。」', k: 0, fx: { emp: 1 } }]);
    H.mens = e.k;
    await sp('L', 'zhou', e.k === 2 ? 'n' : 'a', ['「沒有兩樣」是一種感覺。故意，要證明他覺得真的發生了也無所謂。卷宗裡，沒有這樣的證據。', '不對，卷宗寫得很清楚，他知道有風險。知道，但相信不會發生，那也是過失，而且比完全沒想到更該負責。', '對。刑法第14條寫了：預見會發生，卻確信不會發生，一樣以過失論。這句話，要在判決裡寫到外面的人看得懂。'][e.k]);
    await argue('zhou', '噴粉的是別人，他那時候不在台上。辯護人會說：不關他的事。你怎麼回？', ['h_know', 'h_train', 'h_light'], ['h_crowd'], [{ t: '「他離開的是舞台，不是責任。沒有交代那一句話，就是他的疏忽。」', c: '_g', fx: { rea: 1 } }], W);
    if (H.max) await argue('zhou', '你要判到頂。那他認罪、沒有前科，這些就一點意義都沒有了？以後誰還要認？', ['h_visit', 'h_pay', 'h_sorry', 'h_toll'], ['h_know'], [{ t: '「有意義。只是和這本名冊放在一起，它輕得推不動天平。我會把這句話寫進去。」', c: '_g', fx: { law: 1 } }], W);
    else await argue('chen', '十五個家庭。你要留的那幾個月，是留給誰的？', ['h_admit', 'h_clean'], ['h_alone', 'h_closed', 'h_friend'], [{ t: '「留給下一個肯把話說清楚的人。如果認不認都一樣，以後的家屬連一句實話都聽不到。」', c: '_g', fx: { rea: 1 } }], W);
    H.vote = G.zhou >= 3 ? 3 : 2;
    await sp('L', 'zhou', 'n', H.vote === 3 ? '好。我跟你。理由寫清楚，我一個字一個字看。' : '我保留我的看法。二比一，照你的方向走。但是這一段，請寫進評議簿。');
    await sp('R', 'chen', 's', H.max ? '……就算判到頂，他們還是會問，為什麼只有這樣。' : '……我會支持合議的結果。可是宣判那天，你要看著他們說。');
    logS('h_vote', H.vote === 3 ? '三位法官意見一致。' : '二比一。評議簿上，留下了不同意見。'); save();
  } },
  { n: '第十一幕　五年之內', async f() {
    const H = G.H;
    Stage.bg('chambers'); Stage.clear();
    const r = await capPanel(H); Object.assign(H, r);
    await inn(r.m === 60 ? '你把刑度推到底。推到底的時候，手感是軟的，後面什麼都沒有。' : `${fmtM(60 - r.m)}。你留下來的這一段，明天會被每一家報紙拿出來算。`);
    logS('h_m', `你判了${fmtM(r.m)}${r.fine ? `，再加罰金${r.fine}萬元` : ''}。`); save();
  } },
  { n: '第十二幕　判決', async f() {
    const H = G.H;
    Stage.bg('chambers'); Stage.clear();
    const RS = [
      { t: '被告明知色粉有燃燒之風險，卻未告知現場人員，亦未將色粉與高溫燈具隔離。' },
      { t: '被告雖已離台，仍為現場之總指揮，並不因此免除防範之義務。' },
      { t: '被害人多為青年，本應有長遠之人生；其與家屬所受之苦，非刑度所能衡量。' },
      { t: '被告坦承犯行，且無前科，於量刑時一併斟酌。' },
      { t: '被告於案發後未曾探視，亦未賠償，難認已盡力彌補。' },
      { t: '被害人購票參加活動，並無任何過錯。' }];
    const r = await reasonsPanel(RS, [{ k: 'none', t: '不加附言' }, { k: 'cap', t: '附言：現行刑度是否足以回應重大公共安全事故，宜由立法者檢討' }, { k: 'safe', t: '附言：活動的安全，不能只靠一個人的警覺' }], 'none');
    G.reasons = r.rs; G.appx = r.ap;
    const main = `紀○○犯業務過失致死罪，處有期徒刑${fmtM(H.m)}${fineH(H)}。`;
    await judgPanel('○○地方法院刑事判決', '紀○○（化名）', main, [...r.rs.map(i => RS[i].t), '被告以一行為同時侵害多人，為想像競合犯，從一重處斷。',
      ...(r.ap === 'cap' ? ['本院受現行法定刑之拘束。刑度是否足以回應此類事故，宜由立法者檢討。'] : r.ap === 'safe' ? ['每一個環節都有人多問一句，悲劇才有機會停下。盼所有舉辦活動之人，引以為戒。'] : [])], '○○<br>地方法院');
    Stage.bg('court'); Stage.show('C', 'defG', 'n');
    await nar('全場起立。站不起來的人，坐著。');
    Stage.zoom('C');
    await MOOD.verdict(`被告犯業務過失致死罪，處有期徒刑${fmtM(H.m)}${fineH(H)}。`, { sit: [1, 3, 4] }); Stage.zoom(null);
    await PLAY.safe(() => PLAY.tell());
    await nar('沒有人喊叫。整個法庭，安靜了很久。');
    await inn('你準備好被罵。你沒有準備好，這麼安靜。');
    const w = await pick('人慢慢散了。最後一排，羅爸爸還站在那裡。你可以離席，也可以再說一句話。', [
      { t: '「這個數字，不是您女兒的價值。它只是法律能寫的最大的字。」', no: '「這個數字，不是您女兒的價值。法律沒有一個字，寫得出那個。」', fx: { emp: 2 } },
      { t: '「判決理由有兩百多頁，每一頁我們都想過。請您慢慢看。」', fx: { rea: 1, law: 1 } },
      { t: '（向旁聽席鞠了一個躬。法官通常不這麼做。）', fx: { emp: 1, tired: 1 } }].map(o => o.no && H.m < 60 ? { ...o, t: o.no } : o));
    logS('words', '宣判後：' + w.t); save();
  } },
  { n: '第十三幕　幾年以後', async f() {
    const H = G.H;
    Stage.bg('chambers'); Stage.clear();
    await nar('判決之後，過了幾年。立法院修改了刑法，過失致死的規定不一樣了。');
    await sp('L', 'zhou', 'n', '新的條文出來了。「業務過失」這四個字，刪掉了。最重，還是五年。');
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
  row(H.chain >= 5, '責任的邊界', H.chain >= 5 ? '你分得出「造成結果的一環」和「有義務擋住的人」。這兩件事常常被混在一起。' : `六張骨牌，你和卷宗的看法有 ${6 - H.chain} 張不同。造成結果的人，不一定都有法律上的義務；有義務的人，也不一定在現場。`);
  row(H.mens === 2, '為什麼不是殺人罪？', H.mens === 2 ? '你把故意和過失的界線，說清楚了。這是外面問得最多的一題。' : '法律上的關鍵，是他「預見可能發生，但確信不會發生」。那是過失。憤怒是真的，但它不能代替證據。');
  row(!H.max === (m < 60), '前一晚和主文', !H.max === (m < 60) ? '你前一晚的想法，和最後寫下的刑度一致。' : H.max ? '你本來決定判到頂，最後卻留了一段。是合議改變了你，還是那支筆？' : '你本來想留有餘地，最後還是判到了頂。要說得出，是什麼讓你改變。');
  const lean = H.lean || 0; if ((H.max && lean > 1) || (!H.max && lean < -1)) row(false, '天平與決定', '你的證據卡往一邊倒，你的決定卻在另一邊。這個落差，判決書裡要有一段話來解釋。');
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
