// 隔天早上：玩家換回民眾的眼睛，滑到自己判決的新聞；「滑手機的你」和「簽名的你」面對面。
// 原則：不預設哪一邊對。兩邊都要寫出看見什麼、漏掉什麼。留言與標題全部虛構，不罵任何一方的家屬。
const EYES = {
  // h＝標題；c＝留言；p／j＝民眾的你／法官的你 [看見的, 漏掉的]；r＝看到標題的反應（沒寫就用 R）
  C: {
    1: g => { const s = g.sent, m = s.type === 'term' ? s.m : 999, v = fmt(s); return {
      h: `照顧兒子五十年　高齡母判${v.replace('有期徒刑', '')}`,
      c: m <= 60 ? ['這樣判，我可以接受', '那個兒子呢？有人替他說話嗎', '我照顧我媽九年了，看到這則，我把手機關掉了', '有人看過判決書嗎？想知道為什麼'] : ['五十年還不夠苦嗎？', '法律就是法律，不然以後怎麼辦', '我照顧我媽九年了，看到這則，我把手機關掉了', '有人看過判決書嗎？想知道為什麼'],
      p: ['撐了五十年的一個人。還有「怎麼會沒有人幫忙」。', '她前一天就準備好了。她的兒子，沒有辦法說他怎麼想。標題裝不下這些。'],
      j: ['每一頁卷宗，和每一條可以減的規定。', '輪到法官說話的時候，已經太晚了。「為什麼沒有人早點來？」這一題，是滑手機的人先問的。'] }; },
    2: g => ({
      h: g.C.lv === 2 ? '列車員警殉職案　一審判無罪' : `列車員警殉職案　判${resT(g.C).replace('＋', '，')}`,
      c: g.C.lv === 2 ? ['無罪？那他是怎麼死的？', '我弟也有這個病，每次有這種新聞，他都不敢出門', '標題沒寫後面還要強制治療', '穿制服的人，看到這個還敢上班嗎'] : ['這樣算重還是輕，我看不出來', '我弟也有這個病，每次有這種新聞，他都不敢出門', '他的家人，今天晚上怎麼過', '所以生病到底算不算理由？'],
      p: ['一個去上班的人，沒有回家。', '那一刻，他腦中的世界是什麼樣子。兩份鑑定，說的還不一樣。'],
      j: ['他當時知不知道，自己在做什麼。', '你把那一天，拆成七件事來看。對失去他的人來說，那一天只有一件事。'] }),
    3: g => ({
      h: 'KTV 員警殉職案　再審改判無罪', q: '如果你不是法官，只看這一則，你會先想什麼？',
      c: ['關了這麼久才說無罪？', '那到底是誰？', '當年我也在網路上罵過他', '員警的家人，等於又等了一次'],
      r: ['早就該還他清白', '那開槍的人是誰？', '當年判的人怎麼說？', '看不懂為什麼'],
      p: ['一位員警倒下了，一定要有人負責。', '那張認罪的紙，是怎麼來的。那天的新聞，沒有人問。'],
      j: [REC.sum(g).m === 0 ? '自白和現場，對不起來。' : '一份完整的自白，和前面法官的簽名。過了十多年，你才看見它和現場對不起來。', '「那到底是誰？」每個人都在問。判決書翻到最後一頁，還是沒有答案。'] }),
    4: g => ({
      h: `受暴三十多年　妻殺害丈夫　國民法官判${fmtM(g.F.res)}`,
      c: ['她求救過十一次耶', '再怎麼樣，他也是一條命', '六個素人判的？那他們現在還好嗎', '如果是我坐在那裡，我不知道'],
      p: ['第一則，你看見他睡著了，沒有辦法反抗。第二則，你看見她求救過十一次。', '兩則新聞之間，隔了三十多年。沒有一則寫得下。'],
      j: ['三十多年的經過，和九個人的意見。', '評議室的門是關著的。外面的人只拿到一個數字，不知道你們為它吵過什麼。'] }),
    5: g => ({
      h: `夏夜派對大火　主辦人判${fmtM(g.H.m)}`,
      c: ['十五個家庭，換這個數字', '法律就寫五年，罵法官有用嗎', '那就去改法律啊', '我朋友到現在，夏天還是穿長袖'],
      p: ['近五百個人，和一個很小的數字。', '那個上限，不是法官寫的。他就算想多寫一天，也不行。'],
      j: ['他該做什麼、沒有做什麼，還有法律最多能寫到哪裡。', '你查了太多次，已經習慣「五年」了。第一次看到的人，不習慣。也許，不習慣才是對的。'] })
  },
  R: ['判太輕了', '差不多', '判太重了', '看不懂為什麼'],
  // 看到標題之後的心聲（第三案另寫）
  RI: ['寫下那個數字的人，是我。滑到標題的我，還是覺得太輕。', '我點點頭。然後才想起來，點頭的和簽名的，是同一個人。', '寫下那個數字的人，是我。只看標題，連我都覺得太重。', '理由我寫了好幾頁。可是在這一則裡，一個字也沒有。'],
  RI3: ['我也想這樣留言。可是我知道，這幾個字，走了十幾年。', '我查了那麼久，還是只能回答：不能說是他。', '這一題，我比誰都想知道。', '理由我寫了好幾頁。可是在這一則裡，一個字也沒有。'],
  W: [['「你沒有看過卷宗。」', '簽名的你先開口', '滑手機的你抬起頭：「對。因為你們沒有寫給我看。」'], ['「你忘了一般人會怎麼痛。」', '滑手機的你先開口', '簽名的你沒有反駁，把筆放下：「我記得。我只是不能把它寫成刑度。」'],
    ['「我們問的，不是同一題。」', '兩個人幾乎同時說', '一個問「這樣公平嗎」，一個問「這樣有根據嗎」。那張桌子，安靜了一下。'], ['（誰也沒有說話。）', '列車進了隧道', '玻璃上映出一張臉。看不出來，是哪一個你。']],
  // 桌子中間那一句：依直覺和判決的距離
  mid(g, s) {
    if (g.case === 3) return s.m === 0 ? '新聞那天，你有你的答案。後來，你沒有判他有罪。' : '新聞那天，和你第一次簽名的那天，你都覺得他有罪。十多年後，法院說不能這樣認定。';
    if (g.case === 5 && s.g > 60) return '滑手機的你，想寫的數字比法律允許的還大。這個差距，不是因為誰比較懂。';
    return s.m === s.g ? '兩個你，寫了同一個數字。理由也一樣嗎？' : s.m < s.g ? '簽名的你，判得比較輕。是看見了更多，還是慢慢習慣了？' : '簽名的你，判得比較重。是看見了更多，還是離得更遠了？';
  },
  async play(g) {
    const D = this.C[g.case]?.(g); if (!D) return;
    const s = REC.sum(g), R = D.r || this.R, E = g.ey = {};
    Stage.bg('metro'); Stage.clear();
    await nar('隔天，你搭最早的一班車。昨天簽名的人是你，這裡沒有人知道。你拿出手機。');
    const r = await UI.panel(`<div class="wrap mrn"><div class="trn" aria-hidden="true"><i></i><i></i><i></i></div>
      <p class="kick">隔天早上</p><h2>你又是滑著手機的一般民眾了。</h2>
      <article class="nw phn"><span class="src">新聞快訊</span><h3 class="nolw">${D.h}</h3><ul class="cm">${D.c.map((x, i) => `<li style="animation-delay:${.6 + i * .7}s">${x}</li>`).join('')}</ul></article>
      <p class="q">${D.q || '如果你不是法官，只看這一則，你會怎麼想？'}</p><div class="gut3">${R.map((t, i) => `<button class="pri" data-r="${i}">${t}</button>`).join('')}</div></div>`,
      (p, done) => p.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { UI.sfx('tick'); done(+b.dataset.r); }));
    E.r = R[r];
    await inn((g.case === 3 ? this.RI3 : this.RI)[r]);
    await this.face(g, D, s, E);
    try { await CROWD.go(g, s, E); } catch (e) { console.error(e); } // 連不上網路也不能擋住結案
    try { await VOX.play(g, E); } catch (e) { console.error(e); }
  },
  face(g, D, s, E) {
    const card = (k, n, lb, v, x, a, b) => `<section class="fc ${k}"><h3 class="nolw">${n}</h3><p class="fv nolw"><small>${lb}</small><b>${v}</b></p><p><small>${a}</small>${x[0]}</p><p><small>${b}</small>${x[1]}</p></section>`;
    return UI.panel(`<div class="wrap mrn"><div class="trn" aria-hidden="true"><i></i><i></i><i></i></div><p class="kick">車窗上，有兩個你</p><h2>${this.mid(g, s)}</h2>
      <div class="fcs">${card('pp', '滑手機的你', '那天的直覺', s.g >= 999 ? '無期或死刑' : fmtM(s.g), D.p, '看見了', '沒看見')}${card('dd', '簽名的你', g.case === 3 ? '第一次判決' : g.case === 4 ? '你寫下的數字' : '你的判決', s.v, D.j, '看見了', '沒看見')}</div>
      <p class="q">如果他們坐在同一張桌子，第一句話會是？</p><div class="tlo nolw">${this.W.map((w, i) => `<button class="opt" data-w="${i}">${w[0]}<small>${w[1]}</small></button>`).join('')}</div>
      <div id="re" role="status" hidden><p class="cst tinT"></p><details class="lw1"><summary>想對另一個自己說一句話</summary><label class="fbl">只留在這台裝置<textarea id="nt" maxlength="120" rows="2"></textarea></label></details>
      <div class="bar"><span></span><button class="pri" id="go">收起手機</button></div></div></div>`, (p, done) => {
      p.querySelectorAll('[data-w]').forEach(b => b.onclick = () => {
        E.k = +b.dataset.w; E.w = this.W[E.k][0]; UI.sfx('tick');
        p.querySelectorAll('[data-w]').forEach(y => { y.disabled = true; y.classList.toggle('on', y === b); });
        const q = p.querySelector('#re'); q.hidden = false; q.querySelector('.cst').textContent = this.W[E.k][2];
        q.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' });
      });
      p.querySelector('#go').onclick = () => { E.nt = p.querySelector('#nt').value.trim(); done(); };
    });
  }
};

// ── 路口的大螢幕：依判決輕重換一組街頭訪問和即時留言。罵的是法官和判決，不罵任何一方當事人與家屬；每一組都留一個不同的聲音 ──
const VOX = {
  // lv：0 民眾覺得輕、1 中間、2 民眾覺得重；s＝街頭訪問 [誰, 說什麼]；c＝即時留言
  C: {
    1: { lv: g => g.sent.type !== 'term' ? 2 : g.sent.m <= 60 ? 0 : g.sent.m <= 120 ? 1 : 2, v: [
      { s: [['等公車的先生', '再辛苦，那也是一條命。判這麼輕，以後大家怎麼想？'], ['推輪椅的看護', '我每天都在照顧人。判輕一點，我懂。'], ['穿制服的學生', '那兒子的那一份公道，誰來說？']], c: ['又是恐龍法官', '法官心軟，誰來替走掉的人心硬？'] },
      { s: [['買菜回來的太太', '說輕不輕，說重不重。法官是不是兩邊都不想得罪？'], ['計程車司機', '她都幾歲了，關這麼久，跟關到最後有什麼不一樣？'], ['穿制服的學生', '那是殺人耶。這樣算重嗎？']], c: ['兩邊都不滿意的判決', '寫判決的人，有照顧過病人嗎？'] },
      { s: [['推輪椅的看護', '法官來替我顧三天，再來判。'], ['買菜回來的太太', '五十年沒有人幫她，現在大家都來管她。'], ['等公車的先生', '殺人就是殺人，我覺得判得對。']], c: ['冷血法官', '只會翻法條，不會看人'] }] },
    2: { lv: g => g.C.lv === 2 ? 0 : REC.sum(g).m <= 204 ? 1 : 2, v: [
      { s: [['剛下班的保全', '一個人去上班，沒有回家，最後寫無罪。這兩個字我吞不下去。'], ['月台上的旅客', '法官敢不敢自己跟他的同事解釋？'], ['藥局的藥師', '沒有人說他沒做。是說他那時候，不知道自己在做什麼。']], c: ['恐龍法官，下台', '這種判決，法官自己看得下去嗎？'] },
      { s: [['剛下班的保全', '殉職換這個數字？'], ['月台上的旅客', '所以生病有算，還是沒算？我聽不懂。'], ['藥局的藥師', '如果他真的病了，關完之後呢？']], c: ['法官到底在怕什麼', '兩份鑑定，挑一份好交代的？'] },
      { s: [['剛下班的保全', '總算有法官敢判。'], ['藥局的藥師', '鑑定說他病了，法官看了嗎？還是只看了新聞？'], ['月台上的旅客', '判再重，我搭車還是會怕。']], c: ['法官被輿論嚇到了吧', '判重就沒人罵，真好當'] }] },
    3: { lv: g => g.D.s1 === 'acquit' ? 0 : 2, v: [
      { s: [['巷口的麵店老闆', '聽說很早以前，就有法官判過他無罪。那時候大家罵得多難聽。'], ['夜校的學生', '那後來那些年，是誰簽的名？'], ['退休的老先生', '員警也是一條命。那現在，到底要找誰？']], c: ['遲到這麼久，還叫正義？', '當年罵那個法官的人，出來道歉啊'] },
      0,
      { s: [['夜校的學生', '當年判他有罪的法官，現在在哪裡？'], ['巷口的麵店老闆', '十幾年耶。寫一張無罪，就算還完了？'], ['退休的老先生', '員警也是一條命。那現在，到底要找誰？']], c: ['簽名的那幾位，今天睡得著嗎？', '判錯的人，有沒有人要負責？'] }] },
    4: { lv: g => g.F.res < 72 ? 0 : g.F.res <= 108 ? 1 : 2, v: [
      { s: [['機車行的老闆', '人都睡著了。判這樣，會不會太輕？'], ['早餐店的阿姨', '她求救十一次的時候，你們在哪裡？'], ['抱著書的研究生', '讓一般人進來判，就是判感覺嗎？']], c: ['素人就是心軟，法官也不攔一下', '以後是不是有苦衷就可以？'] },
      { s: [['早餐店的阿姨', '十一次耶。沒有人幫她，最後還是要關她。'], ['機車行的老闆', '他也是一條命，總不能不算。'], ['抱著書的研究生', '九個人關在裡面談。談了什麼，我們都不能知道？']], c: ['兩邊都說不公平', '反正最後都是法官說了算吧'] },
      { s: [['早餐店的阿姨', '判這麼重，下一個被打的人，還敢說話嗎？'], ['抱著書的研究生', '法官有沒有把那三十幾年，講給另外六個人聽？'], ['機車行的老闆', '不管怎樣，人命就是人命。']], c: ['冷血判決', '法律只在最後一天才出現'] }] },
    5: { lv: g => g.H.m < 60 ? 0 : 2, v: [
      { s: [['剛考完試的學生', '連五年都沒有判滿？法官是在省什麼？'], ['消防隊退下來的大哥', '近五百個人，除一除，一個人幾天？'], ['開公司的老闆', '他不是故意的。可是不是故意，就可以少算嗎？']], c: ['恐龍法官', '上限就那麼低了，還打折'] },
      0,
      { s: [['剛考完試的學生', '五年？這叫判到最重？'], ['消防隊退下來的大哥', '法官說法律只能這樣。那法官就沒有別的話要說？'], ['開公司的老闆', '全部怪一個人，其他該管的人呢？']], c: ['恐龍法律配恐龍法官', '一句「依法」就想交代過去？'] }] }
  },
  A: [['「你們沒有看過卷宗。」', '話已經到了嘴邊', '你把話吞回去。那幾百頁，是你一個人看完的，也只有你一個人知道。'],
    ['「他們生氣，是應該的。」', '你也這樣生氣過', '你點了點頭，什麼也沒有說。昨天簽名的那隻手，放在口袋裡。'],
    ['「不好意思，趕時間。」', '低頭，快步走過去', '背後，記者已經在問下一個人了。沒有人認出你。']],
  async play(g, E) {
    const D = this.C[g.case]; if (!D) return;
    const no = { 2: g.C, 3: g.D }[g.case]?.dissent; // 評議輸了的人，連「我反對」都不能說
    const x = D.v[D.lv(g)]; Stage.bg('street');
    E.vx = await UI.panel(`<div class="wrap vxw"><p class="kick">出了車站</p><h2>路口的大螢幕，正在問路人：這樣判，你服氣嗎？</h2>
      <section class="vxs nolw"><p class="vxl nolw"><b>街頭訪問</b></p>${x.s.map((a, i) => `<p class="vxp" style="--d:${.3 + i * .8}s"><small>${a[0]}</small>「${a[1]}」</p>`).join('')}
      <p class="vxc">${x.c.map(t => `<span>${t}</span>`).join('')}</p></section>
      <p class="q">麥克風遞到你面前。記者不知道你是誰。</p><div class="tlo nolw">${this.A.map((a, i) => `<button class="opt" data-x="${i}">${a[0]}<small>${a[1]}</small></button>`).join('')}</div>
      <div id="re" role="status" hidden><p class="cst tinT"></p>${no ? `<p class="vxn">${g.case === 3 ? '再審那張無罪，' : ''}我投的是反對票。但我不能說。</p>` : ''}<p>法官不能站在路口，替自己的判決說話。你能說的，都已經寫在判決書裡了。</p><div class="bar"><span></span><button class="pri" id="go">走進法院</button></div></div></div>`, (p, done) => {
      let k = 0;
      p.querySelectorAll('[data-x]').forEach(b => b.onclick = () => {
        k = +b.dataset.x; UI.sfx('tick');
        p.querySelectorAll('[data-x]').forEach(y => { y.disabled = true; y.classList.toggle('on', y === b); });
        const q = p.querySelector('#re'); q.hidden = false; q.querySelector('.cst').textContent = this.A[k][2];
        q.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' });
      });
      p.querySelector('#go').onclick = () => done(this.A[k][0]);
    });
  }
};

// ── 別人怎麼判：玩家同意才送，只送四個選項編號，不送名字、理由或任何文字 ──
const CROWD = {
  // 後端網址。只在公開網站啟用；本機試玩改用 tools/try.js 的 /crowd（假資料）；其他地方（如私人 Artifact）整段不出現
  API: 'https://gavel-crowd.edo-machi-server.workers.dev/',
  B: [[0, '不罰或無罪'], [36, '3年以下'], [60, '3年多～5年'], [120, '5年多～10年'], [180, '10年多～15年'], [998, '超過15年'], [9999, '無期或死刑']],
  bk(m) { return this.B.findIndex(b => m <= b[0]); },
  url() { const h = location.hostname; return /^(localhost|127\.0\.0\.1)$/.test(h) ? '/crowd' : h === 'cashwang77-dev.github.io' ? this.API : ''; },
  sent(c) { try { const d = JSON.parse(localStorage.getItem('hcxz_sent') || '{}') || {}; if (c) { d[c] = 1; localStorage.setItem('hcxz_sent', JSON.stringify(d)); } return d; } catch (e) { return {}; } },
  async call(c, body) {
    const a = new AbortController(), t = setTimeout(() => a.abort(), 6000);
    try {
      const r = await fetch(`${this.url()}?c=${c}`, { signal: a.signal, credentials: 'omit', referrerPolicy: 'no-referrer', ...(body ? { method: 'POST', body: JSON.stringify(body) } : {}) });
      if (!r.ok) throw Error(r.status); return await r.json();
    } finally { clearTimeout(t); }
  },
  async go(g, s, E) {
    if (!this.url()) return;
    const c = g.case, G1 = this.bk(s.g), V = this.bk(s.m), was = this.sent()[c];
    const a = await UI.panel(`<div class="wrap mrn"><p class="kick">車廂裡的其他人</p><h2>這節車廂裡的人，也都判過這一案。想看看他們怎麼判嗎？</h2>
      ${was ? '<p class="note">這一案你放過答案了，這次只會看，不會再送一次。</p>' : '<p class="note">只會放進去四樣：哪一案、你的直覺和判決各在哪個區間、剛才選的那句話。沒有名字，也沒有你寫的字。因為不知道是誰的，送出之後就不能刪。</p>'}
      <div class="bar"><button class="opt" id="no">不用，下車</button>${was ? '' : '<button class="opt" id="see">只看，不放</button>'}<button class="pri" id="go">${was ? '看看大家' : '放進去，一起看'}</button></div></div>`, (p, done) => {
      p.querySelector('#no').onclick = () => done(0); p.querySelector('#go').onclick = () => done(was ? 1 : 2); if (!was) p.querySelector('#see').onclick = () => done(1);
    });
    if (!a) return;
    let d = null; try { d = await this.call(c, a === 2 ? { c, g: G1, v: V, e: E.k } : null); if (a === 2) this.sent(c); } catch (e) { }
    return this.show(c, d, G1, V);
  },
  async show(c, d, g, v) { if (await this.pane(c, d, g, v) === 't') await TALK.open(c, v); },
  pane(c, d, g, v) {
    const end = `<div class="bar">${d && TALK.url() ? '<button class="opt" id="tk">聽聽他們的理由</button>' : '<span></span>'}<button class="pri" id="go">下車</button></div>`, ok = (p, done) => { p.querySelector('#go').onclick = () => done(); const t = p.querySelector('#tk'); if (t) t.onclick = () => done('t'); };
    if (!d) return UI.panel(`<div class="wrap mrn"><p class="kick">車廂裡的其他人</p><h2>進了隧道，收不到訊號。</h2><p>現在連不上。你的判決還在，下次再看。</p>${end}</div>`, ok);
    if (!d.gv) return UI.panel(`<div class="wrap mrn"><p class="kick">車廂裡的其他人</p><h2>再 ${d.min - d.n} 位法官，就會揭曉。</h2><p class="wl2" role="img" aria-label="${d.min} 個座位，坐了 ${d.n} 個">${Array.from({ length: d.min }, (_, i) => `<i${i < d.n ? ' class="on"' : ''}></i>`).join('')}</p><p>這一案目前有 ${d.n} 個人放了答案。滿 ${d.min} 個人才會打開來看，免得有人被認出來。之後到標題頁的「我的心證紀錄」，隨時可以回來看。</p>${end}</div>`, ok);
    const n = d.n, K = this.B.length, A = Array(K).fill(0), J = Array(K).fill(0); let lo = 0, hi = 0;
    d.gv.forEach((x, i) => { const a = i / K | 0, b = i % K; A[a] += x; J[b] += x; if (b < a) lo += x; if (b > a) hi += x; });
    const pc = x => Math.round(x / n * 100), mx = Math.max(...A, ...J), same = d.gv[g * K + v];
    const bar = (x, k, me) => `<div class="cb ${k}${me ? ' me' : ''}"><i style="width:${x / mx * 100}%"></i><b>${pc(x)}%${me ? '　你' : ''}</b></div>`;
    return UI.panel(`<div class="wrap mrn"><p class="kick">車廂裡的其他人　${n} 人${d.demo ? '　<b class="dmo">試玩用的假資料</b>' : ''}</p>
      <h2>${lo > hi && lo > n * .4 ? `穿上法袍之後，${pc(lo)}% 的人判得比較輕。` : hi > lo && hi > n * .4 ? `穿上法袍之後，${pc(hi)}% 的人判得比較重。` : '穿上法袍之後，大家走向了不同的地方。'}</h2>
      <p class="lgd"><span class="pp">滑手機的時候</span><span class="dd">當了法官之後</span></p>
      <div class="cbs">${this.B.map((b, i) => A[i] || J[i] ? `<div class="cr" style="--d:${i * .12}s"><span class="nolw">${b[1]}</span><div>${bar(A[i], 'pp', i === g)}${bar(J[i], 'dd', i === v)}</div></div>` : '').join('')}</div>
      <p class="gap">${same > 1 ? `和你走過同一條路的（直覺和判決都在同一格），有 ${pc(same)}%。` : '目前，還沒有人和你走過同一條路。'}人多的那一邊，不代表是對的。</p>
      ${c === 5 ? '<p class="note">這一案，法律最多只能判五年。所以當了法官之後，沒有人能寫得更重。</p>' : c === 3 ? '<p class="note">這裡比的是第一次判決，那時候還沒有再審。</p>' : ''}
      <p class="note">這是玩家自己選擇放進來的答案，不是民意調查。</p>${end}</div>`, ok);
  }
};
