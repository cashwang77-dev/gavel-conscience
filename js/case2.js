// 第二案：最後一班車（鐵路員警殉職案改編）——責任能力 §19、監護處分 §87
// 只放定義，共用函式（sp / nar / inn / pick / dossier …）由 story.js 提供；本檔要比 story.js 先載入。
const C0 = () => ({ opened: {}, marks: [], scale: {}, tl: {}, asked: [], hyp: null, lv: null, want: null, dissent: false, cust: null, bail: null, sent: null });
const LV = ['有完全責任能力', '辨識或控制能力「顯著減低」', '「不能辨識」或欠缺控制能力'];

const NAME2 = { defC: '被告　羅先生', mom: '被害人的母親', docA: '第一位醫生', docB: '第二位醫生' };

const CARDS2 = {
  c_knife: { t: '案發當天買了兩把刀：一把放口袋，一把綁在腳踝', lean: -1 },
  c_rep1: { t: '早上七點到派出所報案，說有人要害他', lean: 1 },
  c_ins: { t: '把保險解約：怕有人害死他領保險金', lean: 1 },
  c_help: { t: '又去市政府、議員服務處求助', lean: 1 },
  c_rep2: { t: '傍晚第二次報案；警察安撫後請他離開', lean: 1 },
  c_train: { t: '搭車北上，想找媒體「揭穿這一切」', lean: 0 },
  c_stab: { t: '警察請他下車，他拔刀攻擊，警察殉職', lean: -1 },
  c_hist: { t: '看病看了六年：一直覺得被下毒、被跟蹤', lean: 1 },
  c_meds: { t: '案發前兩年，不再回診，也停了藥', lean: 0 },
  c_work: { t: '以前能正常工作；事後問話，對答有條理', lean: -1 },
  c_evA: { t: '第一位醫生：那一刻，他完全分不清對錯', lean: 1 },
  c_evB: { t: '第二位醫生：明顯受影響，但沒有完全分不清', lean: 0 },
  c_anti: { t: '第二位醫生：他不是天生的壞人，有吃藥就能控制', lean: 1 },
  c_insight: { t: '第一位醫生：不覺得自己有病而停藥，本來就是症狀', lean: 1 },
  c_know: { t: '第二位醫生：他認得那是警察，也聽得懂要他下車', lean: -1 },
  c_iq: { t: '辯護人：妄想以外的事，他可以很正常', lean: 1 },
  c_time: { t: '檢察官：事後聊一聊，就能知道那一刻嗎？', lean: -1 },
  c_mom: { t: '被害人母親：「他那天，只是去上班。」', lean: -1 }
};
const THINK2 = {
  c_knife: '買刀，還藏在身上。是要殺人，還是怕被殺？', c_rep1: '他那天第一個找的人，是警察。', c_rep2: '同一天，兩次報案。', c_help: '他一直在求助。只是求的，是不存在的事。',
  c_meds: '停藥。是他的選擇，還是病的選擇？', c_evA: '完全分不清。照這個結論，是無罪。', c_evB: '「沒有完全分不清。」差幾個字，差十七年。', c_work: '能工作、能對答，就代表沒病嗎？'
};

const DOCS_C = [
  { id: 'ind', t: '起訴書（摘要）', l: [['p', '七月的晚上，被告坐上北上的自強號，沒有買票。列車長請他補票，他不肯，只好請他下一站下車。'], ['m', 'c_stab', '警察上車，勸他下車。他突然拔刀。警察送醫後不治。'], ['m', 'c_knife', '刀是當天買的，一共兩把。一把放在口袋，一把綁在腳踝。']] },
  { id: 'day', t: '案發當天行蹤', l: [['m', 'c_rep1', '早上七點，到派出所報案，說有人要害他。'], ['m', 'c_help', '上午，到市政府服務台求助，待到中午。下午，又去議員服務處。'], ['m', 'c_ins', '中午，把保險解約，說有人要害死他領保險金。'], ['m', 'c_rep2', '傍晚，第二次走進派出所。警察安撫幾句，他走了。'], ['m', 'c_train', '晚上七點半，沒買票就上了北上的火車。他說，要去找媒體揭穿這一切。']] },
  { id: 'med', t: '病歷與生活', l: [['m', 'c_hist', '思覺失調症，看了六年醫生。他怕被毒死，覺得有人跟蹤他，生活是一場「整人遊戲」。'], ['m', 'c_meds', '案發前兩年，他不再回診，藥也停了。'], ['m', 'c_work', '他以前能正常工作。事後警察問話，他對答有條理。']] },
  { id: 'eva', t: '第一位醫生', l: [['p', '法院請精神科醫生見他一面，再寫一份報告。'], ['m', 'c_evA', '結論：他當時正在發病。會動手，就是因為妄想。那一刻，他已經完全分不清對錯。']] },
  { id: 'evb', t: '第二位醫生', l: [['p', '另一家醫院，重新看了一次。'], ['m', 'c_evB', '結論：他明顯受到影響，但沒有到完全分不清。'], ['m', 'c_anti', '他不是天生的壞人。只要持續吃藥，病情控制得住。']] }
];

const NEWS_C = [
  { k: 'C', h: '列車補票糾紛　到場員警執勤中殉職', s: '自強號列車上發生補票糾紛，員警到場勸導時遭男子攻擊，送醫後不治。', c: ['他只是去上班啊……', '車上的人一定也嚇壞了', '當天就帶著刀，不是預謀是什麼？', '警察的命不是命嗎'] },
  { k: 'C2', h: '列車員警殉職案　被告有思覺失調症病史，法院送鑑定', s: '辯護人主張被告案發時處於妄想之中。刑法規定：行為時不能辨識自己行為違法的人，不罰。', c: ['又來了，說有病就能無罪？', '他之前有在看醫生嗎？藥有沒有吃？', '我弟也有這個病，他從來沒傷害過人', '兩個醫生說的不一樣，要信誰？'] }
];

// ── 面板：那一天（同一件事，兩個人兩種說法；一次一件，選你比較信的那一個）──
const DAY = [
  { id: 'd1', h: '早上七點', t: '他走進派出所：「有人要害我。」', p: '有危險，知道要找警察。他很清楚。', d: '他說的那些人，根本不存在。' },
  { id: 'd2', h: '中午', t: '他去市政府求助，又去把保險解約。', p: '解約手續，他一個人辦完了。', d: '他解約，是怕有人殺他領保險金。' },
  { id: 'd3', h: '下午三點半', t: '他買了兩把刀。一把放口袋，一把綁在腳踝。', p: '先買刀，還藏起來。這叫準備。', d: '他以為自己會被殺。刀，是拿來保命的。' },
  { id: 'd5', h: '傍晚五點', t: '他又去了一次派出所。警察安撫幾句，他走了。', p: '他手上已經有刀，卻一個字也沒說。', d: '這是他那天最後一次求救。' },
  { id: 'd7', h: '晚上八點四十五分', t: '火車靠站。警察請他下車。他拔刀。', p: '他不想下車，就攻擊警察。', d: '他以為他們是一夥的，下車就會死。' }
];
const dayPanel = store => { store.tl = {}; return pairPanel('那一天', DAY, store.tl, '你比較相信誰？', '檢察官', -1, '辯護人', '兩個都說得通'); };
// 一次一件，兩種說法選一種（二、三、五案共用）
function pairPanel(h, items, out, q, a, va, b, mid) {
  return UI.panel(`<div class="wrap scw dayw"><h2>${h}</h2><div id="put"></div></div>`, (p, done) => {
    let n = 0; const put = p.querySelector('#put');
    const show = () => {
      const e = items[n];
      put.innerHTML = `<div class="d1">${e.h ? `<p class="kick">${e.h}</p>` : ''}<p class="big3">${e.t}</p><p class="q">${q}</p>
        <button class="opt" data-v="${va}"><small>${a}</small>${e.p}</button><button class="opt" data-v="${-va}"><small>${b}</small>${e.d}</button><button class="lk" data-v="0">${mid}</button>
        <p class="note">${n + 1}／${items.length}</p></div>`;
      put.querySelectorAll('[data-v]').forEach(x => x.onclick = () => {
        out[e.id] = +x.dataset.v; UI.sfx('mark'); save();
        if (++n < items.length) show(); else done();
      });
    };
    show();
  });
}

// ── 面板：監護處分 ──
function custodyPanel(lv) {
  return UI.panel(`<div class="wrap"><h2>他需要治療嗎？</h2>
    <p class="lead">${lv === 2 ? '無罪，不等於讓他直接回家。' : '關完之後呢？'}你可以命令他住進醫院治療，最長五年。</p>
    ${lawBox(`刑法第87條：因精神障礙不罰或減輕其刑，而其情狀足認有再犯或有危害公共安全之虞者，令入相當處所或以適當方式，施以監護。案發當時的規定，期間為5年以下。<span class="ez">白話：這不是多關幾年，是由法院命令他接受治療，最長5年。</span>`)}
    <p id="cv" class="leanT"></p><input type="range" id="cr" min="0" max="5" step="1" value="0" aria-label="監護年數">
    <div class="tks"><span>不用</span><span>1年</span><span>2年</span><span>3年</span><span>4年</span><span>5年</span></div>
    <div class="bar"><span></span><button class="pri" id="go">確定</button></div></div>`, (p, done) => {
    const r = p.querySelector('#cr');
    const d = () => p.querySelector('#cv').textContent = +r.value ? `${lv === 2 ? '' : '關完之後，'}治療 ${r.value} 年` : '不用治療';
    r.oninput = d; p.querySelector('#go').onclick = () => done(+r.value); d();
  });
}
const custT = c => c.cust ? `令入相當處所，施以監護${'　壹貳參肆伍'[c.cust]}年` : '';
const resT = c => c.lv === 2 ? '無罪' + (c.cust ? `＋監護${c.cust}年` : '') : fmt(c.sent).replace('有期徒刑', '') + (c.cust ? `＋監護${c.cust}年` : '');
const resM = c => c.lv === 2 ? 0 : c.sent.type === 'term' ? c.sent.m : 999;

const ACTS2 = [
  { n: '序　民眾之眼', async f() {
    Stage.bg('street');
    await nar('七月，深夜。你在月台上等末班車，手機跳出一則快訊。');
    await newsPanel(NEWS_C, '七月　深夜', '第二則，是幾個月後的新聞。');
    if (G.gut.C !== G.gut.C2) await inn('多了一個病名，我的答案就變了。');
    else await inn('知道他有病，我的答案還是一樣。');
    await nar('列車進站。你收起手機，和所有人一起，往車門走去。');
  } },
  { n: '第一幕　分案', async f() {
    Stage.bg('chambers');
    await sp('L', 'zhou', 'n', '王法官，火車上那件，分到我們這庭。死的是一個警察。');
    await sp('R', 'chen', 's', '他才二十幾歲……和我弟弟差不多大。');
    await sp('L', 'zhou', 'a', '一整車的人都看到了，沒什麼好爭。爭的是：動手的人有思覺失調症。兩位醫生看過他，結論不一樣。');
    const r = await pick('你心裡想的是——', [
      { t: '「殺了警察，還能說自己不知道？」', fx: { pub: 1 } },
      { t: '「如果他真的不知道自己在做什麼呢？」', fx: { emp: 1 } },
      { t: '「先看兩位醫生差在哪裡。」', fx: { law: 1 } }], true);
    logS('n0', r.t);
  } },
  { n: '第二幕　閱卷室', async f() {
    Stage.bg('chambers'); Stage.clear();
    await nar('卷宗比想像中厚。一半是那一天，一半是那之前的好幾年。');
    await dossier('閱卷室｜殺人案（被告 羅先生，化名）', DOCS_C, G.C, 5);
    const o = G.C.opened;
    if (!o.eva || !o.evb) await inn('兩位醫生的報告，我沒有都看完。偏偏，差別就在那裡。');
    else await inn('一位醫生說，他完全分不清。另一位說，他還分得清一點。兩位都是專家。');
    save();
  } },
  { n: '第三幕　那一天', async f() {
    Stage.bg('station');
    await nar('你闔上卷宗，試著把他的那一天，從頭走一遍。');
    await dayPanel(G.C);
    const v = Object.values(G.C.tl), s = v.reduce((a, b) => a + b, 0);
    await inn(s > 2 ? '他一整天都在求救。沒有人聽得懂他在怕什麼。' : s < -2 ? '他知道要找誰、要去哪裡。他不是什麼都不知道。' : '有些事清楚，有些事不清楚。人的心，不會只有開和關兩種狀態。');
    save();
  } },
  { n: '第四幕　第一夜', async f() {
    Stage.bg('night');
    await nar('晚上十點，安養院來電。「令堂說看護偷了她的錢，不肯吃飯。我們找過了，錢在她枕頭底下。」');
    const a = await pick('母親接過電話：「有人要害我，你怎麼都不信？」你——', [
      { t: '「媽，錢在枕頭底下，沒有人偷。」', fx: { law: 1 }, k: 'fact' },
      { t: '「好，我知道了，我會幫你查。」', fx: { emp: 1 }, k: 'soothe' },
      { t: '……不知道該說什麼。', fx: { tired: 1 }, k: 'none' }]);
    logS('n1a', a.t);
    await inn('她不是在說謊。在她的世界裡，錢真的被偷了。');
    const b = await pick('你想起，他那天也報了兩次案。', [
      { t: '相信一件不存在的事，和說謊，是兩回事。', k: 'emp', fx: { emp: 1, law: 1 } },
      { t: '可是母親不會拿刀。生病的人，大多數都不會。', k: 'bal', fx: { law: 1 } },
      { t: '不能把母親帶進這件案子。', k: 'off', fx: { law: 1, tired: 1 } }], true);
    logS('n1b', b.t);
  } },
  { n: '第五幕　審理庭', async f() {
    Stage.bg('court');
    await nar('開庭了。旁聽席第一排，一位女士抱著一張裝框的照片。');
    Stage.show('L', 'pros'); Stage.show('R', 'def'); Stage.show('C', 'defC', 'n');
    await sp('L', 'pros', 'a', '他買刀、藏刀、上車，一步一步都有目的。他知道自己在做什麼。');
    await sp('R', 'def', 's', '他說的每一個「敵人」，都不存在。在他心裡，他是在逃命。');
    await sp('C', 'defC', 'a', '法官，你們也是一起的嗎？這個整人遊戲，還要玩多久？');
    await inn('法庭安靜了幾秒。沒有人知道該怎麼回答。');
    const C = G.C; C.asked = [];
    const Q = [
      { id: 'a1', t: '問第一位醫生：「為什麼你說他完全分不清？」', c: 'c_evA', a: [['C', 'docA', 'n', '他殺人的理由，就是他的妄想。把妄想拿掉，這件事不會發生。'], ['C', 'docA', 'a', '一個人若活在另一個現實裡，你不能用我們的現實，問他對錯。']] },
      { id: 'a2', t: '問第一位醫生：「藥是他自己停的，他沒有責任嗎？」', c: 'c_insight', fx: { emp: 1 }, a: [['C', 'docA', 's', '不覺得自己有病，本來就是這個病的症狀。'], ['C', 'docA', 'n', '責怪他停藥，就像責怪骨折的人不肯走路。']] },
      { id: 'b1', t: '問第二位醫生：「為什麼你說他還分得清？」', c: 'c_know', fx: { law: 1 }, a: [['C', 'docB', 'n', '妄想影響了他，但沒有占據全部。他認得眼前的人是警察，也聽得懂對方要他下車。'], ['C', 'docB', 'n', '像一盞調暗的燈，沒有全滅。']] },
      { id: 'b2', t: '問第二位醫生：「檢察官說，他天生就是壞人？」', c: 'c_anti', a: [['C', 'docB', 'a', '沒有依據。他以前好好工作、好好過日子，不是那種人。'], ['C', 'docB', 'n', '他需要的是穩定服藥。有藥，症狀可以控制。']] },
      { id: 'p1', t: '問檢察官：「第一位醫生的話，你不信哪一點？」', c: 'c_time', a: [['L', 'pros', 'a', '他是事後才見到被告的。事後聊一聊，就能知道那一刻他「完全」分不清嗎？']] },
      { id: 'd1', t: '問辯護人：「他能工作、能對答，怎麼解釋？」', c: 'c_iq', a: [['R', 'def', 'n', '有妄想的人，在妄想以外的事情上，可以很正常。'], ['R', 'def', 's', '他的邏輯沒有壞，壞的是他相信的前提。']] },
      { id: 'c1', t: '問被告：「那個警察，你認識他嗎？」', c: 'c_rep2', fx: { emp: 1 }, a: [['C', 'defC', 's', '……不認識。我早上有去找警察，他們叫我回家。'], ['C', 'defC', 'n', '他們說沒事。可是明明就有事。']] }
    ];
    const [a1, a2, b1, b2, p1, d1, c1] = Q;
    await PLAY.three([[a1, b1], [a2, b2], [p1, d1, c1]], async q => {
      C.asked.push(q.id); UI.st(q.fx);
      for (const [s, id, ex, t] of q.a) await sp(s, id, ex, t);
      if (q.c && !C.marks.includes(q.c)) { C.marks.push(q.c); UI.toast('獲得證據卡：' + CARDS[q.c].t); }
      save();
    });
    await nar('最後，第一排的那位女士站了起來。她是那個警察的母親。');
    Stage.show('C', 'mom', 'n');
    await sp('C', 'mom', 'n', '法官，我兒子那天，只是去上班。');
    await sp('C', 'mom', 's', '大家都在講被告病得多重。我也想知道……有沒有人，要講一講我兒子。');
    if (!C.marks.includes('c_mom')) C.marks.push('c_mom');
    const w = await pick('你——', [
      { t: '「請您說。我在聽。」', k: 1, fx: { emp: 2 } },
      { t: '「我明白您的心情。請針對案子說。」', k: 0, fx: { law: 1 } },
      { t: '（低頭，把她的話一字一字記下來。）', k: 2, fx: { emp: 1, law: 1 } }]);
    logS('mom', '面對被害人母親：' + w.t);
    if (w.k === 1) await sp('C', 'mom', 's', '他很怕吵醒我們，每次夜班回來，都在門口先把鞋子脫掉。……就這樣。謝謝法官。');
    else await sp('C', 'mom', 's', '……謝謝法官。');
    await UI.say('審判長（王法官）', '被告，最後還有什麼話要說？', { who: null });
    Stage.show('C', 'defC', 'n');
    await sp('C', 'defC', 's', '……我想回家。');
    save();
  } },
  { n: '第六幕　第二夜', async f() {
    Stage.bg('night');
    await nar('宣判前，網路上只剩下一句話，被轉了上萬次：「說有病就能無罪？」');
    const a = await pick('要點開來看嗎？', [{ t: '點開來看。', k: 1, fx: { pub: 2, tired: 1 } }, { t: '不看。', k: 0, fx: { law: 1 } }]);
    logS('n2', '判決前的留言：' + a.t);
    if (a.k) await inn('「如果死的是法官的小孩呢？」——這一則，你看了很久。');
    const h = await pick('關掉手機，你換個方式問自己：如果那天，刀只劃破了座椅，沒有人受傷。你會覺得，那一刻的他——', [
      { t: '清楚自己在做什麼。', v: 0 }, { t: '受了影響，但還分得清一點。', v: 1 }, { t: '完全分不清現實。', v: 2 }], true);
    G.C.hyp = h.v;
    await inn('記住這個答案。有沒有人死，不會改變他那一刻清不清楚。');
    save();
  } },
  { n: '第七幕　心證', async f() {
    Stage.bg('night');
    const v = await scalePanel(G.C.marks, G.C, '動手的那一刻，他還<b>分得清對錯</b>嗎？', {
      law: '刑法第19條：不能辨識其行為違法，或欠缺控制能力者，不罰（第1項）；上述能力顯著減低者，得減輕其刑（第2項）。<span class="ez">白話：因為生病，完全分不清對錯，或完全管不住自己，不處罰。還有一部分能力，可以判輕。能力正常，就負全部責任。</span>',
      l: '他分不清', r: '他分得清', L: '偏向分不清', R: '偏向分得清', a: '分不清', b: '分得清',
      btn: [{ t: '他分得清。照一般人判', v: 0 }, { t: '還分得清一點。可以判輕', v: 1 }, { t: '完全分不清。不處罰', v: 2 }]
    });
    G.C.lv = G.C.want = v;
    await inn(['他要負全部的責任。', '他病了，但還有選擇。', '那一刻，他不在我們的現實裡。這代表——無罪。'][v]);
    save();
  } },
  { n: '第八幕　合議庭', async f() {
    Stage.bg('chambers');
    const C = G.C, W = { marks: C.marks, concede: '「你說得對，這一點我沒有把握。」' };
    await nar('評議室的門關上了。這一次，沒有人先開口。');
    G.zhou = 0;
    Stage.show('R', 'chen');
    if (C.lv === 2) {
      await argue('zhou', '他買刀、藏刀，還聽得懂警察要他下車。這叫「完全」分不清？', ['c_evA', 'c_hist', 'c_iq'], ['c_ins', 'c_rep1', 'c_rep2', 'c_help'], null, W);
      await argue('zhou', '而且，藥是他自己停的。停藥、發病、殺人，可以不負責任嗎？', ['c_insight'], ['c_hist', 'c_evA', 'c_anti'], null, W);
    } else if (C.lv === 1) {
      await argue('chen', '第一位醫生說得很清楚：完全分不清。我們不是醫生，憑什麼不信？', ['c_know', 'c_evB'], ['c_work', 'c_time', 'c_knife'], [{ t: '「醫生告訴我們他病得多重。要不要負責，得由我們決定。」', c: '_g' }], W);
      await argue('zhou', '死的是執勤中的警察，你還要判輕？外面的人，不會聽你解釋。', ['c_evB', 'c_hist', 'c_evA'], ['c_anti', 'c_insight', 'c_rep2'], [{ t: '「判決要對得起證據，不是對得起掌聲。」', c: '_g' }], W);
    } else {
      await argue('chen', '兩位醫生都說他病了，只差在多重。你兩位都不信？', ['c_time', 'c_know'], ['c_work', 'c_knife'], null, W);
      await argue('zhou', '連醫生都不信，你的理由要很硬。是什麼？', ['c_know', 'c_time'], ['c_work', 'c_knife', 'c_stab'], null, W);
    }
    await sp('R', 'chen', 's', '不管怎麼判，那位媽媽都不會覺得公平吧。');
    const c = await pick('你回答——', [
      { t: '「判決沒有辦法把人還給她。」', fx: { emp: 1 } },
      { t: '「所以理由更要寫到讓她看得懂。」', fx: { emp: 1, law: 1 } },
      { t: '「公平不是由我們的感覺決定的。」', fx: { law: 1 } }]);
    logS('chen', c.t);
    if (C.lv === 1 || G.zhou >= 3) {
      await nar(`表決。${G.zhou >= 3 ? '3 比 0' : '2 比 1'}。你的看法，成了結論。`);
    } else if (C.lv === 2) {
      await nar('表決。2 比 1，棒法官反對。你的看法，成了結論。');
      await sp('L', 'zhou', 'a', '我還是不同意。但我會一起簽名。');
    } else {
      await nar('表決。1 比 2。你輸了。');
      await sp('L', 'zhou', 'n', '結論是：他病了，可以判輕。王法官，這次你是少數。');
      C.lv = 1; C.dissent = true;
      await inn('我要在一份自己不同意的判決上，簽下名字。');
    }
    save();
  } },
  { n: '第九幕　刑，與治療', async f() {
    Stage.bg('chambers'); Stage.clear();
    const C = G.C;
    await triPanel(TRI2); Stage.clear();
    if (C.lv === 2) {
      await nar('分不清對錯的人，法律不處罰。判決只有兩個字：無罪。');
      await inn('外面的人，只會看到這兩個字。');
      C.sent = null;
    } else {
      await nar('死的，是一個上班中的年輕人。拿刀的，是一個生病的人。');
      C.sent = await sentencing({
        crime: '罪名：刑法第271條第1項　殺人罪', base: '法定刑：死刑、無期徒刑或10年以上有期徒刑（有期徒刑上限15年）。減輕時，有期徒刑上下限各減至二分之一；無期徒刑減為15～20年。<span class="ez">白話：最少關10年。如果你決定減輕，最低可以到5年。</span>',
        term: [120, 180], noDeath: C.lv === 1,
        red: [{ id: '19', label: '生病影響了他，減一次　（刑法第19條）', ok: C.lv === 1, on: C.lv === 1, note: C.lv === 1 ? '可以減，也可以不減。由你決定。' : '結論是他分得清，所以不能減。' }],
        conf: '扣案刀械沒收', note: (C.lv === 1 ? '※ 憲法法庭113年憲判字第8號：行為時能力顯著減低者，不得科處死刑（此判決在本案定讞之後才作成）。' : '') + (C.lv === 1 ? '※ 選有期徒刑再減輕，上限是7年6月；選無期徒刑再減輕，則是15～20年。' : '') + '※ 刑度範圍為遊戲簡化。'
      });
      UI.sfx('thud');
      await inn(`${fmt(C.sent)}。他出來的時候，還會記得要吃藥嗎？`);
    }
    if (C.lv > 0) {
      C.cust = await custodyPanel(C.lv);
      await inn(C.cust === 5 ? '五年，已經是當時法律的上限。五年之後呢？' : C.cust ? `${C.cust}年之後呢？法律沒有告訴我。` : '治療，就只能靠他自己了。');
    } else { C.cust = 0; await inn('他會去監獄。監獄，不是醫院。'); }
    if (C.lv === 2) {
      await sp('L', 'zhou', 'n', '還有一件事。判決還沒確定，就不能送他去治療。這段時間，他人在哪裡？');
      const b = await pick('你決定——', [
        { t: '要他繳保證金。繳不出來，就繼續關著。', k: 'bail', fx: { law: 1 } },
        { t: '無罪，就該放人。', k: 'free', fx: { emp: 1 } },
        { t: '「不能先把他送進醫院嗎？」', k: 'hosp', fx: { emp: 1, law: 1 } }]);
      C.bail = b.k; logS('bail', '判決確定前的處置：' + b.t);
      if (b.k === 'hosp') { await sp('L', 'zhou', 's', '法律沒有這條路。……我也希望有。'); await inn('法律有一個洞。那個洞，剛好就在他和下一個人之間。最後，只能先要他繳保證金。'); }
      if (b.k === 'free') await inn('他不覺得自己有病，外面也沒有人接他。今晚，他會搭上哪一班車？');
    }
    save();
  } },
  { n: '第十幕　判決', async f() {
    const C = G.C;
    const RS = [
      { t: '他只是在上班，還那麼年輕。這條命，沒有辦法回來。', l: -1 },
      { t: '他病了很多年。那一刻，他看到的世界和我們不一樣。', l: 1 },
      { t: '那一天，他一再求救。他是真的相信有人要害他。', l: 1 },
      { t: '他先買了刀，藏在身上，也聽得懂警察的話。他不是什麼都不知道。', l: -1 },
      { t: '醫生的意見很重要。但最後要下判斷的，是法院。', l: 0 },
      { t: '他不覺得自己有病，藥也停了。沒有人盯著治療，可能會再發生。', l: 0 }];
    const AP = [{ k: 'none', t: '不多寫' }, { k: 'policy', t: '多寫一句：請接住停了藥的人' }, { k: 'police', t: '多寫一句：請保護第一線的警察' }];
    const r = await reasonsPanel(RS, AP, 'none');
    G.reasons = r.rs; G.appx = r.ap;
    const s = C.sent, cust = custT(C);
    const main = C.lv === 2 ? `羅○○無罪。${cust ? cust + '。' : ''}` : `羅○○犯殺人罪，處${fmt(s)}。${cust ? '於刑之執行完畢或赦免後，' + cust + '。' : ''}${s.conf ? '扣案之刀械沒收。' : ''}`;
    await judgPanel('○○地方法院刑事判決', '羅○○（化名）', main, [...r.rs.map(i => RS[i].t),
      ...(r.ap === 'policy' ? ['本院亦盼相關機關健全司法精神醫療與社區照護，使病者得治、眾人得安。'] : r.ap === 'police' ? ['本院亦盼主管機關正視第一線員警執勤之風險，補足人力與裝備。'] : [])], '○○<br>地方法院', '理　由（節錄）');
    Stage.bg('court');
    Stage.show('C', 'defC', 'n');
    await nar('宣判這天，旁聽席坐滿了穿制服的人。');
    Stage.zoom('C');
    await MOOD.verdict(main.replace('羅○○', '被告').replace('扣案之刀械沒收。', '')); Stage.zoom(null);
    await PLAY.safe(() => PLAY.tell());
    const w = await pick('旁聽席慢慢空了。第一排，那位母親還坐在原位。你要說什麼？', [
      { t: '「不管怎麼判，都不代表您的兒子不重要。」', fx: { emp: 2 } },
      { t: '「判決理由很長。請您一定要看完。」', fx: { law: 1, emp: 1 } },
      { t: '（向她微微點頭，離開法庭。）', fx: { law: 1 } }]);
    logS('words', '宣判後：' + w.t);
    await sp('C', 'defC', 'n', '……結束了嗎？可以下車了嗎？');
    save();
  } },
  { n: '揭曉　真實的判決', async f() {
    Stage.bg('station'); Stage.clear();
    await revealC();
  } },
  { n: '終章　前後的你', async f() {
    Stage.bg('night');
    await revealC2();
  } }
];

function revealC() {
  const C = G.C, m = resM(C), notes = [], L = C.lean || 0;
  if (C.want === 2 && L < -1) notes.push('你的天平偏向「分得清」，結論卻是完全分不清。最後推了你一下的，是什麼？');
  else if (C.want === 0 && L > 1) notes.push('你的天平偏向「分不清」，結論卻是要他負全部的責任。說服你的，是證據，還是那身制服？');
  else notes.push('你的天平和結論，站在同一邊。');
  if (!C.opened.eva || !C.opened.evb) notes.push('兩位醫生的報告，你沒有全部讀完。沒讀的那一份，結論不一樣。');
  if (C.dissent) notes.push('你是少數。判決書上，看不到你的不同意。');
  if (C.lv === 1 && !C.sent.red.includes('19')) notes.push('你認為他病得不輕，卻沒有因此減輕。讓你停住的，是病，還是那身制服？');
  if (C.lv === 0) notes.push('兩位醫生都說他病了，你都沒有採信。很多滑手機的人，會和你站在一起。');
  if (C.lv > 0 && !C.cust) notes.push('你沒有要他接受治療。他出來之後要去哪裡，判決書沒有寫。');
  if (G.appx === 'none' && C.lv === 2) notes.push('標題只會寫「無罪」兩個字。後面的事，你沒有在判決裡多說。');
  return UI.panel(`<div class="wrap"><p class="kick">揭曉</p><h2>真實的判決：一審無罪，二審17年</h2>
    ${bars([{ t: '直覺（第一則）', m: G.gut.C, v: fmtM(G.gut.C), c: 'g' }, { t: '直覺（知道病史）', m: G.gut.C2, v: fmtM(G.gut.C2), c: 'g' }, { t: '你的判決', m, v: resT(C), c: 'y' }, { t: '真實一審', m: 0, v: '無罪＋監護5年', c: 'r' }, { t: '真實二審（定讞）', m: 204, v: '17年＋監護5年', c: 'r' }])}
    <p class="gap">同一個人、同一天、同一把刀。兩個法院，一個看到「完全喪失」，一個看到「顯著減低」。</p>
    <div class="real" data-top="1,4,5"><h3>真實案件經過（三個審級均依判決書）</h3><ul>
      <li>2019年7月3日，自強號列車上發生補票糾紛，到場的鐵路警察執勤中遭攻擊殉職。</li>
      <li><b>一審</b>（嘉義地方法院，2020年4月30日）：法院同樣認定他對殺人有間接故意，但採精神鑑定意見：他以為列車長與員警是同夥、下車就會死，已不能辨識行為違法，<b>判決無罪</b>，監護5年，兇刀沒收。他的控制能力，法院認為只是減損、沒有完全喪失；但辨識與控制，欠缺其中一項就不罰。</li>
      <li>檢察官提出多項質疑，一審逐一回應，並認為不必再送其他醫院鑑定。二審卻另送鑑定，結論就此改變。</li>
      <li>宣判同日，法院裁定50萬元交保，繳納前繼續羈押。檢方抗告後發回，改為100萬元（後段依新聞報導）。</li>
      <li><b>二審</b>（臺南高分院，2021年2月24日）：另囑託醫院鑑定，認定能力顯著減低、未達完全喪失；他不確定會致人於死，但發生了也不在乎（間接故意）。撤銷改判殺人罪<b>有期徒刑17年</b>，刑後監護5年。一審的鑑定醫師公開表示不同意見：沒有病識感而停藥，本身就是症狀。</li>
      <li><b>三審</b>（最高法院，2021年6月23日）：檢辯雙方都上訴，都被駁回，全案定讞。檢方說他故意停藥，等於自己造成發病；法院認為，他停藥是因為沒有病識感，不是故意，也不是過失。辯方說他完全喪失能力；法院認為，鑑定只是判斷的資料，最後要由法院綜合全部證據決定。</li>
      <li>為什麼是17年？有期徒刑減輕後，上限只有7年6月；無期徒刑減輕後，才會落在15～20年。由此推論，法院應是先選擇無期徒刑再減輕（二、三審判決都沒有明說，這是本作的推論）。</li></ul></div>
    <div class="real"><h3>判決之後，法律改了什麼？</h3><ul>
      <li>2022年修法後，監護期間屆滿前可以聲請法院<b>延長</b>：第一次3年以下，之後每次1年以下，並且每年評估。</li>
      <li>同時新增<b>暫行安置</b>：判決確定前，就可以先把有危險的被告送進醫院等處所。${C.bail === 'hosp' ? '——你在第九幕問的那個問題，後來成了法律。' : '補上了「無罪但還沒確定」這段空窗。'}</li></ul></div>
    <div class="ana"><h3>回頭看你自己</h3><ul>${notes.map(x => `<li>${x}</li>`).join('')}</ul></div>
    <div class="ana"><h3>這些，不會寫進判決書</h3><ul>${G.log.map(x => `<li>${x.t}</li>`).join('')}</ul></div>
    <div class="bar"><span></span><button class="pri" id="go">繼續</button></div></div>`, staged);
}

function revealC2() {
  const C = G.C, T = Object.values(C.tl), d = T.filter(x => x > 0).length, r = T.filter(x => x < 0).length, P = persona();
  const S = ['分得清', '分得清一點', '完全分不清'], row = (ok, h, t) => `<li class="ck ${ok ? 'ok' : 'ng'}"><b>${typeof ok === 'string' ? ok : ok ? '一樣' : '不一樣'}　${h}</b><span>${t}</span></li>`;
  const out = [];
  out.push(row(C.hyp === C.want, '如果沒有人受傷', C.hyp === C.want
    ? `沒有人受傷時，你認為他「${S[C.hyp]}」；有人死亡時，你的判斷一樣。`
    : `沒有人受傷時，你認為他「${S[C.hyp]}」；有人死亡時，變成「${S[C.want]}」。他當時的腦袋並沒有不同。不同的是，有一個人沒有回家。這件事，該不該算進去？`));
  const tl = d >= 4 ? 2 : r >= 4 ? 0 : 1;
  out.push(row(tl === C.want, '那一天的五件事', `那一天的五件事，你有 ${d} 件信辯護人、${r} 件信檢察官，最後的結論是「${S[C.want]}」。${tl === C.want ? '前後吻合。' : '兩者不完全吻合——也許有某一件事，在你心裡特別重。'}`));
  const rec = rec1();
  if (rec) out.push(row('想一想', '第一案的你', `第一案，你${rec.a ? '替那位母親多減了一次' : '沒有替那位母親再減一次'}，判${rec.m}；這一案，你判「${resT(C)}」。${rec.a && C.want === 0 ? '你體諒照顧者的絕境，卻不採信病人的妄想。兩種苦，你給了不同的重量，理由是什麼？' : !rec.a && C.want === 2 ? '你對清醒的人嚴格，對分不清現實的人不罰。滑手機的人，多半會覺得反過來才對。' : '問題其實一樣：一個人的處境，可以減輕他多少責任？'}`));
  return UI.panel(`<div class="wrap"><p class="kick">終章</p><h2>病，可以解釋一個人做了什麼。它能不能免除責任，要由你決定。</h2>
    <div class="ana"><h3>把前後的你，放在一起看</h3><ul class="cks">${out.join('')}</ul>${rec ? '' : '<p class="note">完成第一案後再玩一次，會多一項和第一案的對照。</p>'}</div>
    <div class="ana pers"><div>${radar()}</div><div><h3>你是：${P[0]}</h3><p>${P[1]}</p>
      <p class="note">民眾問：「他殺了人，為什麼沒事？」法官問：「那一刻，他還是他自己嗎？」兩個問題都是真的。被害人家屬要同時面對這兩個問題，而且沒有人能替他們回答。</p></div></div>
    <div class="ana"><h3>關於思覺失調症</h3><p>這是一種可以治療的疾病，多數患者沒有暴力行為。規律就醫、服藥與家人支持，能讓許多人穩定生活。</p></div>
    <div class="ana"><h3>資料來源</h3><p class="note">為了不打擾當事人與家屬，判決與新聞只列出名稱，不附連結。</p><ul class="src">
      <li>司法院裁判書系統：一審判決</li>
      <li>司法院裁判書系統：二審判決（臺南高分院109年度上重訴字第537號）</li>
      <li>司法院裁判書系統：三審判決（最高法院110年度台上字第3052號）</li>
      <li><a href="https://www.judicial.gov.tw/tw/cp-1887-1167432-36127-1.html" target="_blank" rel="noopener">司法院：113年憲判字第8號</a></li>
      <li>中央社：最高法院駁回上訴定讞</li>
      <li>公視新聞網：一審判決無罪</li>
      <li>公視新聞網：二審改判17年</li>
      <li>鏡週刊：案發當天行蹤與病史</li>
      <li><a href="https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno=87" target="_blank" rel="noopener">全國法規資料庫：刑法第87條</a></li></ul>
      <p class="note">人名皆為化名；法庭對話、鑑定人證詞、家屬陳述、筆錄與留言均為改編，不是真實當事人的發言。兩份鑑定原本出現在不同審級，本作合併呈現。三個審級均依判決書全文整理；交保金額的後續變動，依新聞報導。當天的時刻取自判決書，另有簡化。本作不構成法律意見。</p>
      <p class="note">需要有人聽你說：安心專線 1925（24小時）｜生命線 1995｜犯罪被害人保護協會 0800-005-850</p></div>
    <div class="bar"><span></span><button class="pri" id="go">繼續</button></div></div>`, staged);
}
