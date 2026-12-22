// 第二案：最後一班車（鐵路殺警案改編）——責任能力 §19、監護處分 §87
// 只放定義，共用函式（sp / nar / inn / pick / dossier …）由 story.js 提供；本檔要比 story.js 先載入。
const C0 = () => ({ opened: {}, marks: [], scale: {}, tl: {}, asked: [], hyp: null, lv: null, want: null, dissent: false, cust: null, bail: null, sent: null });
const LV = ['有完全責任能力', '辨識或控制能力「顯著減低」', '「不能辨識」或欠缺控制能力'];

const NAME2 = { defC: '被告　羅先生', mom: '被害人的母親', docA: '甲鑑定人（精神科醫師）', docB: '乙鑑定人（精神科醫師）' };

const CARDS2 = {
  c_knife: { t: '案發當天買了兩把刀：一把放口袋，一把綁在腳踝', lean: -1 },
  c_rep1: { t: '當天早上七點到派出所報案，說有人要謀害他', lean: 1 },
  c_ins: { t: '解除保險契約：認為有人要害死他領保險金', lean: 1 },
  c_help: { t: '接連到市政府服務台、議員服務處求助', lean: 1 },
  c_rep2: { t: '再次向警方報案；員警安撫後請他離開', lean: 1 },
  c_train: { t: '搭車北上，想找媒體「揭穿這一切」', lean: 0 },
  c_stab: { t: '員警到場勸說下車時，持刀刺擊其腹部致死', lean: -1 },
  c_hist: { t: '思覺失調症就醫紀錄約六年，有被下毒、被跟蹤等妄想', lean: 1 },
  c_meds: { t: '案發前約兩年，逐漸不回診、停止服藥', lean: 0 },
  c_work: { t: '過去能正常工作；案後筆錄對答有邏輯', lean: -1 },
  c_evA: { t: '甲鑑定：犯行與妄想有絕對關聯，行為時已無辨識能力', lean: 1 },
  c_evB: { t: '乙鑑定：辨識能力明顯降低，但未完全喪失', lean: 0 },
  c_anti: { t: '乙鑑定：不具反社會人格；持續服藥可有效控制', lean: 1 },
  c_insight: { t: '甲鑑定人：沒有病識感而停藥，本身就是症狀', lean: 1 },
  c_know: { t: '乙鑑定人：他仍認得眼前的人是警察，也聽得懂要求', lean: -1 },
  c_iq: { t: '辯護人：被告智商76，所說的「陰謀」在現實中都不存在', lean: 1 },
  c_time: { t: '檢察官：事後的會談，足以斷定案發那一刻嗎？', lean: -1 },
  c_mom: { t: '被害人母親：「他那天，只是去上班。」', lean: -1 }
};
const THINK2 = {
  c_knife: '買刀，還藏在身上。是要殺人，還是怕被殺？', c_rep1: '他那天第一個找的人，是警察。', c_rep2: '同一天，兩次報案。', c_help: '他一直在求助。只是求的，是不存在的事。',
  c_meds: '停藥。是他的選擇，還是病的選擇？', c_evA: '完全喪失。照這個結論，是無罪。', c_evB: '「明顯降低，但未完全喪失。」差一個詞，差十七年。', c_work: '能工作、能對答，就代表沒病嗎？'
};

const DOCS_C = [
  { id: 'ind', t: '起訴書（摘要）', l: [['p', '檢察官起訴要旨（改編摘錄）：'], ['p', '108年7月3日，被告搭乘北上自強號列車，未持有效車票。列車長要求補票遭拒，請其於嘉義站下車。'], ['m', 'c_stab', '鐵路警察局員警到場，勸說被告下車。被告突持刀刺擊員警腹部，致其大量出血，送醫不治。'], ['m', 'c_knife', '被告於案發當天購買刀械兩把，一把藏於褲子口袋（即本案兇刀），一把綁於腳踝。'], ['p', '核被告所為，係犯刑法第271條第1項殺人罪。']] },
  { id: 'day', t: '案發當天行蹤', l: [['p', '依報案紀錄、訪談與被告供述整理（改編摘錄）：'], ['m', 'c_rep1', '07:04，被告到派出所報案，稱有人要謀害他；約一小時後離開。'], ['m', 'c_help', '08:30，到市政府服務台求助，待到中午。下午四點，又到議員服務處。'], ['m', 'c_ins', '12:04，解除保險契約，認為有人要害死他、領取保險金。'], ['p', '15:30，購買刀械與護肘。'], ['m', 'c_rep2', '17:18，再次到派出所。員警安撫後，被告離開。'], ['m', 'c_train', '傍晚，被告先南下高雄；19:30，沒買北上的車票就上了車，說要找媒體揭穿這一切。']] },
  { id: 'med', t: '病歷與生活', l: [['m', 'c_hist', '被告有思覺失調症，就醫紀錄約六年。曾害怕被毒死，後來認為自己遭人跟蹤，生活是一場「整人遊戲」。'], ['m', 'c_meds', '案發前約兩年，被告逐漸不回診、停止服藥。'], ['m', 'c_work', '被告過去能正常工作。案發後製作筆錄時，對答有邏輯。']] },
  { id: 'eva', t: '鑑定報告（甲）', l: [['p', '（改編摘錄）鑑定人與被告會談，並審閱病歷。'], ['m', 'c_evA', '結論：被告行為時處於急性發病狀態，妄想與犯行有絕對的交互關聯，已無辨識其行為違法的能力。']] },
  { id: 'evb', t: '鑑定報告（乙）', l: [['p', '另一家醫院受法院囑託，重新鑑定。'], ['m', 'c_evB', '結論：被告行為時辨識能力明顯降低，但未達完全喪失。'], ['m', 'c_anti', '被告不具反社會人格；長期未服藥，若持續服藥，症狀可獲有效控制。']] }
];

const NEWS_C = [
  { k: 'C', h: '男子無票搭車拒下車　到場年輕員警遭刺身亡', s: '自強號列車上發生補票糾紛，員警到場勸導，遭男子持刀刺中腹部。乘客手機錄下過程。員警送醫後不治。', c: ['他只是去上班啊……', '這種人還要審什麼', '當天就帶著刀，不是預謀是什麼？', '警察的命不是命嗎'] },
  { k: 'C2', h: '刺警男有思覺失調症病史　法院送精神鑑定', s: '辯護人主張被告案發時處於妄想之中。刑法規定：行為時不能辨識自己行為違法的人，不罰。', c: ['又來了，裝神經病就無罪', '真的生病的人，關起來有用嗎？', '家屬情何以堪', '那以後誰敢當警察'] }
];

// ── 面板：那一天（同一件事，兩種讀法）──
const DAY = [
  { id: 'd1', h: '早上七點', t: '到派出所報案：「有人要謀害我。」', p: '他知道有危險要找警察，懂得法律秩序。', d: '他報的案，在現實中不存在。' },
  { id: 'd2', h: '上午到中午', t: '在市政府服務台待了一個上午，接著去解除保險契約。', p: '能完成一份解約手續，思考有條理。', d: '他解約，是因為相信有人要殺他領保險金。' },
  { id: 'd3', h: '下午三點半', t: '買了兩把刀和護肘。一把放口袋，一把綁在腳踝。', p: '事先準備兇器，而且刻意藏起來。', d: '他相信自己會被殺。刀和護肘，是拿來防身的。' },
  { id: 'd4', h: '下午四點', t: '帶著刀，到議員服務處求助。', p: '知道哪些單位可以幫忙，現實感還在。', d: '一個到處求救的人，求的是妄想裡的事。' },
  { id: 'd5', h: '傍晚五點多', t: '又去了派出所。員警安撫後，他離開了。', p: '如果打算殺人，為什麼還去找警察？——但他手上已經有刀。', d: '這是他當天第二次求救，也是最後一次。' },
  { id: 'd6', h: '晚上七點半', t: '身上只有一張短程車票，先南下繞到新左營，再搭上北上的列車，要找媒體。', p: '有目的地、有計畫。', d: '他繞路，是怕被跟蹤。他的計畫，是揭穿一場不存在的「整人遊戲」。' },
  { id: 'd7', h: '約八點四十五分', t: '嘉義站，車上，員警勸他下車。他拔刀。', p: '他不想下車，於是攻擊執法的警察。', d: '他以為列車長是在「查他」，員警是同夥，下車就會死。' }
];
function dayPanel(store) {
  const OPT = [['1', '受妄想支配'], ['0', '說不準'], ['-1', '仍有現實感']];
  return UI.panel(`<div class="wrap"><h2>那一天</h2><p class="lead">把羅先生當天做的七件事，一件一件判斷：當時的他，還分得清現實嗎？你選了之後，才會看到檢察官與辯護人怎麼讀<b>同一件事</b>。</p>
    <ol class="day">${DAY.map(e => `<li data-id="${e.id}"><i>${e.h}</i><p>${e.t}</p><div class="seg">${OPT.map(([v, t]) => `<button data-v="${v}">${t}</button>`).join('')}</div>
      <div class="two" hidden><p class="pp"><b>檢方讀法</b>${e.p}</p><p class="dd"><b>辯方讀法</b>${e.d}</p></div></li>`).join('')}</ol>
    <p id="dl" class="leanT"></p><div class="bar"><span class="note">讀完雙方說法後，可以改變判斷。</span><button class="pri" id="go" disabled>闔上這一天</button></div></div>`, (p, done) => {
    const first = {};
    const draw = () => {
      const v = Object.values(store.tl), n = v.length;
      p.querySelectorAll('.day li').forEach(li => {
        const x = store.tl[li.dataset.id];
        li.className = x == null ? '' : 'v' + x;
        li.querySelector('.two').hidden = x == null;
        li.querySelectorAll('button').forEach(b => b.classList.toggle('on', x != null && +b.dataset.v === x));
      });
      p.querySelector('#dl').textContent = `已判斷 ${n}/${DAY.length}` + (n === DAY.length ? `｜受妄想支配 ${v.filter(x => x > 0).length}、說不準 ${v.filter(x => !x).length}、仍有現實感 ${v.filter(x => x < 0).length}` : '');
      p.querySelector('#go').disabled = n < DAY.length;
    };
    p.querySelectorAll('.day li').forEach(li => li.querySelectorAll('button').forEach(b => b.onclick = () => {
      const id = li.dataset.id, v = +b.dataset.v;
      if (id in first && first[id] !== v) store.swayed = true;
      if (!(id in first)) first[id] = v;
      store.tl[id] = v; UI.sfx('mark'); draw(); save();
    }));
    p.querySelector('#go').onclick = () => done();
    draw();
  });
}

// ── 面板：監護處分 ──
function custodyPanel(lv) {
  return UI.panel(`<div class="wrap"><h2>監護處分</h2>
    <p class="lead">${lv === 2 ? '無罪，不等於讓他直接回家。' : '刑期之外，還有一個決定。'}如果你認為他有再犯或危害公共安全之虞，可以命他進入醫院等處所接受治療。</p>
    <p class="law">刑法第87條：因精神障礙不罰或減輕其刑，而其情狀足認有再犯或有危害公共安全之虞者，令入相當處所或以適當方式，施以監護。案發當時的規定，期間為5年以下。</p>
    <p id="cv" class="leanT"></p><input type="range" id="cr" min="0" max="5" step="1" value="0" aria-label="監護年數">
    <div class="tks"><span>不宣告</span><span>1年</span><span>2年</span><span>3年</span><span>4年</span><span>5年</span></div>
    <div class="bar"><span></span><button class="pri" id="go">確定</button></div></div>`, (p, done) => {
    const r = p.querySelector('#cr');
    const d = () => p.querySelector('#cv').textContent = +r.value ? `施以監護 ${r.value} 年${lv === 2 ? '' : '（刑後執行）'}` : '不宣告監護';
    r.oninput = d; p.querySelector('#go').onclick = () => done(+r.value); d();
  });
}
const custT = c => c.cust ? `令入相當處所，施以監護${'　壹貳參肆伍'[c.cust]}年` : '';
const resT = c => c.lv === 2 ? '無罪' + (c.cust ? `＋監護${c.cust}年` : '') : fmt(c.sent).replace('有期徒刑', '') + (c.cust ? `＋監護${c.cust}年` : '');
const resM = c => c.lv === 2 ? 0 : c.sent.type === 'term' ? c.sent.m : 999;

const ACTS2 = [
  { n: '序　民眾之眼', async f() {
    Stage.bg('street');
    await nar('2019年7月，深夜。');
    await nar('你在月台上等末班車，手機跳出一則快訊。');
    await newsPanel(NEWS_C, '2019年7月　深夜', '案發當下與幾個月後，兩則新聞。讀到第二則，你的直覺有沒有改變？');
    if (G.gut.C !== G.gut.C2) await inn('多了一個病名，你的答案就變了。');
    else await inn('知道他有病，你的答案還是一樣。');
    await nar('列車進站。你收起手機，和所有人一起，往車門走去。');
  } },
  { n: '第一幕　分案', async f() {
    Stage.bg('chambers');
    await nar('地方法院，刑事庭法官辦公室。你是審判長，王法官。');
    await sp('L', 'zhou', 'n', '王法官，鐵路員警那件，分到我們這庭。');
    await sp('R', 'chen', 's', '他才二十幾歲……和我弟弟差不多大。');
    await sp('L', 'zhou', 'n', '事實沒什麼好爭的，車上很多人看到。爭的是另一件事：被告有思覺失調症。');
    await sp('L', 'zhou', 'a', '而且，有兩份精神鑑定。結論不一樣。');
    const r = await pick('你心裡想的是——', [
      { t: '「殺了警察，還能說自己不知道？」', fx: { pub: 1 } },
      { t: '「如果他真的不知道自己在做什麼呢？」', fx: { emp: 1 } },
      { t: '「先看兩份鑑定差在哪裡。」', fx: { law: 1 } }], true);
    logS('n0', r.t);
    await nar('（真實案件中，兩份鑑定分別出現在一審與二審。本作把它們放進同一個法庭，讓你一次面對。）');
  } },
  { n: '第二幕　閱卷室', async f() {
    Stage.bg('chambers'); Stage.clear();
    await nar('卷宗比想像中厚。一半是那一天，一半是那之前的好幾年。');
    await dossier('閱卷室｜殺人案（被告 羅先生，化名）', DOCS_C, G.C, 8);
    const o = G.C.opened;
    if (!o.eva || !o.evb) await inn('兩份鑑定，你沒有都看完。這件案子的核心，就在它們的差別裡。');
    else await inn('一份說「完全喪失」，一份說「明顯降低」。兩位都是專家。');
    save();
  } },
  { n: '第三幕　那一天', async f() {
    Stage.bg('station');
    await nar('你闔上卷宗，試著把他的那一天，從頭走一遍。');
    await dayPanel(G.C);
    const v = Object.values(G.C.tl), s = v.reduce((a, b) => a + b, 0);
    if (G.C.swayed) await inn('讀完另一方的說法，你改了答案。同一件事，真的可以有兩種讀法。');
    await inn(s > 2 ? '他一整天都在求救。沒有人聽得懂他在怕什麼。' : s < -2 ? '他知道要找誰、要去哪裡。他不是什麼都不知道。' : '有些事清楚，有些事不清楚。人的心，不會只有開和關兩種狀態。');
    save();
  } },
  { n: '第四幕　第一夜', async f() {
    Stage.bg('night');
    await nar('晚上十點，安養院打電話來。');
    await nar('「令堂說看護偷了她的錢，晚餐都不肯吃。我們找過了，錢在她枕頭底下。」');
    const a = await pick('母親接過電話：「有人要害我，你怎麼都不信？」你——', [
      { t: '「媽，錢在枕頭底下，沒有人偷。」', fx: { law: 1 }, k: 'fact' },
      { t: '「好，我知道了，我會幫你查。」', fx: { emp: 1 }, k: 'soothe' },
      { t: '……不知道該說什麼。', fx: { tired: 1 }, k: 'none' }]);
    logS('n1a', a.t);
    await inn('她不是在說謊。在她的世界裡，錢真的被偷了。');
    const b = await pick('你想起卷宗裡那兩次報案。', [
      { t: '相信一件不存在的事，和說謊，是兩回事。', k: 'emp', fx: { emp: 1, law: 1 } },
      { t: '可是母親不會拿刀。生病的人，大多數都不會。', k: 'bal', fx: { law: 1 } },
      { t: '不能把母親帶進這件案子。', k: 'off', fx: { law: 1, tired: 1 } }], true);
    logS('n1b', b.t);
    await nar('（多數精神疾病患者並沒有暴力行為。這件案子的被告，不代表所有生病的人。）');
  } },
  { n: '第五幕　審理庭', async f() {
    Stage.bg('court');
    await nar('審判期日。旁聽席第一排，坐著一位穿深色外套的女士。她抱著一張裝框的照片。');
    Stage.show('L', 'pros'); Stage.show('R', 'def'); Stage.show('C', 'defC', 'n');
    await sp('L', 'pros', 'a', '被告當天買刀、藏刀、上車、行兇，一步一步都有目的。筆錄對答清楚。他知道自己在做什麼。');
    await sp('R', 'def', 's', '他所說的每一個「敵人」都不存在。他不是在選擇犯罪，他是在逃命。');
    await sp('C', 'defC', 'a', '法官，你們也是一起的嗎？這個整人遊戲，還要玩多久？');
    await inn('法庭安靜了幾秒。沒有人知道該怎麼回答。');
    await nar('（以上陳述為改編。）');
    const C = G.C; G.ap = 5; C.asked = [];
    const Q = [
      { id: 'a1', t: '問甲鑑定人：「為什麼是完全喪失？」', c: 'c_evA', a: [['C', 'docA', 'n', '他殺人的理由，就是他的妄想。把妄想拿掉，這件事不會發生。'], ['C', 'docA', 'a', '一個人若活在另一個現實裡，你不能用我們的現實，問他對錯。']] },
      { id: 'a2', t: '問甲鑑定人：「他自己停藥，沒有責任嗎？」', c: 'c_insight', fx: { emp: 1 }, a: [['C', 'docA', 's', '不覺得自己有病，本來就是這個病的症狀。'], ['C', 'docA', 'n', '責怪他停藥，就像責怪骨折的人不肯走路。']] },
      { id: 'b1', t: '問乙鑑定人：「為什麼不是完全喪失？」', c: 'c_know', fx: { law: 1 }, a: [['C', 'docB', 'n', '妄想影響了他，但沒有占據全部。他認得眼前的人是警察，也聽得懂對方要他下車。'], ['C', 'docB', 'n', '他的辨識能力像調暗的燈，不是關掉的燈。']] },
      { id: 'b2', t: '問乙鑑定人：「檢方說他有反社會人格？」', c: 'c_anti', a: [['C', 'docB', 'a', '沒有依據。他過去的工作與生活史，不符合反社會人格的診斷。'], ['C', 'docB', 'n', '他需要的是穩定服藥。有藥，症狀可以控制。']] },
      { id: 'p1', t: '問檢察官：「你質疑甲鑑定哪一點？」', c: 'c_time', a: [['L', 'pros', 'a', '會談是事後做的。憑事後的會談，就能斷定他案發那一刻「完全」不知道嗎？']] },
      { id: 'd1', t: '問辯護人：「被告能工作、能對答，怎麼解釋？」', c: 'c_iq', a: [['R', 'def', 'n', '被告智商76。有妄想的人，在妄想以外的事情上，可以很正常。'], ['R', 'def', 's', '他的邏輯沒有壞，壞的是他相信的前提。']] },
      { id: 'c1', t: '問被告：「那個警察，你認識他嗎？」', c: 'c_rep2', fx: { emp: 1 }, a: [['C', 'defC', 's', '……不認識。我早上有去找警察，他們叫我回家。'], ['C', 'defC', 'n', '他們說沒事。可是明明就有事。']] }
    ];
    while (G.ap > 0) {
      const r = await UI.choice(`【自由訊問】剩餘行動 ${G.ap} 次。你要問誰、問什麼？（台詞為改編）`, Q.filter(q => !C.asked.includes(q.id)).map(q => ({ t: q.t, q })));
      const q = r.q; C.asked.push(q.id); G.ap--; UI.st(q.fx);
      for (const [s, id, ex, t] of q.a) await sp(s, id, ex, t);
      if (q.c && !C.marks.includes(q.c)) { C.marks.push(q.c); UI.toast('獲得證據卡：' + CARDS[q.c].t); }
      save();
    }
    await nar('最後，被害人的母親請求陳述意見。');
    Stage.show('C', 'mom', 'n');
    await sp('C', 'mom', 'n', '法官，我兒子那天，只是去上班。');
    await sp('C', 'mom', 's', '大家都在講被告病得多重。我也想知道……有沒有人，要講一講我兒子。');
    if (!C.marks.includes('c_mom')) C.marks.push('c_mom');
    const w = await pick('你——', [
      { t: '「請您說。本院在聽。」', k: 1, fx: { emp: 2 } },
      { t: '「本院了解您的心情。請就本案陳述意見。」', k: 0, fx: { law: 1 } },
      { t: '（低頭，把她的話一字一字記下來。）', k: 2, fx: { emp: 1, law: 1 } }]);
    logS('mom', '面對被害人母親：' + w.t);
    if (w.k === 1) await sp('C', 'mom', 's', '他很怕吵醒我們，每次夜班回來，都在門口先把鞋子脫掉。……就這樣。謝謝法官。');
    else await sp('C', 'mom', 's', '……謝謝法官。');
    await nar('（以上陳述為改編，並非真實家屬的發言。）');
    await UI.say('審判長（王法官）', '被告，最後還有什麼話要說？', { who: null });
    Stage.show('C', 'defC', 'n');
    await sp('C', 'defC', 's', '……我想回家。');
    await nar('辯論終結。定期宣判。');
    save();
  } },
  { n: '第六幕　第二夜', async f() {
    Stage.bg('night');
    await nar('宣判前，網路上只剩下一句話，被轉了上萬次：「裝瘋就能無罪？」');
    const a = await pick('要點開來看嗎？', [{ t: '點開來看。', k: 1, fx: { pub: 2, tired: 1 } }, { t: '不看。', k: 0, fx: { law: 1 } }]);
    logS('n2', '判決前的留言：' + a.t);
    if (a.k) await inn('「如果死的是法官的小孩呢？」——這一則，你看了很久。');
    await inn('換個方式問自己吧。');
    const h = await pick('假設那天他拔刀，只劃破了座椅，沒有任何人受傷。其他一切相同。你會認為他當時的能力是——', [
      { t: '他清楚自己在做什麼。', v: 0 }, { t: '受了影響，但沒有完全喪失。', v: 1 }, { t: '他完全分不清現實。', v: 2 }], true);
    G.C.hyp = h.v;
    await inn('記住這個答案。有沒有人死，會改變刑度，但不該改變「他當時清不清楚」。');
    save();
  } },
  { n: '第七幕　心證', async f() {
    Stage.bg('night');
    await nar('你把證據卡一張一張攤在桌上。');
    const v = await scalePanel(G.C.marks, G.C, '本案最大的爭點：行為的那一刻，被告還能不能分辨自己在做違法的事、能不能控制自己？逐張決定每張卡的方向與份量。沒有標準答案。', {
      law: '刑法第19條：不能辨識其行為違法，或欠缺控制能力者，不罰（第1項）；上述能力顯著減低者，得減輕其刑（第2項）。',
      l: '能力受損', r: '能力仍在', L: '偏向能力受損', R: '偏向能力仍在', a: '受損', b: '仍在',
      btn: [{ t: '有完全責任能力（一般刑責）', v: 0 }, { t: '能力顯著減低（得減輕其刑）', v: 1 }, { t: '不能辨識或欠缺控制能力（不罰）', v: 2 }]
    });
    G.C.lv = G.C.want = v;
    await inn(['你認為他要負完全的責任。', '你認為他病了，但沒有完全失去選擇。', '你認為那一刻，他並不在我們的現實裡。這代表——無罪。'][v]);
    save();
  } },
  { n: '第八幕　合議庭', async f() {
    Stage.bg('chambers');
    const C = G.C, W = { marks: C.marks, concede: '「你說得對，這一點我沒有把握。」' };
    await nar('評議室。三位法官，一張桌子。判決由多數決定。');
    G.zhou = 0;
    Stage.show('R', 'chen');
    if (C.lv === 2) {
      await argue('zhou', '他買刀、藏刀、上車，還聽得懂警察要他下車。這叫「完全」不能辨識？', ['c_evA', 'c_hist', 'c_iq'], ['c_ins', 'c_rep1', 'c_rep2', 'c_help'], null, W);
      await argue('zhou', '而且是他自己不吃藥的。自己停藥、病發、殺人，可以不負責任嗎？', ['c_insight'], ['c_hist', 'c_evA', 'c_anti'], null, W);
    } else if (C.lv === 1) {
      await argue('chen', '甲鑑定說得很清楚：完全喪失。我們不是醫生，憑什麼不採？', ['c_know', 'c_evB'], ['c_work', 'c_time', 'c_knife'], [{ t: '「鑑定是證據，不是判決。最後要由法官綜合判斷。」', c: '_g' }], W);
      await argue('zhou', '那你打算減輕到什麼程度？死的是執勤中的員警。外面的人，不會管什麼是「顯著減低」。', ['c_evB', 'c_hist', 'c_evA'], ['c_anti', 'c_insight', 'c_rep2'], [{ t: '「判決要對得起證據，不是對得起掌聲。」', c: '_g' }], W);
    } else {
      await argue('chen', '兩份鑑定都說他的能力受損，只差在程度。你要兩份都不採？', ['c_time', 'c_know'], ['c_work', 'c_knife'], null, W);
      await argue('zhou', '不採鑑定，要有很扎實的理由。你的理由是什麼？', ['c_know', 'c_time'], ['c_work', 'c_knife', 'c_stab'], null, W);
    }
    await sp('R', 'chen', 's', '不管怎麼判，那位媽媽都不會覺得公平吧。');
    const c = await pick('你回答——', [
      { t: '「判決沒有辦法把人還給她。」', fx: { emp: 1 } },
      { t: '「所以理由更要寫到讓她看得懂。」', fx: { emp: 1, law: 1 } },
      { t: '「公平不是由我們的感覺決定的。」', fx: { law: 1 } }]);
    logS('chen', c.t);
    if (C.lv === 1 || G.zhou >= 3) {
      await nar(`表決：你的看法以 ${G.zhou >= 3 ? '3 比 0' : '2 比 1'} 成為合議結論。`);
    } else if (C.lv === 2) {
      await nar('表決：咪法官支持你，棒法官反對。你的看法以 2 比 1 成為合議結論。');
      await sp('L', 'zhou', 'a', '我保留我的意見。但結論，就照多數。');
    } else {
      await nar('表決：兩位陪席都不同意。你的看法，以 1 比 2 落敗。');
      await sp('L', 'zhou', 'n', '合議結論：能力顯著減低。王法官，這次你是少數。');
      C.lv = 1; C.dissent = true;
      await inn('評議採多數決。你要在一份自己不同意的判決上，簽下名字。');
    }
    save();
  } },
  { n: '第九幕　刑，與治療', async f() {
    Stage.bg('chambers'); Stage.clear();
    const C = G.C;
    await triPanel(TRI2); Stage.clear();
    if (C.lv === 2) {
      await nar('不能辨識，不罰。主文只有兩個字：無罪。');
      await inn('兩個字。外面的人，只會看到這兩個字。');
      C.sent = null;
    } else {
      await nar('刑度。死的是一個執勤中的年輕人；拿刀的，是一個生病的人。');
      C.sent = await sentencing({
        crime: '罪名：刑法第271條第1項　殺人罪', base: '法定刑：死刑、無期徒刑或10年以上有期徒刑（有期徒刑上限15年）。減輕時，有期徒刑上下限各減至二分之一；無期徒刑減為15～20年。',
        term: [120, 180], noDeath: C.lv === 1,
        red: [{ id: '19', label: '§19Ⅱ 辨識或控制能力顯著減低　得減輕其刑', ok: C.lv === 1, on: C.lv === 1, note: C.lv === 1 ? '「得」減輕：可以減，也可以不減，但要說明理由。' : '你認定被告有完全責任能力，不適用。' }],
        conf: '扣案刀械沒收', note: (C.lv === 1 ? '※ 憲法法庭113年憲判字第8號：行為時能力顯著減低者，不得科處死刑（此判決在本案定讞之後才作成）。' : '') + (C.lv === 1 ? '※ 選有期徒刑再減輕，上限是7年6月；選無期徒刑再減輕，則是15～20年。' : '') + '※ 刑度範圍為遊戲簡化。'
      });
      UI.sfx('thud');
      await inn(`${fmt(C.sent)}。他出來的時候，還會記得要吃藥嗎？`);
    }
    if (C.lv > 0) {
      C.cust = await custodyPanel(C.lv);
      await inn(C.cust === 5 ? '五年，已經是當時法律的上限。五年之後呢？' : C.cust ? `${C.cust}年之後呢？法律沒有告訴你。` : '你沒有宣告監護。治療，就只能靠他自己了。');
    } else { C.cust = 0; await inn('完全責任能力，就沒有監護處分的空間。監獄，不是醫院。'); }
    if (C.lv === 2) {
      await sp('L', 'zhou', 'n', '還有一件事。無罪判決還沒確定，監護就不能執行。這段時間，他人在哪裡？');
      const b = await pick('你決定——', [
        { t: '命具保（交保）：繳不出保證金，就可能繼續羈押。', k: 'bail', fx: { law: 1 } },
        { t: '無罪就該放人，不附條件。', k: 'free', fx: { emp: 1 } },
        { t: '「不能先把他送進醫院嗎？」', k: 'hosp', fx: { emp: 1, law: 1 } }]);
      C.bail = b.k; logS('bail', '判決確定前的處置：' + b.t);
      if (b.k === 'hosp') { await sp('L', 'zhou', 's', '現行法沒有這個制度。……我也希望有。'); await inn('法律有一個洞。那個洞，剛好就在他和下一個受害者之間。最後，只能先命他具保。'); }
      if (b.k === 'free') await inn('他沒有病識感，外面也沒有人接他。今晚，他會搭上哪一班車？');
    }
    save();
  } },
  { n: '第十幕　判決', async f() {
    const C = G.C;
    const RS = [
      { t: '被害人依法執行職務，正值青年，突遭刺擊而喪失生命，所生損害無可回復。', l: -1 },
      { t: '被告長年罹患思覺失調症，行為時受妄想影響，其辨識與控制能力與常人有別。', l: 1 },
      { t: '被告當日多次報案、求助，足見其確信自己遭人謀害，並非蓄意挑戰公權力。', l: 1 },
      { t: '被告事先購刀並藏放身上，且能理解員警之要求，難認全無辨識能力。', l: -1 },
      { t: '鑑定意見為重要證據，惟責任能力之有無，仍應由法院綜合全部卷證判斷。', l: 0 },
      { t: '被告欠缺病識感、中斷治療，若未持續就醫，有再犯之虞。', l: 0 }];
    const AP = [{ k: 'none', t: '不加附言' }, { k: 'policy', t: '附言：呼籲健全司法精神醫療與社區照護' }, { k: 'police', t: '附言：呼籲改善第一線員警的執勤安全' }];
    const r = await reasonsPanel(RS, AP, 'none');
    G.reasons = r.rs; G.appx = r.ap;
    const s = C.sent, cust = custT(C);
    const main = C.lv === 2 ? `羅○○無罪。${cust ? cust + '。' : ''}` : `羅○○犯殺人罪，處${fmt(s)}。${cust ? '於刑之執行完畢或赦免後，' + cust + '。' : ''}${s.conf ? '扣案之刀械沒收。' : ''}`;
    await judgPanel('臺灣嘉義地方法院刑事判決', '羅○○（化名）', main, [...r.rs.map(i => RS[i].t),
      ...(r.ap === 'policy' ? ['本院亦盼相關機關健全司法精神醫療與社區照護，使病者得治、眾人得安。'] : r.ap === 'police' ? ['本院亦盼主管機關正視第一線員警執勤之風險，補足人力與裝備。'] : [])], '臺灣嘉義<br>地方法院', '理　由（節錄）');
    Stage.bg('court');
    Stage.show('L', 'mom', 's'); Stage.show('R', 'def'); Stage.show('C', 'defC', 'n');
    await nar('宣判庭。全場起立。');
    Stage.zoom('C');
    await UI.say('審判長（王法官）', `主文：${main.replace('羅○○', '被告').replace('扣案之刀械沒收。', '')}`, { who: null });
    Stage.flash(); UI.sfx('thud'); Stage.zoom(null);
    if (C.lv === 2) { Stage.shake(); await sp('L', 'mom', 'a', '無罪？……那我兒子，是怎麼死的？'); }
    else await sp('L', 'mom', 's', '……');
    const w = await pick('宣判後，你要對她說一句話嗎？', [
      { t: '「不罰，或減刑，都不代表您的兒子不重要。」', fx: { emp: 2 } },
      { t: '「判決理由很長。請您一定要看完。」', fx: { law: 1, emp: 1 } },
      { t: '（什麼都不說。法官只說判決。）', fx: { law: 1 } }]);
    logS('words', '宣判後：' + w.t);
    await sp('C', 'defC', 'n', '……結束了嗎？可以下車了嗎？');
    await nar('退庭。');
    save();
  } },
  { n: '揭曉　真實的判決', async f() {
    Stage.bg('station'); Stage.clear();
    await revealC();
  } },
  { n: '終章　一致性檢測', async f() {
    Stage.bg('night');
    await inn('同一個法官，前後的標準一樣嗎？');
    await revealC2();
  } }
];

function revealC() {
  const C = G.C, m = resM(C), notes = [], L = C.lean || 0;
  if (C.want === 2 && L < -1) notes.push('你的天平偏向「能力仍在」，結論卻是不能辨識——理由和結論之間有落差，檢察官一定會上訴。');
  else if (C.want === 0 && L > 1) notes.push('你的天平偏向「能力受損」，結論卻是完全責任能力——是證據說服了你，還是被害人的身分？');
  else notes.push('你的天平和結論沒有明顯矛盾。這是說理的基本功。');
  if (!C.opened.eva || !C.opened.evb) notes.push('兩份鑑定你沒有全部讀完。取捨鑑定卻沒有交代理由，是判決被撤銷的常見原因。');
  if (C.dissent) notes.push('你在評議中是少數。評議簿會留下你的不同意見，但判決書只會有多數的結論。');
  if (C.lv === 1 && !C.sent.red.includes('19')) notes.push('你認定能力顯著減低，卻沒有減輕。§19第2項是「得」減輕，你有裁量權，但必須寫明為什麼不減。');
  if (C.lv === 0) notes.push('兩份鑑定都認為他的能力受損，只是程度不同。兩份都不採，需要很強的理由。真實的一審與二審，都沒有走這條路。');
  if (C.lv > 0 && !C.cust) notes.push('你沒有宣告監護。二審認為：若未經相當治療，被告有極高可能再度失控。');
  if (G.appx === 'none' && C.lv === 2) notes.push('你沒有在判決裡提到制度的缺口。社會看到「無罪」，不一定看得到後面的監護與治療。');
  const head = C.lv === 2 ? '刺死員警判無罪　網怒「恐龍法官」' : m >= 999 ? '殺警男判重刑　民眾：終於有正義' : m >= 180 ? `殺警男判${fmtM(m)}　刑期長短掀論戰` : `殺警僅判${fmtM(m)}　網友炸鍋`;
  const risk = (C.want === 2 && L < -1) || C.lv === 0 || !C.opened.eva || !C.opened.evb ? '較高' : C.lv === 2 ? '中等' : '較低';
  return UI.panel(`<div class="wrap"><p class="kick">揭曉</p><h2>真實的判決：一審無罪，二審17年</h2>
    ${bars([{ t: '直覺（第一則）', m: G.gut.C, v: fmtM(G.gut.C), c: 'g' }, { t: '直覺（知道病史）', m: G.gut.C2, v: fmtM(G.gut.C2), c: 'g' }, { t: '你的判決', m, v: resT(C), c: 'y' }, { t: '真實一審', m: 0, v: '無罪＋監護5年', c: 'r' }, { t: '真實二審（定讞）', m: 204, v: '17年＋監護5年', c: 'r' }])}
    <p class="gap">同一個人、同一天、同一把刀。兩個法院，一個看到「完全喪失」，一個看到「顯著減低」。</p>
    <div class="real"><h3>真實案件經過（三個審級均依判決書）</h3><ul>
      <li>2019年7月3日，自強號列車上發生補票糾紛，到場的年輕鐵路警察遭刺，送醫不治。</li>
      <li><b>一審</b>（嘉義地方法院，2020年4月30日）：法院同樣認定他對殺人有間接故意，但採精神鑑定意見：他以為列車長與員警是同夥、下車就會死，已不能辨識行為違法，<b>判決無罪</b>，監護5年，兇刀沒收。他的控制能力，法院認為只是減損、沒有完全喪失；但辨識與控制，欠缺其中一項就不罰。</li>
      <li>檢察官提出多項質疑，一審逐一回應，並認為不必再送其他醫院鑑定。二審卻另送鑑定，結論就此改變。</li>
      <li>宣判同日，法院裁定50萬元交保，繳納前繼續羈押。檢方抗告後發回，改為100萬元（後段依新聞報導）。</li>
      <li><b>二審</b>（臺南高分院，2021年2月24日）：另囑託醫院鑑定，認定能力顯著減低、未達完全喪失；他不確定會刺死人，但發生了也不在乎（間接故意）。撤銷改判殺人罪<b>有期徒刑17年</b>，刑後監護5年。一審的鑑定醫師公開表示不同意見：沒有病識感而停藥，本身就是症狀。</li>
      <li><b>三審</b>（最高法院，2021年6月23日）：檢辯雙方都上訴，都被駁回，全案定讞。檢方說他故意停藥，等於自己造成發病；法院認為，他停藥是因為沒有病識感，不是故意，也不是過失。辯方說他完全喪失能力；法院認為，鑑定只是判斷的資料，最後要由法院綜合全部證據決定。</li>
      <li>為什麼是17年？有期徒刑減輕後，上限只有7年6月；無期徒刑減輕後，才會落在15～20年。由此推論，法院應是先選擇無期徒刑再減輕（二、三審判決都沒有明說，這是本作的推論）。</li>
      <li>一審判決後不久，員警的父親因病過世，沒有等到定讞。母親說，她「勉強接受」。</li></ul></div>
    <div class="real"><h3>判決之後，法律改了什麼？</h3><ul>
      <li>2022年修法後，監護期間屆滿前可以聲請法院<b>延長</b>：第一次3年以下，之後每次1年以下，並且每年評估。</li>
      <li>同時新增<b>暫行安置</b>：判決確定前，就可以先把有危險的被告送進醫院等處所。${C.bail === 'hosp' ? '——你在第九幕問的那個問題，後來成了法律。' : '補上了「無罪但還沒確定」這段空窗。'}</li></ul></div>
    <div class="ana"><h3>你的判決分析</h3><ul>${notes.map(x => `<li>${x}</li>`).join('')}</ul>
      <p><b>模擬・上級審撤銷風險：</b>${risk}</p><p><b>模擬・隔天新聞標題：</b>「${head}」</p></div>
    <div class="ana"><h3>這些，不會寫進判決書</h3><ul>${G.log.map(x => `<li>${x.t}</li>`).join('')}</ul></div>
    <div class="bar"><span></span><button class="pri" id="go">繼續：一致性檢測</button></div></div>`, (p, done) => p.querySelector('#go').onclick = () => done());
}

function revealC2() {
  const C = G.C, T = Object.values(C.tl), d = T.filter(x => x > 0).length, r = T.filter(x => x < 0).length, P = persona();
  const S = ['清楚', '顯著減低', '完全喪失'], row = (ok, h, t) => `<li class="ck ${ok ? 'ok' : 'ng'}"><b>${typeof ok === 'string' ? ok : ok ? '一致' : '有落差'}　${h}</b><span>${t}</span></li>`;
  const out = [];
  out.push(row(C.hyp === C.want, '結果測試', C.hyp === C.want
    ? `沒有人受傷時，你認為他「${S[C.hyp]}」；有人死亡時，你的判斷一樣。結果的嚴重，沒有改變你對能力的認定。`
    : `沒有人受傷時，你認為他「${S[C.hyp]}」；有人死亡時，變成「${S[C.want]}」。他當時的腦袋並沒有不同——這叫「結果偏誤」。`));
  const tl = d >= 5 ? 2 : r >= 5 ? 0 : 1;
  out.push(row(tl === C.want, '時間軸測試', `那一天的七件事，你判斷 ${d} 件受妄想支配、${r} 件仍有現實感，最後的結論是「${S[C.want]}」。${tl === C.want ? '前後吻合。' : '兩者不完全吻合——也許有某一件事，在你心裡特別重。判決書要把它寫出來。'}`));
  const g = G.gut.C2, mm = resM(C);
  out.push(row(true, '身分測試', `滑手機時，你直覺判「${fmtM(g)}」；穿上法袍後，你判「${resT(C)}」。${C.dissent ? '不過，這是合議的多數結論，不完全是你的意思。' : g > mm ? '你判得比直覺輕。改變你的，是證據。' : g < mm ? '你判得比直覺重。想想是哪一份證據讓你改變。' : '前後相同。是證據支持了直覺，還是直覺挑選了證據？'}`));
  const rec = rec1();
  if (rec) out.push(row('想一想', '跨案測試', `第一案，你對八旬母親${rec.a ? '適用' : '不適用'}情狀顯可憫恕，判${rec.m}；這一案，你判「${resT(C)}」。${rec.a && C.want === 0 ? '你體諒照顧者的絕境，卻不採信病人的妄想。兩種苦，你給了不同的重量，理由是什麼？' : !rec.a && C.want === 2 ? '你對清醒的人嚴格，對失去辨識能力的人不罰。這正是責任能力制度的邏輯。' : '兩案的法條不同，但問題相同：一個人的處境，可以減輕他多少責任？'}`));
  return UI.panel(`<div class="wrap"><p class="kick">終章</p><h2>病，可以解釋一個人做了什麼。它能不能免除責任，要由你決定。</h2>
    <div class="ana"><h3>一致性檢測</h3><ul class="cks">${out.join('')}</ul>${rec ? '' : '<p class="note">完成第一案後再玩一次，會多一項「跨案測試」。</p>'}</div>
    <div class="ana pers"><div>${radar()}</div><div><h3>你是：${P[0]}</h3><p>${P[1]}</p>
      <p class="note">民眾問：「他殺了人，為什麼沒事？」法官問：「那一刻，他還是他自己嗎？」兩個問題都是真的。被害人家屬要同時面對這兩個問題，而且沒有人能替他們回答。</p></div></div>
    <div class="ana"><h3>關於思覺失調症</h3><p>這是一種可以治療的疾病，多數患者沒有暴力行為。規律就醫、服藥與家人支持，能讓許多人穩定生活。</p></div>
    <div class="ana"><h3>資料來源</h3><ul class="src">
      <li><a href="https://judgment.judicial.gov.tw/FJUD/data.aspx?ty=JD&id=CYDM%2C108%2C%E9%87%8D%E8%A8%B4%2C6%2C20200430%2C4" target="_blank" rel="noopener">司法院裁判書系統：一審判決</a></li>
      <li><a href="https://judgment.judicial.gov.tw/FJUD/data.aspx?ty=JD&id=TNHM%2C109%2C%E4%B8%8A%E9%87%8D%E8%A8%B4%2C537%2C20210224%2C5" target="_blank" rel="noopener">司法院裁判書系統：二審判決（臺南高分院109年度上重訴字第537號）</a></li>
      <li><a href="https://judgment.judicial.gov.tw/FJUD/data.aspx?ty=JD&id=TPSM%2C110%2C%E5%8F%B0%E4%B8%8A%2C3052%2C20210623%2C1" target="_blank" rel="noopener">司法院裁判書系統：三審判決（最高法院110年度台上字第3052號）</a></li>
      <li><a href="https://www.judicial.gov.tw/tw/cp-1887-1167432-36127-1.html" target="_blank" rel="noopener">司法院：113年憲判字第8號</a></li>
      <li><a href="https://www.cna.com.tw/news/firstnews/202106230207.aspx" target="_blank" rel="noopener">中央社：最高法院駁回上訴定讞</a></li>
      <li><a href="https://news.pts.org.tw/article/476761" target="_blank" rel="noopener">公視新聞網：一審判決無罪</a></li>
      <li><a href="https://news.pts.org.tw/article/514425" target="_blank" rel="noopener">公視新聞網：二審改判17年</a></li>
      <li><a href="https://www.mirrormedia.mg/story/whatelse-but-incarceration-nation" target="_blank" rel="noopener">鏡週刊：案發當天行蹤與病史</a></li>
      <li><a href="https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno=87" target="_blank" rel="noopener">全國法規資料庫：刑法第87條</a></li></ul>
      <p class="note">人名皆為化名；法庭對話、鑑定人證詞、家屬陳述、筆錄與留言均為改編，不是真實當事人的發言。兩份鑑定原本出現在不同審級，本作合併呈現。三個審級均依判決書全文整理；交保金額的後續變動與家屬近況，依新聞報導。當天的時刻取自判決書，另有簡化。本作不構成法律意見。</p>
      <p class="note">需要有人聽你說：安心專線 1925（24小時）｜生命線 1995｜犯罪被害人保護協會 0800-005-850</p></div>
    <div class="bar"><span></span><button class="pri" id="go">回到標題</button></div></div>`, (p, done) => p.querySelector('#go').onclick = () => done());
}
