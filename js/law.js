// 法律小辭典：自動把對話、卷宗、面板裡的法律名詞加上底線與「?」，點一下看白話解釋；
// 不自動跳出、不打斷節奏：只在第一次遇到名詞時提示一次「可以點」，點過的名詞問號會變淡。右上角 📖 可隨時翻閱全部名詞。
const LAW = (() => {
  const D = [
    // [關鍵字（第一個為標題）, 白話解釋]
    [['業務過失致死'], '因為工作上的疏忽，害人死亡。這是修法以前的罪名，最重五年有期徒刑。2019年修法後不再區分業務和一般，過失致死最重都是五年。'],
    [['想像競合', '刑法第55條'], '一個行為同時觸犯好幾個罪。法律規定不把每個罪的刑度加起來，而是從最重的那一條罪判一次。'],
    [['過失', '刑法第14條'], '不是故意，但是應該注意、能注意卻沒有注意；或是想到可能會出事，卻相信不會發生。法律只在有明文規定時才處罰過失。'],
    [['併科罰金'], '除了關以外，再加上罰錢。罰金繳給國家，不是賠償給被害人；賠償要另外走民事程序。'],
    [['法定刑', '法定最高刑'], '法律寫好的刑度範圍。法官只能在這個範圍裡決定，不能超過上限。'],
    [['殺害直系血親尊親屬', '刑法第272條', '§272', '第272條'], '殺害自己的父母、祖父母等長輩，法律認為違反倫常，刑度比一般殺人罪再加重，最多加重二分之一。'],
    [['殺人罪', '刑法第271條', '§271', '第271條'], '故意殺人。法律規定可以判：死刑、無期徒刑，或10年以上有期徒刑。也就是說，就算減刑前，最少也要關10年。'],
    [['情狀顯可憫恕', '刑法第59條', '§59', '第59條', '情堪憫恕', '酌減'], '「這個人的處境真的很值得同情」。如果判到法律的最低刑度，還是讓人覺得太重，法官可以再往下減刑。這是法官的裁量，不是一定要減。'],
    [['自首', '§62', '第62條'], '犯罪還沒被發現前，主動向警察或檢察官說出自己的犯罪，並願意接受審判。法官「可以」減輕刑度，但不是一定要減，要在判決書說明理由。'],
    [['評議', '評決'], '辯論結束後，關起門來討論並投票。國民法官案件共九張票：認定有罪要六票以上，一般刑度要五票以上，而且國民法官和法官兩邊都要有人同意。誰說了什麼、誰投什麼，依法要保密。'],
    [['正當防衛', '刑法第23條', '第23條'], '擋下「正在發生」的不法攻擊，不處罰。攻擊已經結束，或還沒有開始，原則上就不算。'],
    [['保護令', '暫時保護令'], '法院為了保護家暴被害人發出的命令，例如禁止再施暴、禁止騷擾、要求遠離。違反保護令本身就是犯罪。遇到家暴可打 113，有立即危險打 110。'],
    [['庇護所', '庇護安置'], '讓受暴的人和孩子可以暫時安全居住的地方，地址保密，由社工協助。'],
    [['緩刑', '刑法第74條', '第74條'], '判了刑，但暫時不用去坐牢；只要在緩刑期間內不再犯罪，就不用執行。原則上只有判「2年以下有期徒刑」等較輕的刑，才可以給緩刑。'],
    [['累犯'], '坐完牢之後5年內，又故意犯下要判有期徒刑以上的罪。法官可以視情況把刑度加重，最多加重二分之一。'],
    [['特赦'], '由總統依照《赦免法》，對特定的人免除刑罰。第一案的方式是「免刑不免罪」：有罪的紀錄還在，但不用去坐牢。'],
    [['國民法官'], '2023年起，故意犯罪造成人死亡等重大案件，由抽籤選出的6位一般民眾，和3位法官一起審判，一起決定有沒有罪、判多重。'],
    [['量刑'], '確定有罪之後，決定「要判多重」。法官要依刑法第57條，考量犯罪動機、手段、造成的傷害、犯後態度、生活狀況等事情。'],
    [['自由心證', '心證'], '法官看完所有證據後，心裡形成的判斷。法官可以自己評價證據的分量，但必須合乎邏輯和生活經驗，而且要在判決書寫出理由。'],
    [['法定刑'], '法律條文寫明「這個罪最輕判多少、最重判多少」的範圍。法官原則上只能在這個範圍內判。'],
    [['減輕其刑', '遞減其刑', '減刑'], '依法減輕刑度時，有期徒刑的最高和最低刑度一起減，最多減到一半。例如殺人罪最低10年，減一次，最低可以到5年；有兩個減刑理由時可以連續減（遞減）。'],
    [['無期徒刑'], '沒有固定期限的徒刑。服刑超過25年、表現良好，才可以申請假釋。'],
    [['有期徒刑'], '有固定期限的坐牢。一般最長15年，遇到加重時最多可以到20年。'],
    [['交互詰問', '詰問', '第166條之7'], '在法庭上，檢察官和辯護人輪流問證人問題，用來檢驗證詞可不可信。規則之一：只能問證人親身經歷的事，不能要證人說個人意見或猜測。'],
    [['起訴書', '起訴'], '檢察官認為被告犯罪，向法院請求審判的文件，上面寫著犯罪事實和適用的法條。'],
    [['沒收'], '把犯罪用的工具或犯罪得來的財物，收歸國家所有。'],
    [['合議庭', '合議'], '由3位法官一起審理一個案件：審判長、受命法官（負責準備、整理爭點）、陪席法官。意見不同時，以多數決決定。'],
    [['主文'], '判決書最前面的結論，寫著有罪或無罪、罪名和刑度。後面的「理由」才說明為什麼這樣判。'],
    [['上訴'], '不服判決，請上一級法院再審查。一審→高等法院（二審）→最高法院（三審，原則上只看判決有沒有違背法令）。'],
    [['筆錄'], '警察、檢察官或法院詢問時，把雙方說的話記錄下來的文件，是重要的證據。'],
    [['鑑定'], '請醫院、專家等專業機構，對案件中的專門問題（例如精神狀態、再犯風險）提出專業意見。鑑定是證據之一，最後仍由法官判斷。'],
    [['責任能力', '刑法第19條', '第19條', '§19'], '一個人能不能為自己的行為負刑事責任。因精神障礙而「完全」不能分辨對錯或控制自己，不處罰；能力「顯著減低」，可以減刑；只是有病、但能力沒受影響，照樣要負責。'],
    [['辨識能力', '不能辨識', '控制能力'], '辨識能力：知不知道自己做的事是違法的。控制能力：知道不對，能不能忍住不做。法院看的是「行為那一刻」的狀態，不是平常。'],
    [['顯著減低'], '分辨對錯或控制自己的能力明顯比一般人差，但還沒有完全失去。法官「可以」減刑，不是一定要減。'],
    [['監護處分', '監護', '刑法第87條', '第87條', '§87'], '不是刑罰，也不是民法上照顧小孩的監護。法院命令有精神障礙、可能再犯的人，到醫院等處所接受治療與管束。'],
    [['無罪'], '法院不能判他有罪。原因可能是證據不足，也可能是「行為不罰」，例如行為時完全沒有責任能力。後者不代表事情沒發生，也不代表他沒有做。'],
    [['思覺失調症', '妄想'], '一種可以治療的精神疾病，舊稱精神分裂症。發病時可能出現妄想：堅信不存在的事是真的。多數患者並沒有暴力行為。'],
    [['病識感'], '知道自己生病了、需要治療。有些精神疾病本身就會讓人失去病識感，所以病人會覺得「我沒病，不用吃藥」。'],
    [['反社會人格'], '一種人格違常：長期漠視、侵犯他人權利，很少感到愧疚。它和思覺失調症是不同的診斷，通常不會因此減輕責任。'],
    [['暫行安置'], '判決確定之前，法院先把可能有危險的精神障礙被告送到醫院等處所。2022年修法才新增，本案審理時還沒有這個制度。'],
    [['具保', '交保', '保證金'], '繳一筆保證金，換取不被關押、在外面等候審判。如果逃跑，保證金會被沒收。'],
    [['羈押'], '判決確定前，為了避免被告逃亡、串證等，先把人關在看守所。'],
    [['抗告'], '不服法院的「裁定」（例如交保的決定），請上級法院再審查。不服「判決」則是上訴。'],
    [['定讞'], '判決確定，不能再用一般的上訴程序改變。'],
    [['再審', '刑事訴訟法第420條', '第420條', '§420'], '判決已經確定，但出現新的事實或證據，足以動搖原本的結論時，可以請法院重新審理一次。門檻很高，大多數聲請都不會通過。'],
    [['自白', '自白書', '刑事訴訟法第156條', '第156條', '§156'], '被告自己承認犯罪。法律規定：不能只靠自白定罪，一定要有其他證據證明自白是真的；用不正當方法問出來的自白，不能用。'],
    [['任意性'], '這些話是不是他自願說的。被打、被騙、被威脅、累到撐不住才說的，就沒有任意性。'],
    [['無罪推定', '第154條', '§154'], '在法院判有罪確定之前，都要先把被告當成無罪的人。要證明有罪的是檢察官，不是被告要證明自己清白。'],
    [['罪證有疑，利歸被告', '罪證有疑利歸被告', '罪疑唯輕'], '證據有疑問、又查不清楚的時候，要往對被告有利的方向認定。'],
    [['合理的懷疑', '合理懷疑'], '一般人看了證據，還說得出道理的懷疑。只要還有這種懷疑，就不能判有罪。'],
    [['死刑'], '剝奪生命的刑罰。一旦執行，之後就算發現判錯，也沒有辦法補救。'],
    [['發回更審', '更審', '更二審', '更一審'], '最高法院認為前一次判決有問題，退回去叫下級法院重新審。「更二審」就是第二次重審。'],
    [['火藥殘跡', '射擊殘跡'], '開槍時噴出來的細小微粒，會留在手上或衣服上。可以幫忙判斷誰開過槍，但站在旁邊的人也可能沾到。'],
    [['彈道'], '子彈飛行的路線。從傷口角度和彈孔位置往回推，可以推測開槍的人站在哪裡。'],
    [['刑事補償'], '被關了，最後卻判無罪的人，可以向國家請求賠償，用關押的天數乘以每天的金額來算。'],
    [['監察院'], '負責調查政府機關有沒有做錯事的機關。可以提出調查報告，但不能自己改判決。'],
    [['迴避'], '法官和案子有特殊關係，例如是當事人的親人，或在下級審判過同一件案子，就要換別人來審，避免自己審自己。'],
    [['勘驗'], '法官親自去現場，或親自檢視證物，把看到的情形記錄下來。'],
    [['褫奪公權'], '剝奪當公務員和參選的資格。判死刑或無期徒刑，會一起宣告終身褫奪。']
  ];
  const map = new Map(); // 關鍵字 → 條目
  D.forEach(([ks, t], i) => ks.forEach(k => map.set(k, { i, title: ks[0], t })));
  const keys = [...map.keys()].sort((a, b) => b.length - a.length);
  const re = new RegExp(keys.map(k => k.replace(/[.*+?^${}()|[\]\\§]/g, '\\$&')).join('|'), 'g');
  const seen = new Set(); let hint = !localStorage.getItem('hcxz_law');
  try { JSON.parse(localStorage.getItem('hcxz_law') || '[]').forEach(i => seen.add(i)); } catch (e) { }
  const remember = i => { seen.add(i); try { localStorage.setItem('hcxz_law', JSON.stringify([...seen])); } catch (e) { } };

  // 彈出說明
  const tip = document.createElement('div'); tip.id = 'lawtip'; tip.setAttribute('role', 'tooltip');
  document.body.append(tip);
  const hide = () => { tip.classList.remove('on'); };
  const show = (k, el) => {
    const e = map.get(k); if (!e) return;
    remember(e.i); document.querySelectorAll('.lw').forEach(x => map.get(x.dataset.k)?.i === e.i && x.classList.add('kn'));
    tip.innerHTML = `<b>📖 ${e.title}${k !== e.title ? `<small>（${k}）</small>` : ''}</b><p>${e.t}</p>`;
    const r = el.getBoundingClientRect(), w = Math.min(340, innerWidth - 16);
    tip.style.width = w + 'px';
    tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
    tip.classList.add('on');
    const h = tip.offsetHeight;
    const y = (el.closest('#dlg') || el).getBoundingClientRect().top; // 對話框內：整個移到框外，不蓋住說話者名字
    tip.style.top = (y - h - 10 > 8 ? y - h - 10 : r.bottom + 10) + 'px';
  };
  const INTER = '.mk,.cd,label,button,a,input,select';
  addEventListener('click', ev => {
    const lw = ev.target.closest?.('.lw');
    if (!lw) {
      // 說明開著時點對話框：只關說明，不推進劇情
      if (tip.classList.contains('on') && ev.target.closest?.('#dlg') && !ev.target.closest('button')) ev.stopPropagation();
      return hide();
    }
    // 在可點選的卷宗/卡片裡，只有「?」會開說明，點文字本身照常標記證據
    if (lw.parentElement.closest(INTER) && !ev.target.classList.contains('lq')) return hide();
    ev.preventDefault(); ev.stopPropagation(); show(lw.dataset.k, lw);
  }, true);
  addEventListener('keydown', e => { if (e.key === 'Escape') hide(); if (e.key === 'Enter' && e.target.classList?.contains('lw')) { e.preventDefault(); e.stopPropagation(); show(e.target.dataset.k, e.target); } }, true);
  addEventListener('scroll', e => { if (e.target !== tip) hide(); }, true);

  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const span = k => `<span class="lw${seen.has(map.get(k).i) ? ' kn' : ''}" data-k="${k}" tabindex="0">${k}<sup class="lq" aria-label="名詞解釋">?</sup></span>`;

  // 純文字 → 加上名詞標記的 HTML（對話框用）
  const html = text => esc(text).replace(re, (m, off, str) => /法槌之下.?$/.test(str.slice(Math.max(0, off - 6), off)) ? m : span(m));
  // 對話框：打字結束後呼叫；整個遊戲只提示一次「有底線的字可以點」
  const dlg = tx => {
    hide();
    if (!hint || !tx.querySelector('.lw')) return;
    hint = false; try { localStorage.setItem('hcxz_law', JSON.stringify([...seen])); } catch (e) { }
    UI.toast('有底線的字可以點，會用白話解釋。不點也不影響劇情。', 'inner');
  };
  // 面板：把已存在的 DOM 文字節點加上標記
  const SKIP = 'script,style,button,a,input,select,textarea,h1,.seal,.lw,.nolw';
  const walk = root => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (re.lastIndex = 0, re.test(n.data) && !n.parentElement.closest(SKIP)) ? 1 : 2
    });
    const list = []; for (let n; (n = w.nextNode());) list.push(n);
    for (const n of list) {
      const t = document.createElement('template');
      t.innerHTML = html(n.data); n.replaceWith(t.content);
    }
  };
  // 同一個畫面裡，同一名詞只在第一次出現時掛「?」；藏著的段落先不算，打開時再算一次
  const mark = () => {
    const got = new Set();
    panel.querySelectorAll('.lw').forEach(x => {
      if (!x.getClientRects().length) return;
      const i = map.get(x.dataset.k)?.i, rp = got.has(i); got.add(i);
      x.classList.toggle('rp', rp); x.tabIndex = rp ? -1 : 0;
    });
  };
  // 面板內容會被重畫（例如切換卷宗），用 MutationObserver 持續處理
  const panel = document.getElementById('panel');
  let pend = false;
  new MutationObserver(() => {
    if (pend) return; pend = true;
    requestAnimationFrame(() => { pend = false; walk(panel); mark(); });
  }).observe(panel, { childList: true, subtree: true });

  // 📖 法律小辭典（隨時可翻）
  const book = document.createElement('div'); book.id = 'lawbook'; book.setAttribute('role', 'dialog');
  book.innerHTML = `<div class="in"><h2>📖 法律小辭典</h2><p class="nolw">遊戲裡出現的法律名詞，用白話說明。有底線的字也可以直接點。</p>${D.map(([ks, t]) => `<dl class="nolw"><dt>${ks[0]}${ks.length > 1 ? `<small>${ks.slice(1).join('、')}</small>` : ''}</dt><dd>${t}</dd></dl>`).join('')}<p class="note nolw">本辭典為遊戲用的簡化說明，不構成法律意見。</p><button class="pri" type="button">關閉</button></div>`;
  document.getElementById('app').append(book);
  book.querySelector('button').onclick = e => { e.stopPropagation(); book.classList.remove('on'); };
  book.addEventListener('click', e => e.stopPropagation());
  const bb = document.getElementById('lawbtn');
  bb.onclick = e => { e.stopPropagation(); hide(); book.classList.add('on'); book.scrollTop = 0; };

  return { html, dlg, hide, mark };
})();
