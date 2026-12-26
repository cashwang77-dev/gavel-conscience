// ── 判後評議：玩家寫下為什麼這樣判。先由作者看過才公開；不送名字、識別碼 ──
const TALK = {
  // 後端網址。只在公開網站啟用；本機試玩走 tools/try.js 的 /talk（假資料）。後端與審核工具在 tools/talk/
  API: 'https://gavel-talk.edo-machi-server.workers.dev',
  K: 'hcxz_talk',
  url() { const h = location.hostname; return /^(localhost|127\.0\.0\.1)$/.test(h) ? '/talk' : h === 'cashwang77-dev.github.io' ? this.API : ''; },
  mem(f) { let d = {}; try { d = JSON.parse(localStorage.getItem(this.K) || '{}') || {}; } catch (e) { } d.my ||= {}; d.up ||= {}; if (f) { f(d); try { localStorage.setItem(this.K, JSON.stringify(d)); } catch (e) { } } return d; },
  async call(p, body) {
    const a = new AbortController(), t = setTimeout(() => a.abort(), 6000);
    try {
      const r = await fetch(this.url() + p, { signal: a.signal, credentials: 'omit', referrerPolicy: 'no-referrer', ...(body ? { method: 'POST', body: JSON.stringify(body) } : {}) }), j = await r.json();
      if (!r.ok) throw Object.assign(Error(r.status), { e: j.e }); return j;
    } finally { clearTimeout(t); }
  },
  ER: { short: '再多寫幾個字。', long: '最多 100 個字。', link: '不能放網址或信箱。', num: '請不要寫電話或證號。', busy: '這個小時寫得太多了，晚一點再來。', full: '等著看的留言太多了，過幾天再來。' },
  S: ['等作者看過，就會公開', '已公開', '這一則沒有公開，或已經下架'],
  // c＝第幾案，v＝玩家的判決落在 CROWD.B 的第幾格
  async open(c, v) {
    if (!this.url()) return;
    let L = null, s = 0; const my = this.mem().my[c];
    try { [L, s] = await Promise.all([this.call('/l?c=' + c).then(x => x.l), my ? this.call('/s', { id: my.id, k: my.k }).then(x => x.s) : 0]); } catch (e) { }
    const top = `<p class="kick nolw">判後評議　第${NO[c]}案${this.url() === '/talk' ? '　<b class="dmo">試玩用的假資料</b>' : ''}</p>`, end = '<div class="bar"><span></span><button class="pri" id="go">離席</button></div>';
    if (!L) return UI.panel(`<div class="wrap mrn tkw">${top}<h2>評議室的門，現在打不開。</h2><p>現在連不上，等一下再來。</p>${end}</div>`, (p, done) => p.querySelector('#go').onclick = () => done());
    return UI.panel(`<div class="wrap mrn tkw">${top}<h2>同一份卷宗，他們為什麼這樣判？</h2>
      <div class="tk-f nolw" role="group" aria-label="看哪一邊的理由">${['全部', '判得比我輕', '和我差不多', '判得比我重'].map((t, i) => `<button class="opt" data-f="${i}" aria-pressed="${!i}">${t}</button>`).join('')}</div>
      <div class="tk-l nolw"></div>
      <section class="tk-m nolw"></section><p class="tk-s" role="status"></p>${end}</div>`, (p, done) => {
      const $l = p.querySelector('.tk-l'), $m = p.querySelector('.tk-m'), say = t => p.querySelector('.tk-s').textContent = t;
      const el = (t, k, x) => { const e = document.createElement(t); if (k) e.className = k; e.textContent = x || ''; return e; }; // 玩家寫的字一律當純文字放
      const btn = (k, x, f) => { const b = el('button', k, x); b.type = 'button'; b.onclick = () => f(b); return b; };
      let f = 0, max = 6; // 先放 6 則，「我也說說」才不會被推太遠
      const list = () => {
        $l.textContent = '';
        const a = L.filter(x => !f || (f === 1 ? x[1] < v : f === 2 ? x[1] === v : x[1] > v));
        if (!a.length) $l.append(el('p', 'note', L.length ? '這一邊，還沒有人說話。' : '評議室還空著。你可以第一個說。'));
        for (const x of a.slice(0, max)) {
          const r = el('article', 'tk-i'), b = el('div', 'tk-b'), done1 = this.mem().up[x[0]];
          r.append(el('small', '', `判 ${CROWD.B[x[1]][1]}・${x[4]}`), el('p', '', x[2]), b);
          const u = btn('opt', `有道理 ${x[3] || ''}`, async () => { u.disabled = true; try { await this.call('/u', { id: x[0] }); x[3]++; this.mem(d => d.up[x[0]] = 1); u.textContent = `有道理 ${x[3]}`; UI.sfx('tick'); } catch (e) { u.disabled = false; say('沒有送出去，等一下再試。'); } });
          u.disabled = !!done1; b.append(u);
          let sure = 0; const h = btn('tk-r', '檢舉', async () => { if (!sure) { sure = 1; h.textContent = '再按一次檢舉'; return; } h.disabled = true; try { await this.call('/r', { id: x[0] }); L.splice(L.indexOf(x), 1); list(); say('謝謝。作者會再看一次。'); } catch (e) { h.disabled = false; say('沒有送出去，等一下再試。'); } });
          b.append(h); $l.append(r);
        }
        if (a.length > max) $l.append(btn('opt tk-o', `再聽幾個人說（還有 ${a.length - max} 則）`, () => { const n = max; max += 10; list(); const y = $l.children[n]; y.tabIndex = -1; y.focus({ preventScroll: true }); }));
      };
      p.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { f = +b.dataset.f; max = 6; p.querySelectorAll('[data-f]').forEach(y => y.setAttribute('aria-pressed', y === b)); list(); });
      const mine = (m, s) => {
        $m.textContent = ''; const r = el('article', 'tk-i me'), b = el('div', 'tk-b');
        r.append(el('small', '', `你寫的・${m.d ? m.d + '・' : ''}${this.S[s]}`), el('p', '', m.t), b); let sure = 0;
        b.append(btn('opt', s === 2 ? '重新寫一則' : '收回', async x => {
          if (s !== 2) { if (!sure) { sure = 1; x.textContent = '再按一次收回'; return; } x.disabled = true; try { await this.call('/d', { id: m.id, k: m.k }); } catch (e) { x.disabled = false; return say('現在連不上，還沒有收回。'); } L = L.filter(y => y[0] !== m.id); list(); say('收回了，那一則已經刪除。'); }
          this.mem(d => delete d.my[c]); form();
        })); $m.append(r);
      };
      const form = () => {
        $m.textContent = '';
        $m.append(btn('opt tk-o', '我也說說，我為什麼這樣判', () => {
          $m.innerHTML = `<label class="fbl">我這樣判，是因為<textarea id="tkt" maxlength="200" rows="3"></textarea></label><p class="note tk-n">0／100</p>
            <p class="note">談你的理由就好。請不要寫任何人的真名，也不要責罵當事人或家屬，他們都還在生活。</p>
            <p class="note">會送出：哪一案、判決的區間、你寫的字和送出的日期時間。沒有名字。作者看過才公開，每個人都看得到；你可以在這台裝置收回。</p>
            <p class="note">如果這一案讓你想起自己的事：${HELP[c]}｜安心專線 1925（24小時）</p>`;
          const t = $m.querySelector('#tkt'), n = $m.querySelector('.tk-n'), len = () => [...t.value.trim()].length;
          const go = btn('pri', '放上評議桌', async () => {
            const x = t.value.trim(); go.disabled = true; say('');
            try { const r = await this.call('/w', { c, v, t: x }), m = { id: r.id, k: r.k, t: r.t, d: r.d }; this.mem(d => d.my[c] = m); mine(m, 0); say('放好了。作者看過之後，其他人就看得到。'); }
            catch (e) { go.disabled = false; say(this.ER[e.e] || '沒有送出去。你寫的字還在，等一下再試。'); }
          }); go.disabled = true; $m.append(go);
          t.oninput = () => { say(''); n.textContent = `${len()}／100`; n.classList.toggle('ov', len() > 100); go.disabled = len() < 2 || len() > 100; };
          t.focus();
        }));
      };
      list(); my ? mine(my, s) : form();
      p.querySelector('#go').onclick = () => done();
    });
  }
};
