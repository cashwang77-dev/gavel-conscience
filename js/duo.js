// 雙人評議：兩個人讀同一份卷宗，各自判 → 選最放不下的一句 → 猜對方在意哪一句 → 攤牌 → 互相說服 → 再判一次。
// 三件案子全部虛構（不用真實案件，見企劃書「雙方家屬保護原則」）。
// 三種玩法：一個人和棒法官／咪法官評議（J）；同一支手機輪流；或傳連結。連結只帶選項編號，放在 # 後面，不會送到任何伺服器。
const DUO = {
  URL: 'https://cashwang77-dev.github.io/gavel-conscience/',
  // s：刻度（輕→重）；f：六句話，[內容, 說服時可以問對方的問題]
  C: [
    { t: '沒有鎖的門', c: '過失致死', h: '最重 5 年有期徒刑，也可以只判罰金。', say: '「我每天都會想，如果我先去看那扇門。」',
      p: ['冬天，凌晨兩點。一家安養中心只留一位照服員值夜班，三十四歲，做了六年。',
        '一位失智的爺爺推開後門，走進雨裡。天亮時，有人在路口發現他，已經沒有呼吸。',
        '檢察官說：巡房是她的工作，她沒有做到。她說：那一個小時，她在另一間房裡。'],
      s: ['無罪', '罰金5萬元', '有期徒刑6月，緩刑2年', '有期徒刑6月', '有期徒刑1年', '有期徒刑2年'],
      f: [['那一晚，她一個人照顧二十八位長輩。', '二十八個人，只有一雙手。如果是你，你先去看誰？'],
        ['那一個小時，她在幫另一位跌倒的奶奶止血。', '她如果先去巡房，跌倒的那一位怎麼辦？'],
        ['後門的警報壞了三週。她報修過兩次。', '該修門的人沒有坐在被告席。這件事，要算在她身上嗎？'],
        ['巡房表上，她先把兩點那一格打了勾。', '沒去巡，卻先打了勾。如果這是你家人的巡房表，你怎麼想？'],
        ['爺爺的女兒說：「我就是因為顧不來，才把他交給你們。」', '她把最重要的人交出去了。你想對她說什麼？'],
        ['事發後，她每個月去爺爺的塔位前坐一個下午。', '難過，可以讓一個人判得比較輕嗎？'] ] },
    { t: '收銀機', c: '業務侵占', h: '6 月以上、5 年以下有期徒刑。', say: '「我有記帳。每一筆我都打算還。」',
      p: ['一家開了三十年的小吃店。店長五十二歲，在這裡做了十九年，鑰匙是老闆親手交給她的。',
        '一年多裡，她從收銀機拿走三十六萬元，每次兩、三千。老闆是在付不出貨款的那個月，才發現的。',
        '她全部承認。錢還了八萬，其他的還不出來。'],
      s: ['有期徒刑6月，緩刑2年', '有期徒刑6月', '有期徒刑10月', '有期徒刑1年6月', '有期徒刑2年6月'],
      f: [['錢是拿去付先生的洗腎車資和看護費。', '如果錢是拿去買包包，你會判得不一樣嗎？差多少？'],
        ['她拿了一年多，一共一百四十幾次。', '第一次可能是走投無路。第一百次呢？'],
        ['老闆說：「她開口，我會借她。」', '她為什麼沒有開口？沒開口，是她的錯嗎？'],
        ['店因為付不出貨款，收掉了。兩個員工沒了工作。', '那兩個員工沒有出庭。誰替他們說話？'],
        ['她十九年沒有加過薪，也沒有勞保。', '老闆虧待過她。這可以拿來抵嗎？'],
        ['她有一本小帳本，拿走的每一筆都寫著日期。', '記下來，是真的想還，還是讓自己好過一點？'] ] },
    { t: '校門口', c: '傷害', h: '最重 5 年有期徒刑，也可以只判拘役或罰金。', say: '「我那時候只看見我女兒的臉。」',
      p: ['下午五點，高中校門口。一位四十六歲的父親攔下一個十八歲的男學生，揮了三拳。',
        '男學生斷了兩顆門牙，下巴縫了七針。旁邊有很多同學在看。',
        '一個月前，這個男學生把父親的女兒哭的樣子拍成影片，配上音樂，傳到班級群組。'],
      s: ['罰金3萬元', '拘役50日', '有期徒刑4月，緩刑2年', '有期徒刑4月', '有期徒刑8月', '有期徒刑1年2月'],
      f: [['女兒已經三個星期沒有去上學。', '她受的傷驗不出來。法庭上，它算不算傷？'],
        ['父親去過學校兩次。學校說「會再了解」。', '該幫忙的人沒有幫忙。之後，他就可以自己來嗎？'],
        ['他在校門口等了四十分鐘才動手。', '四十分鐘夠一個人冷靜下來。他為什麼沒有走？'],
        ['第一拳之後，男學生已經蹲下。還有第二拳、第三拳。', '第一拳和第三拳，是同一種生氣嗎？'],
        ['男學生說：「我以為大家只是覺得好笑。」', '他十八歲。你十八歲的時候，知道會有多痛嗎？'],
        ['女兒說：「爸，現在大家看我，是因為你打人。」', '他是為了女兒。如果女兒不要呢？'] ] }
  ],
  // ── 一個人玩時的同事 ── C 依案件順序：v 判、f 放不下、g 猜玩家放不下、why 理由
  // r：玩家拿第幾句回他 → [往哪邊動（-1 輕、1 重、0 不動）, 他的反應]。只有方向和玩家的判決一致才會真的改判
  J: {
    zhou: { n: '棒法官', o: '他', d: '他先看規矩。做過的事，一件一件算。', C: [
      { v: 3, f: 3, g: 0, why: '忙不過來，我可以理解。先打勾，我沒辦法當作沒看見。那一格是要給家屬看的。', r: {
        0: [-1, '二十八個人。這個數字我剛才唸過去了，沒有停下來。'], 1: [-1, '她不是在偷懶，她在止血。這一點要寫進理由。'],
        2: [0, '門是別人沒修，勾是她打的。這兩件事，我分開看。'], 4: [1, '這一句最難回答。我沒辦法對她說，大家都很忙。'],
        5: [0, '我相信她難過。可是難過要怎麼量？我不會量。'] } },
      { v: 3, f: 1, g: 0, why: '第一次，我會想幫她。一百四十幾次，每一次她都可以停下來。', r: {
        0: [-1, '這筆開銷，不會等她想清楚。我剛才只數了次數。'], 2: [0, '老闆這樣說，我相信他。可是她當時不知道。'],
        3: [1, '這兩個人什麼都沒做錯。卷宗裡，他們只有一行。'], 4: [0, '老闆欠她的，可以去討。不能自己從收銀機拿。'],
        5: [-1, '每一筆都寫了日期。存心要瞞的人，多半不會留這個。'] } },
      { v: 3, f: 3, g: 0, why: '第一拳，我可以說是氣昏了。人已經蹲下，後面兩拳就不是了。', r: {
        0: [-1, '三個星期。這個傷沒有診斷書，但是我聽見了。'], 1: [-1, '他先走了該走的路，是那條路沒有人應。這要寫進去。'],
        2: [1, '四十分鐘。夠他打一通電話，也夠他回家。'], 4: [0, '他知不知道有多痛，是另一件事。今天要判的是這位爸爸。'],
        5: [0, '她說得比我們都清楚。可是我不想拿她的話，去罰她爸爸。'] } } ] },
    chen: { n: '咪法官', o: '她', d: '她先看人。每一個名字後面，都有一個家。', C: [
      { v: 1, f: 0, g: 3, why: '二十八個人，只有她一個。換成我值那個班，我不敢說我做得到。', r: {
        1: [-1, '對。那一個小時，她也在救一個人。'], 2: [-1, '她說過兩次，沒有人聽。最後坐在這裡的是她。'],
        3: [1, '……這一格，我也看了很久。再怎麼忙，都不該先打勾。'], 4: [1, '我一直在看她。你提醒我，還有一個女兒在等答案。'],
        5: [0, '她去坐一個下午，不是為了讓我們看見。所以我沒有算進去。'] } },
      { v: 1, f: 4, g: 1, why: '十九年，沒有人問過她過得好不好。出了事，大家才第一次看她。', r: {
        0: [-1, '那是一個人的命。我很難只看金額。'], 1: [1, '一百四十幾次……到後來，可能連她自己都不覺得是在拿了。'],
        2: [0, '這一句讓我很難過。兩個人都以為，對方不會懂。'], 3: [1, '我心疼她，卻漏了那兩個員工。他們也要付房租。'],
        5: [-1, '她每寫一筆，就跟自己承認了一次。'] } },
      { v: 2, f: 5, g: 3, why: '他想保護女兒。可是女兒要什麼，他沒有先問。', r: {
        0: [-1, '三個星期。那個家裡，沒有一天是好過的。'], 1: [-1, '去了兩次，聽了兩次會再了解。換成我，也會覺得沒有人要管。'],
        2: [1, '四十分鐘……不是一時衝動。這一點，我得承認。'], 3: [1, '那個孩子已經蹲下來了。這一行，我剛才看得太快。'],
        4: [0, '十八歲，以為大家在笑，就是好笑。他也需要有人告訴他。'] } } ] }
  },
  // ── 連結編碼：檢查碼＋鹽＋打散的選項，只是讓人不會一眼看到答案，不是加密 ──
  K: [3, 7, 1, 9, 4, 6, 2, 8, 5, 3],
  enc(a) { const r = Math.floor(Math.random() * 10), s = a.map((d, i) => (d + r + this.K[i]) % 10).join(''); return '' + a.reduce((x, d, i) => (x + d * (i + 3)) % 10, r) + r + s; },
  // a：[案, 甲判, 甲放不下, 甲猜, 乙判, 乙放不下, 乙猜, 乙再判, 甲再判]，長度 4／8／9 代表進行到哪裡
  dec(t) {
    if (!/^\d{6}$|^\d{10,11}$/.test(t || '')) return null;
    const r = +t[1], a = [...t.slice(2)].map((d, i) => (+d - r - this.K[i] + 20) % 10), c = this.C[a[0]];
    if (!c || +t[0] !== a.reduce((x, d, i) => (x + d * (i + 3)) % 10, r)) return null;
    const J = c.s.length, max = [this.C.length, J, 6, 6, J, 6, 6, J, J];
    return a.every((d, i) => d < max[i]) ? a : null;
  },
  link(a) { return this.URL + '?from=duo#duo=' + this.enc(a); },
  page(h, m) { return UI.panel(`<div class="wrap duo">${h.replace('<p class="kick">', '<p class="kick nolw">').replace('<h2>', '<h2 class="nolw">')}</div>`, m); },
  tap(h, b = '繼續') { return this.page(`${h}<div class="bar"><span></span><button class="pri" id="go">${b}</button></div>`, (p, done) => p.querySelector('#go').onclick = () => done(true)); },

  // ── 入口 ──
  async play() {
    Stage.bg('night'); Stage.clear();
    const way = await this.page(`<p class="kick">雙人評議</p><h2>同一份卷宗，兩個人判。</h2>
      <p class="lead">你和身邊的人，會判得一樣嗎？各自決定，再想辦法說服對方。</p>
      <div class="col"><button class="opt big" data-w="3"><b>現在只有我</b><span>和棒法官或咪法官評議。大約 3 分鐘。</span></button>
      <button class="opt big" data-w="1"><b>就在旁邊</b><span>兩個人用這支手機，輪流判。大約 6 分鐘。</span></button>
      <button class="opt big" data-w="2"><b>傳給對方</b><span>你先判，再把連結傳給他。他判完，會傳回來給你。</span></button></div>
      <p class="note">三件案子都是虛構的，和任何真實的人無關。沒有標準答案，也不計分。</p>
      <div class="bar"><button class="opt" id="no">返回</button><span></span></div>`, (p, done) => {
      p.querySelectorAll('[data-w]').forEach(b => b.onclick = () => done(+b.dataset.w)); p.querySelector('#no').onclick = () => done(0);
    });
    if (!way) return;
    const c = await this.page(`<p class="kick">雙人評議</p><h2>選一份卷宗。</h2><div class="col">${this.C.map((x, i) => `<button class="opt big" data-n="${i}"><b>${x.t}</b><span>${x.c}</span></button>`).join('')}</div>
      <div class="bar"><button class="opt" id="no">返回</button><span></span></div>`, (p, done) => {
      p.querySelectorAll('[data-n]').forEach(b => b.onclick = () => done(+b.dataset.n)); p.querySelector('#no').onclick = () => done(-1);
    });
    if (c < 0) return this.play();
    return way === 3 ? this.solo(c) : way === 1 ? this.near(c) : this.far(c);
  },

  // ── 一個人：和同事評議 ──
  face(k, x = 'n') { return `<img class="jf" src="img/${k}_${x}.webp" alt="" onerror="this.remove()">`; },
  async solo(c) {
    const k = await this.page(`<p class="kick">雙人評議</p><h2>辦公室還有兩個人沒走。</h2><p class="lead">你想和誰評議？</p>
      <div class="col">${Object.entries(this.J).map(([k, j]) => `<button class="opt big jb" data-j="${k}">${this.face(k)}<i><b>${j.n}</b><span>${j.d}</span></i></button>`).join('')}</div>
      <div class="bar"><button class="opt" id="no">返回</button><span></span></div>`, (p, done) => {
      p.querySelectorAll('[data-j]').forEach(b => b.onclick = () => done(b.dataset.j)); p.querySelector('#no').onclick = () => done('');
    });
    if (!k) return this.play();
    const J = this.J[k], j = J.C[c], x = this.C[c], N = ['你', J.n], O = J.o;
    await this.file(c, `${J.n}也在看同一份。先不要問${O}怎麼想。`);
    const a = [c, ...await this.vote(c, '你', J.n, J.d), j.v, j.f, j.g];
    await this.show(a, N, `聽${O}說`);
    await this.tap(`<p class="kick">評議　${x.t}</p><div class="jt">${this.face(k)}<h2>${J.n}放不下的是：</h2></div><blockquote class="nolw">${x.f[j.f][0]}</blockquote>
      <p class="lead">「${j.why}」</p><p>${O}看著你，問：</p><p class="dq">${x.f[j.f][1]}</p>`, '換我說');
    const i = await this.page(`<p class="kick">評議　${x.t}</p><h2>你想請${O}再看哪一句？</h2><p class="lead">只能選一句。</p>
      <div class="col">${x.f.map((f, i) => i === j.f ? '' : `<button class="opt nolw" data-f="${i}">${f[0]}</button>`).join('')}</div>`, (p, done) =>
      p.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { UI.sfx('mark'); done(+b.dataset.f); }));
    const [m, say] = j.r[i], go = m && m === Math.sign(a[1] - j.v);
    await this.tap(`<p class="kick">評議　${x.t}</p><div class="jt">${this.face(k)}<h2>${O}又看了一次那一行。</h2></div><blockquote class="nolw">${x.f[i][0]}</blockquote>
      <p class="lead">「${say}」</p><p>${go ? `${O}拿起筆，把自己寫的刑度劃掉。` : `${O}的筆沒有動。`}</p>`, '輪到我再判一次');
    a[7] = j.v + (go ? m : 0); a[8] = await this.again(a, 0, '你');
    return this.end(a, N, false, J);
  },

  // ── 同一支手機 ──
  async near(c) {
    await this.file(c, '兩個人一起看。先不要說出你怎麼想。');
    await this.pass('第一位', '請第二位先轉過頭。');
    const A = await this.vote(c, '第一位');
    await this.pass('第二位', '請第一位先轉過頭。');
    const B = await this.vote(c, '第二位'), a = [c, ...A, ...B], N = ['第一位', '第二位'];
    await this.show(a, N);
    for (const i of [0, 1]) await this.talk(a, i, N);
    await this.pass('第一位', '再判一次。可以改，也可以不改。'); a[7 + 1] = await this.again(a, 0, '第一位');
    await this.pass('第二位', '再判一次。可以改，也可以不改。'); a[7] = await this.again(a, 1, '第二位');
    return this.end(a, N);
  },
  pass(n, t) { return this.tap(`<div class="hand"><p class="kick">換手</p><h2>把手機交給${n}法官。</h2><p class="lead">${t}</p></div>`, `我是${n}`); },

  // ── 傳連結 ──
  async far(c) {
    await this.file(c, '你先判。判完之後，再把連結傳給對方。');
    const a = [c, ...await this.vote(c, '你')];
    return this.send(a, '你判完了。換他。', '把連結傳給對方。他要自己判完，才看得到你的判決。', `我判了一件案子「${this.C[c].t}」。換你判，看我們一不一樣：`);
  },
  // 和同事評議完，再把同一件案子傳給真的人：用自己最後的判決，只補猜一次對方
  async hand(c, v, f) {
    const g = await this.six(c, '你', '你猜，他最放不下哪一句？', '想想你要傳給誰。');
    return this.send([c, v, f, g], '換他。', '把連結傳給對方。他要自己判完，才看得到你的判決。', `我判了一件案子「${this.C[c].t}」。換你判，看我們一不一樣：`);
  },
  // 從連結進來；看不懂的連結就當作沒有
  async open(code) {
    const a = this.dec(code); Stage.bg('night'); Stage.clear();
    if (!a) return this.tap('<h2>這個連結不完整。</h2><p class="lead">可能是複製的時候少了幾個字。請對方再傳一次。</p>', '回標題');
    const c = a[0], T = this.C[c].t;
    if (a.length === 4) {
      await this.tap(`<p class="kick">雙人評議</p><h2>有人等你一起評議。</h2><p class="lead">「${T}」這件案子，對方已經判完了。輪到你。你判完，就會看到他怎麼判。</p><p class="note">大約 4 分鐘。案子是虛構的，沒有標準答案，也不計分。</p>`, '翻開卷宗');
      await this.file(c, '讀完之後，自己決定。');
      a.push(...await this.vote(c, '你'));
      const N = ['對方', '你'];
      await this.show(a, N); await this.talk(a, 1, N);
      a.push(await this.again(a, 1, '你'));
      return this.send(a, '傳回去給他。', '他打開之後，會看到你的判決，也會再判一次。', `「${T}」我也判完了。打開看看我們差多少：`, () => this.half(a));
    }
    const N = ['你', '對方'];
    if (a.length === 8) {
      await this.tap(`<p class="kick">雙人評議</p><h2>他判完了。</h2><p class="lead">「${T}」現在，兩份判決可以放在一起了。</p>`, '攤開來看');
      await this.show(a, N); await this.talk(a, 0, N);
      a.push(await this.again(a, 0, '你'));
      return this.end(a, N, true);
    }
    return this.end(a, ['對方', '你']);
  },
  // 還沒等到對方再判之前，先看自己有沒有動
  half(a) { const c = this.C[a[0]]; return this.tap(`<p class="kick">雙人評議</p><h2>${a[7] === a[4] ? '你沒有改。' : '你改了。'}</h2><p class="lead">你最後判：${c.s[a[7]]}。</p><p>等他再判一次，他可以把最後的結果傳給你。</p>`, '回標題'); },
  send(a, h, t, msg, next) {
    const u = this.link(a);
    return this.page(`<p class="kick">雙人評議</p><h2>${h}</h2><p class="lead">${t}</p>
      <div class="col">${navigator.share ? '<button class="pri" id="sh">傳給他</button>' : ''}<button class="${navigator.share ? 'opt' : 'pri'}" id="cp">複製連結</button></div>
      <input class="dlk nolw" id="u" readonly aria-label="評議連結" value="${u}"><p class="note" id="m" aria-live="polite"></p>
      <p class="note">連結裡只有選項的編號，沒有名字，也不會存到任何地方。</p>
      <div class="bar"><span></span><button class="opt" id="go">${next ? '繼續' : '回標題'}</button></div>`, (p, done) => {
      const q = s => p.querySelector(s), m = x => { q('#m').textContent = x; };
      if (q('#sh')) q('#sh').onclick = () => navigator.share({ text: msg, url: u }).catch(e => { if (e.name !== 'AbortError') m('這個瀏覽器不能直接分享，請按「複製連結」。'); });
      q('#u').onfocus = () => q('#u').select();
      q('#cp').onclick = async () => {
        let ok = false; try { await navigator.clipboard.writeText(msg + '\n' + u); ok = true; } catch (e) { q('#u').focus(); q('#u').select(); try { ok = document.execCommand('copy'); } catch (x) { } }
        m(ok ? '複製好了，可以貼到聊天室。' : '沒有複製成功，請長按上面的網址自己複製。');
      };
      q('#go').onclick = () => done();
    }).then(() => next && next());
  },

  // ── 卷宗與三個決定（一頁只問一件事）──
  async file(c, tip) { window.GSTAT && GSTAT('start');
    const x = this.C[c]; Stage.bg('court');
    await this.tap(`<p class="kick">卷宗　${x.c}</p><h2>${x.t}</h2>${x.p.map(t => `<p class="fp">${t}</p>`).join('')}<p class="note">${tip}</p>`, '看卷宗裡的六句話');
    await this.tap(`<p class="kick">卷宗　${x.t}</p><h2>六句話</h2><ol class="six">${x.f.map(f => `<li>${f[0]}</li>`).join('')}</ol><p class="lead">最後，被告說：${x.say}</p>`, '看完了');
    Stage.bg('night');
  },
  async vote(c, who, to, tip) {
    const x = this.C[c], v = await this.scale(c, who, null);
    const f = await this.six(c, who, '哪一句，你最放不下？', '只能選一句。'), g = await this.six(c, who, `你猜，${to ? to : who === '你' ? '對方' : who === '第一位' ? '第二位' : '第一位'}最放不下哪一句？`, tip || '想想他平常是什麼樣的人。');
    return [v, f, g];
  },
  scale(c, who, old) {
    const x = this.C[c], n = x.s.length, L = i => i / (n - 1) * 100;
    return this.page(`<p class="kick">${who === "你" ? "你的判決" : who + "法官"}　${x.t}</p><h2>${old == null ? '你會怎麼判？' : '再判一次。'}</h2><p class="lead">${old == null ? `${x.c}：${x.h}` : '聽完之後，你的手有沒有想動？'}</p>
      <div class="swp"><div class="ruler"><div class="rk">${x.s.map((_, i) => `<i style="left:${L(i)}%"></i>`).join('')}${old == null ? '' : `<q style="left:${L(old)}%">原判</q>`}<em class="pn"></em></div>
      <input type="range" id="sl" min="0" max="${n - 1}" step="1" value="${old ?? Math.floor((n - 1) / 2)}" aria-label="判決"><div class="tks"><span>輕</span><span>重</span></div></div></div>
      <p class="leanT nolw" id="v" aria-live="polite"></p><p class="note dh" id="h"></p>
      <div class="bar"><span></span><button class="pri" id="go"></button></div>`, (p, done) => {
      const q = s => p.querySelector(s), sl = q('#sl');
      const draw = () => {
        const i = +sl.value, t = x.s[i]; q('.pn').style.left = L(i) + '%'; q('#v').textContent = t; sl.setAttribute('aria-valuetext', t);
        q('#h').textContent = /緩刑/.test(t) ? '先不用關。兩年內沒有再犯，就不用執行。' : /拘役/.test(t) ? '比有期徒刑輕，最長不到兩個月，通常可以繳錢代替。' : /(^|刑)[2-6]月$/.test(t) ? '六個月以下，通常可以聲請繳錢代替坐牢。' : /徒刑/.test(t) ? '要入監服刑。' : /無罪/.test(t) ? '法律上，她不用負刑事責任。' : '繳給國家，不是賠給對方。';
        q('#go').textContent = old == null ? '就這樣判' : i === old ? '維持原判' : '就這樣改判';
      };
      sl.oninput = () => { draw(); UI.sfx('tick'); }; draw();
      q('#go').onclick = () => { sl.disabled = q('#go').disabled = true; UI.sfx('stamp'); done(+sl.value); };
    });
  },
  six(c, who, h, t) {
    return this.page(`<p class="kick">${who === "你" ? "你的判決" : who + "法官"}　${this.C[c].t}</p><h2>${h}</h2><p class="lead">${t}</p>
      <div class="col">${this.C[c].f.map((f, i) => `<button class="opt nolw" data-f="${i}">${f[0]}</button>`).join('')}</div>`, (p, done) =>
      p.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { UI.sfx('mark'); done(+b.dataset.f); }));
  },
  again(a, i, who) { return this.scale(a[0], who, a[i ? 4 : 1]); },

  // ── 攤牌、說服、結果 ──
  pins(c, x, y, N) {
    const n = this.C[c].s.length, L = i => 4 + i / (n - 1) * 92;
    return `<div class="ruler dr2"><div class="rk">${this.C[c].s.map((_, i) => `<i style="left:${L(i)}%"></i>`).join('')}<b class="p1" style="left:${L(x)}%">${N[0]}</b><b class="p2" style="left:${L(y)}%">${N[1]}</b></div><div class="tks"><span>輕</span><span>重</span></div></div>`;
  },
  show(a, N, go) {
    const [c, v1, f1, g1, v2, f2, g2] = a, x = this.C[c], d = Math.abs(v1 - v2);
    UI.sfx('thud');
    return this.tap(`<p class="kick">攤牌　${x.t}</p><h2>${d === 0 ? '你們判得一樣。' : d === 1 ? '你們只差一格。' : `你們差了 ${d} 格。`}</h2>${this.pins(c, v1, v2, N)}
      <div class="two2">${[[v1, f1, g1, f2], [v2, f2, g2, f1]].map((r, i) => `<div class="side s${i + 1}"><b>${N[i]}</b><p class="nolw">${x.s[r[0]]}</p><small>最放不下</small><q class="nolw">${x.f[r[1]][0]}</q><small>${r[2] === r[3] ? `猜中了${N[1 - i]}放不下的那一句` : `沒猜中${N[1 - i]}放不下的那一句`}</small></div>`).join('')}</div>
      <p class="lead">${f1 === f2 ? d ? '你們放不下的是同一句話，卻判得不一樣。' : '連放不下的都是同一句話。' : d ? '你們看的，是同一份卷宗。' : '判得一樣，理由卻不一樣。'}</p>`, go ? go : N.includes('你') ? '試著說服他' : '輪流說服對方');
  },
  talk(a, i, N) {
    const x = this.C[a[0]], me = a[i ? 5 : 2], he = a[i ? 2 : 5], far = N.includes('你'), O = far ? '他' : N[1 - i];
    return this.page(`<p class="kick">說服　${far ? '' : N[i] + '法官，'}輪到你說</p><h2>${far ? '傳一句話給他。' : '看著對方說。'}</h2>
      <p class="lead">${me === he ? '你們都放不下這一句：' : `${O}放不下的是：`}</p><blockquote class="nolw">${x.f[he][0]}</blockquote>
      <p>先問${far ? '他' : '對方'}：</p><p class="dq">${x.f[me][1]}</p>
      <p>再告訴${far ? '他' : '對方'}，${me === he ? '你從這句話裡，看見了什麼。' : `為什麼你放不下「${x.f[me][0].replace(/。$/, '')}」。`}</p>
      ${far ? '<p class="note">可以打電話，也可以傳訊息。聊完再回來這一頁。</p>' : '<div class="sand"><i></i></div><p class="note">大約一分鐘。時間到了也可以繼續說。</p>'}
      <div class="bar"><span></span><button class="pri" id="go">${far ? '聊完了，再判一次' : '我說完了'}</button></div>`, (p, done) => p.querySelector('#go').onclick = () => done());
  },
  end(a, N, back, J) {
    const [c, v1, f1, g1, v2, f2, g2, w2, w1] = a, x = this.C[c], m1 = w1 !== v1, m2 = w2 !== v2, same = w1 === w2;
    const near = Math.abs(w1 - w2) < Math.abs(v1 - v2);
    const h = same ? '評議結束，答案相同。' : '評議結束，答案不同。';
    const t = same ? !m1 && !m2 ? '從頭到尾，沒有人需要說服誰。但你們的理由一樣嗎？' : m1 && m2 ? '你們都往對方走了一步。' : `${N[m1 ? 0 : 1]}改變了決定。改變決定，不代表原本錯了。`
      : near ? '還是不一樣，但是近了一點。' : m1 || m2 ? '有人動了，距離卻沒有變近。聽進去，不一定會走向對方。' : '沒有人移動。真正的合議庭是三個人，就是因為會有這一刻。';
    UI.sfx('stamp');
    return this.page(`<p class="kick">評議簿　${x.t}</p><h2>${h}</h2>${this.pins(c, w1, w2, N)}
      <div class="two2">${[[v1, w1, f1], [v2, w2, f2]].map((r, i) => `<div class="side s${i + 1}"><b>${N[i]}</b><p class="nolw">${r[0] === r[1] ? `${x.s[r[1]]}` : `<s>${x.s[r[0]]}</s><br>${x.s[r[1]]}`}</p><small>${r[0] === r[1] ? '沒有改' : '改判了'}</small></div>`).join('')}</div>
      <p class="lead">${t}</p><p>${J && m2 && !m1 ? `你選的那一句，${J.n}會記著。` : m1 || m2 ? `${J ? '' : '聊聊看：'}讓你改變的，是那句話，還是說那句話的人？` : `${J ? '' : '聊聊看：'}對方說的哪一句，你到現在還在想？`}</p>
      ${back ? '<div class="col"><button class="opt" id="bk">把最後的結果傳給他</button></div>' : J ? '<div class="col"><button class="opt big" id="bk"><b>這件案子，傳給一個人判</b><span>家人、朋友都可以。他判完，你們再攤牌。</span></button></div>' : ''}
      <p class="note">案件與人物都是虛構的，刻度為遊戲簡化。</p>
      <div class="bar"><button class="opt" id="no">回標題</button><button class="pri" id="go">再判一件</button></div>`, (p, done) => {
      p.querySelector('#no').onclick = () => done(0); p.querySelector('#go').onclick = () => done(1);
      if (back || J) p.querySelector('#bk').onclick = () => done(2);
    }).then(r => r === 2 && J ? this.hand(c, w1, f1) : r === 2 ? this.send(a, '最後的結果', '他打開就會看到你們兩個人的最後決定。', `「${x.t}」評議結束了，這是我們的結果：`) : r ? this.play() : 0);
  }
};
