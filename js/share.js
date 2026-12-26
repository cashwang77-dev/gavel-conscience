// 結案圖卡：把自己的判決畫成一張圖，存檔或分享。只放遊戲案名與玩家自己的選擇，不放案情、當事人或真實判決。
const CARD = {
  URL: 'https://cashwang77-dev.github.io/gavel-conscience/',
  K: [['emp', '情', '#e79aa6'], ['rea', '理', '#e0b66a'], ['law', '法', '#8fb0f0']],
  // 各案的主文要怎麼寫在圖上
  data(g) {
    const D = g.D, V = {
      1: () => ['我的判決', fmt(g.sent)],
      2: () => ['我的判決', resT(g.C)],
      3: () => ['我的兩次判決', `${V1[D.s1]} → 再審無罪`, D.dissent ? '再審評議時，我是少數意見' : ''],
      4: () => ['我們九個人的判決', fmtM(g.F.res)],
      5: () => ['我的判決', fmtM(g.H.m)]
    }[g.case]();
    const mx = Math.max(...this.K.map(k => g.st[k[0]])), top = this.K.filter(k => g.st[k[0]] === mx);
    return {
      t: CASES[g.case].t, lb: V[0], v: V[1], sub: V[2] || '', st: this.K.map(k => g.st[k[0]]),
      lean: top.length === 1 ? `這一次，我心裡最重的是「${top[0][1]}」` : top.length === 2 ? `我卡在「${top[0][1]}」和「${top[1][1]}」之間` : '情、理、法，我一個都放不下'
    };
  },
  text(d, show) { return `《法槌之下－心證》${d.t}\n${show ? `${d.lb}：${d.v}\n` : ''}${d.lean}。\n如果你是法官，你會怎麼判？\n${this.URL}?from=share`; },
  async draw(d, show) {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
    const x = c.getContext('2d'), F = '"Noto Serif TC","PingFang TC","Microsoft JhengHei",serif', S = '"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';
    x.fillStyle = '#0f1113'; x.fillRect(0, 0, 1080, 1350);
    if (this.bg) { const h = 760, w = h * this.bg.width / this.bg.height; x.globalAlpha = .55; x.drawImage(this.bg, (1080 - w) / 2, 0, w, h); x.globalAlpha = 1; }
    const gr = x.createLinearGradient(0, 0, 0, 760); gr.addColorStop(0, '#0f111355'); gr.addColorStop(1, '#0f1113'); x.fillStyle = gr; x.fillRect(0, 0, 1080, 762);
    x.strokeStyle = '#e0b66a88'; x.lineWidth = 2; x.strokeRect(36, 36, 1008, 1278);
    x.textAlign = 'center';
    const T = (s, y, size, col, f = F, w = 700) => { do { x.font = `${w} ${size}px ${f}`; } while (x.measureText(s).width > 920 && (size -= 2) > 20); x.fillStyle = col; x.fillText(s, 540, y); };
    T('法槌之下－心證', 130, 44, '#e0b66a'); T(d.t.replace('｜', '　'), 250, 62, '#f4f2ec');
    if (show) { T(d.lb, 400, 36, '#c5c9d1', S, 400); T(d.v, 520, 96, '#ffffff'); if (d.sub) T(d.sub, 590, 32, '#c5c9d1', S, 400); }
    else { T('這一案，我判完了。', 440, 64, '#ffffff'); T('數字，我想留在心裡。', 530, 40, '#c5c9d1', S, 400); }
    T(d.lean, 710, 46, '#f4f2ec');
    const mx = Math.max(6, ...d.st);
    this.K.forEach((k, i) => {
      const y = 800 + i * 82; x.textAlign = 'left'; x.font = `700 44px ${F}`; x.fillStyle = k[2]; x.fillText(k[1], 180, y + 32);
      x.fillStyle = '#262b33'; x.fillRect(260, y + 4, 640, 24); x.fillStyle = k[2]; x.fillRect(260, y + 4, Math.max(8, Math.max(0, d.st[i]) / mx * 640), 24); x.textAlign = 'center';
    });
    T('如果你是法官，你會怎麼判？', 1130, 50, '#f4f2ec'); T(this.URL.replace(/^https:\/\/|\/$/g, ''), 1200, 30, '#e0b66a', S, 400);
    T('改編故事，非真實判決。沒有標準答案。', 1268, 26, '#9aa3b2', S, 400);
    return c;
  },
  // 圖文素材最多等 3 秒，沒到就用備用字型、純色底
  async ready(d) {
    const lim = p => Promise.race([p, new Promise(r => setTimeout(r, 3000))]).catch(() => null);
    const txt = Object.values(d).join('') + '法槌之下心證情理法這一案我判完了。如果你是官會怎麼？';
    const [im] = await Promise.all([
      lim(new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = 'img/bg_title.webp'; })),
      lim(document.fonts?.load('700 60px "Noto Serif TC"', txt) || Promise.resolve())]);
    this.bg = im || null;
  },
  show(g, nx) {
    const d = this.data(g); let show = true, file = null, url = '';
    return UI.panel(`<div class="wrap share"><p class="kick">結案</p><h2>留下你的判決</h2>
      <div class="shr"><div class="im"><img id="im" alt="結案圖卡"></div><div class="ac">
        <p>傳給朋友，問問對方會怎麼判。</p>
        <label class="sw"><input type="checkbox" id="num" checked> 圖上顯示我的刑度</label>
        <button class="opt" id="sh" hidden>分享圖片</button><button class="opt" id="dl">存成圖片</button><button class="opt" id="cp">複製文字和網址</button>
        <p class="note" id="ms" role="status">手機也可以長按圖片儲存。</p>
        <p class="note">圖上只有你自己的選擇，沒有案情。分享時，也請體諒真實案件中的雙方家屬。</p></div></div>
      ${nx ? `<p class="nxt">${nx.t}</p><div class="bar"><button class="opt" id="no">先回標題</button><button class="pri" id="go">${nx.b}</button></div>` : '<div class="bar"><span></span><button class="pri" id="go">回標題</button></div>'}
      <p class="cofe nolw">這個遊戲免費玩。覺得值得，可以<a href="https://ko-fi.com/cash703856" target="_blank" rel="noopener">請作者喝杯咖啡 ☕</a></p></div>`, (p, done) => {
      const q = s => p.querySelector(s), msg = t => { q('#ms').textContent = t; };
      const im = q('#im'); let n = 0;
      const paint = async () => {
        const my = ++n; let c = await this.draw(d, show), u;
        try { u = c.toDataURL('image/png'); } catch (e) { this.bg = null; c = await this.draw(d, show); u = c.toDataURL('image/png'); }
        const b = await new Promise(r => c.toBlob(r, 'image/png'));
        if (my !== n || !p.contains(im)) return; // 已經按了繼續，或又改了設定
        url = u; im.src = u; im.alt = `結案圖卡：${d.t}，${show ? d.lb + d.v + '，' : ''}${d.lean}`; q('.im').classList.add('on');
        file = b && new File([b], `法槌之下_第${g.case}案.png`, { type: 'image/png' });
        try { q('#sh').hidden = !(file && navigator.canShare?.({ files: [file] })); } catch (e) { q('#sh').hidden = true; }
      };
      this.ready(d).then(paint).catch(e => { console.error(e); if (p.contains(im)) msg('圖片沒有產生成功，可以改用複製文字。'); });
      q('#num').onchange = e => { show = e.target.checked; paint(); };
      q('#sh').onclick = () => file && navigator.share({ files: [file], text: this.text(d, show) }).catch(e => { if (e.name !== 'AbortError') msg('這個瀏覽器不能直接分享，請長按圖片儲存。'); });
      q('#dl').onclick = () => { if (!url) return; const a = document.createElement('a'); a.href = url; a.download = file?.name || 'gavel.png'; a.click(); msg('已送出下載。如果沒有反應，請長按圖片儲存。'); };
      q('#cp').onclick = async () => {
        const t = this.text(d, show); let ok = false;
        try { await navigator.clipboard.writeText(t); ok = true; } catch (e) {
          const a = document.createElement('textarea'); a.value = t; p.append(a); a.select(); try { ok = document.execCommand('copy'); } catch (e) { } a.remove();
        }
        msg(ok ? '已複製，可以直接貼上。' : '這個瀏覽器不讓網頁複製，請改用圖片。');
      };
      q('#go').onclick = () => done(!!nx); if (nx) q('#no').onclick = () => done(false);
    });
  }
};
