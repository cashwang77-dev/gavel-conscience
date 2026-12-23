// 主角的名字、開庭只能問三題、證據能不能看、當面說給他們聽、五分鐘版、結案後的一題、十年後的信。只放定義，執行時才用到 UI／Stage
// ── 主角的名字：劇本一律寫「王法官」，顯示前才換成玩家取的姓 ──
const ME = {
  s: '王', n: '', set: false,
  // 只留文字，之後放進畫面就不必再跳脫
  ok: (t, k) => [...String(t || '').replace(/[^\p{L}\p{N}·]/gu, '')].slice(0, k).join(''),
  load() { try { const d = JSON.parse(localStorage.getItem('hcxz_name') || 'null'); if (d) this.put(d.s, d.n); } catch (e) { } },
  put(s, n) { this.s = this.ok(s, 2) || '王'; this.n = this.ok(n, 3); this.set = true; try { localStorage.setItem('hcxz_name', JSON.stringify({ s: this.s, n: this.n })); } catch (e) { } },
  get j() { return this.s + '法官'; },
  get full() { return this.s + this.n; },
  t(x) { return typeof x === 'string' && this.s !== '王' ? x.replaceAll('王法官', this.j) : x; },
  // 第三案的兩位法官只有同姓，不同名
  sign() { return G.case === 3 || !this.n ? this.s + '（你）' : this.full; },
  ask() {
    return UI.panel(`<div class="wrap nam"><p class="kick">穿上法袍之前</p><h2>你叫什麼名字？</h2>
      <p class="lead">同事會這樣叫你，判決書的最後一行，也會簽上這個名字。</p>
      <div class="nmf"><label>姓<input id="ns" maxlength="2" autocomplete="off" value="${this.set ? this.s : ''}" placeholder="王"></label><label>名（可以不填）<input id="nn" maxlength="3" autocomplete="off" value="${this.n}" placeholder=""></label></div>
      <p class="nmp nolw" id="pv" aria-live="polite"></p>
      <p class="note">名字只存在這台裝置裡，沒有上傳。不想用真名，取一個也可以。請不要用真實案件當事人的名字。</p>
      <div class="bar"><button class="opt" id="no">${this.set ? '不改了' : '先不取，就叫王法官'}</button><button class="pri" id="go">就用這個名字</button></div></div>`, (p, done) => {
      const s = p.querySelector('#ns'), n = p.querySelector('#nn'), pv = p.querySelector('#pv');
      const draw = () => { const a = this.ok(s.value, 2) || '王', b = this.ok(n.value, 3); pv.innerHTML = `「<b>${a}法官</b>，開庭了。」<span>審判長法官　${a}${b}</span>`; };
      s.oninput = n.oninput = draw; draw();
      const go = () => { this.put(s.value, n.value); UI.sfx('stamp'); done(); };
      p.querySelector('#go').onclick = go;
      s.onkeydown = n.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) go(); };
      p.querySelector('#no').onclick = () => { if (!this.set) this.put('王', ''); done(); };
    });
  }
};
ME.load();

const PLAY = {
  // 新玩法出錯，不能擋住案子
  async safe(f) { try { return await f(); } catch (e) { console.error(e); } },

  // ── 開庭只能問三題：每次兩三個問題擺在一起，問了一個，其他的就沒有機會了 ──
  async three(groups, f) {
    const left = [], q = x => (x.t.match(/「.*」/) || [x.t])[0];
    await nar('今天的庭期排得很滿。你只能問三個問題。問了這一個，擺在旁邊的那一個，就沒有機會再問了。');
    for (let i = 0; i < 3; i++) {
      const L = groups[i], r = (await UI.choice(`【第 ${i + 1}／3 題】只能選一個問。沒有選的，不會再出現。（台詞為改編）`, L.map(x => ({ t: x.t, x })))).x;
      left.push(...L.filter(x => x !== r)); await f(r);
    }
    G.unq = left.map(q);
    await inn(`${q(left[left.length - 1])}……這一題，我沒有問。`);
    await inn('卷宗上不會寫，法官有什麼沒有問。');
  },

  // ── 證據能不能看：已經看到的東西，要怎麼當作沒看過 ──
  EV: {
    1: { a: '第二幕　閱卷室', q: '現在的你，想判得多重？', l: ['輕', '重'], h: '網路投票', t: '「你覺得該怎麼判？」　一萬人投票。<b>七成的人選：判太輕，會有人學。</b>', from: '有人把截圖夾在你桌上的報紙裡。', no: 1,
      w: '投票是外面的人怎麼想，不是這個案子發生了什麼。刑事訴訟法第155條第2項：沒有證據能力、沒有經過合法調查的東西，不能拿來判斷。' },
    2: { a: '第二幕　閱卷室', q: '你覺得他當時清不清楚自己在做什麼？', l: ['完全不清楚', '很清楚'], h: '網路影片', t: '一位自稱醫師的人說：<b>「這種人我看多了，他們都知道自己在做什麼。」</b>他沒有見過被告，也沒有看過病歷。', from: '你只是想查一個名詞，影片自己播了。', no: 1,
      w: '鑑定人要經過選任，要具結，也要在法庭上接受詰問（刑事訴訟法第198、202條等）。沒有見過被告的人說的話，再有把握，也不是鑑定。' },
    3: { a: '第二幕　閱卷室', q: '你有多確定，是他開的槍？', l: ['沒有把握', '很確定'], h: '前兩次的判決書', t: '兩份都蓋了章，兩份的主文都寫著：<b>有罪。</b>', from: '它們就放在卷宗的最上面。', no: 1,
      w: '被撤銷的判決，不能證明他有罪。被告在判決確定有罪以前，推定為無罪；有罪要靠證據，不是靠以前有人這樣判過（刑事訴訟法第154條）。' },
    4: { a: '第二幕　閱卷', q: '現在的你，想判得多重？', l: ['輕', '重'], h: '一篇沒有署名的長文', t: '「我知道內情。」文章很長，很多人轉傳。<b>沒有名字，也沒有寫他是怎麼知道的。</b>', from: '休息時間，一位國民法官把手機遞過來：「你看過這個嗎？」', no: 1,
      w: '國民法官和法官一樣，只能用法庭上調查過的證據。法庭外的人說的話，原則上不能當作證據（刑事訴訟法第159條），因為沒有人可以當面問他。' },
    5: { a: '第二幕　三車卷宗', q: '現在的你，想判得多重？', l: ['輕', '重'], h: '一本照片', t: '檢方依法拍攝，庭上已經給雙方看過。<b>你翻了三頁，把它闔上。</b>（遊戲不畫出照片的內容）', from: '它在第二車卷宗的最底下。', no: 0,
      w: '合法取得，也在法庭上調查過，就可以當證據。它能證明傷害有多重。但它沒有辦法告訴你，他的疏忽有多嚴重。那是另一個問題。' }
  },
  async after(c, n) {
    const E = this.EV[c]; if (!E || E.a !== n) return;
    const a = await this.hand(E, null, `<p class="kick">證據能不能看　1／3</p><h2>先記下現在的你</h2><p class="lead">${E.q}</p>`, '記下來');
    const g = await UI.panel(`<div class="wrap evd"><p class="kick">證據能不能看　2／3</p><h2>你看到了一樣東西</h2><p class="lead">${E.from}</p>
      <article class="evc"><small>${E.h}</small><p>${E.t}</p></article><p class="note">這樣東西是虛構的，用來說明規則，不是真實案件的內容。</p>
      <p class="q">判決的時候，可以用它嗎？</p><div class="two"><button class="pri" data-g="1">可以用</button><button class="pri" data-g="0">不可以用</button></div></div>`,
      (p, done) => p.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { UI.sfx('tick'); done(+b.dataset.g); }));
    const hit = g !== E.no;
    const b = await this.hand(E, a, `<p class="kick">證據能不能看　3／3</p><h2>${E.no ? '不可以用' : '可以用'}</h2><p class="lead">${hit ? '你判斷對了。' : '規則和你想的不一樣。'}</p><div class="cst tinT"><b>為什麼</b>${E.w}</div>
      <p>${E.no ? '所以法律說：當作沒看過。' : '所以它會留在卷宗裡，你也忘不掉。'}現在再問你一次：${E.q}</p>`, '就放在這裡');
    const d = Math.abs(a - b); G.evd = { d, no: E.no }; logS('evd', `${E.h}：看過之後，你的手移動了 ${d} 格。`);
    if (E.no) await inn(d ? `規則說當作沒看過。我的手，移動了 ${d} 格。` : '我的手沒有動。可是，我怎麼知道它真的沒有影響我？');
    else await inn(d ? `它是合法的證據。可是讓我移動 ${d} 格的，是證據，還是難受？` : '我的手沒有動。那幾頁，我還是忘不掉。');
    if (E.no) await nar('法官不能用的東西，常常要先看過，才知道不能用。');
    save();
  },
  hand(E, at, head, btn) {
    return UI.panel(`<div class="wrap swp evd">${head}
      <div class="ruler"><div class="rk">${Array.from({ length: 11 }, (_, i) => `<i style="left:${i * 10}%"></i>`).join('')}${at === null ? '' : `<q style="left:${at * 10}%">剛才</q>`}<em class="pn" style="left:${(at ?? 5) * 10}%"></em></div>
        <input type="range" id="sl" min="0" max="10" step="1" value="${at ?? 5}" aria-label="${E.q}　左邊是${E.l[0]}，右邊是${E.l[1]}"><div class="tks"><span>${E.l[0]}</span><span>${E.l[1]}</span></div></div>
      <div class="bar"><span></span><button class="pri" id="go">${btn}</button></div></div>`, (p, done) => {
      const s = p.querySelector('#sl'); s.oninput = () => { p.querySelector('.pn').style.left = s.value * 10 + '%'; UI.sfx('tick'); };
      p.querySelector('#go').onclick = () => done(+s.value);
    });
  },

  // ── 當面說給他們聽：宣示判決要說明意義和理由的要旨。每段三種說法：法律用語／白話／好懂但說過頭 ──
  TL: {
    1: () => {
      const v = fmt(G.sent); return [
        [`「被告犯刑法第271條第1項之殺人罪，處${v}。」`, `「她做的事，法律上是殺人。我們判她${v}。」`, `「我們都知道她不是壞人，所以判${v}。」`, '判決寫的是她做了什麼，不是她是好人還是壞人。'],
        G.ap59 ? ['「被告之犯罪情狀顯可憫恕，爰依刑法第59條酌減其刑。」', '「情況很特別的時候，法律准許我們再判輕一點。這一件，我們認為是。」', '「換成任何人照顧五十年，都會這樣做。」', '照顧了一輩子、沒有走到這一步的人，也在聽。']
          : ['「被告之犯罪情狀，未達顯可憫恕之程度，不予酌減。」', '「我們知道她很辛苦。但我們認為，還不到法律可以再減的程度。」', '「她明明還有很多條路可以走。」', '卷宗裡查到了哪幾條？沒有查，就不能這樣說。'],
        ['「其餘事項，非本院審理範圍，併予敘明。」', '「為什麼這麼多年，沒有人幫上忙，這份判決回答不了。」', '「這樣的事，以後不會再發生了。」', '我們保證不了。']];
    },
    2: () => {
      const C = G.C, v = resT(C).replace('＋', '，另外'); return [
        C.lv === 2 ? ['「被告行為時因精神障礙，致不能辨識其行為違法，依刑法第19條第1項，不罰。」', '「人是他殺的。但他當時病到無法分辨，法律規定不能處罰，所以是無罪。」', '「他生病了，所以不能算是他做的。」', '事情是他做的。不罰，和沒有做，是兩件事。']
          : [`「被告犯殺人罪，處${fmt(C.sent)}。」`, `「他做的事是殺人。我們判他${v}。」`, '「他會得到他應得的。」', '「應得」是多少？主文寫的是數字，不是這兩個字。'],
        [['「其辨識能力與控制能力均無顯著減低，無刑法第19條減輕規定之適用。」', '「他有病。但我們認為，他當時知道自己在做什麼。」'], ['「其辨識行為違法之能力顯著減低，依刑法第19條第2項減輕其刑。」', '「他生病，但沒有病到完全不知道自己在做什麼。所以有罪，判得比較輕。」'], ['「其辨識行為違法之能力，因妄想而完全欠缺。」', '「我們問的不是他可不可憐，是他那一刻，知不知道自己在做什麼。」']][C.lv ?? 1]
          .concat('「有這種病的人，就是比較危險。」', '鑑定沒有這樣說。很多人生病，一輩子沒有傷害過任何人。'),
        ['「被害人家屬所受之痛苦，本院深表同情，惟仍應依法裁判。」', '「這份判決，沒辦法補回一個人。我們知道它不夠。」', '「有了這份判決，以後大家都安全了。」', '這句話，今天的判決做不到。']];
    },
    3: () => { const nm = G.D.write === 'name'; return [
      ['「被告被訴殺人部分，無罪。」', '「證據不能證明是他開的槍。所以，他無罪。」', '「真相，今天已經大白了。」', nm ? '我們寫下了最說得通的解釋。可是那個人沒有受過審判，它不是定論。' : '我們查清楚的是，不能說是他。那一槍是誰開的，這份判決沒有回答。'],
      ['「被告之自白，與卷內其餘證據不符，不得採為論罪之依據。」', '「當年那張自白，和現場對不起來。我們不能靠它，判一個人有罪。」', '「當年辦案的每一個人都錯了。」', '我們審的是這個案子的證據，沒有審當年的每一個人。'],
      ['「其餘待查事項，非本院所得審究。」', (nm ? '「我們寫了最說得通的解釋。但那個人沒有受過審判，所以它不是定論。」' : '「還有一個問題沒有答案：是誰？這份判決給不了。」'), '「這個案子，今天終於結束了。」', '主文結束了。那個問題沒有。']]; },
    4: () => {
      const v = fmtM(G.F.res); return [
        [`「被告犯殺人罪，處有期徒刑${v}。」`, `「受過再多的傷，殺人還是殺人。九個人討論以後，判她${v}。」`, '「如果是我們，我們也會這樣做。」', '那是心情，不是判決。而且九個人裡，不是每個人都這樣說。'],
        ['「被告犯罪時所受之刺激及其生活狀況，於量刑時一併審酌。」', '「那三十多年，我們看見了，也算進這個數字裡了。」', '「會走到這一步，他自己也有責任。」', '死去的人，沒有辦法站在這裡回答。這句話不能說。'],
        ['「被告求助之經過，非本院審理範圍。」', '「她求救過十一次，為什麼沒有一次攔得住，這份判決回答不了。」', '「以後，沒有人會再走到這一步。」', '我們今天能決定的，只有這一件。']];
    },
    5: () => {
      const v = fmtM(G.H.m); return [
        [`「被告犯業務過失致死罪，處有期徒刑${v}。」`, `「他沒有要害人，但他的疏忽害了很多人。我們判他${v}。法律寫的最重，是五年。」`, '「這是所有人都能接受的結果。」', '你問過誰？'],
        ['「一行為觸犯數罪名，為想像競合犯，從一重處斷。」', '「一次疏忽傷了很多人，法律只讓我們用最重的那一條來判，不能一個一個加起來。」', '「人數再多，對法律來說都一樣。」', '不一樣。人數會影響我們在五年裡面選哪裡。它只是不能把五年變成更多。'],
        ['「現行法定刑度是否妥適，屬立法之範疇。」', '「五年夠不夠，法官不能改。這個問題，要拿到法庭外面去問。」', '「正義，今天已經實現了。」', '主文只寫了一個數字。那兩個字，它裝不下。']];
    }
  },
  async tell() {
    const D = this.TL[G.case]?.(); if (!D) return;
    const H = ['判決的結論', '為什麼這樣判', '判決回答不了的事'], SEE = [[4, 3, 5], [10, 9, 10], [12, 12, 12]];
    const OB = [['有人低頭查手機：「所以，是什麼意思？」', '記者席有人停下筆，等下一句。', '法庭很安靜。安靜，不代表聽懂了。'],
      ['聽懂的人多了。可是記者只抄了前半句。', '棒法官小聲說：「法條有幾個條件，你只講了一個。」', '聽得懂，也就聽得出來：有些事，法官做不到。']];
    const S = [];
    for (let i = 0; i < 3; i++) S.push(await UI.panel(`<div class="wrap tel"><p class="kick">當面說給他們聽　${i + 1}／3</p><h2>${H[i]}</h2>
      <p class="lead">${i ? '接著，你要說' : '主文念完了。沒有人動。大家在等你用自己的話，再說一次。你要先說'}${['結論', '理由', '那件沒有答案的事'][i]}。</p>
      <div class="sts" aria-hidden="true">${'<i></i>'.repeat(12)}</div><p class="stn nolw" id="n" role="status">旁聽席前面，十二個座位。</p>
      <div class="tlo nolw">${[0, 1, 2].map(k => (k + i) % 3).map(k => `<button class="opt" data-k="${k}">${D[i][k]}</button>`).join('')}</div>
      <div class="cst tinT" id="r" hidden></div><div class="bar"><span></span><button class="pri" id="go" hidden>${i < 2 ? '繼續說' : '說完了'}</button></div></div>`, (p, done) => {
      const q = s => p.querySelector(s);
      p.querySelectorAll('.tlo [data-k]').forEach(b => b.onclick = () => {
        const k = +b.dataset.k, c = SEE[k][i]; b.classList.add('on'); p.querySelectorAll('.tlo [data-k]').forEach(x => x.disabled = true); UI.sfx('tick');
        // 座位亮的順序打散，看起來才像坐著不同的人
        p.querySelectorAll('.sts i').forEach((x, j) => { const o = j * 5 % 12; if (o < c) { x.style.setProperty('--d', o * .09 + 's'); x.className = k === 2 ? 'on bad' : 'on'; } });
        q('#n').textContent = `十二個人裡，${c === 12 ? '全部' : c + ' 個人'}聽懂了。`;
        q('#r').innerHTML = k === 2 ? `<b>可是，判決沒有這樣說</b>棒法官壓低聲音：「${D[i][3]}」` : `<b>${k ? '大家聽懂了' : '每一個字都準確'}</b>${OB[k][i]}`;
        q('#r').hidden = q('#go').hidden = false; q('#go').focus({ preventScroll: true }); q('#go').scrollIntoView({ block: 'nearest' });
        q('#go').onclick = () => done(k);
      });
    }));
    const x = S.filter(k => k === 2).length, l = S.filter(k => !k).length;
    logS('tell', `你用自己的話說明判決：法律用語 ${l} 句，白話 ${3 - l - x} 句，說過頭 ${x} 句。`);
    await inn(x ? `有 ${x} 句，大家都聽懂了，判決書上卻沒有。明天的標題，會從那裡開始。` : l === 3 ? '每一句都準確。走出法庭的人還在問：「所以呢？」' : !l ? '他們聽懂了。也因為聽懂，沒有人可以假裝它很圓滿。' : '有些話我躲進法條裡，有些話我說出來了。我知道是哪幾句。');
    await nar(G.case === 4 ? '（法律要求國民法官案件宣判時，朗讀主文，並說明主文的意義：國民法官法第86條。這一段為遊戲模擬。）' : '（法律要求法官宣判時說明主文的意義，並告知理由的要旨：刑事訴訟法第225條。這一段為遊戲模擬。）');
    save();
  },

  // ── 結案後的一題：可以略過，只留在這台裝置 ──
  hard() {
    const O = ['決定問哪一題', '看過不該看的東西', '在情、理、法之間選', '和其他人意見不同', '寫下那個數字', '當面說出來', '沒有特別難的'];
    return UI.panel(`<div class="wrap fbk"><p class="kick">結案之前，最後一題</p><h2>這一案，哪一刻最難決定？</h2>
      <div class="two">${O.map((t, i) => `<button class="opt" data-o="${i}" aria-pressed="false">${t}</button>`).join('')}</div>
      <label class="fbl">想多說一點也可以（可以不寫）<textarea id="tx1" maxlength="300" rows="3"></textarea></label>
      <p class="note">答案只留在這台裝置的「我的心證紀錄」，沒有上傳。想告訴作者，可以複製後貼到部落格留言。留言是公開的，請不要寫真實案件當事人的姓名。</p>
      <div class="bar"><button class="opt" id="cp">複製我的回答</button><button class="opt" id="bl">到部落格留言</button><button class="pri" id="go">略過</button></div></div>`, (p, done) => {
      let v = null; const go = p.querySelector('#go'), tx = p.querySelector('#tx1'), val = () => [v, tx.value.trim()].filter(Boolean).join('：'), upd = () => go.textContent = val() ? '留下這個答案' : '略過';
      p.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { v = O[b.dataset.o]; p.querySelectorAll('[data-o]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); UI.sfx('tick'); upd(); });
      tx.oninput = upd; go.onclick = () => done(val());
      p.querySelector('#bl').onclick = () => window.open('https://cashkingw.blogspot.com/2026/12/blog-post.html#comments', '_blank', 'noopener');
      p.querySelector('#cp').onclick = async () => {
        if (!val()) return UI.toast('先選一個，或寫一句。');
        try { await navigator.clipboard.writeText(`《法槌之下－心證》第${NO[G.case]}案，最難決定的一刻：${val()}`); UI.toast('已複製'); } catch (e) { UI.toast('這個瀏覽器不能自動複製，請長按文字自己複製。'); }
      };
    });
  },

  // ── 五分鐘版：只玩第一案的一個決定，不動到案件存檔 ──
  async quick() {
    const P = (h, f) => UI.panel(`<div class="wrap qck">${h}</div>`, f || ((p, done) => p.querySelector('#go').onclick = () => done()));
    const pk = (h, L) => P(`${h}<div class="${L.length > 2 ? 'gut3' : 'two'}">${L.map((x, i) => `<button class="pri" data-i="${i}">${x[0]}</button>`).join('')}</div>`, (p, done) => p.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { UI.sfx('tick'); done(L[b.dataset.i][1]); }));
    Stage.bg('night'); Stage.clear();
    const g = await pk(`<p class="kick">五分鐘版　1／4　晚上十點</p><h2>你滑到一則新聞。</h2><article class="nw"><span class="src">新聞快訊</span><h3>八十多歲的母親，殺死臥床多年的兒子</h3><p>她請家人報警，坐在家裡等警察來。</p></article><p class="q">只看這樣，你想判多久？</p>`,
      [['3年以下', 36], ['5年', 60], ['10年', 120], ['15年以上', 180]]);
    Stage.bg('chambers');
    const F = [['她照顧他五十年。為了照顧費用，賣掉了房子。', '他臥床很久，身上沒有褥瘡，衣服很乾淨。'], ['她不是一時衝動。前一天，她就準備好了。', '一條命，不會因為他生病，就比較輕。'], ['她自己也病了。她說：「我怕我先走了，沒有人照顧他。」', '她請家人報警，沒有逃。'], ['家人都說，他們原諒她。', '可是，兒子沒有辦法說他怎麼想。']];
    for (let i = 0; i < 4; i++) await P(`<p class="kick">五分鐘版　2／4　現在，你是法官</p><h2>卷宗第 ${i + 1} 頁</h2><article class="judg qf"><p>${F[i][0]}</p><p>${F[i][1]}</p></article><div class="bar"><span></span><button class="pri" id="go">${i < 3 ? '翻下一頁' : '讀完了'}</button></div>`);
    const a = await pk(`<p class="kick">五分鐘版　3／4　只有一個決定</p><h2>要不要再減一次？</h2><p>殺人罪，最少關10年。她自首，可以減一次，最少5年。</p>
      <p>刑法第59條：情況真的很值得同情，法官可以<b>再減一次</b>，最少2年6月。</p><div class="cst"><b>減，會有人問</b>以後照顧很累的人，都可以這樣嗎？</div><div class="cst"><b>不減，也會有人問</b>五十年，還不夠特別嗎？</div>`, [['再減一次', 1], ['不再減', 0]]);
    const m = await pk(`<p class="kick">五分鐘版　3／4　寫下數字</p><h2>你要判多久？</h2><p class="lead">${a ? '選有期徒刑的話，減兩次之後，是2年6月到3年9月。' : '選有期徒刑的話，減一次之後，是5年到7年6月。'}這個數字，會跟著她走完剩下的人生。</p>`,
      (a ? [30, 36, 42, 45] : [60, 72, 84, 90]).map(x => [fmtM(x), x]));
    Stage.bg('court');
    await MOOD.verdict(`被告犯殺人罪，處有期徒刑${fmtM(m)}。`);
    const r = await P(`<p class="kick">五分鐘版　4／4　真實的判決</p><h2>法院判了：2年6月</h2>
      ${bars([{ t: '你看新聞時', m: g, v: ['3年以下', '5年', '10年', '15年以上'][[36, 60, 120, 180].indexOf(g)], c: 'g' }, { t: '你當法官時', m, v: fmtM(m), c: 'y' }, { t: '真實判決', m: 30, v: '2年6月', c: 'r' }])}
      <p class="gap">${m < g ? '讀完四頁，你判得比較輕。是哪一頁，讓你改變了？' : m > g ? '讀完四頁，你判得比較重。是哪一頁，讓你改變了？' : '讀完四頁，你的數字沒有變。是新聞已經說完了，還是第一印象把你留住了？'}</p>
      <p>三位法官減了兩次，判到法律允許的最低。判決書也寫了一段話，建請總統特赦。後來，她獲得特赦，不用入監。</p>
      <p>你剛才只看了四頁。完整版裡，你要自己讀卷、只能問三個問題、說服另外兩位法官，最後把理由寫下來。</p>
      <p class="note">改編自真實案件，一審為臺北地方法院2025年判決，特赦依新聞報導。請不要搜尋或打擾當事人與家屬。｜長照專線 1966｜安心專線 1925（24小時）</p>
      <div class="bar"><button class="opt" id="no">回標題，看其他案子</button><button class="pri" id="go">玩完整的第一案</button></div>`, (p, done) => { p.querySelector('#go').onclick = () => done(1); p.querySelector('#no').onclick = () => done(0); });
    return r;
  },

  // ── 十年後的信：五案都有紀錄才會收到，內容取自玩家自己寫過的理由 ──
  RE: [['「寫的時候不確定。可是我把理由寫清楚了。」', '那就夠了嗎？你想了想，把這句話留著，沒有劃掉。'], ['「那時候很確定。後來，慢慢沒有那麼確定。」', '你寫完才發現，這是你第一次對人說。'], ['「不要學我的答案。去寫你自己的。」', '你把信封黏好，又拆開，加了一句：「寫不出來的時候，先去睡。」']],
  ready: () => REC.list().length === 5,
  async letter() {
    const d = REC.d, L = REC.list(), one = c => d[c].rt?.find(x => !/膠帶|反鎖|刀|刺|槍|傷|粉/.test(x)), P = [`${ME.full}法官您好：`, '您不認識我。我今年剛當上法官。受訓的時候，老師發下五份舊判決，沒有說是誰寫的。', '我每一份都讀了三遍。後來才問到，五份都是您。'];
    const w = L.filter(one); if (w.length) P.push(`第${NO[w[0]]}案，您寫：「${one(w[0]).replace(/。$/, '')}。」我把這一句，抄在筆記本的第一頁。`);
    if (w.length > 1) { const c = w[w.length - 1]; P.push(`第${NO[c]}案，您寫：「${one(c).replace(/。$/, '')}。」這一句我想了很久。換成是我，不知道敢不敢這樣寫。`); }
    const ch = L.find(c => d[c].ch?.length); P.push(ch ? `聽說在第${NO[ch]}案，您中途改變過想法。老師說，那一段判決書裡看不出來。` : '老師說，您很少中途改變想法。我分不出來，那是有把握，還是停不下來。');
    const q = L.flatMap(c => d[c].ask || []), own = q.filter(x => x.k === 'own').length; if (own) P.push(`上級審問您的時候，您承認過 ${own} 次，有事情沒有想清楚。我看到這裡，鬆了一口氣。`);
    const n = L.find(c => d[c].nq?.length); if (n) P.push(`我也去看了筆錄。第${NO[n]}案開庭的時候，沒有人問過這一題：${d[n].nq[0]}。您後來，有想起來過嗎？`);
    P.push('下個星期，我要宣判我的第一個案子。睡不著，所以寫這封信。', '我想問您：寫下這些的時候，您確定嗎？');
    Stage.bg('chambers'); Stage.clear();
    await nar('十年後。辦公桌換過一次，窗外的樹高了很多。'); await nar('助理送來一封信。信封上的字，寫得很用力。');
    await letterPanel(P, '一位剛開始的法官　敬上', '把信看完');
    const r = await pick('你拿出一張信紙。這封信，你要怎麼回？', this.RE.map((x, i) => ({ t: x[0], i })));
    await inn(this.RE[r.i][1]);
    try { localStorage.setItem('hcxz_let', String(r.i)); } catch (e) { }
    await nar('你沒有寫你判得對不對。你把那五份判決，從頭又讀了一次。');
    await nar('（寄信的人是虛構的，和任何真實案件無關。）');
  }
};
