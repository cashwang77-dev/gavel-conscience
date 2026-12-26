// 判決之後：「上級審的提問」（揭曉真實判決之前的一幕）與「我的心證紀錄」（跨案比較）。要比 story.js 先載入。
// 提問全部是模擬。不寫案情細節，不評論任何真實的當事人或法官。
const NO = '　一二三四五';
// 每一句判決理由屬於哪一類，順序要和各案的 RS 相同
const THEME = { act: '犯行與責任', sit: '被告的處境', att: '事後的態度', harm: '生命與損害', fam: '家屬', ev: '證據與原則', next: '往後的風險' };
const RT = {
  1: ['act', 'sit', 'sit', 'att', 'harm', 'fam'],
  2: ['harm', 'sit', 'sit', 'act', 'ev', 'next'],
  3: ['ev', 'ev', 'ev', 'ev', 'ev', 'harm'],
  4: ['sit', 'harm', 'att', 'act', 'sit', 'fam'],
  5: ['act', 'act', 'harm', 'att', 'att', 'harm']
};

const ASK = {
  // 題目：if 成立才會問；hit＝被圈起來的理由（第幾句），沒有 hit 就是「理由書裡找不到」；s＝紀錄用的短句；h／o＝堅持／承認，各附上級審的回應
  Q: {
    1: g => {
      const h = i => g.reasons.includes(i), s = g.sent, r62 = s.red.includes('62');
      return [
        { if: s.type !== 'term', q: '法律給了有期徒刑，你選的是更重的刑。為什麼有期徒刑不夠？', s: '為什麼有期徒刑不夠', hit: [0, 4],
          h: ['「一條生命被奪走，再苦的理由，也不能讓刑度輕到像是默許。」', '「那麼，這句話要寫進去。最重的選擇，需要最完整的理由。」'], o: ['「我沒有寫清楚，為什麼一定要到這一步。」', '「越重的刑，越不能讓人猜。」'] },
        { if: g.ap59 && !h(1) && !h(2), q: '你認定她的處境值得減刑，理由書裡卻沒有一句寫到她的處境。是哪一件事說服了你？', s: '減了刑，沒寫她的處境',
          h: ['「五十年的照顧，卷證裡處處都是。我以為不必再說。」', '「你看見了，讀判決的人沒有。沒寫出來的理由，等於沒有理由。」'], o: ['「我漏了。那是我減刑的原因，我卻沒有寫。」', '「最重要的那句話，常常因為太理所當然，反而忘了寫。」'] },
        { if: !g.ap59 && (h(1) || h(2)), q: '你寫了照顧，寫了處境，結論卻是不酌減。讀的人會問：既然看見了，為什麼不採？', s: '寫了處境，卻沒有酌減', hit: [1, 2],
          h: ['「值得同情，和法律上值得再減一次，是兩件事。」', '「這個區分站得住。但要替讀的人把中間那一步走完。」'], o: ['「我只寫了同情，沒有寫為什麼同情還不夠。」', '「看見了又放下，至少要告訴她為什麼。」'] },
        { if: !r62, q: g.opened.stm || h(3) ? '她請家人報警，自首了。你可以不減輕，但理由書沒有說為什麼。' : '卷裡有一份筆錄，寫著她請家人報警。你的理由書裡，看不到這件事。', s: '沒有交代自首', hit: h(3) ? [3] : null,
          h: ['「自首是『得』減，不是『必』減。我有裁量的空間。」', '「有空間，就有說明的責任。裁量不是不用解釋。」'], o: ['「這一點，我漏看了。」', '「對她來說，那可能是好幾年。」'] },
        { if: g.ap59 && !h(0) && !h(4), q: '卷裡也有對她不利的事證。理由書一句都沒有提。你是沒看見，還是不想寫？', s: '沒寫不利的事證',
          h: ['「我看見了，也衡量過。它沒有重到能改變結論。」', '「那就把『衡量過』寫出來。只寫一邊，會像是只看了一邊。」'], o: ['「我怕寫了，結論就不好看。」', '「謝謝你說實話。好的理由書，敢把不利的那一面也寫上去。」'] },
        { if: !g.ap59 && !h(1) && !h(2), q: '五十年的照顧，理由書裡一句也沒有。她會以為，沒有人看見。', s: '沒寫五十年的照顧',
          h: ['「法庭審的是那一天，不是那五十年。」', '「可是量刑要看一個人的生活狀況。那五十年，就是她的生活。」'], o: ['「她應該要在判決書裡看到那五十年。」', '「不減刑，也可以讓她知道你看見了。」'] },
        { if: true, q: '以後，每一個撐不下去的家庭，都會來讀這份判決。你希望他們讀到什麼？', s: '別的照顧者會怎麼讀', hit: g.reasons.slice(0, 1),
          h: ['「讀到法院看見他們，也讀到生命不能由別人決定。」', '「兩句都要在。少一句，意思就變了。」'], o: ['「我寫的時候，只想著這一件。」', '「一份判決，讀的人永遠比當事人多。」'] },
        { if: true, q: '如果明天來了一件幾乎一樣的案子，你會判得一樣嗎？', s: '下一件會一樣嗎', hit: g.reasons,
          h: ['「會。理由一樣，結論就該一樣。」', '「好。那下一次，請記得你今天說的話。」'], o: ['「我不敢保證。」', '「能這樣回答的人，下一次會先回頭看看自己寫過什麼。」'] }];
    },
    2: g => {
      const C = g.C, h = i => g.reasons.includes(i);
      return [
        { if: C.lv === 2 && h(3), q: '理由書說「難認全無辨識能力」，主文卻是無罪。這兩句話，要怎麼放在一起？', s: '理由和無罪互相矛盾', hit: [3],
          h: ['「那是對他不利的事實，我列出來，但最後沒有採。」', '「那就要寫『不採』。不然讀的人會以為你前後說了兩種話。」'], o: ['「這兩句話，放不在一起。」', '「主文和理由打架，是判決最常被退回來的原因之一。」'] },
        { if: C.lv === 1 && C.sent && !C.sent.red.includes('19'), q: '你認定他的能力顯著減低，卻沒有減輕。理由書沒有說為什麼。', s: '認定減低，卻沒有減輕', hit: h(1) ? [1] : null,
          h: ['「法律說的是『得』減輕。我選擇不減。」', '「可以。但你認定他病了，又判得像他沒病，中間缺了一段。」'], o: ['「我沒有寫不減的理由。」', '「那一段，正是兩邊的家人都想知道的。」'] },
        { if: C.lv === 0 && h(1), q: '理由書說他的辨識與控制能力與常人有別，結論卻是完全責任。', s: '寫了病情，卻認定完全責任', hit: [1],
          h: ['「有別，不等於顯著減低。程度沒有到。」', '「那條線畫在哪裡，要寫出來。」'], o: ['「我寫了他的病，卻沒有說明為什麼不影響結論。」', '「病不是一句話，責任也不是。」'] },
        { if: !h(4), q: '兩份鑑定，結論不一樣。你採了哪一份？為什麼？理由書裡找不到。', s: '沒寫採了哪份鑑定',
          h: ['「我看的是全部的卷證，不是只選一份。」', '「很好。這句話，就是理由書缺的那一句。」'], o: ['「我心裡有答案，但沒有寫下來。」', '「外面的人最想問的就是這一題：為什麼聽這位醫生，不聽那位？」'] },
        { if: C.cust > 0 && !h(5), q: `你宣告監護${C.cust}年。為什麼需要？理由書沒有提到往後的風險。`, s: '宣告監護，沒寫原因',
          h: ['「他需要治療，大家都看得出來。」', '「監護也是限制自由。看得出來，還是要寫出來。」'], o: ['「我把它當成理所當然了。」', '「對他是治療，也是好幾年的自由。值得一句話。」'] },
        { if: C.lv > 0 && !C.cust && h(5), q: '你寫了他有再犯之虞，卻沒有宣告監護。那麼，風險由誰來接住？', s: '寫了風險，沒有宣告監護', hit: [5],
          h: ['「刑期裡也能治療。監護不是唯一的辦法。」', '「那就寫出你想的辦法。寫了風險又停在那裡，會讓人更害怕。」'], o: ['「我看到了問題，沒有回答它。」', '「提出問題，是理由的一半。」'] },
        { if: !h(0), q: '一位年輕的員警沒有回家。理由書裡，沒有一句寫到他。', s: '沒寫到殉職的員警',
          h: ['「判決要處理的，是被告的責任。」', '「責任的另一頭，就是他。他的家人會從第一頁找到最後一頁。」'], o: ['「我應該要寫到他。」', '「一句就好。那一句，有人會看很多年。」'] },
        { if: true, q: '判決出來後，有人會說：「有病就可以殺人。」你的理由書，回答得了這句話嗎？', s: '回答得了外面的質疑嗎', hit: g.reasons,
          h: ['「可以。我寫的是這個人、那一刻，不是所有生病的人。」', '「請守住這條線。大部分生病的人，從來沒有傷害過誰。」'], o: ['「可能不夠白話。」', '「法律人看得懂，只完成了一半。」'] },
        { if: true, q: '如果明天來了另一位生病的被告，你會用同樣的標準嗎？', s: '下一位會用同樣標準嗎', hit: g.reasons.slice(0, 1),
          h: ['「標準一樣。結論要看他那一刻的狀態。」', '「好。標準和結論分得清楚，才不會被標籤帶走。」'], o: ['「我不確定自己的標準是什麼。」', '「那就從這份理由書開始找。」'] }];
    },
    3: g => {
      const D = g.D, h = i => g.reasons.includes(i);
      return [
        { if: D.write === 'name', q: '你寫了開槍的人是誰。他已經過世，沒有被起訴，也沒有律師替他說話。法院可以這樣寫嗎？', s: '替沒受審的人下了結論',
          h: ['「證據指向那裡。不寫，就是把疑問留給所有人。」', '「可以寫證據指向哪裡，但『認定』兩個字，要留給有機會辯解的人。」'], o: ['「我替一個人平反，卻對另一個人做了同樣的事。」', '「能看見這一點，很不容易。」'] },
        { if: D.write === 'min', q: '你只寫「不能證明」。他等了十幾年，讀完會不會以為：法官還是覺得是他？', s: '只寫了「不能證明」',
          h: ['「法院只能說證據到哪裡。多說一句，都是猜。」', '「守得住。那就把『證據為什麼不夠』寫得越清楚越好。」'], o: ['「我想到了法條，沒有想到他怎麼讀。」', '「不越線，也可以寫得讓人抬得起頭。」'] },
        { if: D.write === 'sorry', q: '你在判決裡道歉。這是法院的判斷，還是你個人的心情？', s: '在判決裡道歉',
          h: ['「他被關了那麼久。總要有人，用法院的名義說一次。」', '「那麼，請說清楚是為了什麼道歉。道歉也需要理由。」'], o: ['「可能兩個都有，我沒有分清楚。」', '「分不清楚的時候，至少你知道它在那裡。」'] },
        { if: !h(0), q: '那份自白，是當年定罪的重要依據。現在你不採，理由書卻沒有交代為什麼。', s: '沒寫為什麼不採自白',
          h: ['「其他證據已經足夠讓結論成立。」', '「可是外面的人只記得一句：他自己承認過。這一句，你得回答。」'], o: ['「這是最該寫的一段，我漏掉了。」', '「很多人一輩子都不懂，人為什麼會承認沒做過的事。你本來可以告訴他們。」'] },
        { if: !h(1) && !h(2) && !h(3), q: '你寫了原則，卻沒有寫證據。到底是哪一項證據動搖了當年的結論？', s: '只寫原則，沒寫證據', hit: [4],
          h: ['「有疑問就該判無罪，這就是理由。」', '「原則是門，證據是鑰匙。要讓人看到你怎麼開門的。」'], o: ['「我跳過了中間那一步。」', '「推翻一個判決，要比做出一個判決寫得更仔細。」'] },
        { if: !h(5), q: '殉職的員警，和等了十五年的家人。理由書裡，沒有一句寫到他們。', s: '沒寫到殉職員警和家屬',
          h: ['「這一次審的，是被告有沒有罪。」', '「沒錯。但這個答案，也把另一家人送回了原點。」'], o: ['「我應該告訴他們，這不是在否定他們失去的人。」', '「他們會在意的，往往就是這一句。」'] },
        { if: true, q: '當年判有罪的法官，也很有把握。你和他們，差在哪裡？', s: '和當年的法官差在哪裡', hit: g.reasons,
          h: ['「我多看了他們沒看到的證據，也多問了一次。」', '「那麼，希望下一個法官，也會這樣檢查你。」'], o: ['「也許沒有差很多。只是我晚了十幾年才坐上來。」', '「記得這個答案。它會讓你下次慢一點。」'] },
        { if: true, q: '如果明天桌上又有一份自白，寫得清清楚楚，你會怎麼做？', s: '下一份自白怎麼看', hit: g.reasons.slice(0, 1),
          h: ['「先放一邊，從別的證據開始看。」', '「好習慣。最後再回來看它，會看到不一樣的東西。」'], o: ['「老實說，我還是會先相信它。」', '「大部分的人都會。知道自己會，就有機會停下來。」'] }];
    },
    4: g => {
      const F = g.F, h = i => g.reasons.includes(i), sit = h(0) || h(4);
      return [
        { if: F.r59 && !sit, q: '你們認為她的處境值得再減一次，理由書裡卻沒有寫到那三十年。', s: '減了刑，沒寫那三十年',
          h: ['「法庭上每個人都聽到了。」', '「不在場的人沒有聽到。判決書，是寫給不在場的人看的。」'], o: ['「那是九個人談最久的一題，我卻沒有寫進去。」', '「執筆的人漏掉一句，九個人的想法就少了一塊。」'] },
        { if: F.r59 && !h(3), q: '保護令、庇護所，當時都在。你們還是認為值得再減，理由書要怎麼回答這一點？', s: '沒回應當時還有的幫助', hit: sit ? [0, 4] : null,
          h: ['「有路，和走得到，是兩件事。」', '「這句話很好。可是它不在理由書裡。」'], o: ['「我們談過，但我沒有寫。」', '「不同意你的人，會第一個指出這裡。先回答，比被問到好。」'] },
        { if: !F.r59 && sit && !h(1) && !h(3), q: '理由書寫的都是她受的苦，結論卻是不再減。讀的人會看不懂。', s: '只寫了苦，卻沒有再減', hit: [0, 4],
          h: ['「這些已經放進刑度裡了，只是沒有用到那一條。」', '「那就寫『已經考慮』。少了這四個字，會像是聽見了又假裝沒聽見。」'], o: ['「我寫了心疼，忘了寫為什麼心疼還不夠。」', '「她的孩子會讀。請讓他們讀得懂。」'] },
        { if: !F.r62, q: '電話是她自己打的。你們決定不減輕，理由書有交代嗎？', s: '沒有因自首減輕', hit: h(2) ? [2] : null,
          h: ['「她一開始沒有說出全部。九個人討論過，認為不該減。」', '「有討論，就有理由。把它寫出來，討論才算數。」'], o: ['「交代得不夠。」', '「下一個拿起電話的人，會想知道打了有沒有用。」'] },
        { if: !h(1), q: '他也有名字，也有家人。理由書裡，沒有一句寫到他失去的生命。', s: '沒寫到失去的生命',
          h: ['「寫到他做過的事，就是寫到他了。」', '「他做過的事，和他失去的生命，是兩件事。兩件都要寫。」'], o: ['「我怕寫了，會像是在怪她。」', '「替他寫一句，不會讓她受的苦變少。」'] },
        { if: F.r62 && !h(2), q: '你們依自首減了刑，理由書卻沒有提到她報警和坦承。', s: '依自首減刑，沒寫原因',
          h: ['「主文的刑度已經反映了。」', '「數字不會說話。要有人替它說。」'], o: ['「這一句很短，我卻漏了。」', '「短，但下一個人會因為這一句，決定要不要打電話。」'] },
        { if: true, q: '這是九個人的判決，執筆的是你。那些和你想法不同的人，讀了會覺得有自己嗎？', s: '九個人的想法都在嗎', hit: g.reasons,
          h: ['「我寫的是結論的理由，不是我一個人的理由。」', '「那就對了。這正是審判長最難的工作。」'], o: ['「我可能寫得太像我自己。」', '「能這樣想的人，下次會先唸給大家聽。」'] },
        { if: true, q: '有人會問：為什麼她不離開？你的理由書，希望怎麼回答？', s: '怎麼回答「為什麼不離開」', hit: h(4) ? [4] : g.reasons.slice(0, 1),
          h: ['「離開，有時候比留下更危險。不能只問她。」', '「這句話，也許能讓某個正在讀的人，早一點開口求助。」'], o: ['「我也還沒有想清楚。」', '「沒想清楚的時候，不要替她回答，就已經是一種尊重。」'] }];
    },
    5: g => {
      const H = g.H, h = i => g.reasons.includes(i), top = H.m === 60;
      return [
        { if: top && h(3), q: '你寫了他坦承、沒有前科，也說會斟酌。刑度卻是上限。斟酌到哪裡去了？', s: '寫了坦承，仍判到上限', hit: [3],
          h: ['「斟酌過了。和這麼多人的傷放在一起，它推不動。」', '「說得通。可是要寫『推不動』，不能只寫『斟酌』。」'], o: ['「我寫了，卻沒有真的放進去算。」', '「客套的理由，讀的人看得出來。」'] },
        { if: !top && !h(3), q: `上限是五年，你留了${fmtM(60 - H.m)}。留給什麼？理由書沒有寫。`, s: '沒寫為什麼留餘地', hit: h(4) ? [4] : null,
          h: ['「法官本來就可以在範圍裡裁量。」', '「可以。但這幾個月，每個家屬都會問。你要有答案。」'], o: ['「我有原因，但沒有寫下來。」', '「沒寫的那一段，別人會替你填上最壞的猜測。」'] },
        { if: !h(2) && !h(5), q: '那麼多人受傷，還有人沒有回家。理由書裡，沒有一句是為他們寫的。', s: '沒寫到受傷和過世的人',
          h: ['「數字和經過，卷證裡都有。」', '「他們不想當數字。」'], o: ['「我寫了被告的錯，忘了寫他們。」', '「來參加活動的人沒有做錯事。這句話，有人等了很久。」'] },
        { if: !h(1), q: '他會說，出事的時候他不在台上。理由書怎麼回答？', s: '沒回答「我不在台上」', hit: h(0) ? [0] : null,
          h: ['「風險是他知道的，提醒是他該做的。人在哪裡不重要。」', '「很清楚。可惜理由書裡沒有這麼清楚。」'], o: ['「這是他最主要的說法，我沒有正面回答。」', '「不回答，他就會覺得沒有人聽他說。」'] },
        { if: g.appx === 'cap', q: '你在判決裡說，法律的刑度可能不夠。法官可以批評自己要遵守的法律嗎？', s: '在判決裡談法律不夠', 
          h: ['「我遵守了它，也說出它的極限。兩件事不衝突。」', '「守著界線說話，這樣可以。只是別讓人以為，你判得心不甘情不願。」'], o: ['「也許那不是判決書該說的話。」', '「有些話放在判決書外面說，反而更有力。」'] },
        { if: true, q: '有家屬問過你：「五年是怎麼算出來的？」你的理由書，回答了嗎？', s: '「五年怎麼來的」', hit: g.reasons,
          h: ['「我回答了法律能回答的部分。」', '「剩下的部分，至少讓他知道，那不是你漏掉的。」'], o: ['「沒有。我還是不知道怎麼回答。」', '「有些問題，法院答不了。承認答不了，也是一種尊重。」'] },
        { if: true, q: '如果明天又有一場意外，傷的人少很多，你會判多少？', s: '傷的人少，會判多少', hit: g.reasons.slice(0, 1),
          h: ['「看他違反了多少該做的事，不是只數人數。」', '「好。這把尺，下一次也要拿得出來。」'], o: ['「我發現，我心裡其實在數人數。」', '「大部分的人都會。知道了，才有辦法多看一眼別的。」'] }];
    }
  },
  pick(g) { return this.Q[g.case](g).filter(x => x.if).slice(0, 1); },
  // 理由書上圈出被問的地方
  panel(g, x, i, n) {
    const hit = (x.hit || []).filter(k => g.reasons.includes(k)), rs = g.reasons.map((k, j) => `<p class="${hit.includes(k) ? 'ring' : ''}">${g.rt[j]}</p>`).join('');
    return UI.panel(`<div class="wrap ask"><p class="kick">判決書開口了</p>
      <article class="judg"><h3>你寫的理由</h3>${rs}${hit.length ? '' : '<p class="hole"><span>這裡，好像少了一段</span></p>'}</article>
      <h2 class="q">${x.q}</h2>
      <div class="bar col" id="os"><button class="pri alt" data-k="hold">${x.h[0]}</button><button class="pri alt" data-k="own">${x.o[0]}</button><button class="pri alt" data-k="mute">（沒有回答。）</button></div>
      <div id="re" role="status" hidden><p class="cst"></p><div class="bar"><span></span><button class="pri" id="go">${i + 1 < n ? '下一題' : '說完了'}</button></div></div></div>`, (p, done) => {
      UI.sfx('mark');
      p.querySelectorAll('#os > [data-k]').forEach(b => b.onclick = () => {
        const k = b.dataset.k; UI.sfx(k === 'own' ? 'tick' : 'thud');
        p.querySelectorAll('#os > [data-k]').forEach(y => { y.disabled = true; y.classList.toggle('on', y === b); });
        const r = p.querySelector('#re'); r.hidden = false;
        r.querySelector('.cst').innerHTML = `<b>${{ hold: '你堅持', own: '你承認', mute: '你沒有回答' }[k]}</b>${{ hold: x.h[1], own: x.o[1], mute: '「理由書沒有寫，你也沒有說。那麼讀的人，只能自己猜。」' }[k]}`;
        r.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' });
        p.querySelector('#go').onclick = () => done(k);
      });
    });
  },
  // 這一幕出錯也不能擋住真實判決
  act: { n: '宣判之後　上級審的提問', async f() { try { await ASK.go(); } catch (e) { console.error(e); } } },
  async go() {
    // 舊存檔可能沒有理由的文字，就略過這一幕
    if (!G.rt || !G.rt.length || G.rt.length !== G.reasons.length) return;
    Stage.bg('chambers'); Stage.clear();
    await nar('判決送出去了。有一天，它會躺在上級審的桌上。如果紙會說話，它會問你——');
    const L = ASK.pick(G); G.ask = [];
    for (let i = 0; i < L.length; i++) {
      const k = await ASK.panel(G, L[i], i, L.length); G.ask.push({ s: L[i].s, k });
      if (k === 'mute') UI.st({ tired: 1 });
    }
    const c = k => G.ask.filter(x => x.k === k).length, h = c('hold'), o = c('own'), m = c('mute');
    logS('ask', `上級審問了你 ${L.length} 題：${[h && `堅持 ${h} 題`, o && `承認 ${o} 題`, m && `沒有回答 ${m} 題`].filter(Boolean).join('，')}。`);
    await inn(o === L.length ? '判決唸出來之後，就不能自己改了。我今天承認的，只能留給下一件。' : m === L.length ? '我一句話都沒有說。桌上的判決書，也沒有替我說。' : '我守住了自己的理由。回到辦公室，我還是把它從頭再讀了一遍。');
    save();
  },
  // 放在看到真實判決之前，免得先看答案再辯解
  into(acts, c) { const i = acts.findIndex(a => a.n.startsWith('揭曉')); acts.splice(i > 0 ? i : acts.length - 1, 0, this.act); }
};

// ── 我的心證紀錄 ──
const REC = {
  K: 'hcxz_rec', d: {}, fresh: false,
  load() { try { this.d = JSON.parse(localStorage.getItem(this.K) || '{}') || {}; this.fresh = localStorage.getItem('hcxz_recnew') === '1'; } catch (e) { this.d = {}; } },
  put() { try { localStorage.setItem(this.K, JSON.stringify(this.d)); localStorage.setItem('hcxz_recnew', this.fresh ? '1' : '0'); } catch (e) { } },
  list() { return Object.keys(this.d).filter(k => CASES[k]).map(Number).sort(); },
  // 直覺、判決（月數；999＝無期以上）、途中改變過什麼
  sum(g) {
    const C = g.C, D = g.D, F = g.F, H = g.H, ms = s => s.type === 'term' ? s.m : 999, sh = s => fmt(s).replace('有期徒刑', '');
    return {
      1: () => ({ g: g.gut.A, m: ms(g.sent), v: sh(g.sent), x: g.B.sent ? `同一天的另一案：直覺${fmtM(g.gut.B)}，你判${sh(g.B.sent)}` : '', ch: g.switched ? ['評議快結束時，你推翻了自己'] : [] }),
      2: () => ({ g: g.gut.C, m: resM(C), v: resT(C), ch: [g.gut.C !== g.gut.C2 && '知道病史之後，直覺就變了', C.dissent && '評議時你是少數，最後照多數意見簽名'] }),
      3: () => ({ g: g.gut.D, m: { acquit: 0, term: 180 }[D.s1] ?? 999, v: V1[D.s1], x: '十多年後的再審：無罪', ch: [D.s1 !== 'acquit' && D.want2 === 'acquit' && '第一次判有罪，再審時你改變了想法', D.dissent && '再審評議時，你是少數意見'] }),
      4: () => ({ g: g.gut.F, m: F.mine, v: fmtM(F.mine), x: `九個人的結論：${fmtM(F.res)}`, ch: [g.gut.F !== g.gut.F2 && '看完第二則新聞，直覺就變了', (F.want59 ? 1 : 0) !== F.v.p && '聽完大家的話，你改了「要不要再減」的答案'] }),
      5: () => ({ g: g.gut.H, m: H.m, v: fmtM(H.m), cap: g.gut.H > 60, x: `看著名冊時，你想寫的是${H.wish}年`, ch: [!H.max !== (H.m < 60) && '前一晚的決定，和主文不一樣'] })
    }[g.case]();
  },
  add(g) {
    const s = this.sum(g); s.ch = s.ch.filter(Boolean);
    const S = { 2: g.C, 3: g.D }[g.case], ds = S?.dissent ? { by: S.by === 'me' ? '' : S.by === 'zhou' ? '棒法官' : '咪法官', dn: S.dn || '' } : null;
    this.d[g.case] = { ...s, ds, r: g.reasons, rt: g.rt || [], nq: g.unq || [], ey: g.ey || null, ask: g.ask || [], sw: g.sw?.r || [], st: { emp: g.st.emp, rea: g.st.rea, law: g.st.law } };
    this.fresh = true; this.put();
  },
  // 跨案的觀察：只說看得到的事，不下評價
  look() {
    const L = this.list(), d = this.d, o = [], nm = a => a.map(c => `第${NO[c]}案`).join('、');
    const cmp = L.filter(c => !d[c].cap), dn = cmp.filter(c => d[c].m < d[c].g), up = cmp.filter(c => d[c].m > d[c].g);
    if (cmp.length > 1) o.push(['直覺和判決', dn.length === cmp.length ? '每一次看完卷證，你都判得比直覺輕。' : up.length === cmp.length ? '每一次看完卷證，你都判得比直覺重。' : !dn.length && !up.length ? '你的判決和直覺都一樣。是直覺很準，還是它一直沒有離開？' : `${[dn.length && `${nm(dn)}判得比直覺輕`, up.length && `${nm(up)}判得比直覺重`].filter(Boolean).join('；')}。讓你改變的，是哪一件事？`]);
    if (L.some(c => d[c].cap)) o.push(['法律的上限', '第五案，你的直覺超過了法律允許的刑度。判得比較輕，不全是你的選擇。']);
    const T = Object.keys(THEME).map(t => { const av = L.filter(c => RT[c].includes(t)), on = av.filter(c => d[c].r.some(i => RT[c][i] === t)); return { t, av, on, off: av.filter(c => !on.includes(c)) }; }).filter(x => x.av.length > 1);
    const all = T.filter(x => !x.off.length), mix = T.filter(x => x.on.length && x.off.length), none = T.filter(x => !x.on.length);
    if (all.length) o.push(['你一直拿著的尺', `只要寫得到，你每次都寫了「${all.map(x => THEME[x.t]).join('」「')}」。`]);
    for (const x of mix.slice(0, 2)) o.push([`「${THEME[x.t]}」，有時寫，有時沒寫`, `${nm(x.on)}你寫進了理由；${nm(x.off)}也可以寫，你沒有選。是案子不同，還是標準不同？`]);
    if (none.length) o.push(['你沒有寫過的', `「${none.map(x => THEME[x.t]).join('」「')}」出現過不只一次，你都沒有選進理由。`]);
    const q = L.flatMap(c => d[c].ask), k = v => q.filter(x => x.k === v).length;
    if (q.length) o.push(['被追問的時候', `一共 ${q.length} 題。你堅持 ${k('hold')} 題，承認 ${k('own')} 題，沒有回答 ${k('mute')} 題。`]);
    const w = L.flatMap(c => d[c].sw || []), mv = w.filter(x => x.d !== '沒有改'), bad = mv.filter(x => x.k === 'no');
    if (w.length) o.push(['換一個字的時候', !mv.length ? `${w.length} 次，你都維持原判。` : `${w.length} 次裡，你改了 ${mv.length} 次。${bad.length ? `讓你改判、法律卻說不出差別的，是「${bad.map(x => x.s).join('」「')}」。` : '每一次，都還有理由可以寫。'}`]);
    const ey = L.map(c => d[c].ey?.r).filter(Boolean), lt = ey.filter(x => x === '判太輕了').length, hv = ey.filter(x => x === '判太重了').length;
    if (lt + hv) o.push(['隔天早上的你', `看到自己判決的標題，你覺得太輕 ${lt} 次、太重 ${hv} 次。下判決的，也是你。`]);
    return o;
  },
  table() {
    const L = this.list(), d = this.d, T = Object.keys(THEME).filter(t => L.some(c => RT[c].includes(t)));
    return `<div class="rtb"><table><caption>每一案，你把什麼寫進了理由</caption><thead><tr><th scope="col">理由</th>${L.map(c => `<th scope="col">第${NO[c]}案</th>`).join('')}</tr></thead><tbody>${T.map(t => `<tr><th scope="row">${THEME[t]}</th>${L.map(c => {
      const s = !RT[c].includes(t) ? 'na' : d[c].r.some(i => RT[c][i] === t) ? 'y' : 'n';
      return `<td class="${s}">${{ y: '寫了', n: '沒選', na: '－' }[s]}</td>`;
    }).join('')}</tr>`).join('')}</tbody></table></div>`;
  },
  show() {
    this.fresh = false; this.put();
    const L = this.list(), d = this.d, old = LIFE.G.done.filter(c => !d[c]);
    const dir = r => r.m < r.g ? ['▼', '比直覺輕'] : r.m > r.g ? ['▲', '比直覺重'] : ['＝', '和直覺一樣'];
    return UI.panel(`<div class="wrap recs"><p class="kick">我的心證紀錄</p><h2>${L.length > 1 ? '你是怎樣的法官？' : '你的第一份紀錄'}</h2>
      <p class="lead">${L.length > 1 ? '沒有標準答案。這裡只是把你做過的選擇，放在一起看。' : '再判完一案，這裡就會開始比較你前後的標準。'}</p>
      ${L.length > 1 ? `<div class="ana"><h3>放在一起看</h3><ul>${this.look().map(x => `<li><b>${x[0]}：</b>${x[1]}</li>`).join('')}</ul></div>${this.table()}<p class="note">每一案最多只能選三句理由，沒選不代表沒想到。「－」是那一案沒有這類理由可以選。</p>` : ''}
      ${L.map(c => { const r = d[c], a = dir(r); return `<section class="rec"><h3>${CASES[c].t.replace('｜', '　')}</h3>
        <div class="gv"><div><small>第一直覺</small><b>${r.g >= 999 ? '無期或死刑' : fmtM(r.g)}</b></div><i aria-hidden="true">${a[0]}</i><div class="y"><small>${c === 3 ? '第一次判決' : c === 4 ? '你寫下的數字' : '你的判決'}・${a[1]}</small><b>${r.v}</b></div></div>
        ${r.x ? `<p class="note">${r.x}</p>` : ''}
        ${r.ds ? `<h4>評議輸了的那一次</h4><div class="dsv"><div><small>判決書上，大家看得到</small>${r.ds.by ? `<p>理由是${r.ds.by}寫的。你簽了名。</p>` : r.rt.map(t => `<p>${t}</p>`).join('')}</div><div class="in"><small>評議簿裡，只有你知道</small><p>${r.ds.dn || '（空白）'}</p></div></div>` : ''}
        ${r.rt.length && !r.ds ? `<h4>你寫下的理由</h4><ul>${r.rt.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
        ${r.ch.length ? `<h4>途中，你改變過</h4><ul>${r.ch.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
        ${r.ask.length ? `<h4>上級審問你的</h4><ul class="ak">${r.ask.map(q => `<li><em class="k-${q.k}">${{ hold: '堅持', own: '承認', mute: '沒回答' }[q.k]}</em>${q.s}</li>`).join('')}</ul>` : ''}
        ${r.nq?.length ? `<h4>開庭時，你沒有問的</h4><ul>${r.nq.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
        ${r.ey?.r ? `<h4>隔天早上，滑手機的你</h4><p>看到標題，你想的是「${r.ey.r}」。車窗上的第一句話：${r.ey.w || ''}${r.ey.vx ? `　麥克風遞過來時：${r.ey.vx}` : ''}</p>` : ''}${r.ey?.nt ? '<h4>你對另一個自己說</h4><p class="ntt"></p>' : ''}
        ${r.hd ? `<h4>最難決定的一刻</h4><p class="hdt"></p>` : ''}
        ${r.sw?.length ? `<h4>只換一件事，你會判</h4><ul>${r.sw.map(x => `<li>${x.s}：${x.v}（${x.d}）</li>`).join('')}</ul>` : ''}
        <button class="opt swg" data-sw="${c}">${r.sw?.length ? '再換一次：' : ''}只換一個條件，你還會這樣判嗎？</button>${CROWD.url() ? `<button class="opt swg" data-cw="${c}">看看別人怎麼判這一案</button>` : ''}${TALK.url() ? `<button class="opt swg" data-tk="${c}">判後評議：他們為什麼這樣判</button>` : ''}</section>`; }).join('')}
      ${old.length ? `<p class="note">${old.sort().map(c => `第${NO[c]}案`).join('、')}是在有這個功能之前判的，再判一次就會留下紀錄。</p>` : ''}
      <p class="note">同一案重玩，會換成最新的一次。紀錄只存在這台裝置的瀏覽器裡。</p>
      <div class="bar"><button class="pri alt" id="rm">清除紀錄</button><button class="pri" id="go">返回</button></div></div>`, (p, done) => {
      p.querySelector('#go').onclick = () => done();
      p.querySelectorAll('.hdt').forEach((e, i) => e.textContent = L.filter(c => d[c].hd).map(c => d[c].hd)[i]); // 玩家自己打的字，只當純文字放
      p.querySelectorAll('.ntt').forEach((e, i) => e.textContent = L.filter(c => d[c].ey?.nt).map(c => d[c].ey.nt)[i]);
      p.querySelectorAll('[data-cw]').forEach(b => b.onclick = () => done('w' + b.dataset.cw));
      p.querySelectorAll('[data-tk]').forEach(b => b.onclick = () => done('t' + b.dataset.tk));
      p.querySelectorAll('[data-sw]').forEach(b => b.onclick = () => done(+b.dataset.sw));
      const b = p.querySelector('#rm'); let sure = false;
      b.onclick = () => { if (!sure) { sure = true; b.textContent = '再按一次，就會清除'; return; } this.d = {}; this.put(); done(); };
    });
  }
};
REC.load();
