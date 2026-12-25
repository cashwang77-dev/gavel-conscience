// 美術：全部以 SVG 產生，交給 Phaser 當貼圖
const ART = { list: [] };
{
  const S = (w, h, b) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${b}</svg>`;
  const uri = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);

  function face(ex, bc, old) {
    const br = {
      n: 'M118 134 L150 132 M170 132 L202 134',
      s: 'M118 138 L150 128 M170 128 L202 138',
      a: 'M118 128 L150 138 M170 138 L202 128'
    }[ex];
    const eyes = ex === 's'
      ? '<path d="M126 160 q9 6 18 0 M176 160 q9 6 18 0" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M140 168 q-5 11 0 15 q5-4 0-15Z" fill="#9fd3ff"/>'
      : `<ellipse cx="135" cy="158" rx="6.5" ry="${ex === 'a' ? 5 : 7.5}" fill="#222"/><ellipse cx="185" cy="158" rx="6.5" ry="${ex === 'a' ? 5 : 7.5}" fill="#222"/><circle cx="137" cy="155" r="2" fill="#fff"/><circle cx="187" cy="155" r="2" fill="#fff"/>`;
    const mouth = { n: 'M146 200 q14 6 28 0', s: 'M146 206 q14 -9 28 0', a: 'M147 202 L173 201' }[ex];
    const wr = old ? '<path d="M122 176 q10 6 20 0 M178 176 q10 6 20 0 M132 110 q28 -6 56 0 M136 120 q24 -5 48 0 M138 214 q-8 8 -4 16 M182 214 q8 8 4 16" stroke="#b48767" stroke-width="2.2" fill="none" opacity=".75"/>' : '';
    return `<path d="${br}" stroke="${bc}" stroke-width="5" stroke-linecap="round" fill="none"/>${eyes}
      <ellipse cx="120" cy="186" rx="13" ry="7" fill="#e88f80" opacity=".3"/><ellipse cx="200" cy="186" rx="13" ry="7" fill="#e88f80" opacity=".3"/>
      <path d="M160 164 q-7 18 2 21" stroke="rgba(0,0,0,.25)" stroke-width="3" fill="none"/>
      <path d="${mouth}" stroke="#8a4a3a" stroke-width="4" fill="none" stroke-linecap="round"/>${wr}`;
  }

  const capF = 'M97 150 Q95 76 160 74 Q225 76 223 150 Q213 110 160 104 Q107 110 97 150Z';
  function ch(o, ex) {
    const { skin = '#f0c9a5', hair = '#222', style = 'short', top = '#111', trim, old, glasses, wheel, stub } = o;
    const bc = old ? '#9b9690' : hair;
    let back = '', front = '';
    if (style === 'short') front = `<path d="M96 152 Q90 68 160 66 Q230 68 224 152 Q214 108 178 100 Q150 112 120 106 Q102 118 96 152Z" fill="${hair}"/>`;
    if (style === 'bob') { back = `<path d="M88 236 Q74 66 160 60 Q246 66 232 236Z" fill="${hair}"/>`; front = `<path d="M97 142 Q100 72 160 70 Q220 72 223 142 Q200 102 160 102 Q120 102 97 142Z" fill="${hair}"/>`; }
    if (style === 'bun') { back = `<circle cx="160" cy="70" r="30" fill="${hair}"/>`; front = `<path d="${capF}" fill="${hair}"/>`; }
    if (style === 'pony') { back = `<ellipse cx="216" cy="196" rx="22" ry="64" fill="${hair}"/>`; front = `<path d="${capF}" fill="${hair}"/>`; }
    const chair = wheel ? '<rect x="62" y="226" width="196" height="230" rx="22" fill="#3b3b40"/><rect x="40" y="246" width="14" height="210" rx="6" fill="#6c6c72"/><rect x="266" y="246" width="14" height="210" rx="6" fill="#6c6c72"/><rect x="28" y="236" width="38" height="18" rx="8" fill="#1d1d20"/><rect x="254" y="236" width="38" height="18" rx="8" fill="#1d1d20"/>' : '';
    const neck = `<rect x="138" y="232" width="44" height="76" rx="16" fill="${skin}"/><path d="M140 268 q20 12 40 0" stroke="rgba(0,0,0,.15)" stroke-width="6" fill="none"/>`;
    const body = `<path d="M26 440 Q36 316 160 298 Q284 316 294 440Z" fill="${top}"/>`;
    const neckline = trim
      ? `<path d="M130 300 L160 372 L190 300Z" fill="#f4f4f2"/><path d="M116 302 L160 394 L204 302" fill="none" stroke="${trim}" stroke-width="16" stroke-linejoin="round"/>`
      : `<path d="M128 302 Q160 338 192 302" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="6"/>` + (old ? '<path d="M160 330 L160 440" stroke="rgba(0,0,0,.25)" stroke-width="4"/><circle cx="172" cy="360" r="5" fill="#d8d0c0"/><circle cx="172" cy="398" r="5" fill="#d8d0c0"/>' : '');
    const head = `<circle cx="98" cy="162" r="13" fill="${skin}"/><circle cx="222" cy="162" r="13" fill="${skin}"/><ellipse cx="160" cy="156" rx="62" ry="78" fill="${skin}"/>`;
    const st = stub ? '<path d="M118 196 Q160 250 202 196 Q196 236 160 238 Q124 236 118 196Z" fill="#3a3530" opacity=".22"/>' : '';
    const gl = glasses ? '<g fill="none" stroke="#1a1a1a" stroke-width="3.5"><circle cx="135" cy="158" r="17"/><circle cx="185" cy="158" r="17"/><path d="M152 156 h16"/></g>' : '';
    return S(320, 440, chair + back + neck + body + neckline + head + st + face(ex, bc, old) + front + gl);
  }

  const CH = {
    zhou: { hair: '#161616', style: 'short', trim: '#2f5fb3', glasses: true, skin: '#eec7a2' },
    chen: { hair: '#2a1a12', style: 'bob', trim: '#2f5fb3', skin: '#f2cdaa' },
    pros: { hair: '#121212', style: 'short', trim: '#7446b0', skin: '#e9c09a' },
    def: { hair: '#3a2418', style: 'pony', trim: '#e9e9e9', skin: '#f3d0ae' },
    defA: { hair: '#e8e5de', style: 'bun', top: '#7a6888', old: true, wheel: true, skin: '#eac3a0' },
    carer: { hair: '#1a1a1a', style: 'pony', top: '#4f8a8b', skin: '#d6a27a' },
    fam: { hair: '#2b2b2b', style: 'short', top: '#566270', skin: '#e8bf98' },
    defB: { hair: '#1e1e1e', style: 'short', top: '#4a4f45', skin: '#d8ad86', stub: true }
  };
  for (const id in CH) for (const ex of ['n', 's', 'a']) ART.list.push([id + '_' + ex, uri(ch(CH[id], ex))]);

  // ── 背景 ──
  let panels = '';
  for (let i = 0; i < 12; i++) panels += `<rect x="${i * 80 + 6}" y="36" width="68" height="226" fill="#553c2a" stroke="#3a2a1d" stroke-width="3"/>`;
  const court = S(960, 540, `<defs><linearGradient id="w" x2="0" y2="1"><stop offset="0" stop-color="#4b3524"/><stop offset="1" stop-color="#2a1d15"/></linearGradient></defs>
    <rect width="960" height="540" fill="url(#w)"/>${panels}<rect y="24" width="960" height="14" fill="#6f4f37"/>
    <rect x="414" y="86" width="132" height="190" fill="#6f4f37"/><rect x="424" y="96" width="112" height="180" fill="#21170f"/>
    <rect x="30" y="240" width="350" height="28" rx="4" fill="#33251a"/><rect x="580" y="240" width="350" height="28" rx="4" fill="#33251a"/>
    <rect x="10" y="276" width="380" height="30" rx="4" fill="#3a2a1d"/><rect x="570" y="276" width="380" height="30" rx="4" fill="#3a2a1d"/>
    <rect y="304" width="960" height="12" fill="#7a5a40"/><rect y="316" width="960" height="224" fill="#3b2b20"/>
    <polygon points="420,316 540,316 660,540 300,540" fill="#38434d"/>`);
  const courtFG = S(960, 540, `<polygon points="0,424 320,424 296,540 0,540" fill="#6b4a31"/><rect y="418" width="322" height="10" fill="#8a6446"/>
    <rect x="96" y="446" width="120" height="36" rx="4" fill="#e9e2d2"/><text x="156" y="472" font-size="22" text-anchor="middle" fill="#2a2a2a" font-family="sans-serif" font-weight="700">檢察官</text>
    <polygon points="640,424 960,424 960,540 664,540" fill="#6b4a31"/><rect x="638" y="418" width="322" height="10" fill="#8a6446"/>
    <rect x="744" y="446" width="120" height="36" rx="4" fill="#e9e2d2"/><text x="804" y="472" font-size="22" text-anchor="middle" fill="#2a2a2a" font-family="sans-serif" font-weight="700">辯護人</text>
    <rect x="398" y="448" width="164" height="92" fill="#5d4030"/><rect x="392" y="442" width="176" height="10" fill="#8a6446"/>
    <rect y="514" width="960" height="26" fill="#1a110b"/><rect x="40" y="500" width="150" height="20" fill="#e8e3d6" transform="rotate(-3 115 510)"/><rect x="770" y="502" width="120" height="16" fill="#cfd7e6" transform="rotate(4 830 510)"/>`);

  const pal = ['#8a3b3b', '#2f5f8a', '#3f6b4a', '#7a6a3a', '#5a4a7a', '#8a5a3a', '#3a3a3a', '#6a7a8a'];
  let books = '';
  for (let r = 0; r < 4; r++) { let x = 54; let k = r * 3; while (x < 400) { const w = 18 + (k * 7) % 14; books += `<rect x="${x}" y="${78 + r * 84}" width="${w}" height="${66 - (k % 3) * 6}" fill="${pal[k % 8]}" transform="translate(0 ${(k % 3) * 6})"/>`; x += w + 3; k++; } }
  const chambers = S(960, 540, `<rect width="960" height="540" fill="#cfc7b6"/><rect x="40" y="60" width="380" height="360" fill="#6d5038"/>${books}
    ${[0, 1, 2, 3].map(r => `<rect x="40" y="${146 + r * 84}" width="380" height="8" fill="#4d3626"/>`).join('')}
    <rect x="600" y="60" width="290" height="210" fill="#eef3f6"/><rect x="612" y="72" width="266" height="186" fill="#a9c6da"/><rect x="612" y="196" width="266" height="62" fill="#8aa7b4"/><rect x="740" y="60" width="10" height="210" fill="#eef3f6"/>
    <rect y="420" width="960" height="120" fill="#b5ab97"/>`);
  const chambersFG = S(960, 540, `<rect y="470" width="960" height="70" fill="#5b412d"/><rect y="462" width="960" height="10" fill="#7a583e"/>
    <rect x="80" y="430" width="160" height="40" fill="#e9e2d2"/><rect x="90" y="420" width="150" height="14" fill="#d8cfbd"/><rect x="720" y="436" width="170" height="34" fill="#dfe5ee"/>`);

  let lights = '';
  for (let i = 0; i < 46; i++) lights += `<rect x="${572 + (i * 53) % 300}" y="${150 + (i * 37) % 130}" width="5" height="7" fill="#ffd98a" opacity="${.3 + (i % 5) * .12}"/>`;
  const night = S(960, 540, `<rect width="960" height="540" fill="#12161c"/><rect x="556" y="56" width="328" height="252" fill="#2a3038"/>
    <rect x="566" y="66" width="308" height="232" fill="#0b1624"/>${lights}<rect x="716" y="56" width="8" height="252" fill="#2a3038"/>
    <path d="M232 420 L232 300 L300 236" stroke="#3a3f47" stroke-width="10" fill="none"/><path d="M262 214 L346 214 L322 256 L286 256Z" fill="#46505c"/>`);
  const nightFG = S(960, 540, `<rect y="440" width="960" height="100" fill="#251a13"/><rect y="432" width="960" height="10" fill="#3a2a1d"/>
    <rect x="380" y="380" width="230" height="60" fill="#d9d2c0"/><rect x="390" y="366" width="214" height="16" fill="#c8c0ad"/><rect x="396" y="352" width="200" height="16" fill="#e3dccb"/>
    <rect x="700" y="404" width="64" height="34" rx="6" fill="#1b1f27"/><rect x="705" y="408" width="54" height="26" rx="4" fill="#7fb2ff" opacity=".85"/>`);

  let bok = '';
  const bc = ['#ff6b6b', '#ffd166', '#6bcBff', '#c792ea', '#7ee0a0'];
  for (let i = 0; i < 40; i++) bok += `<circle cx="${(i * 97) % 960}" cy="${60 + (i * 61) % 360}" r="${12 + (i * 13) % 40}" fill="${bc[i % 5]}" opacity="${.08 + (i % 4) * .05}"/>`;
  const street = S(960, 540, `<defs><linearGradient id="g" x2="0" y2="1"><stop offset="0" stop-color="#0d1018"/><stop offset="1" stop-color="#1c2130"/></linearGradient></defs><rect width="960" height="540" fill="url(#g)"/>${bok}`);

  const title = S(960, 540, `<defs><radialGradient id="r" cx=".5" cy=".1" r=".9"><stop offset="0" stop-color="#2c3340"/><stop offset="1" stop-color="#07080a"/></radialGradient></defs>
    <rect width="960" height="540" fill="url(#r)"/><polygon points="430,0 530,0 760,540 200,540" fill="#ffffff" opacity=".04"/>
    <g transform="translate(640 300) rotate(-28)" fill="#1d2129"><rect x="-150" y="-26" width="230" height="52" rx="14"/><rect x="-6" y="-70" width="40" height="140" rx="10"/><rect x="30" y="-18" width="200" height="36" rx="8"/></g>
    <rect x="560" y="430" width="260" height="40" rx="8" fill="#1d2129"/>`);

  ART.list.push(['bg_court', uri(court)], ['fg_court', uri(courtFG)], ['bg_chambers', uri(chambers)], ['fg_chambers', uri(chambersFG)],
    ['bg_night', uri(night)], ['fg_night', uri(nightFG)], ['bg_street', uri(street)], ['bg_title', uri(title)]);

  // 第二案角色／背景的備援：借用既有 SVG
  for (const [a, b] of [['defC', 'defB'], ['mom', 'carer'], ['docA', 'zhou'], ['docB', 'chen'], ['defD', 'defB'], ['defE', 'defB'], ['famD', 'fam'], ['docF', 'chen'], ['defF', 'defA'], ['dau', 'fam'], ['j1', 'carer'], ['j2', 'defB'], ['j3', 'zhou'], ['j4', 'chen'], ['j5', 'defB'], ['j6', 'chen'], ['wmom', 'carer'], ['defG', 'defB'], ['vic', 'fam'], ['dad', 'defA'], ['cop', 'zhou']]) for (const ex of 'nsa') ART.list.push([a + '_' + ex, ART.list.find(x => x[0] === b + '_' + ex)[1]]);
  ART.list.push(['bg_station', uri(street)], ['bg_metro', uri(night)], ['bg_ktv', uri(street)], ['bg_room', uri(chambers)], ['bg_care', uri(night)], ['bg_chambers2', uri(chambers)], ['bg_chambers3', uri(chambers)], ['bg_stage', uri(night)]);

  // 2026-12 改版：角色與背景改用 Gemini 繪製的插畫（img/*.webp），SVG 只當載入失敗時的備援
  const PIC = /^((zhou|chen|pros|def|defA|carer|fam|defB|defC|mom|docA|docB|defD|defE|famD|docF|defF|dau|wmom|defG|vic|dad|cop|j[1-6])_[nsa]|bg_(court|chambers[23]?|night|street|title|station|metro|ktv|room|care|stage))$/;
  ART.list = ART.list.filter(([k]) => !k.startsWith('fg_'));
  const img = (src, ok, bad) => { const i = new Image(), t = setTimeout(() => { i.onload = i.onerror = null; bad(); }, 10000); i.onload = () => { clearTimeout(t); ok(i); }; i.onerror = () => { clearTimeout(t); bad(); }; i.src = src; }; // 單張圖逾 10 秒改用備用圖，避免整個遊戲卡在載入
  // 依需要載入：ART.get(圖名) 只抓一次；first=true 會插到隊伍前面。一次最多抓 10 張，避免排隊中的圖被誤判逾時
  const got = {}, wait = []; let live = 0;
  const pump = () => { while (live < 10 && wait.length) { live++; wait.shift().run(); } };
  const pull = (k, svg, r) => {
    const fb = () => img(svg, r, () => r(null)), u = 'img/' + k.replace('docF', 'docB').replace(/^(j\d)_.$/, '$1') + '.webp';
    PIC.test(k) ? img(u, r, () => img(u + '?r', r, fb)) : fb(); // 失敗先重試一次
  };
  ART.get = (k, first) => {
    const at = wait.findIndex(x => x.k === k);
    if (first && at > 0) wait.unshift(wait.splice(at, 1)[0]);
    if (!got[k]) {
      const svg = ART.list.find(x => x[0] === k)?.[1];
      got[k] = svg ? new Promise(r => { wait[first ? 'unshift' : 'push']({ k, run: () => pull(k, svg, im => { live--; r(im); pump(); }) }); }) : Promise.resolve(null);
      pump();
    }
    return got[k];
  };
}
