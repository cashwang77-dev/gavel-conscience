// 法官的日常（貫穿各案的故事線）與「同一把尺」（簡易庭值日）。人物與案件全部虛構。
const LIFE = {
  G: { done: [], read: 0, tri: { emp: 0, rea: 0, law: 0 }, f: {}, end: null, duty: null, last: 0 },
  load() {
    try {
      const s = JSON.parse(localStorage.getItem('hcxz_life') || 'null');
      if (s) { Object.assign(this.G, s); this.G.tri = Object.assign({ emp: 0, rea: 0, law: 0 }, s.tri); }
      else if (localStorage.getItem('hcxz_rec1')) { this.G.done = [1]; this.G.last = 1; } // 改版前就玩過第一案
    } catch (e) { }
  },
  save() { try { localStorage.setItem('hcxz_life', JSON.stringify(this.G)); } catch (e) { } },
  // 每完成一案：記下案號與這一案的情、理、法
  finish(g) {
    const L = this.G;
    if (!L.done.includes(g.case)) L.done.push(g.case);
    L.last = g.case;
    for (const k in L.tri) L.tri[k] += g.st[k] || 0;
    this.save();
  },
  open() { return this.G.read < CHAP.length && this.G.done.length > this.G.read; },
  top() { const t = this.G.tri; return ['emp', 'rea', 'law'].reduce((a, k) => t[k] > t[a] ? k : a, 'rea'); },
  async play(i) {
    $('#dlg').classList.remove('hide');
    await UI.card(CHAP[i].n, '法官的日常');
    await CHAP[i].f(this.G.f);
    this.G.read = Math.max(this.G.read, i + 1); this.save();
    Stage.zoom(null);
  }
};
const say = (n, t) => UI.say(n, t, { who: null });
const mum = (ex, t) => { Stage.show('C', 'wmom', ex); return UI.say('母親', t, { who: 'C' }); };

// 結案後的接續頁
function lifeGate() {
  return UI.panel(`<div class="wrap gate"><p class="kick">案子結束了</p><h2>法官的一天，還沒有結束。</h2>
    <p class="lead">${['母親住的安養院，請你有空過去一趟。', '咪法官說，她想單獨跟你談一件事。', '棒法官在檔案室等你。他手上有兩份很舊的判決。', '那封信，你該回了。'][LIFE.G.read]}</p>
    <div class="bar"><button class="opt" id="no">先回標題</button><button class="pri" id="go">${CHAP[LIFE.G.read].n.replace('　', '：')}</button></div></div>`, (p, done) => {
    p.querySelector('#go').onclick = () => done(true); p.querySelector('#no').onclick = () => done(false);
  });
}

// ── 面板：鐵盒 ──
function boxPanel() {
  const IT = [
    ['📷', '一張照片', '你穿著法袍，站在法院門口。照片背面是母親的字：「第一天。衣服太大。」'],
    ['📰', '一疊剪報', '每一張都剪得很整齊。只要報上寫到你判的案子，她就剪下來。罵你的那幾張，她用紅筆在旁邊寫：「他們又沒有看到全部。」'],
    ['✉️', '一封沒拆的信', '信封寄到你以前的老家，收件人是你。郵戳是十五年前。寄件人的名字，你一點印象也沒有。封口旁邊有一行小字：「怕他看了難過。先收著。」']
  ];
  return UI.panel(`<div class="wrap"><h2>母親的鐵盒</h2><p class="lead">喜餅的鐵盒，邊緣已經生鏽。點一下，把東西拿出來。</p>
    <div class="tin hunt">${IT.map((x, i) => `<button class="opt it" data-i="${i}" style="--r:${[-4, 2, -1][i]}deg"><i>${x[0]}</i><b>${x[1]}</b></button>`).join('')}</div>
    <p class="cst tinT" id="t" hidden></p>
    <div class="bar"><span></span><button class="pri" id="go" hidden>把信收進公事包</button></div></div>`, (p, done) => {
    p.querySelectorAll('.it').forEach(b => b.onclick = () => {
      b.classList.add('on'); UI.sfx('tick');
      const t = p.querySelector('#t'); t.hidden = false; t.textContent = IT[+b.dataset.i][2];
      t.style.animation = 'none'; t.offsetWidth; t.style.animation = '';
      if (p.querySelectorAll('.it.on').length === IT.length) p.querySelector('#go').hidden = false;
    });
    p.querySelector('#go').onclick = () => done();
  });
}

// ── 面板：信 ──
function letterPanel(lines, sig, btn) {
  return UI.panel(`<div class="wrap"><article class="letter">${lines.map((l, i) => `<p style="animation-delay:${i * .55}s">${l}</p>`).join('')}<p class="sg" style="animation-delay:${lines.length * .55}s">${sig}</p></article>
    <div class="bar"><span></span><button class="pri" id="go">${btn}</button></div></div>`, (p, done) => p.querySelector('#go').onclick = () => done());
}

// ── 面板：兩份舊判決，找出不一樣的地方 ──
function comparePanel() {
  const R = [
    ['罪名', '竊盜', '竊盜', '一樣。'],
    ['拿走的東西', '零件一盒，1,500元', '工具一組，1,500元', '東西不同，價錢一樣。還不足以說明什麼。'],
    ['前科', '沒有', '沒有', '兩個人都是第一次。'],
    ['事後態度', '承認，已歸還', '承認，已歸還', '連這一格都相同。'],
    ['開庭時間', '上午 10:10', '下午 6:50', '……'],
    ['判決', '罰金8,000元', '有期徒刑3個月', '結果不同，你已經知道了。要找的是原因。']
  ];
  return UI.panel(`<div class="wrap"><h2>同一天的兩份判決</h2><p class="lead">十六年前，同一個法官，同一天。為什麼一個罰錢，一個坐牢？<b>點出你認為是原因的那一列。</b></p>
    <div class="cmp hunt"><div class="ch"><span></span><b>另一個人</b><b>寫信的人</b></div>
    ${R.map((r, i) => `<button class="opt it" data-i="${i}"><span>${r[0]}</span><b>${r[1]}</b><b>${r[2]}</b></button>`).join('')}</div>
    <p class="leanT" id="t">&nbsp;</p><div class="bar"><span></span><button class="pri" id="go" hidden>闔上卷宗</button></div></div>`, (p, done) => {
    p.querySelectorAll('.it').forEach(b => b.onclick = () => {
      const i = +b.dataset.i, hit = i === 4;
      b.classList.add('on'); p.querySelector('#t').textContent = hit ? '那是當天的第31件。你從早上九點，一直坐到那個時候。' : R[i][3];
      UI.sfx(hit ? 'thud' : 'tick');
      if (hit) { b.classList.add('hit'); p.querySelector('#go').hidden = false; }
    });
    p.querySelector('#go').onclick = () => done();
  });
}

// ── 面板：回信 ──
const REPLY = [
  { t: '您的信，我十六年後才讀到。對不起，讓您等這麼久。', k: 'late' },
  { t: '我把兩份判決放在一起看了。我找不到一個說得出口的理由。', k: 'own' },
  { t: '那天您是第31件。我累了。這不是理由，但這是事實。', k: 'own' },
  { t: '兩份判決都在法律允許的範圍內。', k: 'law' },
  { t: '現在，我每天散庭前，會把當天的判決重新排在一起看一次。', k: 'now' },
  { t: '您問的問題，我到現在還在回答。', k: 'now' }
];
function replyPanel() {
  return UI.panel(`<div class="wrap"><h2>回信</h2><p class="lead">挑三句，寫進信裡。次序就是你點選的次序。</p>
    <div class="rs">${REPLY.map((x, i) => `<label class="rd"><input type="checkbox" data-i="${i}"><span>${x.t}</span></label>`).join('')}</div>
    <article class="letter mini" id="pv"><p class="hint">信紙還是空的。</p></article>
    <div class="bar"><button class="opt" id="no">不寄了</button><button class="pri" id="go" disabled>封好，寄出</button></div></div>`, (p, done) => {
    let L = [];
    const cb = [...p.querySelectorAll('[data-i]')];
    cb.forEach(x => x.onchange = () => {
      const i = +x.dataset.i; L = x.checked ? [...L, i] : L.filter(j => j !== i);
      cb.forEach(y => y.disabled = !y.checked && L.length >= 3);
      p.querySelector('#pv').innerHTML = L.map(j => `<p>${REPLY[j].t}</p>`).join('') || '<p class="hint">信紙還是空的。</p>';
      p.querySelector('#go').disabled = L.length < 3; UI.sfx('mark');
    });
    p.querySelector('#go').onclick = () => { UI.sfx('stamp'); done(L); };
    p.querySelector('#no').onclick = () => done(null);
  });
}

// ── 四章 ──
const CHAP = [
  { n: '第一章　鐵盒', async f(F) {
    Stage.bg('care');
    await nar({ 1: '你把第一案的卷宗歸了檔，直接開車到安養院。', 2: '你離開法院的時候，走廊的燈已經關了一半。你往安養院開。', 3: '你把那份舊卷宗放回架上。架上的灰沾在袖口，你一路帶到了安養院。', 4: '九張票都收走了。你一個人開車到安養院。', 5: '三車卷宗推回檔案室，花了一個下午。你沒有吃晚餐，就往安養院開。' }[LIFE.G.last || 1]);
    await nar('照服員在門口等你：「她今天精神很好，一直在整理東西。」');
    await mum('n', '先生，你是來辦戶口的嗎？今天只辦到五點喔。');
    await inn('她在戶政事務所當了三十年的承辦員。今天，她回到了那個櫃檯後面。');
    const a = await pick('你——', [
      { t: '「媽，是我。」', k: 'son' },
      { t: '拉一張椅子坐下：「對，我來辦戶口。」', k: 'play' },
      { t: '「承辦小姐，妳今天累不累？」', k: 'ask' }]);
    F.mom = a.k;
    if (a.k === 'son') { await mum('a', '你不要亂認。我兒子在上班，他很忙的。'); await inn('她沒有說錯。'); }
    if (a.k === 'play') { await mum('n', `好。姓名？……姓${ME.s}啊。我兒子也姓${ME.s}。他字寫得很醜，可是很會念書。`); await inn('你在她的表格上，一筆一畫，把名字寫得很端正。'); }
    if (a.k === 'ask') { await mum('s', '累啊。後面還排那麼多人。可是每一個人都等了很久，不能因為我累，就隨便寫。'); await inn('你坐直了一點，像被點到名。'); }
    await mum('n', '這個給你保管。櫃檯要關了。');
    await nar('她從枕頭旁邊，推過來一個鐵盒。');
    await boxPanel();
    await mum('s', '有些信，不要在外面看。回家再看。');
    await nar('回程的紅燈特別長。那封信，躺在副駕駛座上。');
    await inn('十五年前，有人寫信給我。母親替我擋下來了。她擋的，是什麼？');
  } },
  { n: '第二章　辭呈', async f(F) {
    Stage.bg('chambers');
    await nar('晚上七點半。辦公室只剩你和咪法官。');
    await sp('R', 'chen', 'n', '我寫好了。你先看看有沒有錯字。');
    await nar('她遞過來一張紙。最上面兩個字是：辭呈。');
    await sp('R', 'chen', 's', '上個月我去買菜，聽到老闆娘在罵一個判決。她不知道那是我寫的。我付了錢，還跟她說謝謝。');
    await sp('R', 'chen', 's', '走回家的路上，我忽然想不起來，我當初為什麼那樣判。我只記得，我哭過。');
    const a = await pick('你把那張紙放在桌上。', [
      { t: '「妳哭過，表示妳看見了。這裡需要看得見的人。」', k: 'stay' },
      { t: '「妳想走，不必得到我的同意。但不要今天晚上決定。」', k: 'wait' },
      { t: '「第三行，『因』字寫成『困』了。」', k: 'typo' }]);
    F.chen = a.k;
    if (a.k === 'stay') await sp('R', 'chen', 'a', '你每次都這樣說。可是看得見的人，回到家，眼睛也關不起來。');
    if (a.k === 'wait') await sp('R', 'chen', 'n', '……好。那先放你抽屜。鑰匙你拿著，不要還我。');
    if (a.k === 'typo') await sp('R', 'chen', 'n', '（她低頭看了三秒，笑到眼淚掉下來。）「困辭職」。……好像也沒有錯。');
    await sp('R', 'chen', 'n', '那個鐵盒是什麼？');
    await nar('你把信拿出來。她沒有問能不能看，只是把檯燈轉向你這邊。');
    await letterPanel(['王法官您好：', '您可能不記得我。去年夏天，您判我三個月。我拿了老闆一組工具，我有還，也有承認。', '我在裡面認識一個人。他跟我同一天開庭，也是您判的。他拿的東西跟我一樣多錢，也是第一次。他罰錢，就回家了。', '我不是要怪您。做錯的是我。', '我只是想知道，我跟他，差在哪裡？'], '寄信的人　敬上', '把信折好');
    await sp('R', 'chen', 's', '……你記得他嗎？');
    const b = await pick('你想了很久。', [
      { t: '「不記得。」', k: 'no' },
      { t: '「我記得那個夏天很熱。我不記得他的臉。」', k: 'heat' },
      { t: '「我不敢說我記得。」', k: 'dare' }]);
    F.rem = b.k;
    await sp('R', 'chen', 'n', '他等了你十五年。你至少把那兩份判決找出來。棒法官有檔案室的權限，去問他。');
    await inn('她把辭呈翻到背面，幫我抄下了信封上的字號。');
  } },
  { n: '第三章　檔案室', async f(F) {
    Stage.bg('chambers');
    await sp('L', 'zhou', 'n', '找到了。兩份都是你剛當法官那一年寫的。你自己看，我不念給你聽。');
    await comparePanel();
    await inn('我一直以為，偏見是看不起某一種人。原來它也可以只是：天黑了，我想回家。');
    await sp('L', 'zhou', 's', '你以為我為什麼什麼都要照條文？');
    await nar('棒法官把椅子拉過來。你第一次看見他解開領口的扣子。');
    await sp('L', 'zhou', 's', '第三年，我給一個酒駕的人緩刑。他在庭上一直發抖，說他女兒才剛出生。我相信他。');
    await sp('L', 'zhou', 's', '四個月後他又喝了。撞到一個騎腳踏車的學生。那孩子活下來，可是走路要拄拐杖。');
    await sp('L', 'zhou', 'n', '從那天起我就想，只要我完全照規矩來，下一次就不是我的錯。');
    const a = await pick('他等你說話。', [
      { t: '「再喝酒的人是他，不是你。」', k: 'him' },
      { t: '「照規矩來，你就睡得著了嗎？」', k: 'sleep' },
      { t: '什麼都不說，幫他倒一杯水。', k: 'water' }]);
    F.zhou = a.k;
    if (a.k === 'him') await sp('L', 'zhou', 'n', '這句話我對自己說過幾百次。別人說出來，聽起來還是不太一樣。……謝謝。');
    if (a.k === 'sleep') await sp('L', 'zhou', 's', '沒有。只是失眠的時候，手邊有條文可以翻。');
    if (a.k === 'water') await sp('L', 'zhou', 'n', '（他把水喝完，扣好領口。）……你是第一個沒有急著安慰我的人。');
    await sp('L', 'zhou', 'n', '下禮拜輪到你值簡易庭。一整天的小案子，一件接一件。你不是想知道，現在的你跟那時候差多少嗎？');
    await inn('他把兩份舊判決影印了一份，壓在我的茶杯底下。');
  } },
  { n: '終章　同一把尺', async f(F) {
    Stage.bg('court');
    await nar('簡易庭值日。早上八點五十分，你把那兩份舊判決的影本，放進法袍的口袋。');
    const d = await duty(true);
    F.gap = d.bias;
    Stage.bg('chambers');
    await nar('最後一件送走，書記官關了燈。你把今天的判決排成一排。');
    await inn(d.bias ? '十六年了。尺還是會彎。差別是，這一次我看見它彎了。' : '該一樣的，今天都一樣。可是我知道，這不是因為我變好了，是因為有人問過我。');
    await nar('你拿出信紙。');
    const L = await replyPanel();
    const ks = L ? L.map(i => REPLY[i].k) : [];
    F.reply = !L ? 'none' : ks.includes('law') ? 'law' : ks.filter(k => k === 'own').length ? 'own' : 'soft';
    Stage.bg('street');
    if (L) { await nar('你沒有交給書記官。你自己走到路口，把信投進郵筒。'); UI.sfx('stamp'); Stage.flash(); }
    else await nar('你把信紙折起來，和那封舊信放在一起。你走到郵筒前面，又走了回來。');
    Stage.bg('care');
    await nar('一個月後，你去安養院。母親坐在窗邊剪報紙。');
    await mum('n', F.mom === 'play' ? '你來啦。上次的戶口，辦好了沒有？' : F.mom === 'ask' ? '你坐。你看起來比我還累。' : '你跟我兒子，長得有點像。');
    const a = await pick('你在她旁邊坐下。', [
      { t: '「妳收的那封信，我看了。我沒有難過很久。」', k: 'tell' },
      { t: '拿起另一把剪刀，跟她一起剪。', k: 'cut' }]);
    F.last = a.k;
    if (a.k === 'tell') await mum('s', '……那就好。他小時候，一難過就不吃飯。');
    else { await mum('n', '剪這邊。要剪直，不可以歪。'); await nar('你們剪了一整個下午。她剪下來的那一塊，是天氣預報。'); }
    await endPanel(F);
    LIFE.G.end = LIFE.top(); LIFE.save();
  } }
];

// ── 結局 ──
function endPanel(F) {
  const T = {
    emp: ['留一盞燈的人', '這些案子裡，你最常先看見人。你的判決不一定最輕，但讀的人會知道，有人聽完了他的話。'],
    rea: ['拿著尺的人', '這些案子裡，你最常先問理由。你知道自己會偏，所以你把每一格刻度都寫下來，讓別人可以檢查。'],
    law: ['守著門的人', '這些案子裡，你最常先回到條文。你知道法律不夠溫柔，可是沒有它，強的人說了算。']
  }[LIFE.top()];
  const W = [
    ['寫信的人', { own: '三個禮拜後，回信來了，只有兩行：「收到了。原來那天您也很累。」「我現在自己開修車行，工具都是買的。」', soft: '回信很短：「謝謝您記得回。」他沒有說，他要的答案有沒有在裡面。', law: '沒有回信。你後來想，他早就知道判決是合法的。他問的不是這個。', none: '那封信還在你的抽屜裡。寫信的人，現在應該五十幾歲了。他可能早就不等了。也可能沒有。' }[F.reply]],
    ['咪法官', { stay: '她留下來了，請調到少年法庭。她說那裡的人，還來得及。', wait: '抽屜的鑰匙一直在你這裡。她每個月會問一次：「還在嗎？」你說在，她就回去開庭。', typo: '她真的辭了，去一個基金會教人看懂判決書。第一堂課的教材，是那張有錯字的辭呈。' }[F.chen || 'wait']],
    ['棒法官', { him: '他找到那位拄拐杖的學生，寫了一封信。對方已經是老師了，邀他去學校講一堂課。', sleep: '他開始去看失眠門診。他說醫生的桌上也有一本很厚的書，也常常翻不到答案。', water: '他還是最嚴格的那一個。只是現在宣判完，他會多坐一分鐘，等旁聽的人先走。' }[F.zhou || 'water']],
    ['你', F.gap ? '你還是會累，還是會偏。口袋裡那兩張影本，折痕已經快破了。你又去印了兩張。' : '有人問你，怎麼做到每一件都公平。你說沒有做到，只是每天檢查。']
  ];
  return UI.panel(`<div class="wrap fin"><p class="kick">法官的日常　完</p><h2>${T[0]}</h2><p class="lead">${T[1]}</p>
    <div class="fates">${W.map((w, i) => `<div class="ft" style="animation-delay:${.4 + i * .7}s"><b>${w[0]}</b><p>${w[1]}</p></div>`).join('')}</div>
    <p class="note">這條故事線的人物與案件全部是虛構的。不同的選擇，會走到不同的後來。</p>
    <div class="bar"><span></span><button class="pri" id="go">繼續</button></div></div>`, (p, done) => p.querySelector('#go').onclick = () => done());
}

// ════ 同一把尺：簡易庭值日 ════
// 竊盜（§320）、傷害（§277）、普通詐欺（§339）主刑上限相同：5年以下有期徒刑、拘役或50萬元以下罰金，可共用一把尺
const RUL = ['罰金3,000元', '罰金1萬元', '罰金3萬元', '拘役20日', '拘役50日', '有期徒刑2月', '有期徒刑4月', '有期徒刑6月', '有期徒刑10月'];
// f：兩件相同的案情；a/b：兩個人的樣子；no＝法律上說不出差別的配對，yes＝法律允許不同的配對
const PAIRS = [
  { k: 'no', c: '竊盜', f: ['拿走的東西值1,280元', '第一次犯罪', '承認，東西已經還了'],
    a: ['書店', '資訊系大三學生，穿著襯衫，母親陪在旁邊。', '「我那陣子壓力很大，一時糊塗。我真的很後悔，以後會好好做人。」'],
    b: ['五金行', '打零工，手臂上有刺青，一個人來。', '「……拿了就是拿了。對不起。」'],
    d: '學歷、穿著，和會不會說話', w: '法律讓你考慮一個人的生活狀況和教育程度，但沒有說穿襯衫的人比較值得原諒。會說話的人，也不一定比較後悔。' },
  { k: 'no', c: '傷害', f: ['推倒對方，手腕挫傷', '第一次犯罪', '承認，還沒有和解'],
    a: ['巷口停車糾紛', '便當店老闆，沒有人注意這件案子。', '「是我先動手的。我氣到忘記自己幾歲了。」'],
    b: ['騎樓搶車位', '外送員。影片被放上網路，四百多則留言要求重判。', '「我看到影片裡的我，也嚇了一跳。」'],
    d: '有沒有上新聞', w: '那四百多則留言，讓傷勢變重了嗎？對方的手腕，兩件是一樣的。' },
  { k: 'no', t: 1, c: '詐欺', f: ['網路賣東西收了6,000元，沒有出貨', '第一次犯罪', '承認，錢還沒有還'],
    a: ['賣二手相機', '早上九點十分，今天的第2件。', '「錢拿去繳房租了。我會分期還。」'],
    b: ['賣演唱會門票', '傍晚六點四十分，今天的第34件。', '「錢已經花掉了。我可以每個月還一點。」'],
    d: '開庭的時間，和你有多累', w: '這兩件，差在早上和傍晚。被告沒有辦法選擇，自己是第幾件。' },
  { k: 'no', c: '竊盜', f: ['騎走一輛舊腳踏車，值2,500元', '第一次犯罪', '承認，車已經還了'],
    a: ['車站前', '住在附近的上班族。', '「我趕著上班，想說騎一下就還。」'],
    b: ['工業區宿舍外', '外籍移工，透過通譯說話。', '（通譯）「他說，他趕著上工，以為是沒有人要的車。他說對不起。」'],
    d: '國籍，和說話需要通譯', w: '隔著通譯，一個人的抱歉聽起來會比較遠。那段距離不是他造成的。' },
  { k: 'yes', c: '傷害', f: ['揮拳打中臉，縫了三針', '第一次犯罪', '承認'],
    a: ['球場口角', '事發第二天就去道歉，賠了醫藥費，對方願意原諒。', '「我每個禮拜都去看他的傷口好了沒。」'],
    b: ['夜市口角', '沒有道歉，也沒有賠償。', '「我承認啊。那不然呢？」'],
    d: '有沒有道歉和賠償', w: '刑法第57條要法官看「犯罪後的態度」。這兩件判得不一樣，說得出理由。' },
  { k: 'yes', c: '竊盜', f: ['在賣場拿走900元的東西', '承認，東西已經還了', '一個人犯案'],
    a: ['大賣場', '以前沒有任何紀錄。', '「我這輩子第一次進法院。」'],
    b: ['量販店', '兩年內第三次，前兩次也都是偷東西。', '「我知道……我又來了。」'],
    d: '以前有沒有犯過', w: '刑法第57條要法官看「品行」。前科可以讓判決不同，但要小心：這一次的刑，不能變成上一次的刑再判一遍。' },
  { k: 'yes', c: '竊盜', f: ['拿走的東西值1,150元', '第一次犯罪', '承認，東西已經還了'],
    a: ['藥妝店', '拿的是嬰兒奶粉。上個月剛失業。', '「她晚上一直哭。我帳戶剩六十塊。」'],
    b: ['免稅專櫃', '拿的是一瓶香水。', '「就覺得……應該不會被發現。」'],
    d: '為什麼要偷', w: '刑法第57條的第一項，就是「犯罪的動機、目的」。同樣的價錢，不一定是同樣的一件事。' }
];
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

async function duty(story) {
  const lim = await UI.panel(`<div class="wrap"><p class="kick">簡易庭值日</p><h2>同一把尺</h2>
    <p class="lead">今天有六件小案子。每一件，你只有四十秒。</p>
    <p>看完案情，拉動尺上的刻度，蓋章，下一件。沒有合議，沒有人提醒你。時間到了，就以你停住的刻度為準。</p>
    <p class="law">今天的罪名，法律給的範圍都一樣：5年以下有期徒刑、拘役，或50萬元以下罰金。拘役是短期關押，不滿60天。</p>
    <p class="note">案件全部虛構。尺上的刻度是為遊戲設計的，不是真實的量刑標準。</p>
    <div class="bar"><button class="opt" id="slow">不限時間</button><button class="pri" id="go">開始（每件40秒）</button></div></div>`, (p, done) => {
    p.querySelector('#go').onclick = () => done(40); p.querySelector('#slow').onclick = () => done(0);
  });
  // 兩組「說不出差別」＋一組「說得出差別」；同組的兩件隔開，傍晚那件一定在後半場
  const ps = [...shuf(PAIRS.filter(x => x.k === 'no')).slice(0, 2), shuf(PAIRS.filter(x => x.k === 'yes'))[0]];
  const first = ps.map(p => p.t ? 'a' : Math.random() < .5 ? 'a' : 'b');
  const o1 = shuf([0, 1, 2]); let o2 = shuf([0, 1, 2]); while (o2[0] === o1[2]) o2 = shuf([0, 1, 2]);
  const q = [...o1.map(i => [i, first[i]]), ...o2.map(i => [i, first[i] === 'a' ? 'b' : 'a'])];
  const got = ps.map(() => ({}));
  for (let n = 0; n < q.length; n++) { const [i, s] = q[n]; got[i][s] = await dutyCase(ps[i], s, n, q.length, lim); }
  const res = ps.map((p, i) => ({ p, a: got[i].a, b: got[i].b, g: Math.abs(got[i].a - got[i].b) }));
  const bias = res.filter(r => r.p.k === 'no').reduce((s, r) => s + r.g, 0);
  for (let i = 0; i < res.length; i++) await dutyPair(res[i], i, res.length);
  await dutyEnd(res, bias, story);
  const old = LIFE.G.duty; LIFE.G.duty = { n: (old?.n || 0) + 1, best: old ? Math.min(old.best, bias) : bias }; LIFE.save();
  return { bias };
}

function dutyCase(P, s, n, N, lim) {
  const x = P[s];
  return UI.panel(`<div class="wrap duty"><div class="dh"><b>第 ${n + 1} 件<small> / ${N}</small></b><span id="sec">${lim ? lim : '不限時'}</span></div>
    <div class="fuse"><i id="fu"></i></div>
    <article class="file"><h3>${P.c}<small>　${x[0]}</small></h3><ul>${P.f.map(t => `<li>${t}</li>`).join('')}</ul>
      <p class="who">${x[1]}</p><p class="qt">${x[2]}</p><div class="seal" id="seal">簡易<br>判決</div></article>
    <div class="ruler"><div class="rk">${RUL.map((_, i) => `<i style="left:${i * 12.5}%"></i>`).join('')}<em id="pin"></em></div>
      <input type="range" id="sl" min="0" max="8" step="1" value="3" aria-label="刑度"><div class="tks"><span>輕</span><span>重</span></div></div>
    <p class="leanT" id="v"></p><div class="bar"><span></span><button class="pri" id="go">蓋章，下一件</button></div></div>`, (p, done) => {
    const sl = p.querySelector('#sl'), t0 = performance.now(); let end = false, last = lim;
    const draw = () => { p.querySelector('#v').textContent = RUL[+sl.value]; p.querySelector('#pin').style.left = +sl.value * 12.5 + '%'; sl.setAttribute('aria-valuetext', RUL[+sl.value]); };
    sl.oninput = () => { draw(); UI.sfx('tick'); }; draw();
    const send = () => {
      if (end) return; end = true; clearInterval(iv); sl.disabled = true; p.querySelector('#go').disabled = true;
      p.querySelector('#seal').classList.add('on'); UI.sfx('stamp');
      setTimeout(() => done(+sl.value), RM ? 200 : 750);
    };
    const iv = lim ? setInterval(() => {
      const left = Math.max(0, lim - (performance.now() - t0) / 1000), c = Math.ceil(left);
      p.querySelector('#fu').style.width = left / lim * 100 + '%';
      if (c !== last) { last = c; p.querySelector('#sec').textContent = c; if (c <= 5 && c) UI.sfx('beat'); p.querySelector('.dh').classList.toggle('hot', c <= 10); }
      if (!left) { UI.toast('時間到，以目前的刻度送出'); send(); }
    }, 200) : 0;
    p.querySelector('#go').onclick = send;
  });
}

// 揭曉一組：兩張案卷翻面，兩支針落在同一把尺上
function dutyPair(r, i, N) {
  const P = r.p, no = P.k === 'no', L = i => i * 12.5;
  const msg = no
    ? (r.g ? `同樣的案情，你判得差了 ${r.g} 格。` : '你給了一樣的刑度。')
    : (r.g ? `你判得差了 ${r.g} 格。這一次，差別說得出理由。` : '你給了一樣的刑度。你沒有採用這個差別，也可以，但判決裡要說明。');
  return UI.panel(`<div class="wrap"><p class="kick">散庭後　${i + 1} / ${N}</p><h2>${no ? '這兩件，案情是一樣的。' : '這兩件，只差一個地方。'}</h2>
    <p class="law">${P.c}｜${P.f.join('｜')}</p>
    <div class="flip">${['a', 'b'].map((s, j) => `<div class="fc" style="--d:${.3 + j * .35}s"><div class="fi"><div class="fb">${P[s][0]}</div><div class="ff"><small>${P[s][0]}</small><p>${P[s][1]}</p><b class="${s}">${RUL[r[s]]}</b></div></div></div>`).join('')}</div>
    <div class="ruler show"><div class="rk">${RUL.map((_, i) => `<i style="left:${L(i)}%"></i>`).join('')}<u style="left:${L(Math.min(r.a, r.b))}%;width:${L(r.g)}%"></u><em class="a" data-x="${L(r.a)}"></em><em class="b" data-x="${L(r.b)}"></em></div><div class="tks"><span>輕</span><span>重</span></div></div>
    <p class="leanT">${msg}</p><div class="cst ${no ? '' : 'ok'}"><b>不一樣的是：${P.d}</b>${P.w}</div>
    <div class="bar"><span></span><button class="pri" id="go">${i + 1 < N ? '下一組' : '看今天的尺'}</button></div></div>`, (p, done) => {
    setTimeout(() => { p.querySelectorAll('.show em').forEach(e => e.style.left = e.dataset.x + '%'); if (p.querySelector('.show')) UI.sfx(no && r.g ? 'thud' : 'mark'); }, RM ? 0 : 1100);
    p.querySelector('#go').onclick = () => done();
  });
}

function dutyEnd(res, bias, story) {
  const big = res.filter(r => r.p.k === 'no').sort((a, b) => b.g - a.g)[0];
  const best = LIFE.G.duty?.best;
  return UI.panel(`<div class="wrap"><p class="kick">今天的尺</p><h2>${bias === 0 ? '尺是直的' : bias <= 2 ? '尺彎了一點' : '尺彎了'}</h2>
    <svg viewBox="0 0 400 90" class="bend" role="img" aria-label="尺的彎曲程度：${bias} 格"><path d="M20 45 Q200 45 380 45"><animate attributeName="d" begin="indefinite" dur="${RM ? '.01s' : '1.2s'}" fill="freeze" values="${[0, 1.25, .85, 1].map(k => `M20 45 Q200 ${45 - Math.min(8, bias) * 9 * k} 380 45`).join(';')}"/></path></svg>
    <p class="leanT">說不出理由的差距：${bias} 格${best != null ? `（之前最少：${best} 格）` : ''}</p>
    ${big.g ? `<p>差最多的一組，不一樣的只有：<b>${big.p.d}</b>。你判的時候，有注意到嗎？</p><div class="col hunt one">
      ${[['我沒有注意到，這兩件是一樣的。', '沒有人提醒你，才是平常的樣子。所以法官要寫理由：寫下來，才有機會被發現。'],
    ['我有感覺，只是來不及想。', '時間不夠的時候，人會用第一印象代替想。真的法庭，也有趕著開下一庭的時候。'],
    ['我覺得，本來就該不一樣。', '也許你是對的。那就把理由寫進判決，讓那個被判得比較重的人，看得懂。']].map((x, i) => `<button class="opt it" data-i="${i}" data-r="${x[1]}">${x[0]}</button>`).join('')}</div><p class="cst ok" id="r" hidden></p>`
    : '<p>兩組相同的案情，你都給了相同的刑度。公平不是每一個人都判一樣，是每一個不一樣，都說得出為什麼。</p>'}
    <div class="bar"><span></span><button class="pri" id="go"${big.g ? ' hidden' : ''}>${story ? '脫下法袍' : '回到標題'}</button></div></div>`, (p, done) => {
    setTimeout(() => p.querySelector('animate')?.beginElement(), 300);
    p.querySelectorAll('.it').forEach(b => b.onclick = () => {
      p.querySelectorAll('.it').forEach(x => x.classList.toggle('on', x === b));
      const r = p.querySelector('#r'); r.hidden = false; r.textContent = b.dataset.r; p.querySelector('#go').hidden = false; UI.sfx('tick');
    });
    p.querySelector('#go').onclick = () => done();
  });
}

// 標題頁：章節選單
function lifeMenu() {
  const L = LIFE.G;
  return UI.panel(`<div class="wrap"><p class="kick">貫穿各案的故事</p><h2>法官的日常</h2>
    <p class="lead">每判完一案，解開一章。一封遲了十五年的信，和三個還在學怎麼當法官的人。</p>
    <div class="col">${CHAP.map((c, i) => { const ok = L.done.length > i && L.read >= i; return `<button class="opt chp" data-n="${i}" ${ok ? '' : 'disabled'}><b>${ok ? c.n : c.n.split('　')[0]}</b><span>${L.read > i ? '可重看' : ok ? '未讀' : `完成 ${i + 1} 件案子後解鎖`}</span></button>`; }).join('')}</div>
    <div class="bar"><span></span><button class="pri" id="go">返回</button></div></div>`, (p, done) => {
    p.querySelectorAll('.chp').forEach(b => b.onclick = () => done(+b.dataset.n)); p.querySelector('#go').onclick = () => done(-1);
  });
}
LIFE.load();
